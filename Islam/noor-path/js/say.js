// How to say a word of the mushaf: its sounds in English letters, cut into pieces a child can say one at a time.
//   نَسۡتَعِينُ  ->  nas · ta · ᶜee · nu
// An item is one letter's part: { u: its place in analyse(word), en, kind, c: the consonant, v: the vowel, a, i or u }.
//   open    a letter with its vowel            na
//   long    a letter that stretches a vowel    (nothing new to say: the vowel before it gets longer)
//   close   a letter with no vowel             s, said with the piece before it
//   twice   the first half of a shadda         b, said with the piece before it. The second half is an open item
//   name    a letter read by its name          at the start of some surahs
//   quiet   a letter that is not read
import { analyse, FATHA, KASRA, DAMMA, SHADDA, DAGGER, WASL, TANWEEN, TANWEEN_FATH, TANWEEN_KASR, SILENT_CIRCLE, MADDAH } from './arabic.js';

export const EN = {
  'ا': '', 'أ': '’', 'إ': '’', 'آ': '’', 'ء': '’', 'ؤ': '’', 'ئ': '’', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh',
  'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ᶜ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ى': 'y', 'ة': 't'
};
const NAMES = { 'ا': 'alif', 'ل': 'laam', 'م': 'meem', 'ص': 'ṣaad', 'ر': 'raa', 'ك': 'kaaf', 'ه': 'haa', 'ي': 'yaa', 'ع': 'ᶜayn', 'ط': 'ṭaa', 'س': 'seen', 'ح': 'ḥaa', 'ق': 'qaaf', 'ن': 'noon' };
const LONG = { a: 'aa', i: 'ee', u: 'oo' };
const HAMZA = /[\u0654\u0655]/, SMALL_I = /[\u06E6\u06E7]/, SMALL_U = /\u06E5/;
// A small meem beside a vowel is tanween before Baa.
const TAN = m => TANWEEN.test(m) || (/[\u06E2\u06ED]/.test(m) && /[\u064E-\u0650]/.test(m));
// The small diamond under Raa in 11:41 leans the vowel towards ee.
const LEAN = '\u06EA';
const vowelOf = m => m.includes(LEAN) ? 'i' : m.includes(FATHA) || TANWEEN_FATH.test(m) ? 'a' : m.includes(KASRA) || TANWEEN_KASR.test(m) ? 'i' : m.includes(DAMMA) || TANWEEN.test(m) ? 'u' : '';

// A word may start with a joining Alif. When a child starts on it, it takes a vowel: a in "al", or it follows the third letter.
const NOUN = /^ٱ(سۡم|بۡن|مۡر|ثۡن)/, KASR_VERB = /^ٱ(مۡشُو|قۡضُو|ئۡتُو|بۡنُو|مۡضُو)/;
function waslVowel(word, us) {
  if (us[1]?.b === 'ل' && !(us[1].sukun && us[2]?.b === 'ت')) return 'a'; // al. Before Taa it would be quiet, so ٱلۡتَ is a verb.
  if (NOUN.test(word) || KASR_VERB.test(word)) return 'i';
  const v = us.slice(1).map(u => vowelOf(u.m)).filter(Boolean);
  return v[0] === 'u' ? 'u' : 'i';
}

