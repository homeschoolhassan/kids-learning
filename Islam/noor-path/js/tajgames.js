// The cards and questions of the Tajweed course (js/tajweed.js). Like the games, each is play(box, turn).
import { el, glyph, word, light, known, phrase, lastWord, letterRow, ayahBox, ask, foot, nextBtn, btn, again, nameOf, sortRule, spotRule, holdRule, hearPick, echo } from './games.js';
import { shuffle, pick, wait, ICON, toast, refLabel } from './ui.js';
import { say, hush, fx } from './sound.js';
import * as audio from './audio.js';

const at = (D, key) => { const i = key.lastIndexOf('.'); return D.rules[key.slice(0, i)][+key.slice(i + 1)]; };
const wordsOf = async (c, v) => (await audio.getSurah(c)).v[v - 1];
const sample = (a, n) => shuffle(a).slice(0, n);

/* One example from the Quran: the letters of the rule are coloured, and a ring is drawn round them. */
async function example(x, color, ring = true) {
  const ws = phrase(x, await wordsOf(x[0], x[1]), color); await known(ws, x[0], x[1], x[2]);
  const ref = [x[0], x[1], x[2], lastWord(x)], part = { ref, at: light(ws, x[2]) };
  const card = el('button', { class: 'build phrase ring-' + color, type: 'button', 'aria-label': 'Hear it again', onclick: () => say(part) }, ...ws.flatMap(w => [w, ' ']));
  if (ring) circle(card, ws.flatMap(w => w.spans.filter(s => /\br-/.test(s.className))));
  return { card, part, slow: { ...part, rate: .7 }, label: el('small', { class: 'from', text: refLabel(x) }) };
}
function circle(card, marked) {
  const o = el('i', { class: 'circle', 'aria-hidden': 'true' });
  const place = () => {
    if (!card.isConnected || !marked.length) return;
    const c = card.getBoundingClientRect(), r = marked.map(s => s.getBoundingClientRect()), l = Math.min(...r.map(b => b.left)), e = Math.max(...r.map(b => b.right)), w = e - l + 12, h = Math.min(c.height * .9, parseFloat(getComputedStyle(marked[0]).fontSize) * 2.05);
    Object.assign(o.style, { left: (l + e) / 2 - c.left - w / 2 + 'px', width: w + 'px', top: (c.height - h) / 2 + 'px', height: h + 'px' });
  };
  card.append(o); new ResizeObserver(place).observe(card);
}

// A simple side view of the mouth. The place that makes the sound glows.
const MOUTH = `<svg viewBox="0 0 320 250" role="img"><path class="skin" d="M88 66C96 20 150 4 196 12c46 8 78 44 78 88 0 18-2 32-6 46-3 24-10 40-8 90H132c0-14-4-20-16-22-22-3-40 2-46-12-3-8 2-14 0-20-3-7-10-8-9-15 1-6 8-6 8-11 0-6-12-8-12-15 0-8 14-14 18-26 4-12 0-18 7-27z"/>
<path class="air" d="M82 146C100 138 116 132 138 122c26-12 66-10 82 16 8 14 8 40 6 98h-30c2-34 0-50-10-58-20 4-60 8-104-14z"/><path class="air" d="M80 104c30-6 60-14 96-10 24 2 40 14 46 34-20-14-56-20-90-8-20 6-36 10-52 10z"/>
<path class="tongue" d="M104 160c20-14 50-22 72-14 20 8 24 30 20 52-30-2-66-10-92-24z"/><path class="tooth" d="M92 137l10-4 2 17-8 1zM92 171l9 2-2-14-8 1z"/>
<path class="z tip" d="M104 160c8-7 18-12 28-14l6 22c-12 0-24 0-34 4z"/><path class="z middle" d="M132 146c12-5 24-6 34-4l-2 24c-9 0-18 1-26 2z"/><path class="z back" d="M166 142c20 4 32 20 32 44l-24-4c0-8-4-14-10-16z"/><path class="z side" d="M126 164c18-6 36-6 50 2l-4 12c-16-4-30-4-44-2z"/>
<path class="z teeth" d="M88 132l18-6 4 26 -6 12-14 2z"/><path class="z lips" d="M66 134c10-6 20-2 24 8-2 6-12 8-22 4-8-3-8-9-2-12zM68 158c8-4 18-2 22 4 0 8-10 12-20 8-8-3-8-9-2-12z"/><path class="z throat" d="M196 176c4 16 4 36 4 58h26c2-34 2-66-4-84-6 14-16 22-26 26z"/><path class="z nose" d="M78 104c30-6 62-14 98-10 22 2 38 12 46 32-22-12-56-18-90-6-20 6-36 10-54 10z"/><path class="z open" d="M92 144c24-14 40-22 60-26 30-6 60 0 68 22l-24 18c-16-20-60-18-92-2z"/></svg>`;
const mouth = place => { const m = el('div', { class: 'mouth on-' + place, html: MOUTH }); m.firstElementChild.setAttribute('aria-label', 'Where the sound comes from: ' + place); return m; };
const letterTiles = (list, lit) => el('div', { class: 'tletters' + (list.length > 8 ? ' many' : ''), dir: 'rtl' }, ...[...list].map(c => el('button', { type: 'button', 'aria-label': nameOf(c), 'data-c': c, onclick: () => { lit?.(c); say({ ar: c }); } }, glyph(c))));

