// Hilal's voice. Every on-screen line has an id (js/lines.js).
// 1. If a human recording exists at voice/<id>.mp3 (listed in voice/manifest.json), it plays.
// 2. Otherwise the site's natural recorded voice reads the line (site/voice.js, loaded by nav.js).
//    Arabic script inside a line is never read by the English voice (Husary reads Arabic).
// After changing a line, record it again with site/voice/record.py, or the device's own voice reads it.
import { LINES } from './lines.js';
import { state } from './store.js';
let manifest = null, finish = null, turn = 0;
const v = new Audio();
async function load() {
  if (manifest) return manifest;
  try { manifest = new Set(await (await fetch('voice/manifest.json', { cache: 'no-cache' })).json()); }
  catch { manifest = new Set(); }
  return manifest;
}
load();
// nav.js adds site/voice.js to the page, and it can arrive after this file.
const shared = new Promise(res => {
  const look = (left = 100) => window.Voice || !left ? res(window.Voice) : setTimeout(look, 50, left - 1);
  look();
});

export const text = id => LINES[id] || id;
export const hasVoice = id => (manifest && manifest.has(id)) || state().settings.voiceOn !== false;
export function stopVoice() {
  turn++;
  v.pause();
  window.Voice?.stop();
  finish?.();   // whoever waits for the line to end can go on
  finish = null;
}

// What the English voice says for a line: no HTML and no Arabic script.
export function spoken(html) {
  return html.replace(/:\s*<span class="ar"[^>]*>.*?<\/span>\s*$/, '.')
    .replace(/<span class="ar"[^>]*>.*?<\/span>/g, ' this word ')
    .replace(/<[^>]+>/g, ' ').replace(/[؀-ۿݐ-ݿࢠ-ࣿ]+/g, ' ')
    .replace(/\s+/g, ' ').replace(/ ([.,?!])/g, '$1').trim().replace(/([^.?!])$/, '$1.');
}
export async function speak(id, vars = {}) {
  stopVoice();
  const mine = turn;
  await load();
  const human = manifest.has(id), voice = human || await shared;
  if (mine !== turn || !voice || (!human && state().settings.voiceOn === false)) return;
  return new Promise(res => {
    finish = res;
    if (human) {
      v.src = `voice/${id}.mp3`;
      v.onended = v.onerror = res;
      v.play().catch(res);
      return;
    }
    let t = text(id); for (const k in vars) t = t.replace(`{${k}}`, vars[k]);
    // 0.92 is the middle of the speed slider in the Parents tab.
    voice.say(spoken(t), { rate: (state().settings.voiceRate || 0.92) / 0.92, onend: res });
  });
}
export async function speakAll(ids) { for (const id of ids) await speak(id); }
