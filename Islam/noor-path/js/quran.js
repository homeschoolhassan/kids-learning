// The whole Quran: a shelf of surahs, and a page to read them on. Tapping a word never hides the ayah: the word lights up
// where it stands, and its letters open in the panel below.
import { el, glyph, nameOf } from './games.js';
import { h, ICON, HILAL, stopAll, toast, unitPills } from './ui.js';
import * as audio from './audio.js';
import * as store from './store.js';
import { analyse } from './arabic.js';
import { startRec, stopRec, canRecord, toArabicNum } from './reader.js';
import { unitById, isLit } from './path.js';
import { text } from './voice.js';
import { say } from './sound.js';

const PAGES = 604, BISMILLAH = [1, 1];
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const pic = (icon, label, onclick, cls = '') => el('button', { class: 'qb ' + cls, type: 'button', 'aria-label': label, title: label, html: icon, onclick });
const I = {
  prev: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>', next: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  again: '<svg viewBox="0 0 24 24"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/></svg>',
  look: '<svg viewBox="0 0 24 24"><path d="M4 18L9 5l5 13M6 14h6M15 18l3-8 3 8M16 15.500h4"/></svg>',
  done: '<svg viewBox="0 0 24 24"><path d="M4 12l5 6L20 6"/></svg>'
};
// Quran.com's tajweed codes: what to do, in a few words, and the step that teaches it.
const RULE = {
  g: ['Hum for 2 counts', 'n1'], ik: ['Hidden Noon: hum', 'n6'], iks: ['Meem before Baa: hum', 'n7'], ig: ['Noon melts, with a hum', 'n3'], iw: ['Noon melts, no hum', 'n4'],
  is: ['Meem melts: hum', 'n7'], iql: ['Noon turns to Meem: hum', 'n5'], q: ['Bounce', 'q2'], l: ['Quiet Laam', 'q1'], m2: ['Stretch 2 counts', 'm1'],
  mo: ['Stretch 4 or 5 counts', 'm2'], mp: ['Stretch 2, 4 or 6 when you stop', 'm4'], mn: ['Stretch 6 counts', 'm3'], w: ['Joining Alif: quiet inside a sentence', 's6'], s: ['Quiet letter', 's6']
};
const readIn = (c, done = store.state().readDone) => Object.keys(done).reduce((n, k) => n + k.startsWith(c + ':'), 0);

export async function quranScreen(view, arg) {
  const idx = await audio.getIndex(), st = store.state(), q = st.quran ||= {};
  q.size ||= 1; q.c ||= 1; q.v ||= 1;
  if (arg?.startsWith('p')) return pageScreen(view, idx, clamp(+arg.slice(1) || 1, 1, PAGES));
  if (arg) { const [c, v] = arg.split('.').map(Number); if (c >= 1 && c <= 114) return reader(view, idx, c, clamp(v || 1, 1, idx.surahs[c - 1].n)); }
  shelf(view, idx);
}
const go = hash => { location.hash = '#quran' + hash; };

