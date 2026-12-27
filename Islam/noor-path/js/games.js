// The games. Each one is made by a function such as build(...), which gives back play(box, turn).
// turn.next() goes on. turn.score(true or false) counts a first try. play may return a function that tidies up.
import { analyse, joinsForward, shapeOf, LETTER_NAME, baseOf } from './arabic.js';
import { shuffle, pick, wait, ICON, HILAL, toast } from './ui.js';
import { text } from './voice.js';
import { say, hush, fx } from './sound.js';
import * as audio from './audio.js';
import * as store from './store.js';
import { startRec, stopRec, canRecord, toArabicNum } from './reader.js';

export function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'text') e.textContent = v;
    else if (k === 'style') Object.entries(v).forEach(([a, b]) => e.style.setProperty(a, b));
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat().filter(x => x != null && x !== false));
  return e;
}
export const btn = (cls, label, html, onclick) => el('button', { class: cls, type: 'button', 'aria-label': label, html, onclick });
// The Quran font leaves out the dots of a Yaa that stands alone, so that one letter comes from the other font.
export const glyph = (t, cls = '') => el('span', { class: 'ar g ' + (/(^|\s)ي(\s|$)/.test(t) ? 'dotted ' : '') + cls, lang: 'ar', dir: 'rtl', text: t });
export const again = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };
const GOOD = ['good1', 'good2', 'good3'];
const sample = (a, n) => shuffle(a).slice(0, n);
const uniq = a => [...new Set(a)];
export const nameOf = c => (LETTER_NAME[c] || c).replace(/ \(.*/, '');

// Hilal's line, with an ear to hear it again.
export function ask(box, line, repeat, extra) {
  const head = el('div', { class: 'ask' }, btn('friend', 'Hear it again', HILAL + ICON.spk, () => repeat()), el('p', { text: text(line) }), extra);
  box.append(head);
  head.said = repeat();
  return head;
}
// Next is easy to press by mistake. So it stays small and pale until the game is done, and then a tap works.
// Before that, only pressing and holding it for a second skips the game.
export function nextBtn(go, label = 'Next') {
  const HOLD = 1000, born = Date.now(), press = typeof go === 'function' ? go : () => go.next();
  let ready = false, timer = 0;
  const b = el('button', { class: 'go later', type: 'button', 'aria-label': label + '. Press and hold to skip', html: ICON.next + '<small>Hold to skip</small>' });
  const cancel = () => { clearTimeout(timer); timer = 0; b.classList.remove('holding'); };
  const start = e => { if (ready || timer) return; e.preventDefault(); b.classList.add('holding'); timer = setTimeout(() => { cancel(); if (b.isConnected) { fx('tap'); press(); } }, HOLD); };
  b.addEventListener('pointerdown', start);
  ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(e => b.addEventListener(e, () => { if (timer) { cancel(); again(b, 'no'); } }));
  b.addEventListener('contextmenu', e => e.preventDefault());
  b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { if (ready ? e.repeat : true) e.preventDefault(); if (!ready && !e.repeat) start(e); } });
  b.addEventListener('keyup', cancel);
  b.addEventListener('click', () => { if (ready) { fx('tap'); press(); } });
  // A finger that is still tapping must not land on it, so it wakes up a moment later.
  b.ready = (after = 0) => { if (!b.waking) b.waking = setTimeout(() => { ready = true; cancel(); b.classList.remove('later'); b.setAttribute('aria-label', label); }, Math.max(after, 1200 - (Date.now() - born))); return b; };
  // Ready once he has finished speaking. When the child stops him to do something else, a little later.
  b.after = done => { Promise.resolve(done).then(ok => ok ? b.ready() : setTimeout(b.ready, 6000)); return b; };
  b.rest = () => { clearTimeout(b.waking); b.waking = 0; ready = false; b.classList.add('later'); b.setAttribute('aria-label', label + '. Press and hold to skip'); return b; };
  return b;
}
export const foot = (...x) => el('div', { class: 'foot' }, ...x);

// ---------- words and ayat that light up ----------
// A Quran word with one span for each letter. marks: [first letter, last letter] to colour, with a colour name.
export function word(t, { marks = [], color = '' } = {}) {
  const units = analyse(t);
  const spans = units.map(u => el('span', { class: 'u' + (marks.some(([a, b]) => u.i >= a && u.i <= b) ? ' r-' + color : ''), 'data-i': u.i, text: u.s }));
  return Object.assign(el('span', { class: 'ar w', lang: 'ar', dir: 'rtl' }, ...spans), { units, spans, t });
}
// Follows Husary: the word glows, and its letters fill with light where their times are known.
export function light(words, first = 1) {
  return (w, letter) => words.forEach((x, i) => {
    const now = w === -1 || i + first === w;
    x.classList.toggle('now', now); x.classList.toggle('letters', now && letter >= -1 && x.dataset.letters === '1');
    x.spans.forEach((s, k) => s.classList.toggle('lit', now && k <= letter));
  });
}
export async function known(words, c, v, first = 1) { for (let i = 0; i < words.length; i++) words[i].dataset.letters = await audio.hasLetters(c, v, first + i) ? '1' : '0'; }
const wordOf = async ([c, v, w]) => (await audio.getSurah(c)).v[v - 1].w[w - 1].t;
const listen = (ref, w, rate) => ({ ref, rate, at: w && light([].concat(w), ref[2]) });

// Rounds that need Quran text wait for it before they draw.
const withWords = (refs, draw) => (box, turn) => {
  let tidy, gone = false;
  Promise.all(refs.map(wordOf)).then(ts => { if (!gone) tidy = draw(ts, box, turn); }, () => { toast('Check the internet connection and try again.'); });
  return () => { gone = true; tidy?.(); };
};