// start: the child begins with this word. stop: he stops after it. at: [surah, ayah, word], for the letters read by name.
export function sounds(word, { start = true, stop = false } = {}) {
  const us = analyse(word), out = [], mark = us[0]?.b === '۞';
  // Some words carry a hamza among the marks of the letter before it.
  const parts = us.flatMap(u => {
    // and a few carry a small Yaa or Noon with a sound of its own.
const y = u.m.match(/^(.*)ـ(\u06E8|(?=[^ـ]*\u06E7)(?=[^ـ]*[\u064E-\u0651])[^ـ]*)$/) || u.m.match(/^(.*)\u06E6(\u064E)$/);
    if (y) return [{ u: u.i, b: u.b, m: y[1] }, { u: u.i, b: y[2] === '\u06E8' ? 'ن' : 'ي', m: y[2].replace(/[\u06E7\u06E8]/g, '') }];
    const k = u.m.search(HAMZA); if (k < 0 || (u.b === 'ا' || u.b === 'و' || u.b === 'ى' || u.b === 'ي') && !/[ـ\u06E1]/.test(u.m.slice(0, k))) return [{ u: u.i, b: k < 0 ? u.b : 'ء', m: u.m.replace(HAMZA, ''), s: u.s }];
    const t = u.m.indexOf('ـ'), cut = t >= 0 && t < k ? t : k;
    return [{ u: u.i, b: u.b, m: u.m.slice(0, cut) }, { u: u.i, b: 'ء', m: u.m.slice(cut).replace(HAMZA, '').replace('ـ', '') }];
  });
  const named = !parts.some(p => vowelOf(p.m) || /\u06E1/.test(p.m));
  if (named && us.every(u => NAMES[u.b])) return us.map(u => ({ u: u.i, b: u.b, s: u.s, en: NAMES[u.b], kind: 'name', c: '', v: '' }));
  let prev = ''; // the vowel that has just been said
  parts.forEach((p, i) => {
    const { b, m } = p, next = parts[i + 1], open = b === 'أ' && !vowelOf(m) && m.includes(MADDAH), v = open ? 'a' : vowelOf(m), own = { u: p.u, b, m, s: p.s || b + m, en: '', kind: 'quiet', c: '', v: '' };
    if (b === '۞') { out.push(own); return; }
    if (b === WASL) { if (i === (mark ? 1 : 0) && start) { own.v = prev = mark ? waslVowel(word.slice(1), us.slice(1)) : waslVowel(word, us); own.kind = 'open'; } out.push(own); return; }
    if (SILENT_CIRCLE.test(m) || (b === 'ل' && !m && parts[i - 1]?.b === WASL && next?.m.includes(SHADDA))) { out.push(own); return; }
    // The name of Allah has a long aa that is not written.
    const allah = b === 'ل' && v === 'a' && m.includes(SHADDA) && next?.b === 'ه' && !/\u06E1/.test(next.m) && parts[i - 1]?.b === 'ل';
    const small = SMALL_I.test(m) ? 'i' : SMALL_U.test(m) ? 'u' : '';
    const last = out.findLast(x => x.kind !== 'quiet');
    const stretch = () => { if (last && last.v) { last.long = true; last.far = true; } own.kind = 'long'; out.push(own); };
    // a letter that only stretches the vowel before it
    if (!v && !m.includes(SHADDA) && !/\u06E1/.test(m)) {
      if (m.includes(DAGGER) && 'ىوا'.includes(b)) { if (prev !== 'a' && last?.v && !last.m?.includes(LEAN)) last.v = 'a'; stretch(); return; }
      if ((b === 'ا' && prev === 'a') || (b === 'و' && prev === 'u') || ((b === 'ي' || b === 'ى') && prev === 'i') || (b === 'ى' && prev === 'a')) { if (last?.tan) { out.push(own); return; } stretch(); return; }
      if (b === 'ا') { out.push(own); return; }
    }
    const c = b === 'ا' ? '' : EN[b] ?? '';
    if (m.includes(SHADDA) && (prev || (out.length && !last))) out.push({ ...own, kind: 'twice', c, s: b + '\u06E1' });
    own.c = c; own.v = v; own.kind = v ? 'open' : 'close';
    if (v) { own.tan = TAN(m); own.long = (b === 'س' && word.startsWith('لِيَسُـ')) || m.includes(DAGGER) || !!small || open || allah; }
    out.push(own); prev = v;
    // a small Yaa or Waaw that has a vowel of its own word before it
    if (!v && small && last) { last.long = true; }
  });
  if (stop) {
    const e = out.findLast(x => x.kind !== 'quiet' && x.kind !== 'long'), k = out.indexOf(e), tail = out[k + 1]?.kind === 'long';
    if (e?.kind === 'open') {
      const b = e.b;
      if (b === 'ة') { e.c = 'h'; e.cut = true; e.kind = 'close'; e.v = ''; e.tan = e.long = false; }
      else if (e.tan && e.v === 'a') { e.tan = false; e.long = true; }
      else if (!tail && !(e.long && e.v === 'a')) { e.kind = 'close'; e.v = ''; e.tan = e.long = false; e.cut = true; if (out[k - 1]?.kind === 'twice') { e.kind = 'quiet'; e.held = true; out[k - 1].hold = true; } }
    }
  }
  const first = out.find(x => x.kind !== 'quiet');
  out.forEach(x => {
    if (x.kind === 'quiet' || x.kind === 'long' || x.kind === 'name') return;
    const c = x.c === '’' && x === first ? '' : x.c;
    x.own = c + (x.v ? (x.long && !x.far ? LONG[x.v] : x.v) + (x.tan ? 'n' : '') : ''); // by itself, before the stretch that follows
    x.en = c + (x.v ? (x.long ? LONG[x.v] : x.v) + (x.tan ? 'n' : '') : '') + (x.hold ? c : '');
  });
  return out;
}