// ---------- the shelf ----------
function shelf(view, idx) {
  const st = store.state(), q = st.quran, s = idx.surahs[q.c - 1], done = st.readDone, count = {};
  for (const k in done) { const c = k.split(':')[0]; count[c] = (count[c] || 0) + 1; }
  view.innerHTML = '';
  view.append(el('button', { class: 'hero qhero', type: 'button', onclick: () => go(`/${q.c}.${q.v}`) },
    el('span', { class: 'moon', html: HILAL }), el('span', { class: 'hero-t' }, el('b', { text: q.open ? 'Keep reading' : 'Read the Quran' }), el('span', { text: `${s.en}, ayah ${q.v}` })), el('span', { class: 'ar hero-ar', text: s.ar }),
    el('span', { class: 'cta big', html: ICON.play + `<span>${q.open ? 'Go on' : 'Open'}</span>` })));
  const box = el('input', { class: 'qfind', type: 'search', placeholder: 'Find a surah: name or number', 'aria-label': 'Find a surah', oninput: () => draw() });
  const juz = el('select', { 'aria-label': 'Go to a juz', onchange: async e => { const j = +e.target.value; if (j) { const [c, v] = idx.juz[j - 1]; go(`/${c}.${v}`); } } }, el('option', { value: '', text: 'Juz' }), ...idx.juz.map((_, i) => el('option', { value: i + 1, text: 'Juz ' + (i + 1) })));
  const sort = el('button', { class: 'pillb', type: 'button', onclick: () => { q.order = q.order === 'mushaf' ? 'short' : 'mushaf'; store.save(); draw(); } });
  const grid = el('div', { class: 'shelf' });
  view.append(el('div', { class: 'qtools' }, box, juz, sort), grid);
  function draw() {
    const w = box.value.trim().toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]/g, ''), plain = x => x.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]/g, '');
    let list = idx.surahs.filter(x => !w || (/^\d+$/.test(w) ? String(x.c) === w : plain(x.en).includes(w) || x.ar.includes(w)));
    if (q.order !== 'mushaf') list = [idx.surahs[0], ...idx.surahs.slice(1).reverse()].filter(x => list.includes(x));
    sort.textContent = q.order === 'mushaf' ? 'Order: 1 to 114' : 'Order: short first';
    grid.replaceChildren(...list.map(x => { const n = Math.min(x.n, count[x.c] || 0); return el('button', { class: 'book' + (n === x.n ? ' whole' : ''), type: 'button', 'data-c': x.c, onclick: () => go(`/${x.c}.${x.c === q.c ? q.v : 1}`) },
      el('span', { class: 'num', text: x.c }), el('span', { class: 'bt' }, el('b', { text: x.en }), el('small', { text: n ? `${n} of ${x.n} ayat read` : `${x.n} ayat` })), el('span', { class: 'ar', text: x.ar }),
      el('i', { class: 'bar', style: { '--w': n / x.n } })); }));
    if (!list.length) grid.append(el('p', { text: 'No surah has that name.' }));
  }
  draw();
}

// ---------- words with their letters and colours ----------
function wordSpan(w, k) {
  const codes = []; for (const g of w.j || [w.t]) { const [t, c] = Array.isArray(g) ? g : [g, '']; for (const ch of t) codes.push([ch, c]); }
  const same = codes.map(x => x[0]).join('') === w.t, units = analyse(w.t); let p = 0;
  const spans = units.map(u => { const n = [...u.s].length, c = same ? codes.slice(p, p + n).map(x => x[1]).find(Boolean) || '' : ''; p += n; return el('span', { class: 'u' + (c ? ' t-' + c : ''), 'data-r': c || null, text: u.s }); });
  return Object.assign(el('span', { class: 'wd', 'data-k': k, role: 'button', tabindex: 0 }, ...spans), { units, spans, t: w.t });
}

