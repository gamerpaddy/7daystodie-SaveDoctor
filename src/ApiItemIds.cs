using System.Text.Json;
using SaveDoctor.Core;
using SaveDoctor.Formats;

namespace SaveDoctor;

/// <summary>Item id tools: compare *.nim tables with a backup, and repair swapped / overwritten item ids across the whole save.</summary>
public static partial class Api
{
    const string ItemTable = "itemmappings.nim";

    sealed class ItemJob
    {
        public ItemRemapRunner.Progress Prog = new();
        public bool Done, Apply;
        public string? Error;
        public RemapReport? Report;
        public ItemIdPlan? Plan;
        public DateTime Started = DateTime.Now;
        public string Root = "";
    }
    static ItemJob? itemJob;

    static byte[]? ReadReference(SaveCtx c, string refId, string rel)
    {
        if (refId == "bak") { var p = rel + ".bak"; return File.Exists(c.Abs(p)) ? c.ReadAll(p) : null; }
        if (refId.StartsWith("file:", StringComparison.Ordinal))
        {
            var path = refId.Substring(5).Trim().Trim('"');
            if (!path.EndsWith(".nim", StringComparison.OrdinalIgnoreCase)) throw new InvalidOperationException("Pick a *.nim file.");
            if (!File.Exists(path)) throw new FileNotFoundException("File not found: " + path);
            return File.ReadAllBytes(path);
        }
        using var src = History.Open(c, refId);
        return src.Read(rel);
    }

    static NameIdMap ParseNim(byte[]? data, string what)
    {
        if (data == null) throw new InvalidOperationException(what + " does not contain this table.");
        try { return NameIdMap.Parse(data); }
        catch (ParseFail pf) { throw new InvalidOperationException(what + " cannot be read: " + pf.Message); }
    }

    static ItemIdPlan BuildItemPlan(SaveCtx c, JsonElement b)
    {
        string mode = b.GetProperty("mode").GetString()!;
        var cur = ParseNim(File.Exists(c.Abs(ItemTable)) ? c.ReadAll(ItemTable) : null, "The save");
        string S(string n) => b.TryGetProperty(n, out var v) && v.ValueKind == JsonValueKind.String ? v.GetString()! : "";
        switch (mode)
        {
            case "restore": return ItemIdTools.Restore(cur, ParseNim(ReadReference(c, S("ref"), ItemTable), "That reference"));
            case "convert": return ItemIdTools.Convert(cur, ParseNim(ReadReference(c, S("ref"), ItemTable), "That reference"));
            case "swap": return ItemIdTools.Swap(cur, S("a").Trim(), S("b").Trim());
            default: throw new InvalidOperationException("Unknown mode " + mode);
        }
    }

    static object PlanView(ItemIdPlan p, SaveCtx c) => new
    {
        mode = p.Mode,
        writesTable = p.Table != null,
        tableEntries = p.Table?.Count,
        moves = p.Moves.OrderBy(m => m.From).Select(m => new { m.Name, m.From, m.To, m.Note }),
        notes = p.Notes.Take(30),
        mapSize = p.Map.Count,
    };