// The pieces to say, in order: { en, items }. A letter with no vowel closes the piece before it.
export function pieces(items) {
  const out = []; let lead = [];
  items.forEach(x => {
    const cur = out.at(-1);
    if (x.kind === 'open' || x.kind === 'name') { out.push({ items: [...lead, x] }); lead = []; }
    else if (cur && (x.kind !== 'quiet' || x.held)) { cur.items.push(...lead, x); lead = []; }
    else if (cur && !lead.length && !items.slice(items.indexOf(x)).some(y => y.kind === 'open')) cur.items.push(x);
    else lead.push(x);
  });
  if (lead.length) (out.at(-1) ? out.at(-1).items : (out.push({ items: [] }), out[0].items)).push(...lead);
  out.forEach(p => {
    p.en = p.items.map(x => x.en).join('');
    // "ay" and "aw" are one sound; "iy" at the end of a word is a long ee, and "uw" a long oo.
    if (p === out.at(-1)) p.en = p.en.replace(/iy$/, 'ee').replace(/uw$/, 'oo').replace(/iyy$/, 'eey');
  });
  return out;
}
export const spell = (word, how) => { const p = pieces(sounds(word, how)); return p.map(x => x.en).join(p[0]?.items.some(i => i.kind === 'name') ? ' ' : ''); };

// ---------- hearing the pieces ----------
// data/w/NNN.json has, for each word of a surah, its meaning and where to cut a slow recording of it (data/w.py makes the files):
// { v: { ayah: [[meaning, cut], ...] }, cuts: [[surah, ayah, word, stop, end, start of each item ...], ...] } with times in ms.
const files = new Map(), clips = new Map();
export async function wordInfo(c, v, k) {
  const id = String(c).padStart(3, '0');
  if (!files.has(c)) { const got = fetch(`data/w/${id}.json`).then(r => { if (!r.ok) throw Error(id); return r.json(); }); got.catch(() => files.delete(c)); files.set(c, got); }
  const f = await files.get(c).catch(() => null), w = f?.v[v]?.[k - 1]; if (!w) return { means: '', stop: false, cut: null };
  const x = w[1] < 0 ? null : f.cuts[w[1]];
  return { means: w[0], stop: !!x?.[3], cut: x && { ref: x.slice(0, 3), end: x[4], at: x.slice(5) } };
}
// The recordings are the word-by-word ones of Quran.com.
export function wordClip(ref, context) {
  const id = ref.map(n => String(n).padStart(3, '0')).join('_');
  if (!clips.has(id)) {
    const got = fetch(`https://audio.qurancdn.com/wbw/${id}.mp3`).then(r => { if (!r.ok) throw Error(id); return r.arrayBuffer(); }).then(b => context.decodeAudioData(b));
    got.catch(() => clips.delete(id)); clips.set(id, got); if (clips.size > 40) clips.delete(clips.keys().next().value);
  }
  return clips.get(id);
}
