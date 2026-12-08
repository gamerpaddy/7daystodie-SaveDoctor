using SaveDoctor.Core;

namespace SaveDoctor.Formats;

// ───────────────────────── item id tables: comparison and repair plans ─────────────────────────
//
// The game stores items in the save as numbers; itemmappings.nim says which name belongs to which number.
// When a mod is added and the table is rewritten with different numbers, every stored item silently turns into
// another one. These tools (1) show what differs between two copies of a table and (2) rewrite the numbers in
// players, vehicles, drones, containers, vending machines, workstations and dropped items so that table and data agree again.

public sealed class NimMove { public string Name { get; set; } = ""; public int Then { get; set; } public int Now { get; set; } public string? TakenBy { get; set; } public string? Note { get; set; } }
public sealed class NimIdUse { public string Name { get; set; } = ""; public int Id { get; set; } public string? Other { get; set; } }

public sealed class NimComparison
{
    public bool IsItems { get; set; }
    public int CountThen { get; set; }
    public int CountNow { get; set; }
    /// <summary>Same name, different number.</summary>
    public List<NimMove> Moved { get; set; } = new();
    /// <summary>Pairs of names that exchanged their numbers.</summary>
    public List<string[]> Swaps { get; set; } = new();
    /// <summary>Names that only exist now (new mod); Other = the name that had this number before.</summary>
    public List<NimIdUse> Added { get; set; } = new();
    /// <summary>Names that only existed then (removed mod); Other = the name that has this number now.</summary>
    public List<NimIdUse> Removed { get; set; } = new();
}

public sealed class ItemIdMove { public string Name { get; set; } = ""; public int From { get; set; } public int To { get; set; } public string Note { get; set; } = ""; }

/// <summary>What has to change: the new table (null = leave the table alone) and the number → number map that is applied to the stored items.</summary>
public sealed class ItemIdPlan
{
    public string Mode { get; set; } = "";
    public List<NimEntry>? Table { get; set; }
    public Dictionary<int, int> Map { get; set; } = new();
    public List<ItemIdMove> Moves { get; set; } = new();
    public List<string> Notes { get; set; } = new();
    /// <summary>Names of the numbers as the data knows them (for the report).</summary>
    public Dictionary<int, string> DataNames { get; set; } = new();
}

public static class ItemIdTools
{
    static Dictionary<string, int> NameToId(NameIdMap m)
    {
        var d = new Dictionary<string, int>(StringComparer.Ordinal);
        foreach (var e in m.Entries) d.TryAdd(e.Name, e.Id);
        return d;
    }

    static Dictionary<int, string> IdToName(NameIdMap m)
    {
        var d = new Dictionary<int, string>();
        foreach (var e in m.Entries) d.TryAdd(e.Id, e.Name);
        return d;
    }

    public static NimComparison Compare(NameIdMap then, NameIdMap now, bool isItems)
    {
        var res = new NimComparison { IsItems = isItems, CountThen = then.Entries.Count, CountNow = now.Entries.Count };
        var tN = NameToId(then); var nN = NameToId(now);
        var tI = IdToName(then); var nI = IdToName(now);
        foreach (var kv in tN)
        {
            if (nN.TryGetValue(kv.Key, out int idNow))
            {
                if (idNow != kv.Value) res.Moved.Add(new NimMove { Name = kv.Key, Then = kv.Value, Now = idNow, TakenBy = nI.TryGetValue(kv.Value, out var t) && t != kv.Key ? t : null });
            }
            else res.Removed.Add(new NimIdUse { Name = kv.Key, Id = kv.Value, Other = nI.TryGetValue(kv.Value, out var o) ? o : null });
        }
        foreach (var kv in nN) if (!tN.ContainsKey(kv.Key)) res.Added.Add(new NimIdUse { Name = kv.Key, Id = kv.Value, Other = tI.TryGetValue(kv.Value, out var o) ? o : null });
        var moved = res.Moved.ToDictionary(m => m.Name);
        foreach (var m in res.Moved)
            if (m.TakenBy != null && moved.TryGetValue(m.TakenBy, out var other) && other.Now == m.Then && other.Then == m.Now && string.CompareOrdinal(m.Name, other.Name) < 0)
                res.Swaps.Add(new[] { m.Name, other.Name });
        res.Moved = res.Moved.OrderBy(m => m.Then).ToList();
        res.Added = res.Added.OrderBy(m => m.Id).ToList();
        res.Removed = res.Removed.OrderBy(m => m.Id).ToList();
        return res;
    }

