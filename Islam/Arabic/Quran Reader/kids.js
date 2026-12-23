/* Iqra Path for a child who can't read yet. It replaces the first screens with picture games that talk.
   One small step teaches two letters. A wrong tap is never a fail: the child hears the answer and tries again.
   The full course is still here, under For grown-ups. Finishing small steps also ticks off the lessons they cover there.

   Sound: English lines go through Voice.say (site/voice.js). Arabic letters use the recordings listed in
   ../voice/index.json, then the device's Arabic voice. Words and surahs are always the reciter's own recordings. */

/* ---------- what is taught ---------- */
/* letter: picture, Arabic word, English word */
const PICTURES = {
  'ا': ['🦁', 'أَسَد', 'A lion!'], 'ب': ['🦆', 'بَطَّة', 'A duck!'], 'ت': ['🍎', 'تُفَّاحَة', 'An apple!'], 'ث': ['🦊', 'ثَعْلَب', 'A fox!'],
  'ج': ['🐪', 'جَمَل', 'A camel!'], 'ح': ['🐴', 'حِصَان', 'A horse!'], 'خ': ['🍞', 'خُبْز', 'Bread!'], 'د': ['🐻', 'دُبّ', 'A bear!'],
  'ذ': ['🌽', 'ذُرَة', 'Corn!'], 'ر': ['🤖', 'رُوبُوت', 'A robot!'], 'ز': ['🦒', 'زَرَافَة', 'A giraffe!'], 'س': ['🐟', 'سَمَكَة', 'A fish!'],
  'ش': ['☀️', 'شَمْس', 'The sun!'], 'ص': ['📦', 'صُنْدُوق', 'A box!'], 'ض': ['🐸', 'ضِفْدَع', 'A frog!'], 'ط': ['✈️', 'طَائِرَة', 'An airplane!'],
  'ظ': ['✉️', 'ظَرْف', 'An envelope!'], 'ع': ['🍇', 'عِنَب', 'Grapes!'], 'غ': ['🦌', 'غَزَال', 'A deer!'], 'ف': ['🐘', 'فِيل', 'An elephant!'],
  'ق': ['🌙', 'قَمَر', 'The moon!'], 'ك': ['📖', 'كِتَاب', 'A book!'], 'ل': ['🍋', 'لَيْمُون', 'A lemon!'], 'م': ['🔑', 'مِفْتَاح', 'A key!'],
  'ن': ['🐝', 'نَحْلَة', 'A bee!'], 'ه': ['🎁', 'هَدِيَّة', 'A gift!'], 'و': ['🌹', 'وَرْدَة', 'A rose!'], 'ي': ['✋', 'يَد', 'A hand!'], 'ء': ['💧', 'مَاء', 'Water!']
};
const ALPHABET = Object.keys(PICTURES);
const FATHA = 'َ', KASRA = 'ِ', DAMMA = 'ُ';
const withMark = (letters, ...marks) => [...letters].flatMap(c => marks.map(m => c + m));
const letterSteps = ['اب', 'تث', 'جح', 'خد', 'ذر', 'زس', 'شص', 'ضط', 'ظع', 'غف', 'قك', 'لم', 'نه', 'وي', 'ء'];
const WORLDS = [
  { id: 'letters', name: 'Letters', color: '#0D7A63', steps: letterSteps.flatMap((s, i) => {
    const step = { id: 'L' + (i + 1), kind: 'letters', items: [...s] };
    const review = (i % 3 === 2 || i === letterSteps.length - 1) && { id: 'R' + (i + 1), kind: 'review', items: [...letterSteps.slice(Math.max(0, i - 2), i + 1).join('')] };
    return review ? [step, review] : [step];
  }) },
  { id: 'sounds', name: 'a, i, u', color: '#1F5FD1', steps: [
    { id: 'V1', kind: 'sounds', items: withMark('بتسم', FATHA), say: 'See the little line on top. Listen!' },
    { id: 'V2', kind: 'sounds', items: withMark('لنكر', FATHA), say: 'See the little line on top. Listen!', old: ['3.1'] },
    { id: 'V3', kind: 'sounds', items: withMark('بتسم', KASRA), say: 'See the little line below. Listen!' },
    { id: 'V4', kind: 'sounds', items: withMark('لنكر', KASRA), say: 'See the little line below. Listen!', old: ['3.2'] },
    { id: 'V5', kind: 'sounds', items: withMark('بتسم', DAMMA), say: 'See the little curl on top. Listen!' },
    { id: 'V6', kind: 'sounds', items: withMark('لنكر', DAMMA), say: 'See the little curl on top. Listen!', old: ['3.3'] },
    { id: 'V7', kind: 'mix', items: withMark('بمن', FATHA, KASRA, DAMMA), say: 'Now all three together.', old: ['3.4'] }] },
  { id: 'shapes', name: 'Holding hands', color: '#8A3CC4', steps: [
    { id: 'S1', kind: 'shapes', items: [...'بتن'] }, { id: 'S2', kind: 'shapes', items: [...'سمل'] },
    { id: 'S3', kind: 'shapes', items: [...'عهك'], old: ['2.2', '2.3', '2.4'] }] },
  { id: 'words', name: 'First words', color: '#C2410C', steps: [
    { id: 'W1', kind: 'words', items: ['هُوَ', 'مَعَ', 'لَكَ'] }, { id: 'W2', kind: 'words', items: ['خَلَقَ', 'جَعَلَ', 'هِيَ'] },
    { id: 'W3', kind: 'words', items: ['كَتَبَ', 'بَلَغَ', 'مِنَ'] }, { id: 'W4', kind: 'words', items: ['عَمِلَ', 'كُتِبَ', 'تَرَكَ'], old: ['3.5'] }] },
  { id: 'long', name: 'Long sounds', color: '#0E7490', steps: [
    { id: 'M1', kind: 'sounds', items: ['بَا', 'مَا', 'لَا', 'نَا'], say: 'Alif makes the sound long.' },
    { id: 'M2', kind: 'sounds', items: ['بُو', 'مُو', 'لُو', 'نُو'], say: 'Waaw makes the sound long.' },
    { id: 'M3', kind: 'sounds', items: ['بِي', 'مِي', 'لِي', 'نِي'], say: 'Yaa makes the sound long.', old: ['5.1'] },
    { id: 'M4', kind: 'words', items: ['قَالَ', 'كَانَ', 'فِي'] }, { id: 'M5', kind: 'words', items: ['دُونِ', 'فِيهَا', 'لَنَا'], old: ['5.3'] }] }
];
const STEPS = WORLDS.flatMap(w => w.steps.map(s => Object.assign(s, { world: w })));
const SURAHS = [1, 112, 113, 114, 108, 110, 103, 105, 106, 107, 109, 111];
const NEEDED = CURR.LESSONS.filter(l => l.kind === 'letters');