// ---------- the panel ----------
// One panel for both pages. page: { idx, find(c, v) -> the ayah's words on the screen, next(c, v, step) -> [c, v] or null, show(c, v), root }
function panel(page) {
  const st = store.state(), q = st.quran;
  let c = 0, v = 0, playing = false, turn = 0, word = 0, rec = false, gone = false, url = '', t0 = 0;
  const mine = new Audio(), root = page.root;
  const ws = () => page.find(c, v);
  const clear = () => root.querySelectorAll('.wd.now,.u.lit,.reading').forEach(e => e.classList.remove('now', 'letters', 'lit', 'reading'));
  const light = (words, first = 1) => (w, l) => {
    root.querySelectorAll('.wd.now,.u.lit').forEach(e => e.classList.remove('now', 'letters', 'lit'));
    if (w < 1) return;
    const x = words.find(x => +x.dataset.k === w); if (!x) return;
    x.classList.add('now'); x.classList.toggle('letters', l >= 0); x.spans.forEach((s, i) => s.classList.toggle('lit', i <= l)); page.follow?.(x);
  };
  const quiet = () => { turn++; playing = false; stopAll(); mine.pause(); clear(); paint(); };

  const where = el('div', { class: 'where', 'aria-live': 'polite' }), letters = el('div', { class: 'letters2', hidden: true });
  const play = pic(ICON.play, 'Listen', () => playing ? quiet() : start(), 'main');
  const back = pic(I.prev, 'Ayah before', () => step(-1)), on = pic(I.next, 'Next ayah', () => step(1));
  const slow = pic('🐢', 'Slower', () => { q.slow = !q.slow; store.save(); paint(); if (playing) start(); }, 'tog'), loop = pic(I.again, 'Say it again and again', () => { q.loop = !q.loop; store.save(); paint(); }, 'tog');
  const mic = pic(ICON.mic, 'Record my reading', record, 'mic'), me = pic(ICON.spk + '<span>Me</span>', 'Hear my reading', () => { quiet(); mine.currentTime = 0; mine.play().catch(() => {}); }, 'wide');
  const read = pic(I.done, 'I read this ayah', () => { const k = `${c}:${v}`, d = st.readDone; if (d[k]) delete d[k]; else d[k] = store.today(); store.save(); page.mark?.(c, v); paint(); }, 'tick');
  me.hidden = true; if (!canRecord()) mic.hidden = true;
  const box = el('div', { class: 'dock' }, letters, where, el('div', { class: 'keys' }, slow, loop, back, play, on, mic, me, read));

  function paint() {
    const s = page.idx.surahs[c - 1], isRead = !!st.readDone[`${c}:${v}`];
    where.textContent = rec ? 'Read now. Tap the red button when you finish.' : `${s.en}, ayah ${v} of ${s.n}`;
    play.innerHTML = playing ? ICON.stop : ICON.play; play.setAttribute('aria-label', playing ? 'Stop' : 'Listen');
    slow.classList.toggle('on', !!q.slow); loop.classList.toggle('on', !!q.loop); mic.classList.toggle('on', rec); mic.innerHTML = rec ? ICON.stop : ICON.mic;
    read.classList.toggle('on', isRead); read.setAttribute('aria-pressed', isRead);
    [slow, loop, back, play, on, read].forEach(b => { b.disabled = rec; }); back.disabled ||= !page.next(c, v, -1); on.disabled ||= !page.next(c, v, 1);
  }
  function choose(nc, nv, scroll = true) {
    if (nc !== c || nv !== v) { me.hidden = true; mine.pause(); }
    c = nc; v = nv; q.c = c; q.v = v; q.open = true; store.save();
    root.querySelectorAll('.wd.sel').forEach(e => e.classList.remove('sel')); word = 0; letters.hidden = true; box.classList.remove('open');
    page.show(c, v, scroll); paint();
  }
  function step(d) { const n = page.next(c, v, d); if (!n) return; const was = playing; quiet(); choose(...n); if (was) start(); }
  // From here on, ayah after ayah, until the child stops him.
  async function start() {
    stopAll(); mine.pause(); const my = ++turn; playing = true; paint();
    while (!gone && my === turn) {
      const ok = await audio.playWords(c, v, { rate: q.slow ? .7 : 1, at: light(ws()) });
      if (gone || my !== turn) return;
      if (!ok) { toast('Husary needs the internet. Please check the connection.'); break; }
      if (q.loop) continue;
      const n = page.next(c, v, 1); if (!n || (page.stay && n[0] !== c)) break;
      choose(...n);
    }
    if (my === turn) { playing = false; clear(); paint(); }
  }
  // A word: he reads it, and its letters open below with what to do on each.
  function pickWord(nc, nv, k) {
    quiet(); if (nc !== c || nv !== v) choose(nc, nv, false);
    const x = ws().find(x => +x.dataset.k === k); if (!x) return;
    word = k; root.querySelectorAll('.wd.sel').forEach(e => e.classList.remove('sel')); x.classList.add('sel');
    const total = page.count(c, v), tiles = x.units.map((u, i) => { const code = x.spans[i].dataset.r, t = el('button', { class: 'ltile', type: 'button', onclick: () => { tiles.forEach(e => e.classList.toggle('on', e === t)); explain(u, code); } }, glyph(u.s, code ? 't-' + code : ''), el('small', { text: nameOf(u.b) })); return t; });
    const note = el('div', { class: 'lnote' });
    const explain = (u, code) => { note.innerHTML = ''; note.append(el('b', { text: u ? nameOf(u.b) : '' })); if (u) note.append(h(`<span class="row" style="gap:6px">${unitPills(u)}</span>`)); if (code && RULE[code]) chip(code); };
    const chip = code => { const [t, id] = RULE[code], known = isLit(id); note.append(el(known ? 'a' : 'span', { class: 'rchip t-' + code, href: known ? '#step/' + id : null, text: t })); };
    const codes = [...new Set(x.spans.map(s => s.dataset.r).filter(r => r && RULE[r]))]; codes.forEach(chip);
    if (!codes.length) note.append(el('span', { text: 'Tap a letter to see its name and sign.' }));
    const hear = rate => { quiet(); const my = turn; audio.playWords(c, v, { from: k, to: k, rate, at: (w, l) => { if (my !== turn) return; const lit = w === -1 ? k : w; light(ws())(lit, l); tiles.forEach((t, i) => t.classList.toggle('lit', lit === k && i <= l)); } }); };
    letters.replaceChildren(el('div', { class: 'lrow', dir: 'rtl' }, ...tiles), note, el('div', { class: 'lkeys' },
      pic(I.prev, 'Word before', () => pickWord(c, v, k - 1), k > 1 ? '' : 'off'), pic('🐢', 'Slowly', () => hear(.6), 'wide'), pic(ICON.spk, 'Hear the word', () => hear(1), 'wide hearw'), pic(I.next, 'Next word', () => pickWord(c, v, k + 1), k < total ? '' : 'off'),
      pic(ICON.close, 'Close the letters', () => { quiet(); letters.hidden = true; box.classList.remove('open'); x.classList.remove('sel'); word = 0; })));
    letters.hidden = false; box.classList.add('open'); page.reveal(x); hear(q.slow ? .6 : 1);
  }
  async function record() {
    if (!rec) {
      quiet(); try { await startRec(); } catch { toast('Please allow the microphone to record.'); return; }
      if (gone) { stopRec(); return; } rec = true; t0 = Date.now(); paint(); return;
    }
    rec = false; const blob = await stopRec(); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); mine.src = url; me.hidden = false;
    st.readDone[`${c}:${v}`] ||= store.today(); store.markDone('read'); page.mark?.(c, v); paint();
    store.addRecording({ c, v, date: store.today(), time: Date.now(), secs: Math.round((Date.now() - t0) / 1000), blob, status: 'new' }).catch(() => {});
    toast('Now hear yourself, and then Husary.'); mine.play().catch(() => {});
  }
  const leave = () => { gone = true; turn++; mine.pause(); if (rec) stopRec(); if (url) URL.revokeObjectURL(url); removeEventListener('hashchange', leave); };
  addEventListener('hashchange', leave);
  return { box, choose, pickWord, start, quiet, get at() { return [c, v]; } };
}

