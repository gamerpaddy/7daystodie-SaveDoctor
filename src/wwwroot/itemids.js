'use strict';
/* World tools → Item IDs: compare the id tables (*.nim) with a backup, and repair swapped / overwritten item ids in the table AND in every stored item. */
(function () {
  const { fmtN } = WT;
  const when = t => { const d = new Date(t); return isNaN(d) || d.getFullYear() < 2000 ? '?' : d.toLocaleString(); };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const CAT = { players: 'players (toolbelt, backpack, equipment, crafting queue)', vehicles: 'vehicles (cargo, installed item)', drones: 'drones', containers: 'storage containers', vending: 'vending machines / trader stock', workstations: 'workstations, forges, collectors', entities: 'dropped items, loot bags, backpacks, trader NPCs' };

  const st = { ref: '', refs: [], mode: 'restore', a: '', b: '', since: '', writeTable: true, convertData: true, players: true, vehicles: true, world: true, snapshot: true };
  let repairBox = null;

  WT.register('itemids', '🔀 Item IDs', async el => {
    el.append(h('div', { class: 'card muted' },
      Tn('The game stores every item as a number; {0} says which name belongs to which number. When a mod is added and the table is rewritten with different numbers, items in inventories, chests and vehicles silently turn into other items (two items "swap"). ', h('span', { class: 'mono' }, 'itemmappings.nim')),
      'Compare the table with an older copy to see exactly what moved, then repair it: the table is put right and every stored item is converted by name. Stop the game first – and keep the automatic backup / snapshot.'));
    const refs = await api('/api/items/references?' + qs({ rel: 'itemmappings.nim' }));
    st.refs = refs.items;
    if (!st.ref || !st.refs.some(r => r.id === st.ref)) st.ref = st.refs.length ? st.refs[0].id : '';
    const out = h('div', {});
    repairBox = h('div', {});
    el.append(h('h2', {}, '1 · What changed?'), compareForm(out), out, h('h2', {}, '2 · Repair'), repairBox);
    drawRepair();
  }, 55);

  // ───────── reference picker
  function refSelect(onchange) {
    const s = h('select', { style: 'max-width:100%', onchange: e => { st.ref = e.target.value; onchange && onchange(); } },
      st.refs.length ? st.refs.map(r => h('option', { value: r.id, selected: r.id === st.ref }, `${when(r.time)} · ${r.label}`)) : h('option', { value: '' }, 'no backup contains this table yet'));
    return s;
  }

  // ───────── comparison
  function compareForm(out) {
    const which = h('select', {}, [['itemmappings.nim', 'item ids (itemmappings.nim)'], ['blockmappings.nim', 'block ids (blockmappings.nim)']].map(([v, l]) => h('option', { value: v }, l)));
    const sel = refSelect();
    const file = h('input', { type: 'text', placeholder: 'or the full path of any *.nim file, e.g. a copy from before the mod was added', style: 'width:min(520px,100%)' });
    which.onchange = () => guarded(async () => {
      const r = await api('/api/items/references?' + qs({ rel: which.value }));
      st.refs = r.items; st.ref = st.refs.length ? st.refs[0].id : '';
      sel.replaceChildren(...(st.refs.length ? st.refs.map(x => h('option', { value: x.id }, `${when(x.time)} · ${x.label}`)) : [h('option', { value: '' }, 'no backup contains this table yet')]));
    });
    return h('div', { class: 'card' },
      h('div', { class: 'row' }, 'Table:', which, 'compare with:', sel),
      h('div', { class: 'row', style: 'margin-top:6px' }, file),
      h('div', { class: 'row', style: 'margin-top:8px' },
        h('button', { class: 'primary', onclick: () => guarded(() => compare(out, which.value, file.value.trim() ? 'file:' + file.value.trim() : sel.value)) }, 'Compare'),
        h('span', { class: 'muted' }, 'Backups come from SaveDoctor (every write is backed up) and from snapshots; the game\'s own .bak is listed when it exists.')));
  }

  async function compare(out, rel, ref) {
    if (!ref) throw new Error('Pick a backup (or a file) to compare with.');
    out.replaceChildren(h('div', { class: 'muted' }, 'Comparing…'));
    const r = await api('/api/items/compare?' + qs({ rel, ref }));
    const nothing = !r.moved.length && !r.added.length && !r.removed.length;
    out.replaceChildren();
    out.append(h('div', { class: 'cards' },
      h('div', { class: 'stat' }, h('b', {}, fmtN(r.countThen)), h('span', {}, 'entries then')),
      h('div', { class: 'stat' }, h('b', {}, fmtN(r.countNow)), h('span', {}, 'entries now')),
      h('div', { class: 'stat' }, h('b', { class: r.moved.length ? 'err' : 'ok' }, fmtN(r.moved.length)), h('span', {}, 'names with a different id')),
      h('div', { class: 'stat' }, h('b', {}, fmtN(r.added.length)), h('span', {}, 'new names')),
      h('div', { class: 'stat' }, h('b', {}, fmtN(r.removed.length)), h('span', {}, 'names gone'))));
    if (nothing) { out.append(h('div', { class: 'card' }, h('b', { class: 'ok' }, 'The tables are identical in every name and id.'))); return; }
    if (r.swaps.length) out.append(h('div', { class: 'card', style: 'border-color:var(--err,#c44)' }, h('b', { class: 'err' }, r.swaps.length + ' pair(s) of names exchanged their ids: '), r.swaps.slice(0, 30).map(p => h('div', { class: 'mono' }, p[0] + '  ⇄  ' + p[1])), r.swaps.length > 30 ? '…' : ''));
    const takeover = r.added.filter(a => a.other);
    if (takeover.length) out.append(h('div', { class: 'card' }, h('b', { class: 'warn' }, takeover.length + ' new name(s) sit on an id that used to belong to another item: '), takeover.slice(0, 20).map(a => h('div', { class: 'mono' }, `${a.name} took id ${a.id} (was ${a.other})`)), takeover.length > 20 ? '…' : ''));
    if (r.moved.length) out.append(h('h3', {}, 'Same name, different id'), h('table', {}, h('tr', {}, ['Name', 'Id then', 'Id now', 'The old id is now used by'].map(x => h('th', {}, x))),
      r.moved.slice(0, 400).map(m => h('tr', {}, h('td', { class: 'mono' }, m.name), h('td', {}, m.then), h('td', {}, m.now), h('td', { class: 'mono' }, m.takenBy || h('span', { class: 'muted' }, 'nobody'))))), r.moved.length > 400 ? h('div', { class: 'muted' }, `… and ${r.moved.length - 400} more`) : null);
    if (r.added.length) out.append(h('details', {}, h('summary', {}, r.added.length + ' new name(s)'), h('table', {}, r.added.slice(0, 300).map(a => h('tr', {}, h('td', { class: 'mono' }, a.name), h('td', {}, a.id), h('td', { class: 'muted' }, a.other ? 'replaced ' + a.other : ''))))));
    if (r.removed.length) out.append(h('details', {}, h('summary', {}, r.removed.length + ' name(s) that only existed then'), h('table', {}, r.removed.slice(0, 300).map(a => h('tr', {}, h('td', { class: 'mono' }, a.name), h('td', {}, a.id), h('td', { class: 'muted' }, a.other ? 'id now used by ' + a.other : ''))))));
    if (rel === 'itemmappings.nim') out.append(h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'primary', onclick: () => { st.mode = 'restore'; st.ref = ref; st.writeTable = true; if (ref.startsWith('file:')) st.refs = [{ id: ref, label: ref.slice(5), time: Date.now() }, ...st.refs.filter(x => x.id !== ref)]; drawRepair(); repairBox.scrollIntoView(); } }, 'Repair using this table…')));
    out.scrollIntoView();
  }

  // ───────── repair form
  function drawRepair() {
    const box = repairBox; box.replaceChildren();
    const modes = [
      ['restore', 'The OLD table is right', 'Put the old table back (names that only the new table has keep working) and convert every stored item from the current numbers to the old ones. Use this when the game has been running with the wrong table.'],
      ['convert', 'The CURRENT table is right', 'Leave the table alone and convert stored items that were written with the old table to the current numbers. Use this when you already fixed the table by hand.'],
      ['swap', 'Swap two items by hand', 'Exchange the ids of two items (type a name or an id such as 65537) in the table and in every stored item – no backup needed.'],
    ];
    box.append(h('div', { class: 'card' }, modes.map(([id, label, desc]) => h('label', { style: 'display:flex;gap:8px;align-items:flex-start;margin:6px 0;cursor:pointer' },
      h('input', { type: 'radio', name: 'itemmode', checked: st.mode === id, onchange: () => { st.mode = id; if (id === 'convert') st.writeTable = false; else st.writeTable = true; drawRepair(); } }), h('span', {}, h('b', {}, label), h('div', { class: 'muted' }, desc))))));
    const opts = h('div', { class: 'card' });
    if (st.mode !== 'swap') opts.append(h('div', { class: 'row' }, 'Old table from:', refSelect(), h('span', { class: 'muted' }, st.mode === 'restore' ? '(the backup from BEFORE the table went wrong)' : '(the table the stored items were written with)')));
    else {
      const dl = h('datalist', { id: 'itemnames' });
      api('/api/items/names').then(l => dl.append(...l.map(x => h('option', { value: x[0], label: x[0] + ' (' + x[1] + ')' }))));
      opts.append(dl, h('div', { class: 'row' }, 'Swap', h('input', { type: 'text', list: 'itemnames', value: st.a, placeholder: 'item name or id', style: 'width:220px', onchange: e => st.a = e.target.value }), 'with', h('input', { type: 'text', list: 'itemnames', value: st.b, placeholder: 'item name or id', style: 'width:220px', onchange: e => st.b = e.target.value })));
    }
    const chk = (key, label, dis) => h('label', { style: 'display:flex;gap:6px;align-items:center' }, h('input', { type: 'checkbox', checked: st[key], disabled: dis, onchange: e => st[key] = e.target.checked }), label);
    opts.append(h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap' }, st.mode === 'convert' ? null : chk('writeTable', 'rewrite itemmappings.nim'), chk('convertData', 'convert stored items'), '→',
      chk('players', 'players'), chk('vehicles', 'vehicles & drones'), chk('world', 'world (containers, vending machines, workstations, loot, dropped items)')));
    opts.append(h('div', { class: 'row', style: 'margin-top:8px' }, 'Only touch files written after (optional):', h('input', { type: 'datetime-local', value: st.since, onchange: e => st.since = e.target.value }),
      h('span', { class: 'muted' }, 'Player files, vehicles.dat, drones.dat and region files older than this are left alone. Regions are judged by their file time, so this is a rough filter.')));
    box.append(opts);
    const result = h('div', { id: 'itemresult' });
    box.append(h('div', { class: 'row' },
      h('button', { class: 'primary', onclick: () => guarded(() => run(result, false)) }, 'Preview (changes nothing)'),
      h('button', { class: 'danger', onclick: () => guarded(() => run(result, true)) }, 'Repair now'),
      h('label', { style: 'display:flex;gap:6px;align-items:center' }, h('input', { type: 'checkbox', checked: st.snapshot, onchange: e => st.snapshot = e.target.checked }), 'zip the whole save first')), result);
  }

  const payload = apply => ({ mode: st.mode, ref: st.ref, a: st.a, b: st.b, apply, writeTable: st.mode !== 'convert' && st.writeTable, convertData: st.convertData, players: st.players, vehicles: st.vehicles, world: st.world, since: st.since || null });

  async function run(result, apply) {
    try { await run2(result, apply); } catch (e) { result.replaceChildren(h('div', { class: 'err' }, e.message || String(e))); throw e; }
  }

  async function run2(result, apply) {
    if (st.mode !== 'swap' && !st.ref) throw new Error('Pick the old table first.');
    if (st.mode === 'swap' && (!st.a || !st.b)) throw new Error('Enter the two items (name or id).');
    if (apply && !WT.needWrite()) return;
    result.replaceChildren(h('div', { class: 'muted' }, 'Working out the plan…'));
    const plan = await api('/api/items/plan', { body: payload(false) });
    if (apply) {
      const msg = `${plan.moves.length} item name(s) get a different id` + (plan.writesTable && st.writeTable ? `; itemmappings.nim is rewritten (${plan.tableEntries} entries)` : '') + (st.convertData ? '; stored items in the selected parts of the save are converted.' : '.') + '\n\nEvery file is backed up first. Make sure the game / server is stopped.' + (st.snapshot ? '\nA full snapshot is created before anything is changed.' : '');
      if (!(await confirmBox('Repair the item ids?', msg, 'Repair', true))) { result.replaceChildren(); return; }
      if (st.snapshot) { result.replaceChildren(h('div', { class: 'muted' }, 'Creating a snapshot…')); const s = await api('/api/snapshot', { body: {} }); toast('Snapshot created (' + s.files + ' files).'); }
    }
    await api('/api/items/run', { body: payload(apply) });
    for (;;) {
      await sleep(600);
      if (!result.isConnected) return;
      const s = await api('/api/items/status');
      if (s.error) throw new Error(s.error);
      if (!s.done) { result.replaceChildren(h('div', { class: 'muted' }, (apply ? 'Repairing' : 'Scanning') + ' – ' + (s.phase || 'starting') + (s.total ? ` ${s.progress}/${s.total} region files` : '') + '…')); continue; }
      show(result, plan, s, apply);
      if (apply) { toast('Item ids repaired.'); try { await loadFiles(); } catch { } }
      return;
    }
  }

  function show(result, plan, s, apply) {
    const r = s.report; result.replaceChildren();
    result.append(h('h3', {}, apply ? 'Done' : 'Preview'));
    if (r.tableMessage) result.append(h('div', { class: 'card' }, r.tableMessage));
    result.append(h('div', { class: 'cards' },
      h('div', { class: 'stat' }, h('b', {}, fmtN(plan.moves.length)), h('span', {}, 'names change id')),
      h('div', { class: 'stat' }, h('b', { class: r.total ? 'warn' : '' }, fmtN(r.total)), h('span', {}, apply ? 'item values rewritten' : 'item values would be rewritten')),
      h('div', { class: 'stat' }, h('b', {}, fmtN(r.filesTouched + r.regionsTouched)), h('span', {}, `files (${fmtN(r.chunksTouched)} chunks)`)),
      r.skippedCount ? h('div', { class: 'stat' }, h('b', { class: 'err' }, fmtN(r.skippedCount)), h('span', {}, 'places left unchanged')) : null));
    if (r.changed.length) result.append(h('table', {}, h('tr', {}, h('th', {}, 'Where'), h('th', {}, 'Item values')), r.changed.map(c => h('tr', {}, h('td', {}, CAT[c.what] || c.what), h('td', {}, fmtN(c.count))))));
    if (plan.moves.length) {
      const cnt = new Map(r.perItem.map(p => [p.from, p.count]));
      result.append(h('details', { open: true }, h('summary', {}, 'Items that get a new id'), h('table', {}, h('tr', {}, ['Item', 'Id now', '→ new id', 'Stored items found'].map(x => h('th', {}, x))),
        plan.moves.slice(0, 300).map(m => h('tr', {}, h('td', { class: 'mono' }, m.name, m.note ? h('div', { class: 'muted', style: 'font-size:11px' }, m.note) : null), h('td', {}, m.from), h('td', {}, m.to), h('td', {}, fmtN(cnt.get(m.from) || 0))))),
        plan.moves.length > 300 ? h('div', { class: 'muted' }, `… and ${plan.moves.length - 300} more`) : null));
    }
    if (!r.total && plan.mapSize) result.append(h('div', { class: 'card muted' }, 'No stored item uses a changed id (in the selected parts of the save).' + (r.filesLeftOld ? ` ${r.filesLeftOld} file(s) were skipped as older than the cutoff.` : '')));
    if (!plan.mapSize) result.append(h('div', { class: 'card muted' }, 'Nothing to convert – the tables agree on every name.' + (plan.writesTable ? ' (The table itself may still change: removed names are put back.)' : '')));
    if (r.filesLeftOld) result.append(h('div', { class: 'muted' }, `${r.filesLeftOld} file(s) older than the cutoff were left alone.`));
    if (plan.notes.length) result.append(h('details', {}, h('summary', {}, plan.notes.length + ' note(s) about the table'), plan.notes.map(n => h('div', { class: 'muted' }, n))));
    if (r.skipped.length) result.append(h('details', { open: true }, h('summary', { class: 'warn' }, r.skippedCount + ' place(s) were NOT converted (shown: ' + r.skipped.length + ')'), r.skipped.map(n => h('div', { class: 'muted mono', style: 'font-size:12px' }, n)),
      h('div', { class: 'muted' }, 'These contain data SaveDoctor cannot re-encode byte for byte, so it leaves them alone rather than risk damaging them.')));
    if (!apply && r.total) result.append(h('div', { class: 'muted', style: 'margin-top:6px' }, 'Nothing was written. Press "Repair now" to apply.'));
  }
})();