/* What a sound is called on screen and in "Find ba" */
const plain = t => t.length === 1 ? nameOf(t) : QR.soundGuide(t).text;

/* ---------- progress ---------- */
const doneSteps = k => k.little || (k.little = {});
const oldPassed = (k, id) => !!k.lessons[id]?.passed;
/* A step also counts when the child had already passed those letters in the full course. */
function stepStars(k, s) {
  const own = doneSteps(k)[s.id]; if (own) return own.stars;
  if (s.kind === 'letters' || s.kind === 'review') return s.items.every(c => NEEDED.some(l => l.letters.includes(c) && oldPassed(k, l.id))) ? 3 : 0;
  const rest = s.world.steps.slice(s.world.steps.indexOf(s)).find(x => x.old);
  return rest && rest.old.every(id => oldPassed(k, id)) ? 3 : 0;
}
const nextStep = k => STEPS.find(s => !stepStars(k, s)) || null;
const knownLetters = k => { const l = STEPS.filter(s => s.kind === 'letters' && stepStars(k, s)).flatMap(s => s.items); return l.length >= 2 ? l : ['ا', 'ب']; };
function finishStep(k, s, stars) {
  const was = stepStars(k, s);
  doneSteps(k)[s.id] = { stars: Math.max(was, stars), at: Date.now() };
  const pass = id => { if (!oldPassed(k, id)) k.lessons[id] = Object.assign({ tries: 0 }, k.lessons[id], { best: 1, passed: true, last: Date.now(), little: true }); };
  const letters = knownLetters(k);
  if (s.kind === 'letters') NEEDED.filter(l => l.letters.every(c => letters.includes(c))).forEach(l => pass(l.id));
  (s.old || []).forEach(pass);
  k.stars += stars; Store.save();
}
/* Children start in the simple version, except one who is already far into the full course. */
const isLittle = () => { const k = kid(); return !!k && (S().mode ? S().mode === 'little' : k.lessons['5.1']?.little || !oldPassed(k, '5.1')); };

/* ---------- speaking ---------- */
let talk = 0, clips = null, clipSource = null;
const clipList = fetch('../voice/index.json').then(r => r.json()).then(list => { clips = new Map(list.map((t, i) => [t, i])); }).catch(() => { clips = new Map(); });
const deviceArabic = () => window.speechSynthesis?.getVoices().find(v => /^ar/i.test(v.lang)) || null;
window.speechSynthesis?.getVoices();
const buffers = new Map();
function clip(text) {
  if (!buffers.has(text)) {
    const got = fetch(`../voice/${clips.get(text)}.mp3`).then(r => { if (!r.ok) throw Error('clip'); return r.arrayBuffer(); }).then(b => Sfx.ensure().decodeAudioData(b));
    got.catch(() => buffers.delete(text)); buffers.set(text, got);
  }
  return buffers.get(text);
}
function hush() {
  talk++; window.Voice?.stop(); stopAyah();
  try { clipSource?.stop(); } catch (e) { /* already over */ }
  try { currentSrc?.stop(); } catch (e) { /* already over */ }
}
async function arabic(text) {
  await clipList;
  if (clips.has(text)) {
    try {
      const c = Sfx.ensure(), buffer = await clip(text); await audioReady(c);
      return await new Promise(done => { clipSource = c.createBufferSource(); clipSource.buffer = buffer; clipSource.connect(c.destination); clipSource.onended = () => done(true); clipSource.start(); setTimeout(() => done(true), buffer.duration * 1000 + 500); });
    } catch (e) { /* no connection: the device's voice may still work */ }
  }
  const voice = deviceArabic();
  /* No Arabic voice at all: the reciter says a word from the Quran that starts with this letter or sound. */
  if (!voice) { const word = startsWith(text); return word ? recited(word) : false; }
  return new Promise(done => {
    const u = new SpeechSynthesisUtterance(text.length === 1 ? LBY[text].ar : text);
    u.voice = voice; u.lang = voice.lang; u.rate = .75; u.onend = u.onerror = () => done(true);
    speechSynthesis.speak(u); setTimeout(() => done(true), 4000);
  });
}
const starts = new Map();
function startsWith(text) {
  if (!starts.has(text)) {
    const same = 'اء'.includes(text) ? 'أَ' : text, fits = Object.keys(AUDIO.words).filter(w => w.startsWith(same) && !(text.length === 2 && 'ّٰۡ'.includes(w[2])));
    starts.set(text, text.length > 3 ? null : fits.sort((a, b) => a.length - b.length)[0] || null);
  }
  return starts.get(text);
}
const recited = word => new Promise(done => { playAudio('w:' + word, () => done(true)).then(ok => ok || done(false)); setTimeout(() => done(true), 6000); });
const english = async text => {
  const mine = talk;
  for (let i = 0; i < 50 && !window.Voice; i++) await wait(100); /* nav.js may still be loading the voice */
  if (mine !== talk || !window.Voice) return false;
  return new Promise(done => { Voice.say(text, { onend: () => done(true) }); setTimeout(() => done(true), 1500 + text.length * 130); });
};
/* speak('Find', { ar: 'ب' }, { word: 'هُوَ' }) says one after another. A new speak() or hush() cuts it off. */
async function speak(...parts) {
  hush(); const mine = talk;
  for (const p of parts.filter(Boolean)) {
    if (typeof p === 'string') await english(p); else if (p.word) await recited(p.word); else await arabic(p.ar);
    if (mine !== talk) return false;
  }
  return true;
}
const sayItem = t => (hasAudio('w:' + t) && t.length > 3 ? { word: t } : { ar: t });

