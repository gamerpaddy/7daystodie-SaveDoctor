'use strict';
/* ───────────────────────── localisation ─────────────────────────
   The UI is written in English; every visible string passes through T() (h() does it for text
   nodes and title/placeholder attributes automatically). Other languages are dictionaries keyed by
   the English text (see i18n.de.*.js). Keys may contain {0} {1} … placeholders:
     T('Delete {0}?', name)        explicit template + arguments
     "Quests (5)"                  numbers inside a finished string are lifted into {0} {1} … and
                                   looked up as "Quests ({0})"
     "Foo bar baz (backup)"        any key with placeholders also works as a pattern against finished
                                   strings (used for the messages the server sends)
   Anything without a translation is shown in English. */
const I18N = (() => {
  const LANGS = [['en', 'English', 'en-US'], ['de', 'Deutsch', 'de-DE']];
  const dicts = {};            // lang -> Map(exact key -> value)
  const pats = {};             // lang -> [{re, tmpl}]
  const cache = new Map();
  const missing = new Set();
  let lang = 'en';
  try { const s = localStorage.getItem('sd.lang'); if (s && LANGS.some(l => l[0] === s)) lang = s; } catch { }
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const NUM = /-?\d+(?:,\d{3})*(?:\.\d+)?/g;
  const fill = (tmpl, args) => tmpl.replace(/\{(\d+)\}/g, (m, i) => (i < args.length && args[i] != null) ? args[i] : m);

  function add(l, entries) {
    const d = dicts[l] || (dicts[l] = new Map()), p = pats[l] || (pats[l] = []);
    for (const [k, v] of Object.entries(entries)) {
      d.set(k, v);
      if (/\{\d+\}/.test(k)) {
        // longest literal text first so specific patterns win over generic ones
        const parts = k.split(/\{\d+\}/);
        p.push({ re: new RegExp('^' + parts.map(esc).join('(.+?)') + '$', 's'), tmpl: v, lit: parts.join('').length, order: [...k.matchAll(/\{(\d+)\}/g)].map(m => +m[1]) });
      }
    }
    // The UI sometimes puts the pieces of one sentence into separate DOM nodes ('Vehicle item: ', <b>name</b>).
    // Register every literal piece of a template as an entry of its own so those fragments translate too.
    for (const [k, v] of Object.entries(entries)) {
      const kp = k.split(/\{\d+\}/), vp = v.split(/\{\d+\}/);
      if (kp.length < 2 || kp.length !== vp.length) continue;
      const ko = [...k.matchAll(/\{(\d+)\}/g)].map(m => +m[1]), vo = [...v.matchAll(/\{(\d+)\}/g)].map(m => +m[1]);
      if (ko.join() !== vo.join()) continue;
      kp.forEach((piece, i) => {
        const a = piece.trim(), b = vp[i].trim();
        if (a.length >= 3 && b.length >= 2 && /[A-Za-z]{2}/.test(a) && !d.has(a)) d.set(a, b);
      });
    }
    p.sort((a, b) => b.lit - a.lit);
    cache.clear();
  }

  /** dictionary as text: one "English ⇒ translation" per line; lines starting with // are comments; a backslash-n stands for a line break */
  function addText(l, text) {
    const e = {};
    for (const raw of text.split('\n')) {
      const line = raw.trim(); if (!line || line.startsWith('//')) continue;
      const i = line.indexOf(' ⇒ '); if (i < 0) { console.warn('i18n: bad line', line); continue; }
      e[line.slice(0, i).trim().replace(/\\n/g, '\n')] = line.slice(i + 3).trim().replace(/\\n/g, '\n');
    }
    add(l, e);
  }

  function lookup(core) {
    const d = dicts[lang]; if (!d) return null;
    let v = d.get(core); if (v !== undefined) return v;
    const nums = [];
    const norm = core.replace(NUM, m => { nums.push(m); return '{' + (nums.length - 1) + '}'; });
    if (nums.length) { v = d.get(norm); if (v !== undefined) return fill(v, nums); }
    if (core.length > 12 && core.length < 600 && core.includes(' ')) {
      for (const p of pats[lang]) {
        const m = p.re.exec(core); if (!m) continue;
        const caps = []; p.order.forEach((idx, i) => caps[idx] = m[i + 1]);
        return fill(p.tmpl, caps);
      }
    }
    return null;
  }

  /** translate a finished string (no-op in English or when there is no translation) */
  function tr(s) {
    if (lang === 'en' || typeof s !== 'string' || s.length < 2) return s;
    let r = cache.get(s); if (r !== undefined) return r;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    let v = core ? lookup(core) : null;
    if (v == null && core.includes('\n')) {      // multi-line text: translate line by line
      const lines = core.split('\n'); let any = false;
      const out = lines.map(ln => { const x = ln.trim() ? lookup(ln.trim()) : null; if (x != null) any = true; return x != null ? ln.match(/^\s*/)[0] + x : ln; });
      if (any) v = out.join('\n');
    }
    if (v == null && core.includes('. ')) {      // several sentences glued together: translate sentence by sentence
      const parts = core.split(/(?<=[.!?])\s+/); let any = false;
      const out = parts.map(p => { const x = lookup(p); if (x != null) any = true; return x != null ? x : p; });
      if (any) v = out.join(' ');
    }
    r = v == null ? s : lead + v + trail;
    if (v == null && /^[A-Za-z(+←✓⚠●⬇⬆][^/\\]* [^/\\]*[a-z]/.test(core) && core.length < 400) missing.add(core);   // dev aid: I18N.missing lists UI texts without a translation
    if (cache.size > 6000) cache.clear();
    cache.set(s, r); return r;
  }
  /** T('text {0}', arg…) – template form */
  function T(en, ...args) {
    if (typeof en !== 'string') return en;
    if (!args.length) return tr(en);
    const d = dicts[lang];
    const v = lang !== 'en' && d ? d.get(en) : undefined;
    if (v === undefined && lang !== 'en') missing.add(en);
    return fill(v !== undefined ? v : en, args);
  }

  /** Tn('text with {0} a node', node…) – like T, but the arguments are DOM nodes; returns an array of text and nodes for h() */
  function Tn(en, ...nodes) {
    const d = dicts[lang];
    let t = lang !== 'en' && d ? d.get(en) : undefined;
    if (t === undefined) { t = en; if (lang !== 'en') missing.add(en); }
    return t.split(/(\{\d+\})/).map(part => { const m = /^\{(\d+)\}$/.exec(part); return m ? nodes[+m[1]] : part; }).filter(x => x !== '');
  }

  const locale = () => (LANGS.find(l => l[0] === lang) || LANGS[0])[2];
  // numbers follow the selected language unless a locale is passed explicitly
  const origNum = Number.prototype.toLocaleString;
  Number.prototype.toLocaleString = function (l, o) { return origNum.call(this, l || locale(), o); };

  // text set through textContent / title / prompt() is translated too, so dynamic status lines need no call-site changes
  const tcDesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
  Object.defineProperty(Node.prototype, 'textContent', { ...tcDesc, set(v) { tcDesc.set.call(this, typeof v === 'string' ? tr(v) : v); } });
  const ttDesc = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'title');
  Object.defineProperty(HTMLElement.prototype, 'title', { ...ttDesc, set(v) { ttDesc.set.call(this, typeof v === 'string' ? tr(v) : v); } });
  const origPrompt = window.prompt.bind(window);
  window.prompt = (m, d) => origPrompt(tr(m), d);

  /** translate the static markup: data-i18n (text), data-i18n-title / -placeholder (attributes) */
  function applyStatic(root = document) {
    for (const el of root.querySelectorAll('[data-i18n]')) { if (!el.dataset.en) el.dataset.en = el.textContent; tcDesc.set.call(el, tr(el.dataset.en)); }
    for (const a of ['title', 'placeholder'])
      for (const el of root.querySelectorAll('[data-i18n-' + a + ']')) el.setAttribute(a, tr(el.getAttribute('data-i18n-' + a)));
    document.documentElement.lang = lang;
  }
  const listeners = [];
  function setLang(l) {
    if (!LANGS.some(x => x[0] === l)) return;
    lang = l; cache.clear();
    try { localStorage.setItem('sd.lang', l); } catch { }
    applyStatic(); listeners.forEach(f => f(l));
  }
  return { LANGS, add, addText, tr, T, Tn, missing, applyStatic, setLang, onChange: f => listeners.push(f), get lang() { return lang; }, get locale() { return locale(); } };
})();
const T = I18N.T, Tn = I18N.Tn;