// The buttons at the top of both pages
function topBar(view, title, ar, root, { onBook, extra, redraw }) {
  const st = store.state(), q = st.quran; document.body.classList.add('reading');
  const look = el('div', { class: 'looks', hidden: true },
    el('div', { class: 'row' }, el('b', { text: 'Text size' }), pic('A', 'Smaller', () => size(-.15)), pic('<b style="font-size:26px">A</b>', 'Bigger', () => size(.15))),
    el('label', { class: 'row' }, Object.assign(el('input', { type: 'checkbox', onchange: e => { st.settings.tajweed = e.target.checked; store.save(); root.classList.toggle('notaj', !e.target.checked); } }), { checked: st.settings.tajweed }), el('b', { text: 'Tajwid colours' })),
    el('div', { class: 'key2' }, ...['g', 'ik', 'ig', 'iw', 'iql', 'q', 'mo', 'mn', 'mp', 'm2', 'l'].map(k => el('span', { class: 'rchip t-' + k, text: RULE[k][0] }))));
  const size = d => { q.size = clamp(Math.round((q.size + d) * 100) / 100, .7, 1.9); store.save(); root.style.setProperty('--z', q.size); redraw?.(); };
  root.classList.toggle('notaj', !st.settings.tajweed); root.style.setProperty('--z', q.size);
  const hide = pic(I.eye, 'Hide the words and read from memory', () => { const on = root.classList.toggle('hidden2'); hide.classList.toggle('on', on); root.querySelectorAll('.peek').forEach(e => e.classList.remove('peek')); if (on) toast('Read from memory. Tap a word to see it.'); }, 'tog');
  view.append(el('div', { class: 'rbar' }, pic(ICON.close, 'All surahs', () => go('')), el('div', { class: 'rt' }, el('b', { text: title }), el('span', { class: 'ar', text: ar })), extra, hide, pic(I.book, 'Change between ayat and Mushaf page', onBook, 'bk'), pic(I.look, 'Size and colours', () => { look.hidden = !look.hidden; })), look);
}
const tapped = (root, p) => e => {
  const w = e.target.closest?.('.wd'); if (w) { if (root.classList.contains('hidden2') && !w.classList.contains('peek')) { w.classList.add('peek'); return; } p.pickWord(+w.dataset.c, +w.dataset.v, +w.dataset.k); return; }
  const n = e.target.closest?.('.no'); if (n) { p.quiet(); p.choose(+n.dataset.c, +n.dataset.v, false); p.start(); }
};
const keyed = f => e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(e); } };