    /// <summary>Numbers of the table the data was written with → numbers of the table it should end up with, matched by name.</summary>
    static void BuildMap(ItemIdPlan plan, NameIdMap dataTable, Dictionary<string, int> target)
    {
        var seenId = new HashSet<int>();
        foreach (var e in dataTable.Entries)
        {
            if (!seenId.Add(e.Id)) { plan.Notes.Add($"The table lists id {e.Id} more than once – only the first entry ('{plan.DataNames.GetValueOrDefault(e.Id)}') is used."); continue; }
            plan.DataNames[e.Id] = e.Name;
            if (target.TryGetValue(e.Name, out int to) && to != e.Id)
            {
                plan.Map[e.Id] = to;
                plan.Moves.Add(new ItemIdMove { Name = e.Name, From = e.Id, To = to });
            }
        }
    }

    /// <summary>The OLD table is right. The current table is replaced by it (new names of the current table keep their place or get a free number) and stored items are converted from the current numbers.</summary>
    public static ItemIdPlan Restore(NameIdMap current, NameIdMap good)
    {
        var plan = new ItemIdPlan { Mode = "restore", Table = new List<NimEntry>() };
        var R = NameToId(good);
        var rIds = new HashSet<int>(R.Values);
        int next = Math.Max(current.Entries.Count == 0 ? 0 : current.Entries.Max(e => e.Id), good.Entries.Count == 0 ? 0 : good.Entries.Max(e => e.Id)) + 1;
        var used = new HashSet<int>(); var names = new HashSet<string>(StringComparer.Ordinal);
        var final = new Dictionary<string, int>(StringComparer.Ordinal);
        foreach (var e in current.Entries)
        {
            if (!names.Add(e.Name)) { plan.Notes.Add($"'{e.Name}' appears twice in the current table – the second entry is dropped."); continue; }
            int id = e.Id; string? note = null;
            if (R.TryGetValue(e.Name, out int rid)) id = rid;
            else if (rIds.Contains(id) || used.Contains(id)) { id = next++; note = $"new name – its id {e.Id} belongs to '{good.Entries.First(x => x.Id == e.Id).Name}' in the old table, so it gets the free id {id}"; plan.Notes.Add($"'{e.Name}' (new) moves from id {e.Id} to {id} because the old table needs {e.Id} for '{good.Entries.First(x => x.Id == e.Id).Name}'."); }
            if (!used.Add(id)) { id = next++; used.Add(id); note = "id clash, moved to " + id; }
            final[e.Name] = id;
            plan.Table.Add(new NimEntry { Id = id, Name = e.Name });
            if (note != null) plan.Moves.Add(new ItemIdMove { Name = e.Name, From = e.Id, To = id, Note = note });
        }
        foreach (var e in good.Entries)
            if (names.Add(e.Name))
            {
                int id = e.Id;
                if (!used.Add(id)) { id = next++; used.Add(id); }
                final[e.Name] = id;
                plan.Table.Add(new NimEntry { Id = id, Name = e.Name });
                plan.Notes.Add($"'{e.Name}' is only in the old table (removed mod?) – it is put back so stored items of it stay readable.");
            }
        // data currently uses the current table's numbers
        plan.Moves.Clear();
        BuildMap(plan, current, final);
        foreach (var m in plan.Moves) if (!R.ContainsKey(m.Name)) m.Note = "new name – gets a free id";
        return plan;
    }

    /// <summary>The CURRENT table is right, but the stored items were written with another (older / wrong) table: convert them by name. The table itself stays.</summary>
    public static ItemIdPlan Convert(NameIdMap current, NameIdMap dataTable)
    {
        var plan = new ItemIdPlan { Mode = "convert" };
        BuildMap(plan, dataTable, NameToId(current));
        return plan;
    }

