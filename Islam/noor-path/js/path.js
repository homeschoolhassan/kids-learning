// The whole path: stages, and the steps in each. A step's id never changes, because progress is saved under it.
import { stars, state } from './store.js';
import { PORTIONS, NAMES } from './portions.js';

const LETTER_PAIRS = ['اب', 'تث', 'جح', 'خد', 'ذر', 'زس', 'شص', 'ضط', 'ظع', 'غف', 'قك', 'لم', 'نه', 'وي', 'ء'];
const letters = LETTER_PAIRS.map((l, i) => ({ id: 'l' + (i + 1), kind: 'letters', title: 'Letters ' + (i + 1), ar: [...l].join(' '), letters: [...l] }));
const surah = (c, title, ar) => ({ id: 'r' + c, kind: 'surah', c, title, ar });
const rule = (id, title, ar, data) => ({ id, kind: 'rule', title, ar, ...data });

// Words are given as [surah, ayah, word] and read from the Quran data, never typed here.
export const STAGES = [
  { id: 'letters', title: 'Letter Garden', about: 'Meet every letter', icon: '🌱', color: '#3FA66B', steps: letters },
  { id: 'join', title: 'Bridge of Hands', about: 'Join letters into words', icon: '🤝', color: '#8E6CC9', steps: [
    { id: 'j1', kind: 'join', title: 'Letters hold hands', ar: 'بِرَبِّ', say: 'hands', tap: 'nohand', words: [[113, 1, 3], [113, 2, 3], [114, 2, 1]] },
    { id: 'j2', kind: 'join', title: 'One letter, four shapes', ar: 'بـ ـبـ ـب', say: 'shapes', shapes: 'بنم', words: [[96, 1, 5], [105, 1, 4], [102, 5, 4]] },
    { id: 'j3', kind: 'join', title: 'Same body, different dots', ar: 'تـ نـ يـ', say: 'dots', letters: 'بتثنيجحخسشصضطظفق', words: [[106, 3, 1], [89, 6, 4], [104, 2, 2]] },
    { id: 'j4', kind: 'join', title: 'Tricky shapes', ar: 'هـ ـهـ ـه', say: 'tricky', letters: 'هعغك', shapes: 'هعك', words: [[96, 8, 2], [81, 24, 2], [105, 1, 3]] },
    { id: 'j5', kind: 'join', title: 'Words with gaps', ar: 'أَعُوذُ', say: 'gaps', tap: 'nohand', words: [[113, 1, 2], [110, 1, 1], [83, 26, 5]] }] },
  { id: 'signs', title: 'Singing Stream', about: 'Vowels and signs', icon: '🎵', color: '#2E6FD0', steps: [
    { id: 's1', kind: 'sign', title: 'Short vowels', ar: 'بَ بِ بُ', say: 'vowels', sounds: ['بَ', 'بِ', 'بُ', 'مَ', 'مِ', 'مُ', 'لَ', 'لِ', 'لُ'], words: w => !w.f.length || (w.f.length === 1 && w.f[0] === 'pieces') },
    { id: 's2', kind: 'sign', title: 'Stop: sukun', ar: 'قُلۡ', say: 'sukun', tap: 'sukun', has: 'sukun', not: ['shadda', 'tanween', 'quiet', 'long', 'wasl'] },
    { id: 's3', kind: 'sign', title: 'Hold: shadda', ar: 'رَبِّ', say: 'shadda', tap: 'shadda', has: 'shadda', not: ['tanween', 'quiet', 'long', 'wasl'] },
    { id: 's4', kind: 'sign', title: 'Long vowels', ar: 'قَالَ', say: 'long', tap: 'long', has: 'long', not: ['tanween', 'quiet', 'wasl'], sounds: ['بَا', 'بُو', 'بِي', 'مَا', 'مُو', 'مِي'] },
    { id: 's5', kind: 'sign', title: 'Tanween: add Noon', ar: 'أَحَدٌ', say: 'tanween', tap: 'tanween', has: 'tanween', not: ['quiet', 'wasl'] },
    { id: 's6', kind: 'sign', title: 'Quiet letters', ar: 'ٱلنَّاسِ', say: 'quiet', tap: 'quiet', has: 'quiet', not: [] },
    { id: 's7', kind: 'stop', title: 'Stopping at the end', ar: 'أَحَدٌ', say: 'stop_end' }] },
  { id: 'surahs', title: 'Surah Lights', about: 'Read your first surahs', icon: '🕌', color: '#C27A12', steps: [
    surah(1, 'Al-Fatihah'), surah(112, 'Al-Ikhlas'), surah(108, 'Al-Kawthar'), surah(114, 'An-Nas'), surah(113, 'Al-Falaq'), surah(103, 'Al-Asr'), surah(110, 'An-Nasr'), surah(106, 'Quraysh'), surah(105, 'Al-Fil'), surah(107, 'Al-Maun'), surah(109, 'Al-Kafirun'), surah(111, 'Al-Masad')] },
  { id: 'noon', title: 'Humming Hills', about: 'Tajwid of Noon and Meem', icon: '🐝', color: '#14876A', steps: [
    rule('n1', 'The hum', 'إِنَّ', { say: 'rule_ghunna', rules: ['ghunna'], color: 'hum', count: 2, hum: true }),
    rule('n2', 'Clear Noon', 'مِنۡهُ', { say: 'rule_izhar', rules: ['izhar'], color: 'clear', letters: 'ءهعحغخ', versus: ['ikhfa', 'idgham-g'], sides: ['Clear', 'Hum'] }),
    rule('n3', 'Melt with a hum', 'مَن يَخۡشَىٰ', { say: 'rule_idghamg', rules: ['idgham-g'], color: 'hum', letters: 'ينمو', count: 2, hum: true, versus: ['izhar'], sides: ['Melt and hum', 'Clear'] }),
    rule('n4', 'Melt, no hum', 'أَن لَّمۡ', { say: 'rule_idghamng', rules: ['idgham-ng'], color: 'melt', letters: 'لر', versus: ['idgham-g'], sides: ['No hum', 'Hum'] }),
    rule('n5', 'Noon turns to Meem', 'مِنۢ بَعۡدِ', { say: 'rule_iqlab', rules: ['iqlab'], color: 'hum', letters: 'ب', count: 2, hum: true, versus: ['izhar'], sides: ['Turns to Meem', 'Clear'] }),
    rule('n6', 'Hidden Noon', 'مِن شَرِّ', { say: 'rule_ikhfa', rules: ['ikhfa'], color: 'hum', letters: 'تثجدذزسشصضطظفقك', count: 2, hum: true, versus: ['izhar', 'idgham-ng'], sides: ['Hidden, hum', 'No hum'] }),
    rule('n7', 'Meem meets a letter', 'أَطۡعَمَهُم مِّن', { say: 'rule_meem', rules: ['ikhfa-shafawi', 'idgham-shafawi'], color: 'hum', letters: 'بم', count: 2, hum: true, versus: ['izhar-shafawi'], sides: ['Hum', 'Clear'] })] },
  { id: 'sound', title: 'Echo Mountain', about: 'Bouncing, heavy and light', icon: '⛰️', color: '#B8452F', steps: [
    rule('q1', 'Sun and moon Laam', 'ٱلشَّمۡسُ', { say: 'rule_laam', rules: ['lam-shamsiyya'], color: 'melt', versus: ['lam-qamariyya'], sides: ['Laam is quiet', 'We read Laam'] }),
    rule('q2', 'The bounce', 'ٱلۡفَلَقِ', { say: 'rule_qalqala', rules: ['qalqala', 'qalqala-kubra'], color: 'bounce', letters: 'قطبجد' }),
    rule('q3', 'Heavy letters', 'خَلَقَ', { say: 'rule_heavy', rules: ['heavy'], color: 'heavy', letters: 'خصضغطقظ' }),
    rule('q4', 'The name Allah', 'ٱللَّهُ', { say: 'rule_allah', rules: ['lam-allah-heavy'], color: 'heavy', versus: ['lam-allah-light'], sides: ['Heavy', 'Light'] }),
    rule('q5', 'Raa, heavy or light', 'رَبِّ', { say: 'rule_raa', rules: ['raa-heavy'], color: 'heavy', versus: ['raa-light'], sides: ['Heavy', 'Light'] })] },
  { id: 'madd', title: 'Long River', about: 'Stretching the sound', icon: '🌊', color: '#2E45D6', steps: [
    rule('m1', 'Stretch 2', 'قَالَ', { say: 'rule_madd2', rules: ['madd-2'], color: 'stretch', count: 2 }),
    rule('m2', 'Stretch 4 or 5', 'جَآءَ', { say: 'rule_madd4', rules: ['madd-muttasil', 'madd-munfasil'], color: 'stretch', count: 4, versus: ['madd-2'], sides: ['4 or 5 counts', '2 counts'] }),
    rule('m3', 'Stretch 6', 'ٱلضَّآلِّينَ', { say: 'rule_madd6', rules: ['madd-lazim'], color: 'stretch', count: 6, versus: ['madd-2'], sides: ['6 counts', '2 counts'] }),
    rule('m4', 'Stretch at a stop', 'ٱلۡعَٰلَمِينَ', { say: 'rule_arid', rules: ['madd-arid'], color: 'stretch', count: 4 })] },
  { id: 'amma', title: 'Sky of Juz Amma', about: 'Read it all, with tajwid', icon: '🌌', color: '#5B4BB5', steps: [
    [104, 'Al-Humazah'], [102, 'At-Takathur'], [101, 'Al-Qariah'], [100, 'Al-Adiyat'], [99, 'Az-Zalzalah'], [98, 'Al-Bayyinah'], [97, 'Al-Qadr'], [96, 'Al-Alaq'], [95, 'At-Tin'], [94, 'Ash-Sharh'], [93, 'Ad-Duha'], [92, 'Al-Layl'], [91, 'Ash-Shams'], [90, 'Al-Balad'], [89, 'Al-Fajr'], [88, 'Al-Ghashiyah'], [87, 'Al-Ala'], [86, 'At-Tariq'], [85, 'Al-Buruj'], [84, 'Al-Inshiqaq'], [83, 'Al-Mutaffifin'], [82, 'Al-Infitar'], [81, 'At-Takwir'], [80, 'Abasa'], [79, 'An-Naziat'], [78, 'An-Naba']].map(x => surah(...x)) }
];
// After Juz Amma, the rest of the Quran, one juz at a time. A lantern is about a page.
const TINT = ['#3FA66B', '#2E6FD0', '#C27A12', '#8E6CC9', '#14876A', '#B8452F'];
export const JUZ = PORTIONS.map((list, i) => {
  const first = NAMES[list[0][0]], last = NAMES[list.at(-1)[0]];
  return { id: 'z' + (29 - i), juz: 29 - i, title: 'Juz ' + (29 - i), about: first === last ? first : `${first} to ${last}`, icon: '📖', color: TINT[i % TINT.length],
    steps: list.map(([c, from, to]) => ({ id: `p${c}.${from}`, kind: 'read', c, from, to, title: `${NAMES[c]} ${from}${to > from ? '–' + to : ''}` })) };
});
STAGES.push(...JUZ);
STAGES.forEach(s => s.steps.forEach(x => { x.stage = s; }));
export const UNITS = STAGES.flatMap(s => s.steps);
export const unitById = id => UNITS.find(u => u.id === id);

// A step is lit once it has a star, after a second go, or when the child started further on.
export const isLit = id => { const u = state().units[id]; return !!u && (stars(id) > 0 || u.goes >= 2 || !!u.skipped); };
export const nextStep = () => UNITS.find(u => !isLit(u.id)) || null;
// Once a child knows the letters and signs, every juz is open, each from its first page that is still dark.
export const canRead = () => STAGES[2].steps.every(u => isLit(u.id));
export const nextIn = stage => stage.steps.find(u => !isLit(u.id)) || null;
export const isOpen = u => isLit(u.id) || u === nextStep() || (u.kind === 'read' && canRead() && u === nextIn(u.stage));
export const knownLetters = () => { const l = letters.filter(u => isLit(u.id)).flatMap(u => u.letters); return l.length > 3 ? l : ['ا', 'ب', 'ت', 'ث']; };
