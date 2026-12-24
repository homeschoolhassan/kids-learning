// Turns a step of the path into the games that teach it.
import * as G from './games.js';
import * as audio from './audio.js';
import * as store from './store.js';
import { shuffle, pick } from './ui.js';
import { analyse, baseOf } from './arabic.js';
import { knownLetters, STAGES, UNITS, isLit } from './path.js';
import { hasClip } from './sound.js';

const sample = (a, n) => shuffle(a).slice(0, n);
const WAQF = /[ۖ-ۜ۞۩]/;
/* Words that end an ayah are recited with their last vowel quiet, so games about vowels use words from the middle. */
let bank = null;
async function words() {
  if (bank) return bank;
  const all = (await audio.getWordbank()).filter(w => !WAQF.test(w.t) && w.len >= 2), out = [];
  for (const w of all) { const s = await audio.getSurah(w.r[0]); if (w.r[2] < s.v[w.r[1] - 1].w.length) out.push(w); }
  return (bank = out);
}
/* Short words first, and those whose letter times are known, so that the light can follow every letter. */
async function some(ok, n, max = 5) {
  const list = (await words()).filter(w => w.len <= max && ok(w)), good = [];
  for (const w of shuffle(list.slice(0, 40))) if (good.length < n && !good.some(g => g.t === w.t) && await audio.hasLetters(...w.r)) good.push(w);
  for (const w of shuffle(list)) if (good.length < n && !good.some(g => g.t === w.t)) good.push(w);
  return good;
}
const similar = (w, list) => [w.r, ...sample(list.filter(x => x.t !== w.t && Math.abs(x.len - w.len) <= 1), 2).map(x => x.r)];
const signWords = s => typeof s.words === 'function' ? s.words : w => w.f.includes(s.has) && !s.not.some(f => w.f.includes(f));

async function letters(s) {
  const L = s.letters, pool = [...new Set([...knownLetters(), ...L])];
  const out = L.flatMap(c => [G.meet(c), G.trace(c), G.find(c, pool)]);
  out.push(G.bubbles(pick(L), pool), ...shuffle(L).map(c => G.find(c, pool)), G.pairs([...new Set([...L, ...sample(pool, 3)])].slice(0, 3)));
  return out;
}
async function hidden(letters, n) { /* a letter to find inside a word */
  const list = await words(), out = [];
  for (const c of sample([...letters], n)) { const w = pick(list.filter(w => w.len >= 3 && w.len <= 5 && analyse(w.t).filter(u => baseOf(u.b) === c).length === 1).slice(0, 12)); if (w) out.push(G.tapIn(w.r, null, c)); }
  return out;
}
async function join(s) {
  const [a, b, c] = s.words, out = [G.build(a, 0)];
  if (s.shapes) out.push(...[...s.shapes].slice(0, 2).map(x => G.shapes(x)));
  out.push(G.build(a, 1), G.build(b, 1));
  if (s.tap) out.push(...(await some(w => G.canTap(w.t, s.tap), 2)).map(w => G.tapIn(w.r, s.tap)));
  if (s.letters || s.shapes) out.push(...await hidden(s.letters || s.shapes, 3));
  out.push(G.build(c, 2), G.slide(c));
  const w = pick(await some(w => w.len === 3, 4)), list = await words(); out.push(G.hearPick(similar(w, list.filter(x => x.len <= 4))));
  return out;
}
async function sign(s) {
  const ok = signWords(s), list = (await words()).filter(w => ok(w) && w.len <= 6), w = await some(ok, 6), out = [];
  if (s.sounds) { const have = []; for (const t of s.sounds) if (await hasClip(t)) have.push(t); if (have.length > 2) out.push(G.meetSounds(have.slice(0, 3), s.say), ...sample(have, 3).map(t => G.find(t, have.filter(x => x[0] === t[0])))); }
  if (s.tap) out.push(G.showSign(s.say, s.tap, w.slice(0, 2).map(x => x.r)), ...w.filter(x => G.canTap(x.t, s.tap)).slice(0, 2).map(x => G.tapIn(x.r, s.tap)));
  out.push(G.build(w[0].r, 1), G.build(w[1].r, 2), G.slide(w[2].r), G.hearPick(similar(w[3], list)), G.build(w[4].r, 3), G.hearPick(similar(w[5], list)));
  return out;
}
const stop = async () => [G.follow(112, 1), G.stopPick([112, 1, 4], 'ahad', 'ahadun'), G.stopPick([114, 1, 4], 'an-naas', 'an-naasi'), G.stopPick([113, 1, 4], 'al-falaq', 'al-falaqi'), G.stopPick([110, 3, 7], 'tawwaabaa', 'tawwaaban'), G.stopPick([105, 1, 7], 'al-feel', 'al-feeli'), G.echo(112, 1)];

