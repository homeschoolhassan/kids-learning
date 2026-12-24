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

// When each word and letter is recited, for Al-Fatiha and Juz Amma: { "112:1": [[start, end, [[letter, time], ...]], ...] }.
// Measured from the recording itself. Letters are left out where the measurement was not sure (see README).
let timing = null, rules = null;
const getJSON = path => fetch(path).then(r => { if (!r.ok) throw Error(path); return r.json(); });
export const getTiming = () => (timing ||= getJSON('data/timing.json').catch(() => ({})));
export const getRules = () => (rules ||= getJSON('data/rules.json'));

async function wordTimes(c, n) {
  const [s, t] = await Promise.all([getSurah(c), getTiming()]), v = s.v[n - 1];
  return { src: s.audio, v, words: t[`${c}:${n}`] || v.w.map((_, i) => { const g = v.sg.find(x => x[0] === i + 1); return g ? [g[1], g[2]] : null; }) };
}
export const hasLetters = async (c, n, w) => !!(await wordTimes(c, n)).words[w - 1]?.[2];

// Husary recites words from..to (1-based) of an ayah. at(word, letter) follows him: the word he is saying, and
// the last letter he has reached, or -1 where only the word is known. at(0) when he stops.
export async function playWords(c, n, { from = 1, to = 0, rate = 1, at } = {}) {
  stop(); const mine = token;
  const { src, v, words } = await wordTimes(c, n);
  if (mine !== token) return false;
  to ||= words.length;
  const first = words[from - 1], last = words[to - 1];
  const start = first ? Math.max(0, first[0] - 40) : v.a[0], end = last ? last[1] + (to === words.length ? 120 : 20) : v.a[1];
  let w0 = -1, l0 = -2;
  const tick = at && (ms => {
    let w = 0; for (let i = from - 1; i < to; i++) if (words[i] && ms >= words[i][0] - 30) w = i + 1;
    if (!w) return;
    let l = -1; for (const [u, t] of words[w - 1][2] || []) if (ms >= t) l = u;
    if (w !== w0 || l !== l0) { w0 = w; l0 = l; at(w, words[w - 1][2] ? l : -1); }
  });
  el.defaultPlaybackRate = el.playbackRate = rate; el.preservesPitch = true;
  const ok = await playRange(src, start, end, tick);
  el.defaultPlaybackRate = el.playbackRate = 1;
  at && at(0, -1);
  return ok !== false;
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
