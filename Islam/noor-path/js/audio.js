// Quran data loading and Sheikh Husary audio.
// Murattal chapter audio has word timings, so single words can be played in his voice.
// The teaching recitation (Al-Muallim, slow with repetition) is played per ayah.
const cache = new Map();
let index = null;
export async function getIndex() {
  if (!index) index = await (await fetch('data/index.json')).json();
  return index;
}
export async function getSurah(c) {
  if (!cache.has(c)) cache.set(c, fetch(`data/s/${String(c).padStart(3, '0')}.json`).then(r => r.json()));
  return cache.get(c);
}
let wordbank = null;
export async function getWordbank() {
  if (!wordbank) wordbank = await (await fetch('data/wordbank.json')).json();
  return wordbank;
}

const el = new Audio();
el.preload = 'auto';
let stopAt = null, onTick = null, endCb = null, raf = 0, token = 0;
function loop() {
  if (stopAt != null && el.currentTime * 1000 >= stopAt) { finish(); return; }
  onTick && onTick(el.currentTime * 1000);
  raf = requestAnimationFrame(loop);
}
function finish() {
  cancelAnimationFrame(raf); el.pause();
  const cb = endCb; stopAt = null; onTick = null; endCb = null;
  cb && cb();
}
el.addEventListener('ended', finish);
// Phones and tablets (especially iPad/iPhone) only allow sound after a tap.
// Unlock the player on the very first tap so later Husary playback is allowed.
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function unlock() {
  document.removeEventListener('pointerdown', unlock, true);
  if (el.src) return;
  el.src = SILENT; el.play().then(() => { if (el.src === SILENT) el.pause(); }).catch(() => {});
}
document.addEventListener('pointerdown', unlock, true);
export function stop() { token++; if (endCb || !el.paused) finish(); }
export const playing = () => !el.paused;

async function playRange(src, from, to, tick) {
  stop();
  const my = ++token;
  if (el.src !== src || el.error) el.src = src;
  const ok = await new Promise(r => {
    if (el.readyState >= 1) return r(true);
    const t = setTimeout(() => r(false), 6000);
    el.addEventListener('loadedmetadata', () => { clearTimeout(t); r(true); }, { once: true });
    el.addEventListener('error', () => { clearTimeout(t); r(false); }, { once: true });
  });
  if (my !== token || !ok) return false;
  el.currentTime = from / 1000;
  stopAt = to; onTick = tick;
  return new Promise(res => {
    endCb = res;
    el.play().then(() => { raf = requestAnimationFrame(loop); }).catch(() => { finish(); res(false); });
  });
}

// When each word and letter is recited: { "ayah": [[start, end, [[letter, time], ...], word], ...] } for each surah in data/t.
// Measured from the recording itself (see README). Letters are 0 or missing where the measurement was not sure. The word's
// number is there only where Husary goes back and says some words again; everywhere else the words are in order.
const times = new Map();
let rules = null;
const getJSON = path => fetch(path).then(r => { if (!r.ok) throw Error(path); return r.json(); });
export const getTiming = async c => {
  if (!times.has(c)) times.set(c, getIndex().then(i => (i.timed || []).includes(c) ? getJSON(`data/t/${String(c).padStart(3, '0')}.json`) : {}).catch(() => { times.delete(c); return {}; }));
  return times.get(c);
};
let course = null;
export const getTajweed = () => (course ||= getJSON('data/tajweed.json'));
export const getRules = () => (rules ||= getJSON('data/rules.json'));

// visits: the words in the order he says them. checked: whether the times were measured. If not, they are the times that
// Quran.com publishes: near enough to play a word, but nothing on the screen follows them.
async function wordTimes(c, n) {
  const [s, t] = await Promise.all([getSurah(c), getTiming(c)]), v = s.v[n - 1], own = t[n];
  const visits = own ? own.map((x, i) => ({ w: x[3] || i + 1, start: x[0], end: x[1], letters: x[2] || null })) : v.sg.map(g => ({ w: g[0], start: g[1], end: g[2], letters: null }));
  return { src: s.audio, v, visits, checked: !!own };
}
export const hasLetters = async (c, n, w) => !!(await wordTimes(c, n)).visits.findLast(x => x.w === w)?.letters;
export const isTimed = async (c, n) => (await wordTimes(c, n)).checked;

// Husary recites words from..to (1-based) of an ayah. at(word, letter) follows him: the word he is saying, and
// the last letter he has reached, or -1 where only the word is known. at(-1) where only the ayah is known. at(0) when he stops.
export async function playWords(c, n, { from = 1, to = 0, rate = 1, at } = {}) {
  stop(); const mine = token;
  const { src, v, visits, checked } = await wordTimes(c, n);
  if (mine !== token) return false;
  const count = v.w.length; to ||= count;
  const all = from === 1 && to === count;
  let b = visits.findLastIndex(x => x.w === to), a = b < 0 ? -1 : visits.findLastIndex((x, i) => i <= b && x.w === from);
  if (all) { a = 0; b = visits.length - 1; }
  const list = a >= 0 ? visits.slice(a, b + 1) : [];
  const start = !list.length || (all && !checked) ? v.a[0] : Math.max(0, list[0].start - 40);
  const end = !list.length || (all && !checked) ? v.a[1] : list.at(-1).end + (b === visits.length - 1 ? 120 : 20);
  let w0 = -9, l0 = -9;
  const tick = at && checked && (ms => {
    const x = list.findLast(x => ms >= x.start - 30); if (!x) return;
    let l = -1; for (const [u, t] of x.letters || []) if (ms >= t) l = u;
    if (x !== w0 || l !== l0) { w0 = x; l0 = l; at(x.w, l); }
  });
  if (at && !checked) at(-1, -1);
  el.defaultPlaybackRate = el.playbackRate = rate; el.preservesPitch = true;
  const ok = await playRange(src, start, end, tick);
  el.defaultPlaybackRate = el.playbackRate = 1;
  at && at(0, -1);
  return ok !== false;
}
// Some letters of a word, from Husary's own recitation, slowed down. a, b: the first and last letter. half: only the first part of the last one.
export async function playLetters(c, n, k, a, b, half) {
  stop(); const mine = token, { src, visits } = await wordTimes(c, n), x = visits.findLast(x => x.w === k); if (mine !== token || !x) return false;
  const l = x.letters || [], start = l.findLast(y => y[0] <= a)?.[1] ?? x.start, next = l.find(y => half ? y[0] >= b : y[0] > b)?.[1];
  el.defaultPlaybackRate = el.playbackRate = .6; el.preservesPitch = true;
  const ok = await playRange(src, Math.max(0, start - 30), next ? next + (half ? 80 : -10) : x.end, null); el.defaultPlaybackRate = el.playbackRate = 1; return ok !== false;
}
export const playAyah = (c, n, onWord) => playWords(c, n, { at: w => onWord && onWord(w) });

// Teaching recitation (slow, ayah by ayah).
export function playTeacher(c, n) {
  const src = `https://everyayah.com/data/Husary_Muallim_128kbps/${String(c).padStart(3, '0')}${String(n).padStart(3, '0')}.mp3`;
  stop();
  const my = ++token;
  el.src = src;
  return new Promise(res => {
    endCb = res;
    el.play().then(() => { if (my === token) raf = requestAnimationFrame(loop); }).catch(() => finish());
  });
}