/* ---------- small pieces of screen ---------- */
const svg = (d, w = 28) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  play: '<svg viewBox="0 0 24 24" width="44" height="44" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15a1 1 0 0 0 1.500.86l12-7.500a1 1 0 0 0 0-1.720l-12-7.500A1 1 0 0 0 7 4.500z"/></svg>',
  next: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 34), again: svg('<path d="M4 12a8 8 0 1 0 2.500-5.800L4 8"/><path d="M4 3v5h5"/>', 30),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>', 26), ear: SPEAK_SVG.replace('<svg', '<svg width="34" height="34" aria-hidden="true"'),
  lock: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 20), pause: svg('<path d="M9 5v14M15 5v14"/>', 40)
};
const button = (cls, label, html, onclick) => h('button', { class: cls, type: 'button', 'aria-label': label, html, onclick });
const glyph = (text, cls = '') => h('span', { class: 'ar glyph ' + cls, lang: 'ar', text });
const marked = text => glyph(text, text.length > 1 ? 'soft' : '');
const threeStars = n => h('div', { class: 'kstars', 'aria-label': `${n} of 3 stars`, html: [1, 2, 3].map(i => STAR(i <= n)).join('') });
const picture = c => h('span', { class: 'pic', 'aria-hidden': 'true', text: PICTURES[c][0] });
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- home ---------- */
function littleHome() {
  const k = kid(), next = nextStep(k), wrap = h('div', { class: 'kids' });
  const face = s => s.kind === 'review' ? '★' : s.items.slice(0, 2).join(s.kind === 'letters' ? ' ' : '  ');
  const hero = h('button', { class: 'khero', type: 'button', 'aria-label': 'Play', onclick: () => playStep(next || pick(STEPS)) },
    nuri('', 'cheer'),
    h('span', { class: 'khero-what' }, ...(next ? next.kind === 'review' ? [h('span', { class: 'kbigstar', html: STAR(true) })] : next.items.slice(0, next.kind === 'words' ? 1 : 2).map(t => glyph(t)) : [h('span', { class: 'kbigstar', html: STAR(true) })])),
    h('span', { class: 'kgo' }, h('span', { html: ICO.play }), h('b', { text: 'Play' })));
  const extra = (label, pic, fn) => h('button', { class: 'kextra', type: 'button', onclick: fn }, h('span', { class: 'pic', 'aria-hidden': 'true', text: pic }), h('b', { text: label }));
  wrap.append(h('div', { class: 'khello' }, h('h1', { text: `Salaam, ${k.name}!` }), button('kear', 'Read to me', ICO.ear, () => speak('Assalamu alaikum! Tap the big green button to play.'))), hero,
    h('div', { class: 'kextras' },
      extra('Bubbles', '🫧', () => playRun('Bubbles', bubbleRounds(k))), extra('Draw', '✏️', () => playRun('Draw', sample(knownLetters(k), 4).map(c => trace(c)))), extra('Quran', '🎧', () => go('listen'))));
  const now = STEPS.indexOf(next);
  WORLDS.forEach(w => {
    const row = h('div', { class: 'kstones' });
    w.steps.forEach(s => {
      const i = STEPS.indexOf(s), stars = stepStars(k, s), open = !!stars || i === now || S().unlockAll;
      row.append(h('button', { type: 'button', class: 'kstone' + (stars ? ' done' : i === now ? ' now' : open ? '' : ' shut') + (s.items[0].length > 1 && s.kind !== 'review' ? ' long' : ''), lang: 'ar', dir: 'rtl',
        'aria-label': `${w.name}, step ${w.steps.indexOf(s) + 1}${stars ? ', done' : open ? '' : ', not open yet'}`,
        onclick: () => open ? playStep(s) : speak('Play the glowing one first.') },
        h('span', { class: 'ar', text: s.kind === 'words' ? s.items[0] : s.kind === 'mix' ? 'بَ بِ بُ' : face(s) }), stars ? h('i', { html: STAR(true) }) : null));
    });
    wrap.append(h('section', { class: 'kworld', style: { '--c': w.color } }, h('h2', { text: w.name }), row));
  });
  return wrap;
}

