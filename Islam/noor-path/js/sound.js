// Letter names (a real person's recordings), small game sounds, and a way to say several things in a row.
import { speak, stopVoice } from './voice.js';
import * as audio from './audio.js';

let ctx = null;
export function context() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}
// An iPad only allows sound after a tap, and its silent switch mutes games unless the page says it plays media.
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older browsers */ }
['pointerdown', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, context, { capture: true }));

function tone(freq, start, dur, type = 'triangle', vol = .14) {
  const c = context(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + start;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
}
const FX = {
  tap: () => tone(520, 0, .07, 'triangle', .09),
  join: () => { tone(660, 0, .09); tone(880, .06, .16); },
  good: () => { tone(660, 0, .18); tone(990, .09, .28); },
  soft: () => { tone(230, 0, .2, 'sine', .11); tone(190, .1, .22, 'sine', .1); },
  pop: () => { tone(880, 0, .08, 'square', .05); tone(1320, .04, .1); },
  beat: () => tone(440, 0, .12, 'sine', .14),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .11, .35))
};
export const fx = name => FX[name]();

const DIR = '../Arabic/voice/';
const list = fetch(DIR + 'index.json').then(r => r.json()).then(l => new Map(l.map((t, i) => [t, i]))).catch(() => new Map());
const buffers = new Map();
let source = null, turn = 0;
export const hasClip = async text => (await list).has(text);
async function clip(text) {
  const n = (await list).get(text), c = context();
  if (n === undefined || !c) return false;
  if (!buffers.has(n)) {
    const got = fetch(`${DIR}${n}.mp3`).then(r => { if (!r.ok) throw Error('clip'); return r.arrayBuffer(); }).then(b => c.decodeAudioData(b));
    got.catch(() => buffers.delete(n)); buffers.set(n, got);
  }
  const mine = turn;
  try {
    const buffer = await buffers.get(n);
    if (mine !== turn) return false;
    return await new Promise(done => {
      source = c.createBufferSource(); source.buffer = buffer; source.connect(c.destination);
      source.onended = () => done(true); source.start(); setTimeout(() => done(true), buffer.duration * 1000 + 400);
    });
  } catch { return false; }
}
export function hush() {
  turn++; stopVoice(); audio.stop();
  try { source?.stop(); } catch { /* already over */ }
}
// say('line id', { ar: 'ب' }, { ref: [c, v, w], at }) one after another. A new say() or hush() cuts it off,
// and then the answer is false.
export async function say(...parts) {
  hush(); const mine = turn;
  for (const p of parts.filter(Boolean)) {
    if (typeof p === 'string') await speak(p);
    else if (p.ar) await clip(p.ar);
    else if (p.ref) { const [c, v, from, to] = p.ref; await audio.playWords(c, v, { from, to: to || from, rate: p.rate, at: p.at }); }
    else if (p.wait) await new Promise(r => setTimeout(r, p.wait));
    if (mine !== turn) return false;
  }
  return true;
}