/* Draws the picture of a card. Gives back what Hilal plays after his line. */
async function picture(D, spec, color) {
  if (!spec) return { nodes: [], play: [] };
  const [kind, a, b] = spec.split(':');
  if (kind === 'ex') { const e = await example(at(D, a), color); return { nodes: [e.card, e.label], play: [e.part], slow: e.slow }; }
  if (kind === 'two') {
    const labels = b.split(','), es = await Promise.all(a.split(',').map((k, i) => example(at(D, k), i ? 'clear' : color)));
    return { nodes: [el('div', { class: 'two' }, ...es.map((e, i) => el('div', {}, e.card, el('b', { text: labels[i] }))))], play: [es[0].part, { wait: 350 }, es[1].part] };
  }
  if (kind === 'pair') {
    const p = D.pairs[+a], es = await Promise.all([p[2], p[4]].map((x, i) => example(x, i ? 'clear' : 'look')));
    return { nodes: [el('div', { class: 'two' }, ...es.map((e, i) => el('div', {}, e.card, el('b', { text: p[3 + 2 * i] }))))], play: [es[0].part, { wait: 350 }, es[1].part] };
  }
  if (kind === 'letters') return { nodes: [letterTiles(a)], play: [...a].length < 8 ? [...a].map(c => ({ ar: c })) : [] };
  if (kind === 'mouth') return { nodes: [el('div', { class: 'where' }, mouth(a), letterTiles(b))], play: [...b].map(c => ({ ar: c })) };
  if (kind === 'text') return { nodes: [el('div', { class: 'ayah2' }, el('span', { class: 'ar w', lang: 'ar', dir: 'rtl', text: a }))], play: [] };
  const [c, v, from, to] = a.split('.').map(Number), ws = (await wordsOf(c, v)).w.slice(from - 1, to).map(x => word(x.t)); await known(ws, c, v, from);
  return { nodes: [ayahBox(ws, 0), el('small', { class: 'from', text: refLabel([c, v]) })], play: [{ ref: [c, v, from, to], at: light(ws, from) }], slow: { ref: [c, v, from, to], at: light(ws, from), rate: .7 } };
}
const later = (make, box) => { let gone = false; make(() => gone).catch(e => { console.error(e); if (!gone) toast('Check the internet connection and try again.'); }); return () => { gone = true; }; };

export const title = l => (box, turn) => {
  box.append(el('div', { class: 'taj-title' }, el('span', { class: 'pic', 'aria-hidden': 'true', text: l.unit.icon }), el('h1', { text: l.title }), el('p', { class: 'term', lang: 'ar', dir: 'rtl', text: l.ar }), el('p', { text: l.name }),
    el('ol', { class: 'plan' }, ...['Learn the rule', 'See it in the Quran', 'Practise', 'Take the test'].map(t => el('li', { text: t })))), foot(nextBtn(turn).ready()));
};
export const teach = (D, l, [line, spec], n, of) => (box, turn) => later(async gone => {
  const p = await picture(D, spec, l.color); if (gone()) return;
  const go = nextBtn(turn), run = async () => await say(line, ...p.play), hear = () => { const r = run(); go.after(r); return r; };
  const head = ask(box, line, hear); head.classList.add('teach'); head.before(el('small', { class: 'count2', text: `Learn · ${n} of ${of}` }));
  box.append(...p.nodes, foot(p.slow ? btn('mini turtle', 'Slower', '🐢', () => say(p.slow)) : el('span'), go));
});

