// Builds data/tajweed.json: real examples of every tajwid rule, for the Tajweed tab. Run: node data/tajweed.mjs
// An example is [surah, ayah, word, first letter, last letter, (next word, first letter, last letter)], as in rules.json.
// Each rule is read from the marks of the mushaf. Where Quran.com's tajweed data also covers the rule, an example is kept
// only if both agree. Nothing here is typed Arabic from memory: every example is a place in data/s.
import fs from 'node:fs';
import { analyse } from '../js/arabic.js';
const here = new URL('.', import.meta.url), read = f => JSON.parse(fs.readFileSync(new URL(f, here)));
const S = [null, ...Array.from({ length: 114 }, (_, i) => read(`s/${String(i + 1).padStart(3, '0')}.json`))];

const cache = new Map();
/* The letters of a word, each with Quran.com's tags */
function letters(c, v, w) {
  const id = `${c}:${v}:${w}`; if (cache.has(id)) return cache.get(id);
  const x = S[c].v[v - 1].w[w - 1], us = analyse(x.t).map(u => ({ ...u, tag: new Set() })), unit = [];
  us.forEach((u, i) => { for (const _ of u.s) unit.push(i); });
  let at = 0; for (const j of x.j || []) { const [s, tag] = Array.isArray(j) ? j : [j]; for (const _ of s) { if (tag) us[unit[at]]?.tag.add(tag); at++; } }
  cache.set(id, us); return us;
}
const HAMZA = u => /[ءأإؤئ]/.test(u.b) || /[ٕٔ]/.test(u.m), THROAT = u => HAMZA(u) || /[هعحغخ]/.test(u.b);
const STACKED = /[ً-ٍ]/, STAGGERED = /[ٖٗٞ]/, TINY_MEEM = /[ۭۢ]/, PAUSE = /[ۖ-ۜ]/;
const vowel = u => u && (u.fatha ? 'a' : u.damma ? 'u' : u.kasra ? 'i' : STACKED.test(u.m) || STAGGERED.test(u.m) ? (/[ًٗ]/.test(u.m) ? 'a' : /[ٌٞ]/.test(u.m) ? 'u' : 'i') : '');
const stretch = u => u.madd || u.dagger || u.smallWawYa || (u.maddah && /[اوىي]/.test(u.b) && !vowel(u)), bare = u => !u.m.replace(/[ۖ-ۜٔ]/g, '');
const IKHFA = 'تثجدذزسشصضطظفقك', HEAVY = 'خصضغطقظ', BOUNCE = 'قطبجد';
const bareEnd = us => { const u = us.at(-1); return bare(u) || u.silentMark || /[ً-ٍٖٗٞ]/.test(u.m); };
const MUQATTA = [2, 3, 7, 10, 11, 12, 13, 14, 15, 19, 20, 26, 27, 28, 29, 30, 31, 32, 36, 38, 40, 41, 42, 43, 44, 45, 46, 50, 68];