/* A surah or a page is read in small parts. A long ayah is cut where the mushaf has a stopping mark, or after about a line. */
const STOP = /[ۖۗۚۛۘ]/;
export function cut(w) {
  const out = []; let from = 1;
  w.forEach((x, i) => { const n = i + 2 - from, left = w.length - i - 1; if (left && left > 2 && ((STOP.test(x.t) && n >= 4) || n >= 12)) { out.push([from, i + 1]); from = i + 2; } });
  return [...out, [from, w.length]];
}
const SIZE = { surahs: 10, amma: 20 };
export async function chunk(u) {
  const s = await audio.getSurah(u.c), st = store.state(), done = st.readDone, all = [];
  for (let v = u.from || 1; v <= (u.to || s.v.length); v++) { const w = s.v[v - 1].w; for (const [from, to] of cut(w)) all.push({ v, from, to, end: to === w.length, whole: from === 1 && to === w.length }); }
  let at = (st.at ||= {})[u.id];
  if (at === undefined) { at = isLit(u.id) ? 0 : all.findIndex(p => !done[`${u.c}:${p.v}`]); if (at < 0) at = 0; }
  if (!all[at]) at = 0;
  const most = SIZE[u.stage.id] || 34, list = []; let size = 0, i = at;
  for (; i < all.length; i++) { size += all[i].to - all[i].from + 1; if (list.length && (size > most || list.length > 4)) break; list.push(all[i]); }
  return { list, at, next: i, last: i >= all.length, of: all.length, ayat: list.filter(p => p.end).map(p => p.v) };
}
async function surah(s, part) {
  const out = [], short = s.kind === 'read';
  part.list.forEach((p, i) => {
    const k = p.to - p.from + 1, r = p.whole ? null : [p.from, p.to], sort = k > 2 && k < 16 && G.order(s.c, p.v, r), tap = k > 1 && G.tapRead(s.c, p.v, r);
    out.push(G.follow(s.c, p.v, r), ...(short ? [i % 2 ? sort || tap : tap] : [tap, sort]), G.echo(s.c, p.v, r, true));
  });
  if (part.list.length > 1) out.push(G.readAlone(s.c, part.list));
  return out.filter(Boolean);
}
async function rule(s) {
  const R = await audio.getRules(), all = s.rules.flatMap(id => R[id]), other = (s.versus || []).flatMap(id => R[id]);
  /* One example from each rule that the step covers, and short phrases before long ones */
  const len = {}; for (const x of [...all, ...other]) { const v = (await audio.getSurah(x[0])).v[x[1] - 1]; len[x] = [x[2], x[5]].filter(Boolean).reduce((a, k) => a + v.w[k - 1].t.length, 0); }
  const short = l => shuffle([...l].sort((a, b) => len[a] - len[b]).slice(0, Math.max(8, l.length / 3 | 0)));
  const mine = short(all), first = s.rules.map(id => short(R[id])[0]), show = [...first, ...mine.filter(x => !first.includes(x))].slice(0, 3);
  const out = [G.learnRule(s, show)];
  if (s.count) out.push(G.holdRule(s, mine[0]));
  if (s.versus) out.push(...shuffle([...mine.slice(1, 3).map(x => [x, true]), ...short(other).slice(0, 2).map(x => [x, false])]).map(([x, yes]) => G.sortRule(s, x, yes)));
  const ayat = {}; all.forEach(x => (ayat[x[0] + ':' + x[1]] ||= []).push(x));
  const size = k => { const [c, v] = k.split(':'); return audio.getSurah(+c).then(d => d.v[v - 1].w.length); }, fit = [];
  for (const k of shuffle(Object.keys(ayat))) { const n = await size(k), m = new Set(ayat[k].map(x => x[2])).size; if (n >= 3 && n <= 9 && m <= 3 && m < n) fit.push(k); if (fit.length > 1) break; }
  out.push(...fit.map(k => { const [c, v] = k.split(':').map(Number); return G.spotRule(s, c, v, ayat[k]); }));
  const e = show[1] || show[0]; out.push(G.echo(e[0], e[1], [e[2], e[5] || e[2]]));
  return out;
}
export const roundsFor = async (s, part) => ({ letters, join, sign, stop, surah, read: surah, rule })[s.kind](s, part);