/* ---------- a round of play ---------- */
/* A run is a list of screens. Each is draw(box, next, miss) and may return a function that tidies up. */
function playRun(title, rounds, step) {
  hush();
  const run = { kind: 'little', rounds, at: 0, misses: 0, step, title };
  lastRun = run; run.draw = () => drawLittle(run); screens.to({ run: true, tab });
}
const playStep = s => playRun(s.world.name, roundsOf(s), s);
let tidy = null;
function drawLittle(run) {
  tidy?.(); tidy = null;
  const v = view(); v.innerHTML = '';
  const box = h('div', { class: 'kplay' });
  v.append(h('div', { class: 'kbar' }, button('iconbtn', 'Stop playing', ICO.close, exitRun), h('div', { class: 'kdots', 'aria-label': `${run.at} of ${run.rounds.length} done` }, ...run.rounds.map((_, i) => h('i', { class: i < run.at ? 'on' : i === run.at ? 'now' : '' })))), box);
  if (run.at >= run.rounds.length) return finale(run, box);
  let moved = false;
  const next = () => { if (moved || activeRun !== run) return; moved = true; run.at++; run.draw(); v.scrollTop = 0; };
  tidy = run.rounds[run.at](box, next, () => { run.misses++; }) || null;
}
function finale(run, box) {
  const k = kid(), after = () => nextStep(k);
  if (!run.stars) {
    run.stars = run.misses <= 1 ? 3 : run.misses <= 4 ? 2 : 1;
    if (run.step) finishStep(k, run.step, run.stars); else { k.stars += 1; Store.save(); }
    logActivity(1); Store.save(); updateTop();
    setTimeout(() => { confetti(); Sfx.play('win'); }, 150);
    setTimeout(() => activeRun === run && speak(pick(['Mashallah! You did it!', 'Well done! You are a star!', 'Great playing!'])), 900);
  }
  const n = run.step && after();
  box.append(h('div', { class: 'kend' }, nuri('lg', 'cheer'), run.step ? threeStars(run.stars) : h('div', { class: 'kbigstar', html: STAR(true) }), h('h1', { text: 'Masha’Allah!' }),
    h('div', { class: 'kendbtns' },
      button('kround', 'Play again', ICO.again, () => playRun(run.title, run.step ? roundsOf(run.step) : run.title === 'Draw' ? sample(knownLetters(k), 4).map(c => trace(c)) : bubbleRounds(k), run.step)),
      n ? h('button', { class: 'kbig', type: 'button', 'aria-label': 'Next', onclick: () => playStep(n) }, h('span', { html: ICO.play }), h('b', { text: 'Next' })) : h('button', { class: 'kbig', type: 'button', onclick: exitRun }, h('b', { text: 'Done' })))));
}

function roundsOf(s) {
  const k = kid(), it = s.items, some = (n, not) => sample(it.filter(x => x !== not), n);
  if (s.kind === 'letters') {
    const known = uniq([...knownLetters(k), ...it]), other = c => distract(c, known.length > 3 ? known : ALPHABET.slice(0, 4));
    const out = it.flatMap(c => [meet(c), trace(c), find(c, it.length > 1 ? some(1, c) : other(c).slice(0, 1))]);
    out.push(...shuffle(it).map(c => find(c, other(c))), bubbles(pick(it), known));
    out.push(it.length > 1 && known.length > 3 ? pairs(uniq([...it, ...sample(known, 3)]).slice(0, 3)) : choosePicture(it[0], known));
    return out;
  }
  if (s.kind === 'review') { const q = shuffle(it).slice(0, 5); return [...q.slice(0, 3).map(c => find(c, distract(c, it))), bubbles(pick(it), it), choosePicture(q[3], it), pairs(sample(it, 3)), find(q[4] || q[0], distract(q[4] || q[0], it))]; }
  if (s.kind === 'sounds') return [meetAll(it, s.say), ...shuffle(it).map(t => find(t, some(2, t))), bubbles(pick(it), it), find(pick(it), it.slice())];
  if (s.kind === 'mix') { const same = t => it.filter(x => x[0] === t[0] && x !== t); return [meetAll(it.slice(0, 3), s.say), ...sample(it, 5).map(t => find(t, same(t))), bubbles(pick(it.slice(0, 3)), it.slice(0, 3))]; }
  if (s.kind === 'shapes') return it.flatMap(c => [hands(c), findPiece(c)]).concat(shuffle(it).map(c => findPiece(c)));
  return it.map(w => build(w)).concat(shuffle(it).map(w => find(w, some(2, w))), pairsOfWords(it));
}
function distract(c, pool) { const near = lookalikesOf(c).filter(x => pool.includes(x)); return uniq([...shuffle(near).slice(0, 1), ...shuffle(pool)]).filter(x => x !== c).slice(0, 2); }
function bubbleRounds(k) { const l = knownLetters(k); return sample(l, 3).map(c => bubbles(c, l)); }

/* Asks something and lets the child hear it again */
function ask(box, text, again) {
  box.append(h('div', { class: 'kask' }, button('kear', 'Hear it again', ICO.ear, again), h('p', { text })));
  again();
}
const nextButton = next => button('knext', 'Next', ICO.next, () => { Sfx.play('tap'); next(); });

/* ---------- the screens ---------- */
/* One big letter and its picture. Everything talks when touched. */
const meet = c => (box, next) => {
  const [, word, en] = PICTURES[c], hello = () => speak('This is', { ar: c }, { ar: word }, en);
  box.append(h('div', { class: 'kmeet' },
    h('button', { class: 'kletter', type: 'button', 'aria-label': nameOf(c), onclick: e => { bounce(e.currentTarget); speak({ ar: c }); } }, glyph(c), h('small', { text: nameOf(c) })),
    h('button', { class: 'kpicture', type: 'button', 'aria-label': en, onclick: e => { bounce(e.currentTarget); speak({ ar: word }, en); } }, picture(c), h('span', { class: 'kword', lang: 'ar', dir: 'rtl', text: word }))),
    h('div', { class: 'kfoot' }, button('kear', 'Hear it again', ICO.ear, hello), nextButton(next)));
  hello();
};
function bounce(el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }

/* New sounds in a row, said one by one */
const meetAll = (items, say) => (box, next) => {
  const cards = items.map(t => h('button', { class: 'ktile', type: 'button', 'aria-label': plain(t), onclick: () => { light(t); speak(sayItem(t)); } }, marked(t), h('small', { text: plain(t) })));
  const light = t => cards.forEach((el, i) => el.classList.toggle('lit', items[i] === t));
  const all = async () => {
    if (!await speak(say)) return;
    for (const t of items) { light(t); if (!await speakOn(sayItem(t))) return; await wait(250); }
    light(null);
  };
  box.append(h('div', { class: 'kask' }, button('kear', 'Hear it again', ICO.ear, all), h('p', { text: say })), h('div', { class: 'ktiles', dir: 'rtl' }, ...cards), h('div', { class: 'kfoot end' }, nextButton(next)));
  all();
};
/* Goes on speaking without cutting off what came before */
async function speakOn(part) { const mine = talk; if (part.word) await recited(part.word); else await arabic(part.ar); return mine === talk; }