// ---------- letters ----------
export const PICTURES = { 'ا': ['🦁', 'أَسَد', 'Lion'], 'ب': ['🦆', 'بَطَّة', 'Duck'], 'ت': ['🍎', 'تُفَّاحَة', 'Apple'], 'ث': ['🦊', 'ثَعْلَب', 'Fox'], 'ج': ['🐪', 'جَمَل', 'Camel'], 'ح': ['🐴', 'حِصَان', 'Horse'], 'خ': ['🍞', 'خُبْز', 'Bread'], 'د': ['🐻', 'دُبّ', 'Bear'], 'ذ': ['🌽', 'ذُرَة', 'Corn'], 'ر': ['🤖', 'رُوبُوت', 'Robot'], 'ز': ['🦒', 'زَرَافَة', 'Giraffe'], 'س': ['🐟', 'سَمَكَة', 'Fish'], 'ش': ['☀️', 'شَمْس', 'Sun'], 'ص': ['📦', 'صُنْدُوق', 'Box'], 'ض': ['🐸', 'ضِفْدَع', 'Frog'], 'ط': ['✈️', 'طَائِرَة', 'Airplane'], 'ظ': ['✉️', 'ظَرْف', 'Envelope'], 'ع': ['🍇', 'عِنَب', 'Grapes'], 'غ': ['🦌', 'غَزَال', 'Deer'], 'ف': ['🐘', 'فِيل', 'Elephant'], 'ق': ['🌙', 'قَمَر', 'Moon'], 'ك': ['📖', 'كِتَاب', 'Book'], 'ل': ['🍋', 'لَيْمُون', 'Lemon'], 'م': ['🔑', 'مِفْتَاح', 'Key'], 'ن': ['🐝', 'نَحْلَة', 'Bee'], 'ه': ['🎁', 'هَدِيَّة', 'Gift'], 'و': ['🌹', 'وَرْدَة', 'Rose'], 'ي': ['✋', 'يَد', 'Hand'], 'ء': ['💧', 'مَاء', 'Water'] };
const LOOKS = [['ب', 'ت', 'ث', 'ن', 'ي'], ['ج', 'ح', 'خ'], ['د', 'ذ'], ['ر', 'ز'], ['س', 'ش'], ['ص', 'ض'], ['ط', 'ظ'], ['ع', 'غ'], ['ف', 'ق']];
const others = (c, pool, n = 2) => { const near = (LOOKS.find(g => g.includes(c)) || []).filter(x => pool.includes(x)); return uniq([...sample(near, 1), ...shuffle(pool)]).filter(x => x !== c).slice(0, n); };

export const meet = c => (box, turn) => {
  const [pic, w, en] = PICTURES[c], hello = () => say('this_is', { ar: c }, { wait: 250 }, { ar: w });
  const head = ask(box, 'this_is', hello, el('b', { class: 'big', text: nameOf(c) }));
  box.append(el('div', { class: 'meet' },
    el('button', { class: 'bigletter', type: 'button', 'aria-label': nameOf(c), onclick: e => { again(e.currentTarget, 'hop'); say({ ar: c }); } }, glyph(c), el('small', { text: nameOf(c) })),
    el('button', { class: 'bigpic', type: 'button', 'aria-label': en, onclick: e => { again(e.currentTarget, 'hop'); say({ ar: w }); } }, el('span', { class: 'pic', text: pic }), el('span', { class: 'plain-ar', lang: 'ar', dir: 'rtl', text: w }), el('small', { text: en }))),
    foot(nextBtn(turn).after(head.said)));
};

// Hear it, tap it. Used for letters and for short sounds.
export const find = (t, pool) => (box, turn) => {
  const tiles = shuffle([t, ...(t.length === 1 ? others(t, pool) : sample(pool.filter(x => x !== t), 2))]), q = () => say('find', { ar: t });
  ask(box, 'find', q);
  let wrong = 0, over = false;
  const els = tiles.map(x => el('button', { class: 'tile2', type: 'button', 'data-ok': x === t, 'aria-label': x.length === 1 ? nameOf(x) : x, onclick: async e => {
    if (over) return; const b = e.currentTarget;
    if (x === t) { over = true; b.classList.add('yes'); fx('good'); turn.score(!wrong); await Promise.race([say({ ar: t }, pick(GOOD)), wait(3500)]); turn.next(); return; }
    wrong++; turn.score(false); again(b, 'no'); b.disabled = true; fx('soft');
    if (wrong > 1) els[tiles.indexOf(t)].classList.add('hint');
    say('that_is', { ar: x }, 'find', { ar: t });
  } }, glyph(x)));
  box.append(el('div', { class: 'tiles2' }, ...els));
};

export const bubbles = (t, pool) => (box, turn) => {
  const GOAL = 5, rest = uniq(pool).filter(x => x !== t), sky = el('div', { class: 'sky' }), count = el('div', { class: 'count' });
  let got = 0, over = false, timer = 0, since = 0, lane = 0;
  const paint = () => { count.innerHTML = Array.from({ length: GOAL }, (_, i) => `<i class="${i < got ? 'on' : ''}">★</i>`).join(''); };
  ask(box, 'pop', () => say('pop', { ar: t }), glyph(t, 'small'));
  box.append(count, sky); paint();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function send() {
    if (over) return;
    const right = since >= 2 || Math.random() < .5; since = right ? 0 : since + 1; lane = (lane + 1 + (Math.random() * 2 | 0)) % 3;
    const x = right ? t : pick(rest), size = Math.min(110, sky.clientWidth / 3.4);
    const b = el('button', { class: 'bubble2', type: 'button', 'data-ok': right, 'aria-label': nameOf(x), style: { width: size + 'px', height: size + 'px', left: `calc((100% - ${size}px) * ${lane / 2})` }, onpointerdown: () => {
      if (over || b.classList.contains('pop2')) return;
      if (x !== t) { again(b, 'no'); fx('soft'); say('that_is', { ar: x }); return; }
      got++; b.classList.add('pop2'); fx('pop'); paint(); setTimeout(() => b.remove(), 260);
      if (got < GOAL) { if (got % 2) say({ ar: t }); return; }
      over = true; clearTimeout(timer); turn.score(true); fx('win'); Promise.race([say(pick(GOOD)), wait(2500)]).then(turn.next);
    } }, glyph(x));
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') b.dispatchEvent(new Event('pointerdown')); });
    sky.append(b);
    if (still) { b.style.top = Math.random() * Math.max(1, sky.clientHeight - size) + 'px'; setTimeout(() => b.remove(), 5000); }
    else b.animate([{ top: '100%' }, { top: `-${size + 10}px` }], { duration: 8000 }).onfinish = () => b.remove();
    timer = setTimeout(send, 1400);
  }
  send();
  return () => { over = true; clearTimeout(timer); };
};