    static void MapItemIds(WebApplication app, Func<SaveCtx> Need)
    {
        IResult J(object o) => Results.Json(o);

        // tables that can serve as a reference (every backup that contains the file)
        app.MapGet("/api/items/references", (HttpContext http) =>
        {
            var c = Need(); var rel = Q(http, "rel", ItemTable);
            var list = new List<object>();
            if (File.Exists(c.Abs(rel + ".bak"))) list.Add(new { id = "bak", label = "the game's own " + rel + ".bak", time = File.GetLastWriteTime(c.Abs(rel + ".bak")) });
            foreach (var it in History.List(c))
            {
                try
                {
                    using var src = History.Open(c, it.Id);
                    if (!src.Files().Any(f => string.Equals(f.rel, rel, StringComparison.OrdinalIgnoreCase))) continue;
                    list.Add(new { id = it.Id, label = (it.Kind == "zip" ? "snapshot" : "backup") + " · " + it.Reason, time = it.Time });
                }
                catch { }
            }
            return J(new { rel, items = list });
        });

        app.MapGet("/api/items/compare", (HttpContext http) =>
        {
            var c = Need(); var rel = Q(http, "rel", ItemTable); var refId = Q(http, "ref");
            if (!rel.EndsWith(".nim", StringComparison.OrdinalIgnoreCase)) throw new InvalidOperationException("Not a name/id table.");
            var then = ParseNim(ReadReference(c, refId, rel), "That reference");
            var now = ParseNim(File.Exists(c.Abs(rel)) ? c.ReadAll(rel) : null, "The save");
            return J(ItemIdTools.Compare(then, now, rel.Contains("item", StringComparison.OrdinalIgnoreCase)));
        });

        app.MapGet("/api/items/names", () =>
        {
            var c = Need();
            return J(c.Game.ItemIds.OrderBy(k => k.Value).Select(k => new object[] { k.Key, k.Value }));
        });

        app.MapPost("/api/items/plan", async (HttpContext http) =>
        {
            var c = Need(); var b = await Body(http);
            return J(PlanView(BuildItemPlan(c, b), c));
        });

        // preview (apply = false) or repair (apply = true) as a background job
        app.MapPost("/api/items/run", async (HttpContext http) =>
        {
            var c = Need(); var b = await Body(http);
            if (itemJob is { Done: false }) throw new InvalidOperationException("Another item id run is still in progress.");
            bool apply = b.TryGetProperty("apply", out var ap) && ap.GetBoolean();
            bool writeTable = !b.TryGetProperty("writeTable", out var wt) || wt.GetBoolean();
            bool convertData = !b.TryGetProperty("convertData", out var cd) || cd.GetBoolean();
            bool Flag(string n) => !b.TryGetProperty(n, out var v) || v.GetBoolean();
            DateTime? since = null;
            if (b.TryGetProperty("since", out var sv) && sv.ValueKind == JsonValueKind.String && DateTime.TryParse(sv.GetString(), out var sd)) since = sd;
            if (apply && !c.AllowWhileRunning && SaveCtx.IsServerRunning(out var what)) throw new SaveCtx.WriteGuardException("The game/server is running (" + what + "). Stop it before modifying save files.");
            var plan = BuildItemPlan(c, b);
            var opt = new RemapOptions { Players = Flag("players"), Vehicles = Flag("vehicles"), World = Flag("world"), Since = since };
            var job = new ItemJob { Apply = apply, Plan = plan, Root = c.Root };
            itemJob = job;
            Task.Run(() =>
            {
                try
                {
                    lock (writeLock)
                    {
                        using var batch = apply ? c.BeginBatch("item-id-remap") : null;
                        RemapReport rep = convertData ? ItemRemapRunner.Run(c, plan, opt, apply, job.Prog) : new RemapReport { Applied = apply };
                        if (writeTable && plan.Table != null)
                        {
                            var cur = ParseNim(c.ReadAll(ItemTable), "The save");
                            var nim = new NameIdMap { Version = cur.Version, Entries = plan.Table.Select(e => new NimEntry { Id = e.Id, Name = e.Name }).ToList() };
                            var bytes = nim.Build();
                            var back = NameIdMap.Parse(bytes);
                            if (back.Entries.Count != nim.Entries.Count || back.Entries.Select(e => e.Id).Distinct().Count() != back.Entries.Count) throw new InvalidOperationException("Internal check of the new table failed – nothing was written.");
                            if (apply) c.WriteFile(ItemTable, bytes, "item-id-remap");
                            rep.TableMessage = apply ? $"{ItemTable} rewritten ({plan.Table.Count} entries)." : $"{ItemTable} would be rewritten ({plan.Table.Count} entries).";
                        }
                        if (apply)
                        {
                            c.ReloadGameData(); WorldIndexer.Invalidate(); WorldCheck.Invalidate();
                            Log(ItemTable, "item-id-remap", $"{plan.Mode}: {rep.Total} item value(s) rewritten in {rep.FilesTouched} file(s), {rep.ChunksTouched} chunk(s); " + (rep.TableMessage ?? "table untouched"));
                        }
                        job.Report = rep;
                    }
                }
                catch (Exception ex) { job.Error = ex.Message; }
                job.Done = true;
            });
            return J(new { started = true });
        });

        app.MapGet("/api/items/status", () =>
        {
            var j = itemJob;
            if (j == null) return J(new { idle = true });
            var plan = j.Plan;
            var rep = j.Report;
            string Nm(int id) => plan?.DataNames.GetValueOrDefault(id) ?? ("#" + id);
            return J(new
            {
                idle = false,
                done = j.Done, apply = j.Apply, error = j.Error,
                phase = j.Prog.Phase, progress = j.Prog.Done, total = j.Prog.Total,
                report = rep == null ? null : new
                {
                    changed = rep.Changed.Where(kv => kv.Key != "").Select(kv => new { what = kv.Key, count = kv.Value }),
                    total = rep.Total,
                    perItem = rep.PerId.OrderByDescending(kv => kv.Value).Take(5000).Select(kv => new { name = Nm(kv.Key), from = kv.Key, to = plan!.Map.GetValueOrDefault(kv.Key), count = kv.Value }),
                    rep.FilesTouched, rep.RegionsTouched, rep.ChunksTouched, rep.FilesLeftOld,
                    rep.SkippedCount, skipped = rep.Skipped,
                    rep.TableMessage, rep.Applied,
                },
            });
        });
    }
}