// ---------- one surah, ayah by ayah ----------
async function reader(view, idx, c, v) {
  const s = await audio.getSurah(c), meta = idx.surahs[c - 1], st = store.state(), hash = location.hash; if (!document.body) return;
  view.innerHTML = '';
  const root = el('div', { class: 'qtext', dir: 'rtl', lang: 'ar' }), blocks = new Map();
  topBar(view, `${c}. ${meta.en}`, meta.ar, root, { onBook: () => go('/p' + s.v[p.at[1] - 1].p) });
  if (meta.bis) root.append(el('div', { class: 'ar bis', text: bismillah((await audio.getSurah(1)).v[0].w) }));
  const fill = b => { if (b.words) return b.words; const a = s.v[b.v - 1]; b.words = a.w.map((w, i) => { const x = wordSpan(w, i + 1); x.dataset.c = c; x.dataset.v = b.v; return x; }); b.replaceChildren(...b.words.flatMap(x => [x, ' ']), el('button', { class: 'ar no', type: 'button', 'data-c': c, 'data-v': b.v, 'aria-label': 'Listen to ayah ' + b.v, text: toArabicNum(b.v) })); b.classList.add('full'); return b.words; };
  // A long surah has thousands of words. Each ayah is plain text until it comes near the screen.
  const seen = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { fill(x.target); seen.unobserve(x.target); } }), { rootMargin: '900px' });
  s.v.forEach(a => { const b = Object.assign(el('div', { class: 'ar qa' + (st.readDone[`${c}:${a.n}`] ? ' done' : ''), text: a.w.map(w => w.t).join(' ') }), { v: a.n }); blocks.set(a.n, b); root.append(b); seen.observe(b); });
  // The space between the bar and the panel is where the ayah must stay.
  const room = () => [view.querySelector('.rbar').getBoundingClientRect().bottom + 8, p.box.getBoundingClientRect().top - 10];
  const bring = (e, always) => { const [top, end] = room(), r = e.getBoundingClientRect(); if (always || r.top < top || r.bottom > end) scrollBy({ top: r.top - (r.height > (end - top) * .6 ? top : top + (end - top - r.height) * .3), behavior: always === 2 ? 'auto' : 'smooth' }); };
  const p = panel({ idx, root, stay: true, count: (_, n) => s.v[n - 1].w.length, find: (_, n) => fill(blocks.get(n)), next: (_, n, d) => n + d >= 1 && n + d <= s.v.length ? [c, n + d] : null,
    show(_, n, scroll) { root.querySelectorAll('.qa.here').forEach(e => e.classList.remove('here')); const b = blocks.get(n); fill(b); b.classList.add('here'); if (scroll) bring(b); }, reveal: x => requestAnimationFrame(() => bring(x)), follow: x => bring(x),
    mark(_, n) { blocks.get(n).classList.toggle('done', !!st.readDone[`${c}:${n}`]); } });
  const f = tapped(root, p); root.addEventListener('click', f); root.addEventListener('keydown', keyed(f));
  const near = d => { const n = idx.surahs[c - 1 + d]; return n ? el('button', { class: 'nearby', type: 'button', onclick: () => go(`/${n.c}.1`) }, el('small', { text: d < 0 ? 'The surah before' : 'The surah after' }), el('b', { text: `${n.c}. ${n.en}` })) : el('span'); };
  view.append(root, el('div', { class: 'nearrow' }, near(-1), near(1)), p.box);
  p.choose(c, v, false); await document.fonts.ready; if (location.hash === hash && v > 1) {
    // Ayat that are still far away have a guessed height, so it takes a few goes to land on the right place.
    let left = 12; const land = () => { if (location.hash !== hash) return; bring(blocks.get(v), 2); if (--left) requestAnimationFrame(land); }; land();
  }
}
const bismillah = w => w.map(x => x.t).join(' ');