// The rule in a real ayah. A long ayah is shown from a little before the example to a little after it.
export const inQuran = (l, marks) => (box, turn) => later(async gone => {
  const [c, v] = marks[0], a = await wordsOf(c, v), n = a.w.length, m = marks[0], long = n > 12;
  const from = long ? Math.max(1, m[2] - 3) : 1, to = long ? Math.min(n, lastWord(m) + 3) : n;
  const ws = a.w.slice(from - 1, to).map((w, i) => { const k = from + i; return word(w.t, { color: l.color, marks: marks.flatMap(x => [k === x[2] && [x[3], x[4]], k === x[5] && [x[6], x[7]]].filter(Boolean)) }); });
  await known(ws, c, v, from); if (gone()) return;
  const go = nextBtn(turn), hear = rate => { const p = say(...(rate ? [] : ['Listen for the coloured letters.']), { ref: [c, v, from, to], rate, at: light(ws, from) }); go.after(p); return p; };
  ask(box, 'Listen for the coloured letters.', () => hear()).before(el('small', { class: 'count2', text: 'In the Quran · ' + refLabel([c, v]) }));
  box.append(ayahBox(ws, to === n ? v : 0, 'real'), foot(btn('mini turtle', 'Slower', '🐢', () => hear(.7)), go));
});

// Two words that differ by one sound: which one did he read?
export const whichPair = p => hearPick(Math.random() < .5 ? [p[2].slice(0, 3), p[4].slice(0, 3)] : [p[4].slice(0, 3), p[2].slice(0, 3)]);
// Find the letter inside a word that he reads
export const findLetter = (D, c, pool) => (box, turn) => later(async gone => {
  const x = pick(D.letters[c]), e = await example(x, 'look', false); if (gone()) return;
  const line = 'Which letter is coloured? Say it out loud, then tap it.', opts = shuffle([c, ...sample([...pool].filter(k => k !== c), 2)]); let wrong = 0, over = false;
  ask(box, line, () => say(line, e.part));
  box.append(e.card, el('div', { class: 'tiles2' }, ...opts.map(k => el('button', { class: 'tile2', type: 'button', 'data-ok': k === c, 'aria-label': nameOf(k), onclick: async ev => {
    if (over) return; const b = ev.currentTarget;
    if (k !== c) { wrong++; turn.score(false); again(b, 'no'); fx('soft'); b.disabled = true; say({ ar: k }); return; }
    over = true; b.classList.add('yes'); fx('good'); turn.score(!wrong); await Promise.race([say({ ar: c }, e.part), wait(6000)]); turn.next();
  } }, glyph(k)))));
});

// ---------- the test: one try for each question, and then the reason ----------
// note(ok, name) is told how it went.
function options(box, turn, { ask: line, right, wrong, why, play = [], replay, nodes = [], note }) {
  const all = shuffle([right, ...wrong]); let over = false;
  const read = async () => { if (!await say(line, ...play)) return; for (const [i, t] of all.entries()) { els.forEach((e, k) => e.classList.toggle('lit', k === i)); if (!await say(t, { wait: 120 })) break; } els.forEach(e => e.classList.remove('lit')); };
  const go = nextBtn(turn); go.classList.add('wait'); const reason = el('p', { class: 'why', 'aria-live': 'polite' });
  const els = all.map(t => el('button', { class: 'answer', type: 'button', 'data-ok': t === right, onclick: ev => {
    if (over) return; over = true; const ok = t === right, b = ev.currentTarget; hush();
    els.forEach((e, k) => { e.classList.remove('lit'); if (all[k] === right) e.classList.add('yes'); else e.classList.add('dim'); }); if (!ok) { b.classList.add('miss'); b.classList.remove('dim'); }
    fx(ok ? 'good' : 'soft'); turn.score(ok); note?.(ok); reason.textContent = (ok ? 'Yes! ' : 'Not this time. ') + why; go.classList.remove('wait'); go.ready(500);
    say(ok ? 'good3' : 'try1', why, ...(replay || []));
  } }, t));
  const head = ask(box, line, read); head.classList.add('teach'); box.append(...nodes, el('div', { class: 'answers' }, ...els), reason, foot(go));
}
export const question = (Q, note) => (box, turn) => options(box, turn, { ...Q, note });
/* What do the coloured letters do? The answers are the two sides of a lesson, the signs, or the names of rules. */
export const look = ({ x, line, right, wrong, why }, note) => (box, turn) => later(async gone => {
  const e = await example(x, 'look'); if (gone()) return; options(box, turn, { ask: line, right, wrong, why, play: [e.part], replay: [{ wait: 200 }, e.part], nodes: [e.card], note });
});
/* Find the words of an ayah that have the rule */
export const spot = (l, marks, note) => { const g = spotRule({ ...l, say: '' }, marks[0][0], marks[0][1], marks); return (box, turn) => g(box, { ...turn, score: ok => { turn.score(ok); note?.(ok); }, next: () => turn.next() }); };