const R = {}, dropped = {};
function add(rule, x, ok = true) { if (ok) (R[rule] ||= []).push(x); else (dropped[rule] ||= []).push(x); }
for (let c = 1; c <= 114; c++) S[c].v.forEach((a, k) => {
  const v = k + 1, n = a.w.length;
  for (let w = 1; w <= n; w++) {
    if (MUQATTA.includes(c) && w === 1 && (v === 1 || (c === 42 && v === 2))) { const us = letters(c, v, w); add('muqattaat', [c, v, w, 0, us.length - 1]); continue; }
    const us = letters(c, v, w), end = w === n, next = end ? null : letters(c, v, w + 1);
    // the last letter that is written with a sound, and the first letter of the next word
    const tail = us.findLastIndex(u => !u.silentMark && !(u.b === 'ا' && bare(u) && us[u.i - 1] && /[ًٌٍٖٗٞ]/.test(us[u.i - 1].m)) && !/[۞۩]/.test(u.b));
    us.forEach((u, i) => {
      const last = i >= tail, after = last ? next?.[0] : us[i + 1], join = last ? [w + 1, 0, 0] : null;
      const flat = end && us.at(-1).b === 'ا' && /[ًٗ]/.test(us.at(-2)?.m || '') || /[ًٗ]/.test(u.m); // read as a long aa at a stop
      const at = (from = i, to = i) => [c, v, w, from, to, ...(join || [])], here = (from = i, to = i) => [c, v, w, from, to], both = () => join ? at() : here(i, i + 1);
      const noon = u.b === 'ن' && !u.shadda, tan = STACKED.test(u.m) || STAGGERED.test(u.m), T = (t, x = after) => u.tag.has(t) || !!x?.tag.has(t), any = ['ik', 'ig', 'iw', 'iql'].some(t => u.tag.has(t));
      // Noon and Meem
      if ('نم'.includes(u.b) && u.shadda) add('ghunna', here(), i > 0 && u.tag.has('g'));
      if (after && (noon && u.sukun || last && STACKED.test(u.m) && !TINY_MEEM.test(u.m))) {
        if (THROAT(after)) add('izhar', both(), !any);
        else if (!last && 'وي'.includes(after.b)) add('izhar-mutlaq', both(), !any);
      }
      if (after && (noon && bare(u) || last && STAGGERED.test(u.m)) && !TINY_MEEM.test(u.m)) {
        if (IKHFA.includes(after.b)) add('ikhfa', both(), T('ik'));
        else if (last && 'ينمو'.includes(after.b)) add('idgham-g', both(), T('ig'));
        else if (last && 'لر'.includes(after.b)) add('idgham-ng', both(), T('iw'));
      }
      if (after?.b === 'ب' && TINY_MEEM.test(u.m)) add('iqlab', both(), T('iql'));
      if (TINY_MEEM.test(u.m) && after?.b !== 'ب') add('iqlab', here(), false);
      if (u.b === 'م' && !u.shadda && after) {
        if (last && bare(u) && after.b === 'ب') add('ikhfa-shafawi', both(), T('iks'));
        else if (last && bare(u) && after.b === 'م') add('idgham-shafawi', both(), T('is'));
        else if (u.sukun && !'بم'.includes(after.b)) add('izhar-shafawi', both(), !u.tag.has('iks') && !u.tag.has('is'));
      }
      // Laam, and letters that merge
      if (u.b === 'ل' && us[i - 1]?.wasl && us[i + 1]) { if (bare(u) && us[i + 1].shadda && us[i + 1].b !== 'ل') add('lam-shamsiyya', here(i, i + 1), u.tag.has('l')); else if (u.sukun) add('lam-qamariyya', here(), !u.tag.has('l')); }
      if (bare(u) && after?.shadda && !'نما'.includes(u.b) && !stretch(u) && !us[i - 1]?.wasl && !/[ٱىوي]/.test(u.b)) {
        const pair = u.b + after.b;
        if (u.b === after.b) add('same', both()); else if (/^(تد|دت|تط|ثذ|ذظ|بم|طت)$/.test(pair)) add('cousins', both()); else if (/^(قك|لر)$/.test(pair)) add('neighbours', both());
      }
      // Sounds
      if (BOUNCE.includes(u.b)) { if (u.sukun && !(end && last)) add('qalqala', here(), u.tag.has('q')); else if (end && last && !flat) add(u.shadda ? 'qalqala-akbar' : 'qalqala-kubra', here()); }
      if (HEAVY.includes(u.b)) add('heavy', here());
      if (u.b === 'ل' && u.shadda && us[i + 1]?.b === 'ه' && us[i - 1]?.b === 'ل' && i + 1 >= tail && u.fatha) {
        const p = us.slice(0, i - 1).findLast(x => !x.wasl) || (w > 1 && letters(c, v, w - 1).findLast(x => vowel(x)));
        const x = vowel(us[i - 1]) || (i > 1 && !us[i - 2].wasl ? vowel(us[i - 2]) : w === 1 ? 'a' : vowel(p));
        if (x && !(w > 1 && us[0].wasl && !vowel(letters(c, v, w - 1).at(-1)))) add(x === 'i' ? 'lam-allah-light' : 'lam-allah-heavy', here());
      }
      if (u.b === 'ر' && end && last && !flat) { const p = us[i - 1], o = us[i - 2]; // how Raa sounds when we stop on it
        if (!u.shadda && !vowel(p) && !p.sukun) add(p.b === 'ي' ? 'raa-stop-light' : 'raa-stop-heavy', here(i - 1, i));
        else if (!u.shadda && vowel(p) && !(c === 54 && us[i].kasra)) add(vowel(p) === 'i' ? 'raa-stop-light' : 'raa-stop-heavy', here(i - 1, i));
        else if (!u.shadda && p.sukun && 'au'.includes(vowel(o) || '-') && p.b !== 'ي' && !(c === 89 && v === 4)) add('raa-stop-heavy', here(i - 2, i));
        else add('raa-stop-heavy', here(), false);
      } else if (u.b === 'ر') {
        if (vowel(u)) add(vowel(u) === 'i' ? 'raa-light' : 'raa-heavy', here());
        else if (u.sukun && i && !last) { const p = us[i - 1], q = us[i + 1];
          if (p.wasl) add('raa-wasl', here(i - 1, i));
          else if ('au'.includes(vowel(p) || '-')) add('raa-sukun-heavy', here(i - 1, i)); else if (p.kasra && HEAVY.includes(q.b) && !q.kasra) add('raa-exception', here(i - 1, i + 1)); else if (p.kasra && !HEAVY.includes(q.b)) add('raa-sukun-light', here(i - 1, i)); }
      }
      // Stretching
      if (stretch(u)) {
        const q = us[i + 1], rest = us.slice(i + 1).filter(x => !x.silentMark), whole = u.dagger && (u.fatha || !/[اوىي]/.test(u.b)) || u.smallWawYa || !i ? here() : here(i - 1, i);
        if (u.maddah) {
          if (q?.shadda || q?.sukun) add('madd-lazim', whole);
          else if (q && HAMZA(q)) { if (/^(ي|ه|وي|في)$/.test(us.slice(0, i + 1).map(x => x.b).join('')) && (u.b === 'ي' || u.b === 'ه') && u.dagger) add('madd-munfasil', whole); else add('madd-muttasil', whole, u.tag.has('mo')); }
          else if (u.smallWawYa && u.b === 'ه' && next && HAMZA(next[0])) add('silah-long', [...whole, w + 1, 0, 0]);
          else if (!rest.length && next && HAMZA(next[0])) add('madd-munfasil', [...whole, w + 1, 0, 0], u.tag.has('mo'));
        } else if (u.smallWawYa && last && u.b === 'ه') { if (next && vowel(next[0])) add('silah', whole); }
        else if (q && !q.sukun && !q.shadda && !HAMZA(q) && vowel(q) && !(end && i + 2 > tail)) {
          const h = whole[3] < i ? us[i - 1] : u;
          if (HAMZA(h)) { if (whole[3] <= 1) add('madd-badal', whole); } else add('madd-2', whole);
        }
        if (end && i === tail - 1 && !u.maddah && !PAUSE.test(us[tail].m) && us[tail].b !== 'ا') add('madd-arid', here(whole[3], tail), u.tag.has('mp') || !!us[i - 1]?.tag.has('mp'));
        if (last && bare(u) && next?.[0].wasl && !end) add('dropped', [...whole, w + 1, 0, 1]);
      }
      if ('وي'.includes(u.b) && u.sukun && us[i - 1]?.fatha) { add('leen', here(i - 1, i)); if (end && i === tail - 1 && !flat) add('leen-stop', here(i - 1, tail)); }
      // Starting, and the signs themselves
      if (u.wasl && !i && v > 1 && w === 1) add(us[1].b === 'ل' ? 'wasl-a' : vowel(us[2]) === 'u' ? 'wasl-u' : 'wasl-i', here());
      if (u.wasl && !i && w > 1 && !PAUSE.test(letters(c, v, w - 1).at(-1).m) && !bareEnd(letters(c, v, w - 1))) add('wasl-quiet', here());
      if (HAMZA(u) && !i && !stretch(us[1] || {})) add('qat', here());
      if (u.shadda && i && !last && u.m.length === 2) add('shadda-' + vowel(u), here());
      if (u.shadda) add('shadda', here()); if (u.sukun) add('sukun', here());
      if (u.sukun && !HAMZA(u) && !('نموي' + BOUNCE).includes(u.b)) add('sukun-plain', here());
      if (u.silentMark && !(u.b === 'ا' && us[i - 1]?.b === 'و')) add('silent', here(), false);
      if (u.b === 'ل' && u.shadda && us[i - 1]?.wasl) { add('lam-shamsiyya', here(), false); add('lam-qamariyya', here(), false); }
      if (last && !end && STACKED.test(u.m)) add('tanween-stacked', here()); if (last && !end && STAGGERED.test(u.m)) add('tanween-staggered', here());
      // Stopping
      if (end && us.at(-1).b === 'ا' && /[ًٗ]/.test(us.at(-2)?.m || '')) add('iwad', here(us.length - 2, us.length - 1));
      if (end && u.b === 'ة' && last) add('taa-marbuta', here());
      if (/۠/.test(u.m)) add('stop-alif', here());
      if (u.silentMark && u.b === 'ا' && us[i - 1]?.b === 'و') add('silent', here(), u.tag.has('s'));
      for (const [name, mark] of [['must-stop', 'ۘ'], ['go-on', 'ۖ'], ['stop-better', 'ۗ'], ['may-stop', 'ۚ']]) if (u.m.includes(mark) && !end) add(name, here());
      if (/ۛ/.test(u.m)) add('one-of-two', here());
      if (/۩/.test(us.at(-1).s) && i === us.length - 1) add('sajda', [c, v, w, 0, us.length - 1]);
    });
  }
});
/* The rare ones, and pairs of words that differ by one sound. Each is checked against the text. */
const one = (rule, c, v, letter, nth = 0) => { for (let w = 1; w <= S[c].v[v - 1].w.length; w++) { const i = letters(c, v, w).findIndex(u => letter.test(u.s)); if (i >= 0 && nth-- === 0) return add(rule, [c, v, w, i, i]); } throw Error(`${rule} ${c}:${v}`); };
[[18, 1], [36, 52], [75, 27], [83, 14]].forEach(([c, v]) => one('saktah', c, v, /ۜ/));
one('imala', 11, 41, /۪/); one('ishmam', 12, 11, /۬/); one('tashil', 41, 44, /۬/);
[[2, 245], [7, 69], [52, 37]].forEach(([c, v]) => one('seen-saad', c, v, /ۜ/));
const pair = (c, v, w, plain, letter) => { const us = letters(c, v, w), got = us.map(u => u.b).join(''), i = us.findIndex(u => u.b === letter); if (got !== plain || i < 0) throw Error(`${c}:${v}:${w} is ${got}, not ${plain}`); return [c, v, w, i, i]; };
let PAIRS; const pairs = () => PAIRS = [
  ['ع', 'ء', pair(64, 11, 16, 'عليم', 'ع'), 'All-Knowing', pair(71, 1, 14, 'أليم', 'أ'), 'painful'],
  ['ق', 'ك', pair(50, 37, 8, 'قلب', 'ق'), 'a heart', pair(18, 22, 4, 'كلبهم', 'ك'), 'their dog'],
  ['ض', 'ظ', pair(53, 2, 2, 'ضل', 'ض'), 'went astray', pair(16, 58, 5, 'ظل', 'ظ'), 'became, stayed'],
  ['ذ', 'ظ', pair(17, 57, 18, 'محذورا', 'ذ'), 'something to beware of', pair(17, 20, 12, 'محظورا', 'ظ'), 'held back'],
  ['ص', 'س', pair(110, 1, 3, 'نصر', 'ص'), 'help', pair(71, 23, 13, 'ونسرا', 'س'), 'Nasr, the name of an idol'],
  ['ت', 'ط', pair(95, 1, 1, 'وٱلتين', 'ت'), 'by the fig', pair(38, 71, 9, 'طين', 'ط'), 'clay']];