// ---------- a page of the Mushaf ----------
async function pageScreen(view, idx, n) {
  const q = store.state().quran, page = await buildPage(n, idx), bis = bismillah((await audio.getSurah(1)).v[0].w);
  view.innerHTML = '';
  const root = el('div', { class: 'mushaf' }), words = {}, order = page.ayahs.map(a => a.slice(0, 2)), at = (c, v) => order.findIndex(a => a[0] === c && a[1] === v);
  const pages = el('input', { class: 'pnum', type: 'number', min: 1, max: PAGES, value: n, 'aria-label': 'Page number', onchange: e => go('/p' + clamp(+e.target.value || n, 1, PAGES)) });
  topBar(view, idx.pages[n].map(c => idx.surahs[c - 1].en).join(', '), '', root, { onBook: () => go(`/${p.at.join('.')}`), redraw: () => fit(root, page.centered), extra: el('span', { class: 'pgs', dir: 'rtl' }, pic(I.prev, 'Page before', () => go('/p' + (n - 1)), n > 1 ? '' : 'off'), pages, pic(I.next, 'Next page', () => go('/p' + (n + 1)), n < PAGES ? '' : 'off')) });
  page.lines.forEach(L => {
    if (L.type === 'head') return root.append(el('div', { class: 'ar surah-head', text: 'سُورَةُ ' + idx.surahs[L.c - 1].ar }));
    if (L.type === 'bism') return root.append(el('div', { class: 'ar bism', text: bis }));
    root.append(el('div', { class: 'mline' }, ...L.items.map(it => {
      if (it.end) return el('button', { class: 'ar no', type: 'button', 'data-c': it.c, 'data-v': it.v, 'aria-label': 'Listen to ayah ' + it.v, text: it.end });
      const x = wordSpan(it.w, it.k); x.dataset.c = it.c; x.dataset.v = it.v; (words[it.c + ':' + it.v] ||= []).push(x); return x;
    })));
  });
  const p = panel({ idx, root, count: (c, v) => page.ayahs[at(c, v)][2].length, find: (c, v) => words[c + ':' + v] || [], next: (c, v, d) => order[at(c, v) + d] || null,
    show(c, v) { root.querySelectorAll('.here').forEach(e => e.classList.remove('here')); (words[c + ':' + v] || []).forEach(e => e.classList.add('here')); },
    reveal: x => bring(x), follow: x => bring(x) });
  const bring = e => { const r = e.getBoundingClientRect(), top = view.querySelector('.rbar').getBoundingClientRect().bottom, end = p.box.getBoundingClientRect().top; if (r.top < top || r.bottom > end) scrollBy({ top: r.top - top - (end - top) * .3, behavior: 'smooth' }); };
  const f = tapped(root, p); root.addEventListener('click', f); root.addEventListener('keydown', keyed(f));
  view.append(root, el('p', { class: 'center muted small', text: `Page ${n} · Juz ${page.juz}` }), p.box);
  await document.fonts.load('30px Hafs'); fit(root, page.centered);
  const first = at(q.c, q.v) >= 0 ? [q.c, q.v] : order[0]; p.choose(...first, false);
}