/* Hear it, tap it. A wrong tile says its own name and steps back. After two, the right one glows. */
const find = (t, others) => (box, next, miss) => {
  const tiles = shuffle(uniq([t, ...others])), question = () => speak('Find', sayItem(t));
  ask(box, `Find ${plain(t)}`, question);
  let wrong = 0, over = false; const key = (t.length === 1 ? 'L:' : t.length === 2 ? 'S:' : 'W:') + t;
  const els = tiles.map(x => h('button', { class: 'ktile', type: 'button', 'aria-label': plain(x), onclick: async e => {
    if (over) return; const el = e.currentTarget;
    if (x === t) {
      over = true; el.classList.add('yes'); Sfx.play('good'); recordItem(key, !wrong); logActivity(1); Store.save(); updateTop();
      await Promise.race([speak(sayItem(t), pick(['Yes!', 'Well done!', 'You found it!'])), wait(4000)]); next();
    } else {
      wrong++; miss(); el.classList.add('no'); el.disabled = true; Sfx.play('bad');
      if (wrong >= 2 || tiles.length === 2) els[tiles.indexOf(t)].classList.add('hint');
      speak('That is', sayItem(x), 'Find', sayItem(t));
    }
  } }, marked(x)));
  box.append(h('div', { class: 'ktiles', dir: 'rtl' }, ...els));
};

/* Which picture starts with this letter? */
const choosePicture = (c, pool) => (box, next, miss) => {
  if (c === 'ء') c = pool.find(x => x !== 'ء') || 'ا';
  const opts = shuffle([c, ...sample(uniq([...pool, 'ا', 'ب', 'ت']).filter(x => x !== c && x !== 'ء'), 2)]);
  ask(box, `What starts with ${nameOf(c)}?`, () => speak('Which picture starts with', { ar: c }));
  let over = false;
  box.append(h('button', { class: 'kletter small', type: 'button', 'aria-label': nameOf(c), onclick: () => speak({ ar: c }) }, glyph(c)));
  const els = opts.map(x => h('button', { class: 'ktile', type: 'button', 'aria-label': PICTURES[x][2], onclick: async e => {
    if (over) return; const el = e.currentTarget;
    if (x === c) { over = true; el.classList.add('yes'); Sfx.play('good'); recordItem('L:' + c, true); logActivity(1); Store.save(); updateTop(); await Promise.race([speak({ ar: c }, { ar: PICTURES[c][1] }, PICTURES[c][2]), wait(5000)]); next(); }
    else { miss(); el.classList.add('no'); el.disabled = true; Sfx.play('bad'); speak({ ar: PICTURES[x][1] }, 'Try another one.'); if (opts.every((o, i) => o === c || els[i].disabled)) els[opts.indexOf(c)].classList.add('hint'); }
  } }, picture(x), h('span', { class: 'kword', lang: 'ar', dir: 'rtl', text: PICTURES[x][1] })));
  box.append(h('div', { class: 'ktiles' }, ...els));
};

/* Bubbles float up. There is no clock, and they keep coming until five are popped. */
const bubbles = (t, pool) => (box, next, miss) => {
  const goal = 5, count = h('div', { class: 'kcount', 'aria-live': 'polite' }), sky = h('div', { class: 'ksky' });
  let got = 0, over = false, timer = 0, sinceRight = 0; const others = uniq(pool).filter(x => x !== t); if (!others.length) others.push(t === 'ا' ? 'ب' : 'ا');
  const paint = () => { count.innerHTML = Array.from({ length: goal }, (_, i) => STAR(i < got)).join(''); count.setAttribute('aria-label', `${got} of ${goal} popped`); };
  ask(box, `Pop ${plain(t)}`, () => speak('Pop all of these!', sayItem(t)));
  box.append(h('div', { class: 'kpoprow' }, glyph(t), count), sky); paint();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lane = 0;
  function send() {
    if (over) return;
    const right = sinceRight >= 2 || Math.random() < .5; sinceRight = right ? 0 : sinceRight + 1;
    const x = right ? t : pick(others), size = Math.min(104, sky.clientWidth / 3.4); lane = (lane + 1 + rand(2)) % 3;
    const b = h('button', { class: 'kbubble', type: 'button', 'aria-label': plain(x), style: { width: size + 'px', height: size + 'px', left: `calc((100% - ${size}px) * ${lane / 2})` }, onpointerdown: () => {
      if (over || b.classList.contains('pop')) return;
      if (x === t) { got++; b.classList.add('pop'); Sfx.play('pop'); paint(); setTimeout(() => b.remove(), 260); if (got >= goal) finish(); else if (got % 2) speak(sayItem(t)); }
      else { miss(); bounce(b); Sfx.play('bad'); speak('That is', sayItem(x)); }
    } }, marked(x));
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') b.dispatchEvent(new Event('pointerdown')); });
    sky.append(b);
    const rise = still ? null : b.animate([{ top: '100%' }, { top: `-${size + 10}px` }], { duration: 8000, easing: 'linear' });
    if (rise) { rise.onfinish = () => b.remove(); } else { b.style.top = `${rand(Math.max(1, sky.clientHeight - size))}px`; setTimeout(() => b.remove(), 5000); }
    timer = setTimeout(send, 1500);
  }
  async function finish() { over = true; clearTimeout(timer); recordItem((t.length === 1 ? 'L:' : 'S:') + t, true); logActivity(1); Store.save(); updateTop(); Sfx.play('combo'); await Promise.race([speak('You popped them all!'), wait(3500)]); next(); }
  send();
  return () => { over = true; clearTimeout(timer); };
};