    /// <summary>A name as typed, or an item id (65537, or the short form 1 for 65537) → the name in the table.</summary>
    static string ResolveItem(NameIdMap m, Dictionary<string, int> names, string s)
    {
        s = (s ?? "").Trim();
        if (names.ContainsKey(s)) return s;
        if (int.TryParse(s, out int id))
        {
            var hit = m.Entries.FirstOrDefault(e => e.Id == id) ?? (id < GameData.ItemsStartHere ? m.Entries.FirstOrDefault(e => e.Id == id + GameData.ItemsStartHere) : null);
            if (hit != null) return hit.Name;
            throw new InvalidOperationException($"No item with id {id} is in the table.");
        }
        return s;
    }

    /// <summary>Exchange the numbers of two items given by name or id (table and stored items).</summary>
    public static ItemIdPlan Swap(NameIdMap current, string a, string b)
    {
        var plan = new ItemIdPlan { Mode = "swap", Table = new List<NimEntry>() };
        var N = NameToId(current);
        a = ResolveItem(current, N, a); b = ResolveItem(current, N, b);
        if (!N.TryGetValue(a, out int ia)) throw new InvalidOperationException($"'{a}' is not in the table.");
        if (!N.TryGetValue(b, out int ib)) throw new InvalidOperationException($"'{b}' is not in the table.");
        if (a == b) throw new InvalidOperationException("Pick two different items.");
        foreach (var e in current.Entries) plan.Table.Add(new NimEntry { Id = e.Name == a ? ib : e.Name == b ? ia : e.Id, Name = e.Name });
        plan.Map[ia] = ib; plan.Map[ib] = ia;
        plan.DataNames[ia] = a; plan.DataNames[ib] = b;
        plan.Moves.Add(new ItemIdMove { Name = a, From = ia, To = ib });
        plan.Moves.Add(new ItemIdMove { Name = b, From = ib, To = ia });
        return plan;
    }
}

// ───────────────────────── rewriting the numbers inside the data ─────────────────────────

/// <summary>Applies an id → id map to item values. With <c>Mutate</c> off it only counts (used to find out whether something unwritable would be affected).</summary>
public sealed class ItemRemapper
{
    readonly Dictionary<int, int> map;
    public readonly bool Mutate;
    public string Cat = "";
    public Dictionary<string, long> Changed { get; } = new();
    public Dictionary<int, long> PerId { get; } = new();
    public List<string> Skipped { get; } = new();
    public long SkippedCount;

    public ItemRemapper(Dictionary<int, int> map, bool mutate = true) { this.map = map; Mutate = mutate; }

    public void Skip(string why) { SkippedCount++; if (Skipped.Count < 40) Skipped.Add(why); }

    /// <summary>A counting-only copy (nothing is changed through it).</summary>
    public ItemRemapper Probe() => new(map, false) { Cat = Cat };

    public void Merge(ItemRemapper o)
    {
        foreach (var kv in o.Changed) Changed[kv.Key] = Changed.GetValueOrDefault(kv.Key) + kv.Value;
        foreach (var kv in o.PerId) PerId[kv.Key] = PerId.GetValueOrDefault(kv.Key) + kv.Value;
        SkippedCount += o.SkippedCount;
        foreach (var s in o.Skipped) if (Skipped.Count < 40) Skipped.Add(s);
    }

    public bool Item(ItemVal? v)
    {
        if (v == null) return false;
        bool ch = false;
        if (v.Type != 0 && map.TryGetValue(v.Type, out int to) && to != v.Type)
        {
            Changed[Cat] = Changed.GetValueOrDefault(Cat) + 1;
            PerId[v.Type] = PerId.GetValueOrDefault(v.Type) + 1;
            if (Mutate) v.Type = to;
            ch = true;
        }
        if (v.Mods != null) foreach (var m in v.Mods) ch |= Item(m);
        if (v.Cosmetics != null) foreach (var m in v.Cosmetics) ch |= Item(m);
        return ch;
    }

    public bool Stack(Stack? s) => s != null && s.Count > 0 && Item(s.Item);