// Build a page: lines 1..15 with words, plus surah headers and bismillah in the gaps.
async function buildPage(p, idx) {
  const cs = idx.pages[p];
  const lines = {}; const ayahs = []; let juz = 0;
  const starts = [];
  for (const c of cs) {
    const s = await audio.getSurah(c);
    for (const v of s.v) {
      const onPage = v.p === p || v.ep === p || v.w.some(w => (w.p || v.p) === p);
      if (!onPage) continue;
      juz = juz || v.jz;
      if (v.n === 1) starts.push(c);
      ayahs.push([c, v.n, v.w]);
      v.w.forEach((w, k) => { if ((w.p || v.p) === p) (lines[w.l] ||= []).push({ c, v: v.n, k: k + 1, w }); });
      if (v.ep === p) (lines[v.e] ||= []).push({ c, v: v.n, end: toArabicNum(v.n) });
    }
  }
  const out = [];
  const used = Object.keys(lines).map(Number).sort((a, b) => a - b);
  const centered = p <= 2;
  const special = {};
  for (const c of starts) {
    const F = Math.min(...used.filter(L => lines[L].some(it => it.c === c)));
    if (idx.surahs[c - 1].bis) { special[F - 2] = { type: 'head', c }; special[F - 1] = { type: 'bism' }; }
    else special[F - 1] = { type: 'head', c };
  }
  const all = [...used, ...Object.keys(special).map(Number)].filter(L => L >= 1);
  const lo = Math.min(...all), hi = centered ? Math.max(...all) : 15;
  for (let L = lo; L <= hi; L++) {
    if (lines[L]) out.push({ type: 'words', items: lines[L] });
    else if (special[L]) out.push(special[L]);
  }
  return { lines: out, ayahs, juz, centered, firstSurah: cs[0] };
}

// Scale the font so the longest line fits the page width.
function fit(m, centered) {
  const lines = [...m.querySelectorAll('.mline')];
  const W = m.clientWidth - 26;
  m.style.fontSize = '30px';
  lines.forEach(l => { l.style.justifyContent = 'flex-start'; l.style.width = 'max-content'; });
  let max = 0;
  lines.forEach(l => { const w = l.getBoundingClientRect().width; l.dataset.nat = w; max = Math.max(max, w); });
  lines.forEach(l => l.style.width = '');
  const fs = Math.min(44, Math.max(13, 30 * W / (max * 1.03 || 1)));
  m.style.fontSize = fs + 'px';
  lines.forEach(l => {
    const w = +l.dataset.nat * fs / 30;
    if (centered || w < W * 0.72) l.classList.add('ctr'); else l.style.justifyContent = 'space-between';
  });
  m.querySelectorAll('.surah-head,.bism').forEach(e => e.style.fontSize = fs + 'px');
}