/* Colour the letter in with a finger. Anywhere inside the letter counts. */
const trace = c => (box, next) => {
  ask(box, `Draw ${nameOf(c)}`, () => speak('Draw it with your finger.', { ar: c }));
  const size = Math.min(420, view().clientWidth - 40, Math.max(230, view().clientHeight - 250)), dpr = Math.min(2, window.devicePixelRatio || 1);
  const cv = h('canvas', { class: 'ktrace', role: 'img', 'aria-label': `Draw ${nameOf(c)}`, style: { width: size + 'px', height: size + 'px' } });
  cv.width = cv.height = size * dpr;
  const g = cv.getContext('2d'), layer = () => { const x = document.createElement('canvas'); x.width = x.height = cv.width; return x; };
  const shape = layer(), ink = layer(), s = shape.getContext('2d', { willReadFrequently: true }), p = ink.getContext('2d', { willReadFrequently: true });
  const css = getComputedStyle(document.documentElement), pale = css.getPropertyValue('--line').trim(), full = css.getPropertyValue('--accent').trim();
  let cells = [], over = false, last = null, dead = false;
  const W = cv.width, brush = W * .13;
  const foot = h('div', { class: 'kfoot' }, button('kround small', 'Start again', ICO.again, () => { if (over) return; p.clearRect(0, 0, W, W); cells.forEach(x => { x.hit = false; }); paint(); }), nextButton(next));
  box.append(cv, foot);
  const inside = layer(), t = inside.getContext('2d'); let frame = 0;
  function paint() {
    frame ||= requestAnimationFrame(() => {
      frame = 0; g.clearRect(0, 0, W, W); g.drawImage(shape, 0, 0);
      t.globalCompositeOperation = 'copy'; t.drawImage(ink, 0, 0); t.globalCompositeOperation = 'destination-in'; t.drawImage(shape, 0, 0); g.drawImage(inside, 0, 0);
    });
  }
  document.fonts.load('80px QuranHafs', c).catch(() => {}).then(() => {
    if (dead) return;
    /* fit the letter to the box by the ink it really uses */
    const font = n => { s.font = `${n}px QuranHafs, "Noto Naskh Arabic", serif`; s.textBaseline = 'alphabetic'; };
    s.direction = 'rtl'; s.textAlign = 'center'; font(100); let m = s.measureText(c);
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, n = 100 * W * .7 / Math.max(w, tall);
    font(n); m = s.measureText(c); s.fillStyle = pale; s.strokeStyle = pale; s.lineWidth = W * .035; s.lineJoin = 'round';
    const at = [W / 2 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, W / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2];
    s.fillText(c, ...at); s.strokeText(c, ...at);
    const px = s.getImageData(0, 0, W, W).data, gap = Math.round(W / 48); cells = [];
    for (let y = 0; y < W; y += gap) for (let x = 0; x < W; x += gap) if (px[(y * W + x) * 4 + 3] > 120) cells.push({ x, y, hit: false });
    paint(); cv.dataset.ready = 1;
  });
  const where = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height]; };
  function stroke(e) {
    const [x, y] = where(e), [a, b] = last || [x, y];
    p.strokeStyle = full; p.lineWidth = brush * 1.5; p.lineCap = 'round'; p.beginPath(); p.moveTo(a, b); p.lineTo(x + .1, y); p.stroke(); last = [x, y];
    const dx = x - a, dy = y - b, len = dx * dx + dy * dy || 1;
    cells.forEach(q => { if (q.hit) return; const f = Math.max(0, Math.min(1, ((q.x - a) * dx + (q.y - b) * dy) / len)); if (Math.hypot(q.x - a - f * dx, q.y - b - f * dy) < brush * .75) q.hit = true; });
    paint(); if (cells.length && cells.filter(q => q.hit).length / cells.length > .88) finish();
  }
  cv.addEventListener('pointerdown', e => { if (over || !cells.length) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); last = null; stroke(e); });
  cv.addEventListener('pointermove', e => { if (cv.hasPointerCapture(e.pointerId)) for (const x of e.getCoalescedEvents?.() || [e]) if (!over) stroke(x); });
  async function finish() { over = true; p.fillStyle = full; p.fillRect(0, 0, W, W); paint(); cv.classList.add('hop'); Sfx.play('combo'); logActivity(1); Store.save(); updateTop(); await Promise.race([speak({ ar: c }, 'Beautiful!'), wait(3500)]); next(); }
  return () => { dead = true; };
};

/* Turn over two cards that go together */
function pairGame(list, text) {
  return (box, next) => {
    ask(box, text, () => speak('Find two that go together.'));
    let open = [], left = list.length, busy = false;
    const grid = h('div', { class: 'kpairs' });
    shuffle(list.flatMap((p, i) => p.map(face => ({ ...face, i })))).forEach(card => {
      const el = h('button', { class: 'kcard', type: 'button', 'aria-label': 'Card', onclick: async () => {
        if (busy || el.classList.contains('up')) return;
        el.classList.add('up'); el.replaceChildren(card.draw()); el.setAttribute('aria-label', card.label); Sfx.play('tap'); open.push({ el, card }); speak(card.say);
        if (open.length < 2) return;
        const [a, b] = open; open = [];
        if (a.card.i === b.card.i) { a.el.classList.add('yes'); b.el.classList.add('yes'); Sfx.play('good'); logActivity(1); if (!--left) { await wait(1500); next(); } }
        else { busy = true; await wait(1300); [a, b].forEach(o => { o.el.classList.remove('up'); o.el.replaceChildren(star()); o.el.setAttribute('aria-label', 'Card'); }); busy = false; }
      } }, star());
      grid.append(el);
    });
    box.append(grid);
  };
}
const star = () => h('span', { class: 'kback', html: STAR(true) });
const pairs = letters => { const l = letters.filter(c => c !== 'ء'); while (l.length < 3) l.push(['ا', 'ب', 'ت', 'ث'].find(c => !l.includes(c))); return pairGame(l.map(c => [{ draw: () => glyph(c), say: { ar: c }, label: nameOf(c) }, { draw: () => picture(c), say: { ar: PICTURES[c][1] }, label: PICTURES[c][2] }]), 'Find two that go together'); };
const pairsOfWords = words => pairGame(words.map(w => { const f = { draw: () => glyph(w, 'soft'), say: { word: w }, label: guideOf(w, true) }; return [f, f]; }), 'Find two that are the same');