    public bool Stacks(IEnumerable<Stack>? l)
    {
        bool ch = false;
        if (l != null) foreach (var s in l) ch |= Stack(s);
        return ch;
    }

    public bool Items(IEnumerable<ItemVal?>? l)
    {
        bool ch = false;
        if (l != null) foreach (var s in l) ch |= Item(s);
        return ch;
    }

    public bool Pref(Pref? p) => p != null && (Stacks(p.Toolbelt) | Items(p.Equipment) | Stacks(p.Bag));

    public bool Grid(Grid? g) => g != null && (Stacks(g.Items) | Pref(g.Prefs));

    public bool Trader(TraderDataM? t)
    {
        if (t == null) return false;
        bool ch = false;
        foreach (var e in t.Primary) ch |= Stack(e.Item);
        foreach (var tier in t.Tiers) ch |= Stacks(tier);
        return ch;
    }

    public bool Recipe(RecipeQueueM q)
    {
        bool ch = false;
        if (q.HasRepair) ch |= Item(q.RepairItem);
        if (q.HasRecipe)
        {
            if (q.RecipeItemType != 0 && map.TryGetValue(q.RecipeItemType, out int to) && to != q.RecipeItemType)
            {
                Changed[Cat] = Changed.GetValueOrDefault(Cat) + 1;
                PerId[q.RecipeItemType] = PerId.GetValueOrDefault(q.RecipeItemType) + 1;
                if (Mutate) q.RecipeItemType = to;
                ch = true;
            }
            ch |= Stacks(q.Ingredients);
        }
        return ch;
    }

    /// <summary>Everything an entity record can hold except what is specific to its class (that is handled by the caller): dropped item, trader stock, held item, bag blob.</summary>
    public bool Ecd(Ecd e, GameData g)
    {
        bool ch = Stack(e.ItemStack) | Trader(e.Trader) | Item(e.HoldingItem);
        if (e.Bag != null && e.Bag.Length > 0)
        {
            try
            {
                var bb = BagBlob.Read(e.Bag, g);
                if (!BinUtil.SameBytes(bb.Write(), e.Bag)) { if (Probe().Grid(bb.Grid)) Skip("an entity bag is stored in a layout SaveDoctor cannot reproduce"); }
                else if (Grid(bb.Grid)) { if (Mutate) e.Bag = bb.Write(); ch = true; }
            }
            catch (ParseFail) { Skip("an entity bag could not be read"); }
        }
        return ch;
    }

    public bool Legacy(ILegacyTe? m)
    {
        switch (m)
        {
            case VendingM vm: Cat = "vending"; return Trader(vm.Trader);
            case WorkstationM w:
                {
                    Cat = "workstations";
                    bool ch = Stacks(w.Fuel) | Stacks(w.Input) | Stacks(w.Tools) | Stacks(w.Output) | Stacks(w.LastInput);
                    foreach (var c in w.CraftComplete) ch |= Stack(c.Item);
                    foreach (var q in w.Queue) ch |= Recipe(q);
                    return ch;
                }
            case ForgeM f: Cat = "workstations"; return Stacks(f.Fuel) | Stacks(f.Input) | Stack(f.Mold) | Stack(f.Output) | Item(f.Burning);
            case CollectorM c: Cat = "workstations"; return Stacks(c.Items) | Stacks(c.Mods) | Stacks(c.FuelSlots) | Stacks(c.Catalysts);
        }
        return false;
    }
}

public sealed class RemapOptions
{
    public bool Players { get; set; } = true;
    public bool Vehicles { get; set; } = true;
    public bool World { get; set; } = true;
    public DateTime? Since { get; set; }
}

public sealed class RemapReport
{
    public Dictionary<string, long> Changed { get; set; } = new();
    public Dictionary<int, long> PerId { get; set; } = new();
    public long FilesTouched { get; set; }
    public long RegionsTouched { get; set; }
    public long ChunksTouched { get; set; }
    public long FilesLeftOld { get; set; }
    public long SkippedCount { get; set; }
    public List<string> Skipped { get; set; } = new();
    public List<string> Errors { get; set; } = new();
    public bool Applied { get; set; }
    public string? TableMessage { get; set; }
    public long Total => Changed.Values.Sum();
}