// ---------- choosing what the lessons use ----------
const T = c => (T[c] ||= read(`t/${String(c).padStart(3, '0')}.json`));
/* Husary says both words in one breath, so a rule between them can be heard */
const joined = ([c, v, w, , , w2]) => { if (!w2) return true; const t = T(c)[v]; if (!t || t.some(x => x[3])) return false; return t[w2 - 1] && t[w - 1] && t[w2 - 1][0] - t[w - 1][1] < 200 && !PAUSE.test(letters(c, v, w).at(-1).m); };
const heard = ([c, v]) => !!T(c)[v];
const size = x => [x[2], x[5]].filter(Boolean).reduce((n, w) => n + S[x[0]].v[x[1] - 1].w[w - 1].t.length, 0);
const known = c => c === 1 || c > 77 ? 0 : [36, 67, 55, 56, 18, 19, 12, 2, 3].includes(c) ? 4 : 7;
const plain = x => letters(x[0], x[1], x[2]).map(u => u.b).join('') + (x[5] ? letters(x[0], x[1], x[5]).map(u => u.b).join('') : '');
function choose(list, n) { /* short, well-known, and no word twice; as many different next letters as there are */
  const out = [], seen = new Set(), kind = {}, key = x => { const us = letters(x[0], x[1], x[2]), a = x[5] ? letters(x[0], x[1], x[5])[0] : us[x[4]]; return a.b; };
  const pool = list.filter(x => joined(x) && heard(x)).map(x => ({ x, s: size(x) + known(x[0]) })).sort((a, b) => a.s - b.s);
  while (out.length < n && pool.length) { let best = 0, low = 1e9; pool.slice(0, 400).forEach((p, i) => { const s = p.s + 6 * (kind[key(p.x)] || 0); if (s < low) { low = s; best = i; } }); const [{ x }] = pool.splice(best, 1), t = plain(x); if (seen.has(t)) continue; seen.add(t); kind[key(x)] = (kind[key(x)] || 0) + 1; out.push(x); }
  return out;
}
const SPOT = { ghunna: ['ghunna'], izhar: ['izhar'], ikhfa: ['ikhfa'], 'idgham-g': ['idgham-g'], 'idgham-ng': ['idgham-ng'], iqlab: ['iqlab'], 'ikhfa-shafawi': ['ikhfa-shafawi'], 'idgham-shafawi': ['idgham-shafawi'], 'izhar-shafawi': ['izhar-shafawi'],
  'lam-shamsiyya': ['lam-shamsiyya'], 'lam-qamariyya': ['lam-qamariyya'], qalqala: ['qalqala', 'qalqala-kubra', 'qalqala-akbar'], heavy: ['heavy'], 'raa-light': ['raa-light', 'raa-sukun-light', 'raa-stop-light'], 'madd-muttasil': ['madd-muttasil'], 'madd-munfasil': ['madd-munfasil'],
  'madd-lazim': ['madd-lazim'], silah: ['silah', 'silah-long'], silent: ['silent'], leen: ['leen'], sukun: ['sukun'], shadda: ['shadda'], 'may-stop': ['must-stop', 'go-on', 'stop-better', 'may-stop'] };