export const pairs = list => (box, turn) => {
  ask(box, 'pairs', () => say('pairs'));
  let open = [], left = list.length, busy = false;
  const cards = shuffle(list.flatMap(c => [{ c, face: () => glyph(c), ar: c }, { c, face: () => el('span', { class: 'pic', text: PICTURES[c][0] }), ar: PICTURES[c][1] }]));
  const back = () => el('span', { class: 'back', html: '★' });
  box.append(el('div', { class: 'pairs' }, ...cards.map(card => { const b = el('button', { class: 'pcard', type: 'button', 'data-c': card.c, 'aria-label': 'Card', onclick: async () => {
    if (busy || b.classList.contains('up')) return;
    b.classList.add('up'); b.replaceChildren(card.face()); fx('tap'); say({ ar: card.ar }); open.push([b, card]);
    if (open.length < 2) return;
    const [x, y] = open; open = [];
    if (x[1].c === y[1].c) { x[0].classList.add('yes'); y[0].classList.add('yes'); fx('good'); if (!--left) { turn.score(true); await wait(1300); turn.next(); } }
    else { busy = true; await wait(1200); [x, y].forEach(o => { o[0].classList.remove('up'); o[0].replaceChildren(back()); }); busy = false; }
  } }, back()); return b; })));
};

// Colour the letter in with a finger. Anywhere inside the letter counts.
export const trace = c => (box, turn) => {
  ask(box, 'draw', () => say('draw', { ar: c }));
  const size = Math.min(420, box.clientWidth - 20, Math.max(220, innerHeight - 330)), dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(size * dpr);
  const cv = el('canvas', { class: 'trace', role: 'img', 'aria-label': 'Draw ' + nameOf(c), width: W, height: W, style: { width: size + 'px', height: size + 'px' } });
  const layer = () => Object.assign(document.createElement('canvas'), { width: W, height: W }), g = cv.getContext('2d');
  const shape = layer(), ink = layer(), mix = layer(), s = shape.getContext('2d', { willReadFrequently: true }), p = ink.getContext('2d'), m = mix.getContext('2d');
  const brush = W * .2; let cells = [], over = false, last = null, frame = 0;
  const paint = () => { frame ||= requestAnimationFrame(() => { frame = 0; m.globalCompositeOperation = 'copy'; m.drawImage(ink, 0, 0); m.globalCompositeOperation = 'destination-in'; m.drawImage(shape, 0, 0); g.clearRect(0, 0, W, W); g.drawImage(shape, 0, 0); g.drawImage(mix, 0, 0); }); };
  box.append(cv, foot(btn('mini', 'Start again', '↺', () => { if (over) return; p.clearRect(0, 0, W, W); cells.forEach(q => { q.hit = false; }); paint(); }), nextBtn(turn)));
  const face = c === 'ي' ? 'AmiriQ' : 'Hafs';
  document.fonts.load(`80px ${face}`, c).catch(() => {}).then(() => {
    s.direction = 'rtl'; s.textAlign = 'center'; const font = n => { s.font = `${n}px ${face}, serif`; };
    font(100); let b = s.measureText(c); const w = b.actualBoundingBoxLeft + b.actualBoundingBoxRight, tall = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent;
    font(100 * W * .7 / Math.max(w, tall)); b = s.measureText(c);
    s.fillStyle = s.strokeStyle = '#E4D8C2'; s.lineWidth = W * .035; s.lineJoin = 'round';
    const at = [W / 2 + (b.actualBoundingBoxLeft - b.actualBoundingBoxRight) / 2, W / 2 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2];
    s.fillText(c, ...at); s.strokeText(c, ...at);
    const px = s.getImageData(0, 0, W, W).data, gap = Math.round(W / 48);
    for (let y = 0; y < W; y += gap) for (let x = 0; x < W; x += gap) if (px[(y * W + x) * 4 + 3] > 120) cells.push({ x, y, hit: false });
    paint(); cv.dataset.ready = 1;
  });
  function stroke(e) {
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * W / r.height, [a, b] = last || [x, y];
    p.strokeStyle = '#2E9E5B'; p.lineWidth = brush; p.lineCap = 'round'; p.beginPath(); p.moveTo(a, b); p.lineTo(x + .1, y); p.stroke(); last = [x, y];
    const dx = x - a, dy = y - b, len = dx * dx + dy * dy || 1;
    cells.forEach(q => { if (!q.hit) { const f = Math.max(0, Math.min(1, ((q.x - a) * dx + (q.y - b) * dy) / len)); q.hit = Math.hypot(q.x - a - f * dx, q.y - b - f * dy) < brush / 2; } });
    paint(); if (cells.filter(q => q.hit).length / cells.length > .88) finish();
  }
  cv.addEventListener('pointerdown', e => { if (over || !cells.length) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); last = null; stroke(e); });
  cv.addEventListener('pointermove', e => { if (!cv.hasPointerCapture(e.pointerId)) return; const all = e.getCoalescedEvents?.() || []; for (const x of all.length ? all : [e]) if (!over) stroke(x); });
  async function finish() { over = true; p.fillStyle = '#2E9E5B'; p.fillRect(0, 0, W, W); paint(); cv.classList.add('hop'); fx('win'); await Promise.race([say({ ar: c }, pick(GOOD)), wait(3000)]); turn.next(); }
};