public static class ItemRemapRunner
{
    static readonly int StorageHash = StorageData.StorageHash;

    public sealed class Progress { public int Done, Total; public string Phase = ""; }

    /// <summary>Walk players, vehicles / drones and every chunk. With <paramref name="write"/> the changed files are written (one backup entry); otherwise only counted.</summary>
    public static RemapReport Run(SaveCtx ctx, ItemIdPlan plan, RemapOptions opt, bool write, Progress prog)
    {
        var g = ctx.Game;          // the table as it is NOW – the data is parsed with it, so it must not change while we work
        // rewritten data is read back with the table it is meant for (an item that becomes a "mod" item changes how the game reads it)
        var gt = plan.Table != null ? g.WithItemTable(plan.Table.Select(e => (e.Id, e.Name))) : g;
        var rep = new RemapReport { Applied = write };
        var total = new ItemRemapper(plan.Map) { Cat = "" };
        IDisposable? batch = write ? ctx.BeginBatch("item-id-remap") : null;
        try
        {
            if (plan.Map.Count > 0)
            {
                if (opt.Players) { prog.Phase = "players"; Players(ctx, g, gt, plan, opt, write, total, rep); }
                if (opt.Vehicles) { prog.Phase = "vehicles and drones"; foreach (var f in new[] { "vehicles.dat", "drones.dat" }) VehicleFile(ctx, g, gt, plan, opt, write, f, total, rep); }
                if (opt.World) { prog.Phase = "world"; Regions(ctx, g, gt, plan, opt, write, total, rep, prog); }
            }
            rep.Changed = total.Changed; rep.PerId = total.PerId; rep.SkippedCount = total.SkippedCount; rep.Skipped = total.Skipped;
        }
        finally { batch?.Dispose(); }
        return rep;
    }

    static bool TooOld(SaveCtx ctx, string rel, RemapOptions opt, RemapReport rep)
    {
        if (opt.Since == null) return false;
        if (File.GetLastWriteTime(ctx.Abs(rel)) >= opt.Since.Value) return false;
        rep.FilesLeftOld++;
        return true;
    }

    // ───────── player files
    static void Players(SaveCtx ctx, GameData g, GameData gt, ItemIdPlan plan, RemapOptions opt, bool write, ItemRemapper total, RemapReport rep)
    {
        foreach (var f in ctx.ListFilesRel().Where(r => r.StartsWith("Player/", StringComparison.OrdinalIgnoreCase) && r.EndsWith(".ttp", StringComparison.OrdinalIgnoreCase) && r.IndexOf('/', 7) < 0).OrderBy(x => x))
        {
            if (TooOld(ctx, f, opt, rep)) continue;
            var rm = new ItemRemapper(plan.Map) { Cat = "players" };
            byte[]? output = null;
            try
            {
                var bytes = ctx.ReadAll(f);
                var pf = PlayerFile.Parse(bytes, g);
                if (!BinUtil.SameBytes(pf.Build(g), bytes)) { total.Skip(f + ": the file cannot be re-encoded identically – left unchanged"); continue; }
                bool ch = rm.Grid(pf.Inventory.Grid) | rm.Grid(pf.Bag.Grid) | rm.Grid(pf.Equipment.Grid) | rm.Stacks(pf.DragAndDrop) | rm.Item(pf.Ecd.HoldingItem);
                foreach (var q in pf.CraftQueue) ch |= rm.Recipe(q);
                total.Merge(rm);
                if (!ch) continue;
                rep.FilesTouched++;
                output = pf.Build(g);
                PlayerFile.Parse(output, gt);      // must read back
            }
            catch (Exception ex) when (ex is not SaveCtx.WriteGuardException) { total.Skip(f + ": " + ex.Message); output = null; }
            if (write && output != null) ctx.WriteFile(f, output, "item-id-remap");
        }
    }