const ayat = {};
for (const [k, rules] of Object.entries(SPOT)) {
  const by = {}, no = new Set([...rules, ...(k === 'raa-light' ? ['raa-stop-heavy'] : [])].flatMap(r => dropped[r] || []).concat(k === 'madd-munfasil' ? R['silah-long'] : []).map(x => x[0] + ':' + x[1]));
  for (const x of rules.flatMap(r => R[r])) (by[x[0] + ':' + x[1]] ||= []).push(x);
  ayat[k] = Object.values(by).filter(l => { const [c, v] = l[0], n = S[c].v[v - 1].w.length, m = new Set(l.map(x => x[2])).size; return !no.has(c + ':' + v) && T(c)[v] && !T(c)[v].some(x => x[3]) && n >= 3 && n <= (k === 'may-stop' ? 14 : 9) && m < n && m <= 4 && l.every(x => k === 'may-stop' || !x[5] || joined(x)); })
    .map(l => ({ l, s: S[l[0][0]].v[l[0][1] - 1].w.reduce((n, w) => n + w.t.length, 0) + 4 * known(l[0][0]) - 6 * l.length })).sort((a, b) => a.s - b.s).slice(0, 14).map(x => x.l);
}
/* Short words that hold a letter once, for the lessons about where letters come from */
const byLetter = {};
for (const b of 'ءهعحغخقكجشيضلنرطدتصسزظذثفبمو') { const list = []; for (const c of [1, ...Array.from({ length: 37 }, (_, i) => 114 - i)]) S[c].v.forEach((a, k) => a.w.forEach((_, i) => { if (i === a.w.length - 1) return; const us = letters(c, k + 1, i + 1), at = us.flatMap((u, n) => (b === 'ء' ? /[ءأإؤئ]/.test(u.b) : u.b === b) ? [n] : []); if (at.length === 1 && us.length < 6 && !stretch(us[at[0]]) && (us[at[0]].sukun || vowel(us[at[0]])) && !us.some(u => u.shadda)) list.push([c, k + 1, i + 1, at[0], at[0]]); })); byLetter[b] = choose(list, 3); }
const rules = Object.fromEntries(Object.entries(R).map(([k, l]) => [k, ['muqattaat', 'sajda', 'saktah', 'imala', 'ishmam', 'tashil', 'seen-saad', 'one-of-two'].includes(k) ? l : choose(l, 30)]));