// ---------- joining letters into words ----------
// Tiles below, the word above. A letter that is dropped on the word (or tapped) flies to its place and takes its joined shape.
// level 0: it builds itself, to watch. 1: the next letter glows. 2: the pale word is the only clue. 3: only Husary's voice.
export const build = (ref, level = 1) => withWords([ref], ([t], box, turn) => {
  const w = word(t), line = level === 0 ? 'watch_join' : level === 1 ? 'build_glow' : level === 2 ? 'build_next' : 'build_listen';
  const card = el('div', { class: 'build' + (level === 3 ? ' blind' : ''), 'data-level': level }, w);
  let at = 0, wrong = 0, over = false, dead = false;
  ask(box, line, () => level === 3 ? say(line, { ref }) : say(line));
  w.classList.add('empty'); known([w], ...ref);
  const units = w.units, first = units.map(u => ({ u }));
  const tray = el('div', { class: 'tray', dir: 'rtl' });
  const list = level < 2 ? first : shuffle(first);
  if (level > 1 && list.length > 1 && list.every((x, i) => x.u.i === i)) list.reverse();
  const tiles = list.map(({ u }) => { const b = el('button', { class: 'lt', type: 'button', 'data-i': u.i, 'data-s': u.s, 'aria-label': nameOf(u.b) }, glyph(u.s)); drag(b); return b; });
  tray.append(...tiles);
  const after = el('div', { class: 'foot wait' }, btn('ear', 'Hear the word', ICON.spk, () => say(listen(ref, w))), nextBtn(turn));
  box.append(card, tray, after);
  const glow = () => { if (level === 1 && !over) tiles.forEach(b => b.classList.toggle('hint', +b.dataset.i === at)); };
  glow();

  async function place(b, from) {
    if (over || dead || b.classList.contains('used')) return;
    if (b.dataset.s !== units[at].s) {
      wrong++; turn.score(false); again(b, 'no'); fx('soft'); if (wrong > 1) tiles.find(x => !x.classList.contains('used') && x.dataset.s === units[at].s).classList.add('hint');
      say({ ar: baseOf(b.dataset.s[0]) }); return;
    }
    const i = at++, target = w.spans[i]; wrong = 0; b.classList.add('used'); b.classList.remove('hint'); b.disabled = true;
    const a = from || b.getBoundingClientRect(), z = target.getBoundingClientRect();
    const fly = el('span', { class: 'fly ar', text: b.dataset.s, style: { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' } });
    document.body.append(fly);
    const move = fly.animate([{ transform: 'none' }, { transform: `translate(${z.left + z.width / 2 - a.left - a.width / 2}px, ${z.top + z.height / 2 - a.top - a.height / 2}px) scale(1.1)`, opacity: .35 }], { duration: level === 0 ? 650 : 330, easing: 'cubic-bezier(.3,.7,.3,1)' });
    glow();
    await Promise.race([move.finished.catch(() => {}), wait(800)]); fly.remove(); if (dead) return;
    target.classList.add('in'); fx('join');
    // the letter it holds hands with moves too
    if (i && joinsForward(units[i - 1].b)) again(w.spans[i - 1], 'hold');
    if (i === units.length - 1) return finish();
    if (level) say({ ar: baseOf(units[i].b) });
  }
  async function finish() {
    over = true; turn.score(true); w.classList.remove('empty'); w.classList.add('whole'); tray.classList.add('gone'); after.classList.remove('wait'); after.querySelector('.go').ready(700);
    await wait(350); if (dead) return;
    if (await say(listen(ref, w, .75), { wait: 200 }, listen(ref, w)) && level) say('you_built');
  }
  function drag(b) {
    let start = null, ghost = null;
    b.addEventListener('pointerdown', e => { if (over || !level || b.disabled) return; e.preventDefault(); b.setPointerCapture(e.pointerId); start = [e.clientX, e.clientY]; });
    b.addEventListener('pointermove', e => {
      if (!start) return; const dx = e.clientX - start[0], dy = e.clientY - start[1];
      if (!ghost && Math.hypot(dx, dy) > 8) { const r = b.getBoundingClientRect(); ghost = el('span', { class: 'fly held ar', text: b.dataset.s, style: { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' } }); document.body.append(ghost); b.classList.add('away'); }
      if (ghost) { ghost.style.transform = `translate(${dx}px,${dy}px)`; const c = card.getBoundingClientRect(); card.classList.toggle('over', e.clientY < c.bottom + 20 && e.clientY > c.top - 20); }
    });
    const up = e => {
      if (!start) return; start = null; const g = ghost; ghost = null; b.classList.remove('away'); card.classList.remove('over');
      if (!g) { if (e.type === 'pointerup') place(b); return; }
      const r = g.getBoundingClientRect(), c = card.getBoundingClientRect(); g.remove();
      if (e.type === 'pointerup' && r.top < c.bottom + 10 && r.bottom > c.top - 10) place(b, r);
    };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); place(b); } });
  }
  if (level === 0) (async () => { await wait(1800); for (const u of units) { if (dead) return; await place(tiles.find(b => +b.dataset.i === u.i)); await wait(450); } })();
  return () => { dead = true; document.querySelectorAll('.fly').forEach(f => f.remove()); };
});

// The child's own finger is the highlighter: letters light as it passes them, then Husary reads.
export const slide = ref => withWords([ref], ([t], box, turn) => {
  const w = word(t), card = el('div', { class: 'build slide2' }, w, el('div', { class: 'track', 'aria-hidden': 'true' }, el('i')));
  const after = el('div', { class: 'foot wait' }, btn('ear', 'Hear the word', ICON.spk, () => say(listen(ref, w))), nextBtn(turn));
  ask(box, 'slide', () => say('slide')); box.append(card, after); known([w], ...ref);
  let to = -1, on = false, over = false;
  const knob = card.querySelector('.track i');
  function move(x) {
    if (over) return;
    const r = card.getBoundingClientRect(); knob.style.left = Math.max(6, Math.min(94, (x - r.left) / r.width * 100)) + '%';
    while (to + 1 < w.spans.length) { const b = w.spans[to + 1].getBoundingClientRect(); if (x > b.left + b.width * .6) break; to++; w.spans[to].classList.add('lit'); if (to % 2) fx('tap'); }
    if (to === w.spans.length - 1) { over = true; w.classList.add('whole'); after.classList.remove('wait'); after.querySelector('.go').ready(700); fx('good'); wait(500).then(() => { w.spans.forEach(s => s.classList.remove('lit')); say(listen(ref, w)); }); }
  }
  card.addEventListener('pointerdown', e => { e.preventDefault(); card.setPointerCapture(e.pointerId); on = true; hush(); const b = w.spans[0].getBoundingClientRect(); if (to < 0 && e.clientX < b.left - b.width * 2) { again(w.spans[0], 'hold'); on = false; return; } move(e.clientX); });
  card.addEventListener('pointermove', e => { if (on) move(e.clientX); });
  const end = () => { on = false; }; card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
});

export const hearPick = refs => withWords(refs, (ts, box, turn) => {
  const q = () => say('hear_pick', { ref: refs[0] }); ask(box, 'hear_pick', q);
  let wrong = 0, over = false;
  const opts = shuffle(ts.map((t, i) => ({ t, i }))), els = opts.map(o => { const w = word(o.t); return el('button', { class: 'tile2 wide', type: 'button', 'data-ok': o.i === 0, onclick: async e => {
    if (over) return; const b = e.currentTarget;
    if (!o.i) { over = true; b.classList.add('yes'); fx('good'); turn.score(!wrong); store.answer(!wrong, o.t, turn.id, refs[0]); await Promise.race([say(listen(refs[0], w), pick(GOOD)), wait(6000)]); turn.next(); return; }
    wrong++; turn.score(false); again(b, 'no'); b.disabled = true; fx('soft'); if (wrong > 1) els[opts.findIndex(x => !x.i)].classList.add('hint');
    say(listen(refs[o.i], w), { wait: 300 }, 'hear_pick', { ref: refs[0] });
  } }, w); });
  box.append(el('div', { class: 'tiles2 col' }, ...els));
});

const TARGET = {
  nohand: u => !joinsForward(u.b) && u.b !== 'ء', sukun: u => u.sukun, shadda: u => u.shadda,
  long: u => u.madd || u.dagger || u.smallWawYa, tanween: u => u.tanween, quiet: u => u.quiet
};
export const canTap = (t, kind) => { const n = analyse(t).filter(TARGET[kind]).length; return n > 0 && n < analyse(t).length; };
// Tap the letter in a real word: by what it does, or (letter) by which one it is.
export const tapIn = (ref, kind, letter) => withWords([ref], ([t], box, turn) => {
  const w = word(t), ok = letter ? u => baseOf(u.b) === letter : TARGET[kind], line = letter ? 'tap_letter' : 'tap_' + kind;
  ask(box, line, () => say(line, letter && { ar: letter }), letter && glyph(letter, 'small'));
  let wrong = 0, over = false; known([w], ...ref);
  w.classList.add('tap');
  w.spans.forEach((s, i) => { s.setAttribute('role', 'button'); s.tabIndex = 0; if (ok(w.units[i])) s.dataset.ok = 1; const hit = async () => {
    if (over) return;
    if (ok(w.units[i])) { over = true; w.spans.forEach((x, k) => ok(w.units[k]) && x.classList.add('right')); fx('good'); turn.score(!wrong); store.answer(!wrong, t, turn.id, ref); await Promise.race([say(pick(GOOD), listen(ref, w)), wait(6000)]); await wait(300); turn.next(); }
    else { wrong++; turn.score(false); again(s, 'no'); fx('soft'); if (wrong > 1) w.spans.forEach((x, k) => ok(w.units[k]) && x.classList.add('hint')); say(letter ? { ar: baseOf(w.units[i].b) } : line); }
  }; s.addEventListener('click', hit); s.addEventListener('keydown', e => { if (e.key === 'Enter') hit(); }); });
  box.append(el('div', { class: 'build' }, w));
});

// One letter's four shapes, each shown in place.
export const shapes = c => (box, turn) => {
  const head = ask(box, 'shapes', () => say('shapes', { ar: c }));
  box.append(el('div', { class: 'shapes2', dir: 'rtl' }, ...['alone', 'start', 'middle', 'end'].map((p, i) => el('button', { type: 'button', class: 'shape2', style: { 'animation-delay': i * .25 + 's' }, onclick: e => { again(e.currentTarget, 'hop'); say({ ar: c }); } }, glyph(shapeOf(c, p)), el('small', { text: { alone: 'alone', start: 'start', middle: 'middle', end: 'end' }[p] })))), foot(nextBtn(turn).after(head.said)));
};
export const meetSounds = (list, line) => (box, turn) => {
  const lit = t => els.forEach((e, i) => e.classList.toggle('lit', list[i] === t));
  const all = async () => { if (!await say(line)) return false; for (const t of list) { lit(t); if (!await sayOn(t)) return false; await wait(150); } lit(null); return true; };
  const sayOn = async t => { const p = say({ ar: t }); return p; };
  const els = list.map(t => el('button', { class: 'tile2', type: 'button', onclick: () => { lit(t); say({ ar: t }); } }, glyph(t)));
  const head = ask(box, line, all); box.append(el('div', { class: 'tiles2', dir: 'rtl' }, ...els), foot(nextBtn(turn).after(head.said)));
};
// A sign shown in real words before the games about it
export const showSign = (line, kind, refs) => withWords(refs, (ts, box, turn) => {
  const ws = ts.map((t, i) => { const w = word(t); w.spans.forEach((s, k) => TARGET[kind](w.units[k]) && s.classList.add('right')); known([w], ...refs[i]); return w; });
  const head = ask(box, line, async () => { if (!await say(line)) return false; for (let i = 0; i < ws.length; i++) if (!await say(listen(refs[i], ws[i]), { wait: 250 })) return false; return true; });
  box.append(el('div', { class: 'tiles2 col' }, ...ws.map((w, i) => el('button', { class: 'tile2 wide', type: 'button', onclick: () => say(listen(refs[i], w)) }, w))), foot(nextBtn(turn).after(head.said)));
});

// The end of an ayah: what is written, and what we say when we stop
export const stopPick = (ref, said, other) => withWords([ref], ([t], box, turn) => {
  const w = word(t); ask(box, 'stop_pick', () => say('stop_pick', listen(ref, w))); known([w], ...ref);
  let wrong = 0, over = false;
  box.append(el('div', { class: 'build' }, w), el('div', { class: 'tiles2' }, ...shuffle([said, other]).map(x => el('button', { class: 'tile2 say', type: 'button', 'data-ok': x === said, text: x, onclick: async e => {
    if (over) return; const b = e.currentTarget;
    if (x === said) { over = true; b.classList.add('yes'); fx('good'); turn.score(!wrong); await Promise.race([say(listen(ref, w), pick(GOOD)), wait(6000)]); turn.next(); }
    else { wrong++; turn.score(false); again(b, 'no'); fx('soft'); say('stop_end', listen(ref, w)); }
  } }))));
});

// ---------- ayat ----------
const withAyah = (c, v, draw) => (box, turn) => {
  let tidy, gone = false;
  Promise.all([audio.getSurah(c), audio.getRules()]).then(([s, rules]) => { if (!gone) tidy = draw(s.v[v - 1], rules, box, turn); }, () => toast('Check the internet connection and try again.'));
  return () => { gone = true; tidy?.(); };
};
export const ayahBox = (words, v, cls = '') => el('div', { class: 'ayah2 ' + cls, dir: 'rtl', lang: 'ar' }, ...words.flatMap(w => [w, ' ']), v ? el('span', { class: 'ar no', text: toArabicNum(v) }) : null);

// range: [first word, last word] for a part of a long ayah
const partOf = (a, c, v, range) => { const [from, to] = range || [1, a.w.length], ws = a.w.slice(from - 1, to).map(x => word(x.t)); known(ws, c, v, from); return { ws, from, to, no: to === a.w.length ? v : 0 }; };

export const follow = (c, v, range) => withAyah(c, v, (a, _, box, turn) => {
  const { ws, from, to, no } = partOf(a, c, v, range);
  const play = rate => say(...(rate ? [] : ['follow']), { ref: [c, v, from, to], rate, at: light(ws, from) });
  const go = nextBtn(turn), hear = rate => { const p = play(rate); go.after(p); return p; };
  ask(box, 'follow', () => hear()); box.append(ayahBox(ws, no), foot(btn('mini turtle', 'Slower', '🐢', () => hear(.7)), go));
});
export const tapRead = (c, v, range) => withAyah(c, v, (a, _, box, turn) => {
  let at = 0; const go = nextBtn(turn); go.classList.add('wait'); const { ws, from, no } = partOf(a, c, v, range);
  ask(box, 'tap_read', () => say('tap_read'));
  ws.forEach((w, i) => { w.classList.add('tapw'); w.setAttribute('role', 'button'); w.tabIndex = 0; const hit = () => {
    if (i > at) { again(ws[at], 'hold'); return; }
    if (i === at) { at++; w.classList.remove('hint'); w.classList.add('done'); ws[at]?.classList.add('hint'); if (at === ws.length) { go.classList.remove('wait'); go.ready(900); turn.score(true); fx('good'); } }
    say(listen([c, v, from + i], w));
  }; w.addEventListener('click', hit); w.addEventListener('keydown', e => { if (e.key === 'Enter') hit(); }); });
  ws[0].classList.add('hint'); box.append(ayahBox(ws, no), foot(go));
});
export const order = (c, v, part) => withAyah(c, v, (a, _, box, turn) => {
  const [lo, hi] = part || [1, a.w.length], from = lo - 1 + (Math.random() * (Math.max(0, hi - lo - 4) + 1) | 0), ws = a.w.slice(from, Math.min(from + 5, hi)).map(x => x.t), range = [c, v, from + 1, from + ws.length];
  let at = 0, wrong = 0, over = false; const line = el('div', { class: 'ayah2 line', dir: 'rtl' });
  ask(box, 'order', () => say('order', { ref: range }));
  let idx = shuffle(ws.map((_, i) => i)); if (idx.every((x, i) => x === i)) idx.reverse();
  const els = idx.map(i => el('button', { class: 'tile2 wide', type: 'button', 'data-t': ws[i], onclick: async e => {
    const b = e.currentTarget; if (over || b.disabled) return;
    if (ws[i] !== ws[at]) { wrong++; turn.score(false); again(b, 'no'); fx('soft'); if (wrong > 1) els.find(x => !x.disabled && x.dataset.t === ws[at]).classList.add('hint'); say({ ref: [c, v, from + i + 1] }); return; }
    b.disabled = true; b.classList.add('used'); b.classList.remove('hint'); const w = word(ws[at]); w.classList.add('drop'); line.append(w, ' '); at++; wrong = 0; fx('join');
    if (at < ws.length) { say({ ref: [c, v, from + at] }); return; }
    over = true; turn.score(true); line.classList.add('yes'); const all = [...line.querySelectorAll('.w')]; await known(all, c, v, from + 1);
    await Promise.race([say({ ref: range, at: light(all, from + 1) }), wait(15000)]); await wait(300); turn.next();
  } }, glyph(ws[i])));
  box.append(line, el('div', { class: 'tiles2', dir: 'rtl' }, ...els));
});

// Record, then hear both. The app never judges the reading: the child compares, and a grown-up can check it under Parents.
export const echo = (c, v, range, keep = !range) => withAyah(c, v, (a, _, box, turn) => {
  const [from, to] = range || [1, a.w.length], ws = a.w.slice(from - 1, to).map(x => word(x.t)); known(ws, c, v, from);
  const husary = { ref: [c, v, from, to], at: light(ws, from) }, player = new Audio(), go = nextBtn(turn); let url = '', on = false, dead = false, t0 = 0;
  ask(box, 'echo', () => say('echo'));
  const mine = btn('pillb', 'My reading', ICON.mic + ' Me', () => { hush(); player.currentTime = 0; player.play().catch(() => {}); }), his = btn('pillb', 'Husary', ICON.spk + ' Husary', () => { player.pause(); const p = say(husary); if (!canRecord()) go.after(p); });
  mine.hidden = true;
  const rec = btn('recb', 'Record', ICON.mic, async () => {
    if (!on) {
      hush(); player.pause();
      try { await startRec(); } catch { toast('Please allow the microphone to record.'); go.ready(); return; }
      if (dead) { stopRec(); return; }
      on = true; t0 = Date.now(); rec.classList.add('on'); rec.innerHTML = ICON.stop; return;
    }
    on = false; rec.classList.remove('on'); rec.innerHTML = ICON.mic; const blob = await stopRec();
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); player.src = url; mine.hidden = false; turn.score(true); go.ready(1500);
    if (keep) store.addRecording({ c, v, ...(range && { words: range }), date: store.today(), time: Date.now(), secs: Math.round((Date.now() - t0) / 1000), blob, status: 'new' }).catch(() => {});
    if (dead || !await say('echo_done')) return;
    player.onended = () => { player.onended = null; if (!dead) say(husary); }; player.play().catch(() => {});
  });
  box.append(ayahBox(ws, keep && to === a.w.length ? v : 0), el('div', { class: 'echo' }, his, canRecord() ? rec : null, mine), foot(go));
  return () => { dead = true; player.pause(); if (on) stopRec(); if (url) URL.revokeObjectURL(url); };
});
export const readAlone = (c, list) => (box, turn) => {
  let gone = false; ask(box, 'read_alone', () => say('read_alone')); const all = el('div', { class: 'stack' }), go = nextBtn(turn); box.append(all, foot(go));
  audio.getSurah(c).then(s => { if (gone) return; go.ready(Math.min(15000, 700 * list.reduce((n, p) => n + p.to - p.from + 1, 0))); list.forEach(p => { const { ws, from, to, no } = partOf(s.v[p.v - 1], c, p.v, [p.from, p.to]), row = ayahBox(ws, no, 'check'); row.setAttribute('role', 'button'); row.tabIndex = 0; row.addEventListener('click', () => say({ ref: [c, p.v, from, to], at: light(ws, from) })); all.append(row); }); });
  return () => { gone = true; };
};

// ---------- tajwid ----------
// An example is [surah, ayah, word, first letter, last letter, (next word, first letter, last letter)].
export const lastWord = x => x[5] || x[2];
export const phrase = (x, a, color) => { const out = []; for (let k = x[2]; k <= lastWord(x); k++) out.push(word(a.w[k - 1].t, { color, marks: [k === x[2] && [x[3], x[4]], k === x[5] && [x[6], x[7]]].filter(Boolean) })); return out; };
export const letterRow = (r, color) => r.letters ? el('div', { class: 'rowl r-bg-' + color, dir: 'rtl' }, ...[...r.letters].map(c => el('button', { type: 'button', 'aria-label': nameOf(c), onclick: () => say({ ar: c }) }, glyph(c)))) : null;

export const learnRule = (r, list) => (box, turn) => {
  let i = 0, gone = false; const card = el('button', { class: 'build phrase', type: 'button', 'aria-label': 'Hear it again' }), dots = el('div', { class: 'dots2' }), go = nextBtn(() => { if (++i < list.length) show(true); else turn.next(); });
  let ws = [], ref;
  const hear = rate => { const p = say({ ref, rate, at: light(ws, list[i][2]) }); go.after(p); return p; };
  ask(box, r.say, async () => await say(r.say) && hear());
  async function show(speak) {
    const x = list[i], a = (await audio.getSurah(x[0])).v[x[1] - 1]; if (gone) return;
    ws = phrase(x, a, r.color); ref = [x[0], x[1], x[2], lastWord(x)]; await known(ws, x[0], x[1], x[2]); if (gone) return;
    card.replaceChildren(...ws.flatMap(w => [w, ' '])); again(card, 'in2'); dots.innerHTML = list.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('');
    if (speak) { go.rest(); hear(); }
  }
  card.addEventListener('click', () => hear());
  box.append(card, letterRow(r, r.color) || '', dots, foot(btn('mini turtle', 'Slower', '🐢', () => hear(.7)), go)); show(false);
  return () => { gone = true; };
};
// Press and hold: the ring fills, one beat for each count.
export const holdRule = (r, x) => withAyah(x[0], x[1], (a, _, box, turn) => {
  const BEAT = 620, line = r.hum ? 'hold_hum' : 'hold', ws = phrase(x, a, r.color), num = el('b', { text: '0' }); let t0 = 0, raf = 0, beat = 0, done = 0;
  const ring = el('button', { class: 'ring', type: 'button', 'aria-label': 'Press and hold', style: { '--f': 0 } }, num), after = el('div', { class: 'foot wait' }, nextBtn(turn));
  ask(box, line, () => say(line));
  const tick = () => { const f = (performance.now() - t0) / BEAT; ring.style.setProperty('--f', Math.min(1, f / r.count)); const n = Math.min(r.count, Math.floor(f)); if (n > beat) { beat = n; num.textContent = n; fx('beat'); again(num, 'hop'); } if (n >= r.count) return end(true); raf = requestAnimationFrame(tick); };
  const start = e => { e.preventDefault(); if (t0 || done > 1) return; hush(); ring.classList.add('on'); beat = 0; num.textContent = '0'; t0 = performance.now(); raf = requestAnimationFrame(tick); };
  function end(full) {
    if (!t0) return; cancelAnimationFrame(raf); t0 = 0; ring.classList.remove('on');
    if (!full) { ring.style.setProperty('--f', 0); num.textContent = '0'; say('hold_more'); return; }
    done++; fx('good'); after.classList.remove('wait'); after.querySelector('.go').ready(700); say({ ref: [x[0], x[1], x[2], lastWord(x)], at: light(ws, x[2]) });
    setTimeout(() => { if (done < 2) { ring.style.setProperty('--f', 0); num.textContent = '0'; } }, 1500);
  }
  ring.addEventListener('pointerdown', start); ['pointerup', 'pointercancel', 'pointerleave'].forEach(e => ring.addEventListener(e, () => end(false)));
  ring.addEventListener('contextmenu', e => e.preventDefault());
  ring.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); }); ring.addEventListener('keyup', () => end(false));
  box.append(el('div', { class: 'build phrase' }, ...ws.flatMap(w => [w, ' '])), ring, after);
  return () => cancelAnimationFrame(raf);
});
// Two baskets. The colour appears only after the answer.
export const sortRule = (r, x, yes) => withAyah(x[0], x[1], (a, _, box, turn) => {
  const ws = phrase(x, a, 'look'), ref = [x[0], x[1], x[2], lastWord(x)]; let wrong = 0, over = false; known(ws, x[0], x[1], x[2]);
  const hear = () => ({ ref, at: light(ws, x[2]) });
  ask(box, 'sort', () => say('sort', hear()));
  const card = el('button', { class: 'build phrase', type: 'button', 'aria-label': 'Hear it again', onclick: () => say(hear()) }, ...ws.flatMap(w => [w, ' ']));
  box.append(card, letterRow(r, r.color) || '', el('div', { class: 'baskets' }, ...r.sides.map((s, i) => el('button', { class: 'basket ' + (i ? 'b2' : 'b-' + r.color), type: 'button', 'data-ok': yes === !i, onclick: async e => {
    if (over) return; const b = e.currentTarget;
    if (yes === !i) { over = true; b.classList.add('yes'); fx('good'); turn.score(!wrong); ws.forEach(w => w.spans.forEach(sp => { if (sp.classList.contains('r-look')) sp.className = 'u r-' + (yes ? r.color : 'clear'); })); await Promise.race([say(hear(), pick(GOOD)), wait(6500)]); turn.next(); }
    else { wrong++; turn.score(false); again(b, 'no'); fx('soft'); say(r.say, hear()); }
  } }, el('span', { text: s })))));
});
// Which words of the ayah have the rule?
export const spotRule = (r, c, v, marks) => withAyah(c, v, (a, _, box, turn) => {
  const need = new Set(marks.map(x => x[2])), ws = a.w.map((x, i) => word(x.t, { color: 'none', marks: [] })); let wrong = 0; known(ws, c, v);
  const left = el('span', { class: 'left', text: need.size });
  ask(box, 'spot', () => say('spot'), left);
  ws.forEach((w, i) => { w.classList.add('tapw'); w.setAttribute('role', 'button'); w.tabIndex = 0; if (need.has(i + 1)) w.dataset.ok = 1; const hit = async () => {
    if (!need.size || w.classList.contains('done')) return;
    if (!need.has(i + 1)) { wrong++; turn.score(false); again(w, 'no'); fx('soft'); if (wrong > 1) ws[[...need][0] - 1].classList.add('hint'); say(listen([c, v, i + 1], w)); return; }
    need.delete(i + 1); w.classList.remove('hint'); w.classList.add('done'); left.textContent = need.size; fx('good');
    marks.filter(x => x[2] === i + 1).forEach(x => { for (let k = x[3]; k <= x[4]; k++) w.spans[k].classList.add('r-' + r.color); if (x[5]) for (let k = x[6]; k <= x[7]; k++) ws[x[5] - 1].spans[k].classList.add('r-' + r.color); });
    if (need.size) { say(listen([c, v, i + 1], w)); return; }
    turn.score(!wrong); await Promise.race([say(pick(GOOD), { ref: [c, v, 1, ws.length], at: light(ws) }), wait(14000)]); await wait(300); turn.next();
  }; w.addEventListener('click', hit); w.addEventListener('keydown', e => { if (e.key === 'Enter') hit(); }); });
  box.append(letterRow(r, r.color) || '', ayahBox(ws, v));
});