/* The same letter at the start, in the middle and at the end */
const hands = c => (box, next) => {
  const say = () => speak('Letters hold hands and change their shape.', { ar: c });
  box.append(h('div', { class: 'kask' }, button('kear', 'Hear it again', ICO.ear, say), h('p', { text: 'Same letter, new shapes' })),
    h('div', { class: 'ktiles', dir: 'rtl' }, ...['iso', 'ini', 'med', 'fin'].map(f => h('button', { class: 'ktile', type: 'button', 'aria-label': `${nameOf(c)} ${QR.FORM_NAME[f]}`, onclick: e => { bounce(e.currentTarget); speak({ ar: c }); } }, glyph(QR.shapeOf(c, f)), h('small', { text: { iso: 'alone', ini: 'start', med: 'middle', fin: 'end' }[f] })))),
    h('div', { class: 'kfoot end' }, nextButton(next)));
  say();
};
/* A Quran word, and its letters below. Which one is Baa? */
const findPiece = c => (box, next, miss) => {
  const fits = [...WB.harakat, ...WB.madd].map(x => x[0]).filter(w => { const b = QR.clusters(w).map(x => x.base); return hasAudio('w:' + w) && b.length >= 3 && b.length <= 4 && b.filter(x => x === c).length === 1; });
  const word = pick(fits.slice(0, 10)); if (!word) { setTimeout(next, 0); return; }
  const cl = QR.clusters(word), forms = QR.forms(cl), q = () => speak('Find', { ar: c });
  ask(box, `Find ${nameOf(c)}`, q);
  let over = false, wrong = 0;
  const els = cl.map((x, i) => h('button', { class: 'ktile', type: 'button', 'aria-label': `Letter ${i + 1}`, onclick: async e => {
    if (over) return; const el = e.currentTarget;
    if (x.base === c) { over = true; el.classList.add('yes'); Sfx.play('good'); recordItem(`F:${c}:${forms[i]}`, !wrong); logActivity(1); Store.save(); updateTop(); await Promise.race([speak({ ar: c }, { word }), wait(5000)]); next(); }
    else { wrong++; miss(); el.classList.add('no'); el.disabled = true; Sfx.play('bad'); if (wrong > 1 || cl.length === 3) els[cl.findIndex(y => y.base === c)].classList.add('hint'); speak('That is', { ar: LBY[x.base] ? x.base : 'ا' }, 'Find', { ar: c }); }
  } }, glyph(QR.shapeOf(x.base, forms[i]))));
  box.append(h('button', { class: 'kwordcard', type: 'button', 'aria-label': 'Hear the word', onclick: () => speak({ word }) }, glyph(word, 'soft')), h('div', { class: 'ktiles', dir: 'rtl' }, ...els));
};

/* Tap the sounds one by one, right to left. They join into a word, and the reciter says it. */
const build = w => (box, next) => {
  const parts = QR.clusters(w), texts = [];
  /* a long vowel stays with the letter it stretches: قَا لَ */
  parts.forEach(x => { if (!x.marks.length && texts.length) texts[texts.length - 1] += x.base; else texts.push(x.base + x.marks.join('')); });
  let at = 0;
  const q = () => speak('Tap the glowing sounds to make a word.');
  ask(box, 'Tap to make a word', q);
  const card = h('button', { class: 'kwordcard', type: 'button', 'aria-label': 'Hear the word', disabled: true, onclick: () => speak({ word: w }) });
  const shown = () => card.replaceChildren(at ? glyph(texts.slice(0, at).join(''), 'soft') : glyph(' '));
  const go2 = nextButton(next); go2.classList.add('wait');
  const els = texts.map((t, i) => h('button', { class: 'ktile', type: 'button', 'aria-label': plain(t), onclick: async () => {
    if (i !== at) { speak({ ar: t }); return; }
    at++; els[i].classList.remove('hint'); els[i].classList.add('yes'); shown(); Sfx.play('tap');
    if (at < texts.length) { els[at].classList.add('hint'); speak({ ar: t }); return; }
    card.disabled = false; bounce(card); await speak({ ar: t }, { word: w }, 'You read a word from the Quran!'); recordItem('W:' + w, true); logActivity(1); Store.save(); updateTop(); go2.classList.remove('wait');
  } }, marked(t)));
  els[0].classList.add('hint'); shown();
  box.append(card, h('div', { class: 'ktiles', dir: 'rtl' }, ...els), h('div', { class: 'kfoot end' }, go2));
  preloadWords([w]);
};

/* ---------- letters ---------- */
function littleLetters() {
  const k = kid();
  return h('div', { class: 'kids' }, h('div', { class: 'khello' }, h('h1', { text: 'My letters' }), button('kear', 'Read to me', ICO.ear, () => speak('Tap a letter to hear it.'))),
    h('div', { class: 'kchart', dir: 'rtl' }, ...ALPHABET.map(c => h('button', { type: 'button', class: 'kcell' + (masteredLetter(k, c) ? ' gold' : ''), 'aria-label': nameOf(c), onclick: () => letterCard(c) }, glyph(c), picture(c)))));
}
function letterCard(c) { playRun('Letters', [meet(c), trace(c)]); }

