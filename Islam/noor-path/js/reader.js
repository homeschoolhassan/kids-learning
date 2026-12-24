// For the Quran pages: a word opened up letter by letter, and recording an ayah.
import { h, ICON, refLabel, toast, stopAll } from './ui.js';
import * as audio from './audio.js';
import * as store from './store.js';
import { LETTER_NAME } from './arabic.js';
import { unitPills } from './ui.js';

const TAJ = seg => Array.isArray(seg) ? `<span class="t-${seg[1]}">${seg[0]}</span>` : seg;
export const wordHTML = (w, taj) => taj && w.j ? w.j.map(TAJ).join('') : w.t;

export function openWordSheet(word, ref) {
  stopAll();
  const scrim = h('<div class="scrim"></div>');
  const sh = h(`<div class="sheet"><div class="navrow" style="margin-bottom:6px"><span class="muted small">${ref ? refLabel(ref) : ''}</span><button class="btn icon x" aria-label="Close">${ICON.close}</button></div></div>`);
  const close = () => { stopAll(); scrim.remove(); sh.remove(); };
  scrim.onclick = close; sh.querySelector('.x').onclick = close;
  document.body.append(scrim, sh);
  wordCard(word, ref).then(card => { if (sh.isConnected) { sh.append(card); card.play(); } });
}

// One word: Husary reads it slowly while its letters light up, or the whole word where letter times are not known.
async function wordCard(t, ref) {
  const { word, light } = await import('./games.js'), w = word(t), [c, v, k] = ref;
  w.dataset.letters = await audio.hasLetters(c, v, k) ? '1' : '0';
  const read = rate => audio.playWords(c, v, { from: k, to: k, rate, at: light([w], k) });
  const card = h(`<div class="slide"><div class="build"></div><div class="note"></div><div class="row c"><button class="btn primary slow">${ICON.play} Slowly</button><button class="btn hus">${ICON.spk} Husary</button></div></div>`);
  card.querySelector('.build').append(w);
  const note = card.querySelector('.note');
  w.classList.add('tap');
  w.spans.forEach((s, i) => { s.onclick = () => { w.spans.forEach(x => x.classList.toggle('right', x === s)); const u = w.units[i]; note.innerHTML = `<b>${(LETTER_NAME[u.b] || '').replace(/ \(.*/, '')}</b> ${unitPills(u)}`; }; });
  card.play = () => read(.6);
  card.querySelector('.slow').onclick = card.play; card.querySelector('.hus').onclick = () => read(1);
  return card;
}

// --- recorder ---
let rec = null, chunks = [], stream = null;
export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
export async function startRec() {
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const type = ['audio/webm', 'audio/mp4', 'audio/ogg'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
  rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
  chunks = [];
  rec.ondataavailable = e => chunks.push(e.data);
  rec.start();
}
export function stopRec() {
  return new Promise(res => {
    rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); res(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); rec = null; };
    rec.stop();
  });
}
export async function recordButton(meta, onSaved) {
  const b = h(`<button class="btn rec">${ICON.mic} Record</button>`);
  let on = false, t0 = 0;
  b.onclick = async () => {
    if (!on) {
      try { stopAll(); await startRec(); } catch { toast('Please allow the microphone to record.'); return; }
      on = true; t0 = Date.now(); b.classList.add('on'); b.innerHTML = `${ICON.stop} Stop`;
    } else {
      on = false; b.classList.remove('on'); b.innerHTML = `${ICON.mic} Record again`;
      const blob = await stopRec();
      const r = { ...meta, date: store.today(), time: Date.now(), secs: Math.round((Date.now() - t0) / 1000), blob, status: 'new' };
      r.id = await store.addRecording(r);
      onSaved && onSaved(r);
    }
  };
  return b;
}

export const toArabicNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