const find = (plain, n = 3) => { const out = []; for (let c = 114; c; c--) S[c].v.forEach((a, k) => a.w.forEach((x, i) => { if (analyse(x.t).map(u => u.b).join('') === plain && out.length < n) out.push([c, k + 1, i + 1, x.t]); })); return out; };
if (process.argv[2] !== 'find') pairs();
if (process.argv[2] === 'find') process.argv.slice(3).forEach(p => console.log(p, find(p).map(x => x.join(':')).join('  ')));
else if (process.argv[2] === 'look') {
  for (const k of Object.keys(R)) { const l = R[k], s = x => { const w = S[x[0]].v[x[1] - 1].w; return `${x[0]}:${x[1]} ${w[x[2] - 1].t}${x[5] ? ' ' + w[x[5] - 1].t : ''} [${letters(x[0], x[1], x[2]).slice(x[3], x[4] + 1).map(u => u.s).join('')}]`; };
    console.log(k, l.length, 'dropped', dropped[k]?.length || 0, '::', [0, .3, .6, .95].map(f => s(l[f * l.length | 0])).join(' | '), dropped[k] ? ' DROPPED ' + dropped[k].slice(0, 3).map(s).join(' | ') : ''); }
}
else if (process.argv[2] === 'compare') { // with the older list for Juz Amma
  const old = read('rules.json'), id = x => x.slice(0, 4).join(':') + (x[5] ? '>' : '');
  for (const k of Object.keys(old)) { const mine = new Set((R[k] || []).concat(k === 'raa-light' ? R['raa-sukun-light'] : k === 'raa-heavy' ? R['raa-sukun-heavy'] : [], k === 'madd-munfasil' ? R['silah-long'] : []).map(x => x.slice(0, 3).join(':'))), theirs = new Set(old[k].map(x => x.slice(0, 3).join(':'))), ama = [...mine].filter(x => +x.split(':')[0] > 77 || x.startsWith('1:'));
    const t = x => { const [c, v, w] = x.split(':'); return x + ' ' + S[c].v[v - 1].w[w - 1].t; }; const a = [...theirs].filter(x => !mine.has(x)), b = ama.filter(x => !theirs.has(x)); console.log(k, theirs.size, ama.length, '| only old:', a.length, a.slice(0, 5).map(t).join(' '), '| only new:', b.length, b.slice(0, 5).map(t).join(' ')); }
}
else { fs.writeFileSync(new URL('tajweed.json', here), JSON.stringify({ rules, ayat, letters: byLetter, pairs: PAIRS }) + '\n'); console.log(Object.entries(rules).map(([k, l]) => `${k} ${l.length}/${ayat[k]?.length ?? '-'}`).join('\n')); }