/* ---------- listening to short surahs ---------- */
let surahOpen = 0;
function littleListen() {
  if (!window.QDATA) { ensureQuran().then(render, () => toast('Check the internet connection and try again.')); return h('div', { class: 'kids' }, nuri('lg', 'think')); }
  if (surahOpen) return surahScreen(surahOpen);
  const colors = WORLDS.map(w => w.color);
  return h('div', { class: 'kids' }, h('div', { class: 'khello' }, h('h1', { text: 'Listen to Quran' }), button('kear', 'Read to me', ICO.ear, () => speak('Tap a surah and listen.'))),
    h('div', { class: 'ksurahs' }, ...SURAHS.map((n, i) => { const s = QDATA.surahs[n - 1]; return h('button', { type: 'button', class: 'ksurah', style: { '--c': colors[i % colors.length] }, onclick: () => { surahOpen = n; render(); view().scrollTop = 0; } }, h('span', { html: ICO.play }), h('span', { class: 'ar', lang: 'ar', text: s.ar }), h('b', { text: s.tr })); })));
}
function surahScreen(n) {
  const s = QDATA.surahs[n - 1], rows = []; let on = false, turn = false, token = 0;
  const words = s.a.map((_, i) => ayahWords(n, i + 1));
  const clear = () => $$('.lit', list).forEach(x => x.classList.remove('lit'));
  const stop = () => { token++; on = false; hush(); clear(); paint(); };
  const main = h('button', { class: 'kbig', type: 'button', onclick: () => on ? stop() : from(0) });
  const mode = h('button', { class: 'kturn', type: 'button', 'aria-pressed': 'false', onclick: () => { turn = !turn; mode.setAttribute('aria-pressed', turn); stop(); speak(turn ? 'Listen first. Then it is your turn.' : 'Just listen.'); } }, h('span', { class: 'pic', 'aria-hidden': 'true', text: '🎤' }), h('b', { text: 'My turn' }));
  const paint = () => { main.innerHTML = (on ? ICO.pause : ICO.play) + `<b>${on ? 'Stop' : 'Play'}</b>`; };
  const list = h('div', { class: 'kayat', lang: 'ar', dir: 'rtl' });
  if (n !== 1) list.append(h('p', { class: 'ar kbasm', text: 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ' }));
  words.forEach((ws, i) => { const row = h('button', { class: 'kayah ar', type: 'button', 'aria-label': `Ayah ${i + 1}`, onclick: () => from(i, true) }, ...ws.flatMap(w => [h('span', { text: w }), ' ']), h('i', { text: toArNum(i + 1) })); rows.push(row); list.append(row); });
  async function from(i, single) {
    hush(); clear(); const mine = ++token; on = true; paint();
    for (; i < rows.length; i++) {
      clear(); rows[i].classList.add('lit'); rows[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
      const spans = $$('span', rows[i]), started = Date.now();
      const ok = await new Promise(done => playAyah(`${n}:${i + 1}`, { onWord: w => spans.forEach((x, k) => x.classList.toggle('lit', k === w)), onend: () => done(true) }).then(yes => yes || done(false)));
      if (mine !== token) return;
      spans.forEach(x => x.classList.remove('lit'));
      if (!ok) { toast('Check the internet connection and try again.'); break; }
      if (turn) { const time = Date.now() - started; if (!await speak('Your turn!')) return; await wait(Math.max(2500, time * 1.1)); if (mine !== token) return; }
      if (single) break;
    }
    if (mine === token) { on = false; clear(); paint(); logActivity(1); Store.save(); updateTop(); }
  }
  paint(); tidy = () => { token++; };
  return h('div', { class: 'kids' }, h('div', { class: 'khello' }, button('iconbtn', 'All surahs', ICO.close, () => { stop(); surahOpen = 0; render(); }), h('h1', { text: s.tr })), h('div', { class: 'kendbtns' }, main, mode), list);
}

/* ---------- fitting it into the app ---------- */
const course = { render, screenHome, screenLetters, screenParents, screenPath };
screenHome = () => isLittle() ? littleHome() : course.screenHome();
screenLetters = () => isLittle() ? littleLetters() : course.screenLetters();
screenParents = () => {
  const page = course.screenParents(); if (!parentOpen || !kid()) return page;
  const set = m => { S().mode = m; Store.save(); render(); };
  const choice = (m, title, about) => h('button', { type: 'button', 'aria-pressed': (isLittle() ? 'little' : 'full') === m ? 'true' : 'false', onclick: () => set(m) }, h('b', { text: title }), h('span', { text: about }));
  page.children[0].after(h('div', { class: 'card stack' }, h('div', { class: 'eyebrow', text: 'Which version?' }),
    h('div', { class: 'choice' }, choice('little', 'Little learner', 'Two letters at a time, with pictures and games. No reading needed.'), choice('full', 'Full course', 'All 61 lessons to fluent reading with tajwid, and every page of the Quran.')),
    h('p', { class: 'small muted', text: `Little learner: ${STEPS.filter(s => stepStars(kid(), s)).length} of ${STEPS.length} steps done. Finished steps also count in the full course.` })));
  return page;
};
const listenTab = h('button', { 'data-tab': 'listen', type: 'button', html: ICO.ear.replace(/width="34" height="34"/, '') + 'Listen' });
$('#tabs [data-tab="quran"]').after(listenTab);
render = () => {
  tidy?.(); tidy = null; hush();
  const little = isLittle();
  document.documentElement.classList.toggle('playing', activeRun?.kind === 'little');
  document.documentElement.classList.toggle('little', little);
  if (little && ['path', 'quran', 'challenge'].includes(tab)) tab = 'home';
  if (!little && tab === 'listen') tab = 'quran';
  if (tab !== 'listen') surahOpen = 0;
  if (tab !== 'listen' || activeRun) return course.render();
  updateTop(); const v = view(); v.innerHTML = ''; v.append(littleListen());
};
addEventListener('pagehide', hush);
render();