    // ───────── vehicles.dat / drones.dat
    static void VehicleFile(SaveCtx ctx, GameData g, GameData gt, ItemIdPlan plan, RemapOptions opt, bool write, string rel, ItemRemapper total, RemapReport rep)
    {
        if (!File.Exists(ctx.Abs(rel)) || TooOld(ctx, rel, opt, rep)) return;
        bool vehicles = rel == "vehicles.dat";
        var rm = new ItemRemapper(plan.Map) { Cat = vehicles ? "vehicles" : "drones" };
        byte[]? output = null;
        try
        {
            var bytes = ctx.ReadAll(rel);
            var list = EntityListFile.Parse(bytes, g);
            if (list.TrailingBytes != 0 || !BinUtil.SameBytes(list.Build(g), bytes)) { total.Skip(rel + ": the file cannot be re-encoded identically – left unchanged"); return; }
            bool ch = false;
            foreach (var e in list.Entities)
            {
                ch |= rm.Ecd(e, g);
                if (e.EntityData.Length == 0) continue;
                if (vehicles)
                {
                    var vd = VehicleDataM.TryParse(e.EntityData, g, out var err);
                    if (vd == null || !BinUtil.SameBytes(vd.Write(), e.EntityData)) { rm.Skip($"{rel}: a vehicle's storage could not be decoded safely ({err ?? "re-encode differs"})"); continue; }
                    if (rm.Stack(vd.Item) | rm.Grid(vd.Bag)) { e.EntityData = vd.Write(); ch = true; }
                }
                else
                {
                    var dd = DroneDataM.TryParse(e.EntityData, g, out var err);
                    if (dd == null || !BinUtil.SameBytes(dd.Write(), e.EntityData)) { rm.Skip($"{rel}: a drone could not be decoded safely ({err ?? "re-encode differs"})"); continue; }
                    if (!dd.Parsed) rm.Skip($"{rel}: the cargo of a drone is not decoded – only its own item was checked");
                    if (rm.Item(dd.Item) | (dd.Parsed && (rm.Item(dd.SyncItem) | rm.Grid(dd.Bag)))) { e.EntityData = dd.Write(); ch = true; }
                }
            }
            total.Merge(rm);
            if (!ch) return;
            rep.FilesTouched++;
            output = list.Build(g);
            EntityListFile.Parse(output, gt);      // must read back
        }
        catch (Exception ex) when (ex is not SaveCtx.WriteGuardException) { total.Skip(rel + ": " + ex.Message); output = null; }
        if (write && output != null) ctx.WriteFile(rel, output, "item-id-remap");
    }