// ---------- putting a lesson and its test together ----------
const fits = (a, max) => a.filter(m => new Set(m.map(x => x[2])).size <= max);
export function lessonRounds(D, l) {
  const mine = l.rules.flatMap(k => D.rules[k]), other = (l.versus || []).flatMap(k => D.rules[k]), out = [title(l)];
  l.cards.forEach((c, i) => out.push(teach(D, l, c, i + 1, l.cards.length)));
  // Three ayat: from the search list where there is one, or else from the examples
  const used = new Set(l.cards.flatMap(c => (c[1] || '').match(/[a-z-]+\.\d+/g) || []).map(k => at(D, k)).filter(Boolean).map(x => x.join()));
  const fresh = [...mine.filter(x => !used.has(x.join())), ...mine], seen = new Set();
  const real = (l.spot ? sample(D.ayat[l.spot], 3) : l.rules.length > 1 ? l.rules.map(k => [D.rules[k].find(x => !used.has(x.join())) || D.rules[k][0]]) : sample(fresh.slice(0, 12), 3).map(x => [x])).filter(m => !seen.has(m[0].slice(0, 2).join()) && seen.add(m[0].slice(0, 2).join()));
  out.push(...real.slice(0, 4).map(m => inQuran(l, m)));
  const r = { ...l, say: l.cards.find(c => /^ex:/.test(c[1]))?.[0] };
  if (l.versus) out.push(...shuffle([...sample(mine, 2).map(x => [x, true]), ...sample(other, 2).map(x => [x, false])]).map(([x, yes]) => sortRule(r, x, yes)));
  if (l.count && mine.length) out.push(holdRule(r, pick(mine.slice(0, 10))));
  if (l.pairs) out.push(...sample(l.pairs, 3).map(i => whichPair(D.pairs[i])));
  if (l.find) out.push(...sample([...l.find].filter(c => D.letters[c]?.length), 4).map(c => findLetter(D, c, [...l.find].filter(k => D.letters[k]?.length))));
  if (l.spot) out.push(spotRule(r, ...((m => [m[0][0], m[0][1], m])(pick(fits(D.ayat[l.spot], 3))))));
  if (mine.length) { const e = pick(mine.slice(0, 8)); out.push(echo(e[0], e[1], [e[2], lastWord(e)])); }
  return out;
}
const RULE_ASK = 'Look at the coloured letters, and listen. Which one is it?';
/* The questions of one lesson: { id, make(note) }. An id is kept when it is missed, so that it comes back in a review. */
export function bank(D, l) {
  const out = l.quiz.map((Q, i) => ({ id: `${l.id}.q${i}`, kind: 'know', make: n => question(Q, n) }));
  const from = (keys, right, wrong, why) => keys.flatMap(k => sample(D.rules[k], 6).map(x => ({ id: `${l.id}.x`, kind: 'look', make: n => look({ x, line: RULE_ASK, right, wrong, why }, n) })));
  if (l.versus) out.push(...from(l.rules, l.sides[0], [l.sides[1]], `The answer is: ${l.sides[0]}.`), ...from(l.versus, l.sides[1], [l.sides[0]], `The answer is: ${l.sides[1]}.`));
  if (l.names) for (const k of l.rules) out.push(...from([k], l.names[k], sample(Object.values(l.names).filter(t => t !== l.names[k]), 2), `The answer is: ${l.names[k]}.`));
  if (l.pairs) out.push(...l.pairs.map(i => ({ id: `${l.id}.p${i}`, kind: 'look', make: n => scored(whichPair(D.pairs[i]), n) })));
  if (l.find) out.push(...[...l.find].filter(c => D.letters[c]?.length).map(c => ({ id: `${l.id}.f`, kind: 'look', make: n => scored(findLetter(D, c, [...l.find].filter(k => D.letters[k]?.length)), n) })));
  if (l.spot) out.push(...fits(D.ayat[l.spot], 3).map(m => ({ id: `${l.id}.s`, kind: 'spot', make: n => spot(l, m, n) })));
  return out;
}
const scored = (g, note) => (box, turn) => g(box, { ...turn, score: ok => { turn.score(ok); note?.(ok); } });
/* Rules that can be told apart by looking, for the mixed tests. Those that overlap are left out. */
const ALONE = new Set(['b2', 'b6', 'c1', 'c2', 'c3', 'c4', 'c6', 'c7', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'e1', 'e2', 'e3', 'e4', 'e5', 'f3', 'f4', 'f5', 'f7', 'f9', 'g3', 'g5']);
const short = l => l.title.split(':')[0];
export function named(D, l, pool) {
  if (!ALONE.has(l.id)) return [];
  const rest = pool.filter(o => o !== l && ALONE.has(o.id) && !(/^c[34]$/.test(l.id) && /^c[34]$/.test(o.id))); if (rest.length < 2) return [];
  return sample(D.rules[l.rules[0]], 4).map(x => ({ id: `${l.id}.n`, kind: 'look', make: n => look({ x, line: RULE_ASK, right: short(l), wrong: sample(rest, 2).map(short), why: `This is the rule: ${short(l)}.` }, n) }));
}