/* Six quick questions about everything before a stage */
export async function checkFor(stage) {
  const k = STAGES.indexOf(stage), out = [], list = (await words()).filter(w => w.len <= 5);
  if (k === 1) return sample(Object.keys(G.PICTURES).filter(c => c !== 'ء'), 6).map(c => G.find(c, Object.keys(G.PICTURES)));
  const kinds = k === 2 ? [w => w.len === 3, w => w.len === 4] : ['sukun', 'shadda', 'long', 'tanween', 'quiet'].map(f => w => w.f.includes(f));
  for (let i = 0; i < 6; i++) { const pool = list.filter(kinds[i % kinds.length]), w = pick(pool.slice(0, 40)); out.push(G.hearPick(similar(w, pool.length > 6 ? pool : list))); }
  if (k > 4) { const r = shuffle(STAGES.slice(4, k).flatMap(s => s.steps).filter(s => s.versus)).slice(0, 4), R = await audio.getRules(); r.forEach((s, i) => { const yes = i % 2 === 0; out[i] = G.sortRule(s, pick(yes ? s.rules.flatMap(x => R[x]) : s.versus.flatMap(x => R[x])), yes); }); }
  return out;
}

/* Games to play again, from what the child already knows */
export const PLAY = [
  { id: 'build', icon: '🧩', title: 'Build words', make: async () => (await some(w => fits(w), 5)).map((w, i) => G.build(w.r, i < 2 ? 2 : 3)) },
  { id: 'listen', icon: '👂', title: 'Listen and find', make: async () => { const l = (await words()).filter(w => w.len <= 5 && fits(w)); return sample(l, 6).map(w => G.hearPick(similar(w, l))); } },
  { id: 'bubbles', icon: '🫧', title: 'Letter bubbles', make: async () => { const k = knownLetters(); return sample(k, 3).map(c => G.bubbles(c, k)); } },
  { id: 'slide', icon: '✨', title: 'Slide and read', make: async () => (await some(w => fits(w), 5)).map(w => G.slide(w.r)) },
  { id: 'rules', icon: '🔎', title: 'Tajwid detective', needs: () => UNITS.some(u => u.kind === 'rule' && isLit(u.id)), make: async () => { const u = shuffle(UNITS.filter(u => u.kind === 'rule' && isLit(u.id))).slice(0, 3); return (await Promise.all(u.map(rule))).flatMap(r => r.slice(1, -1)).slice(0, 9); } },
  { id: 'again', icon: '🔁', title: 'Words to try again', needs: () => store.dueWeak().length > 2, make: async () => { const l = (await words()).filter(w => w.len <= 6); return store.dueWeak().filter(w => w.ref?.length === 3).slice(0, 6).map(w => G.hearPick([w.ref, ...sample(l.filter(x => x.t !== w.t), 2).map(x => x.r)])); } }
];
const NEED = { sukun: 's2', shadda: 's3', long: 's4', tanween: 's5', quiet: 's6', wasl: 's6' };
const fits = w => w.f.every(f => !NEED[f] || isLit(NEED[f]));