    // ───────── world
    static void Regions(SaveCtx ctx, GameData g, GameData gt, ItemIdPlan plan, RemapOptions opt, bool write, ItemRemapper total, RemapReport rep, Progress prog)
    {
        var dir = Path.Combine(ctx.Root, "Region");
        if (!Directory.Exists(dir)) return;
        var files = Directory.EnumerateFiles(dir, "r.*.7rg").Where(f => RegionIO.TryParseName(f, out _, out _)).OrderBy(f => f).ToList();
        prog.Total = files.Count; prog.Done = 0;
        var gate = new object();

        (byte[]? rebuilt, int chunks, ItemRemapper rm) Region(string file)
        {
            var rel = ctx.Rel(file);
            var rm = new ItemRemapper(plan.Map);
            RegionIO.TryParseName(file, out int rx, out int rz);
            if (opt.Since != null && File.GetLastWriteTime(file) < opt.Since.Value) { lock (gate) rep.FilesLeftOld++; return (null, 0, rm); }
            byte[] data;
            try { data = File.ReadAllBytes(file); } catch (IOException ex) { rm.Skip(rel + ": " + ex.Message); return (null, 0, rm); }
            var sc = RegionIO.Scan(data, rx, rz, false, false);
            bool hasBad = sc.Bad > 0 || sc.Issues.Any(i => i.Sev >= Sev.Error);
            var final = new List<(int, byte[], uint)>();
            int changedChunks = 0;
            foreach (var s in sc.Slots)
            {
                if (s.Blob == null || s.Status == "bad") continue;
                byte[] blob = s.Blob;
                try
                {
                    var d = ChunkDoc.Parse(blob, g);
                    if (!d.TailParsed) rm.Skip($"{rel}: chunk ({d.X},{d.Z}) contains tile entities SaveDoctor cannot split – its items were not checked");
                    else if (Chunk(d, rm, plan, g, gt))
                    {
                        var nb = d.Encode();
                        var chk = ChunkCodec.Inspect(nb, false);
                        if (!chk.Ok) throw new InvalidOperationException($"rewritten chunk ({d.X},{d.Z}) failed validation: {chk.Error}");
                        blob = nb; changedChunks++;
                    }
                }
                catch (Exception ex) { rm.Skip($"{rel}: chunk {s.ChunkX},{s.ChunkZ}: {ex.Message}"); blob = s.Blob; }
                final.Add((s.Index, blob, s.Timestamp));
            }
            if (changedChunks == 0) return (null, 0, rm);
            if (hasBad) { rm.Skip($"{rel}: contains damaged chunks – repair or rebuild it first; {changedChunks} chunk(s) with affected items were NOT changed"); return (null, 0, rm); }
            var rebuilt = RegionIO.Build(final);
            var verify = RegionIO.Scan(rebuilt, rx, rz, false, false);
            if (verify.Bad > 0) { rm.Skip($"{rel}: the rebuilt region failed its internal check – left unchanged"); return (null, 0, rm); }
            return (rebuilt, changedChunks, rm);
        }

        void Done(string file, (byte[]? rebuilt, int chunks, ItemRemapper rm) r)
        {
            lock (gate)
            {
                total.Merge(r.rm);
                if (r.chunks > 0) { rep.RegionsTouched++; rep.ChunksTouched += r.chunks; }
                prog.Done++;
            }
            if (write && r.rebuilt != null)
            {
                var rel = ctx.Rel(file);
                ctx.WriteFile(rel, r.rebuilt, "item-id-remap");
                RegionHandler.Invalidate(ctx, rel);
            }
        }

        if (write)
        {
            foreach (var f in files) Done(f, Region(f));       // sequential: one region in memory at a time, ordered backups
        }
        else
        {
            Parallel.ForEach(files, new ParallelOptions { MaxDegreeOfParallelism = Math.Max(1, Environment.ProcessorCount / 2) }, f => Done(f, Region(f)));
        }
    }

    /// <summary>Remaps everything item-like inside one chunk. Returns true when something was (or, for a read-only pass, would be) changed.</summary>
    static bool Chunk(ChunkDoc d, ItemRemapper rm, ItemIdPlan plan, GameData g, GameData gt)
    {
        bool any = false;
        foreach (var te in d.Tes)
        {
            bool c = false;
            if (te.Legacy != null) c = rm.Legacy(te.Legacy);
            else if (te.Type is 3 or 7 or 8 or 12) rm.Skip($"chunk ({d.X},{d.Z}): a {LegacyTe.TypeName(te.Type).ToLowerInvariant()} is stored in an older item format and was not checked");
            else if (te.Composite)
            {
                foreach (var f in te.Feats!.Where(f => f.Hash == StorageHash))
                {
                    var sd = StorageData.TryRead(f.Payload, g);
                    if (sd == null || !BinUtil.SameBytes(sd.Write(), f.Payload)) { rm.Skip($"chunk ({d.X},{d.Z}): a container has an unknown layout and was not checked"); continue; }
                    rm.Cat = "containers";
                    if (rm.Grid(sd.Grid))
                    {
                        var np = sd.Write();
                        if (StorageData.TryRead(np, gt) == null) { rm.Skip($"chunk ({d.X},{d.Z}): a rewritten container did not read back – left unchanged"); continue; }
                        f.Payload = np; c = true;
                    }
                }
            }
            if (c) { te.Dirty = true; any = true; }
        }
        foreach (var rec in d.EntRecs)
        {
            rm.Cat = "entities";
            if (rec.Editable) { if (EntityTools.RemapItems(rec, rm, g)) any = true; }
            else
            {
                var probe = new ItemRemapper(plan.Map, false) { Cat = "entities" };
                if (EntityTools.RemapItems(rec, probe, g)) rm.Skip($"chunk ({d.X},{d.Z}): {g.EntityClassName(rec.E.EntityClass)} holds affected items but is stored in a layout SaveDoctor cannot reproduce");
            }
        }
        return any;
    }
}
