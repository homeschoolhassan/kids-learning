// The Tajweed tab: the course, a lesson, a test, a mixed review and the rule book.
import { el, glyph, word, known, light, phrase, lastWord } from './games.js';
import { ICON, HILAL, shuffle, toast, starsHTML, h, refLabel } from './ui.js';
import { play } from './play.js';
import { COURSE, LESSONS, lessonById } from './tajweed.js';
import { lessonRounds, bank, named } from './tajgames.js';
import * as store from './store.js';
import * as audio from './audio.js';
import { say } from './sound.js';
import { isLit } from './path.js';

const PASS = .8, go = hash => { if (location.hash === hash) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = hash; };
const rec = id => ((store.state().tajweed ||= {})[id] ||= {}), saved = id => store.state().tajweed?.[id] || {};
export const passed = id => !!saved(id).passed;
export const nextLesson = () => LESSONS.find(l => !passed(l.id));
const known2 = x => passed(x.id) || saved(x.id).learned || saved(x.id).miss?.length;
export const canReview = () => LESSONS.some(known2);
const sample = (a, n) => shuffle(a).slice(0, n);
const loading = async (view, make) => { view.innerHTML = '<p class="center" style="margin-top:30vh">Loading…</p>'; try { return await make(); } catch (e) { console.error(e); view.innerHTML = ''; toast('This needs the internet. Please check the connection.'); return null; } };
/* The older rule lanterns on the path that teach the same rule. They light when the lesson's test is passed, so nothing is learned twice. */
const LANTERN = { n1: ['d1'], n2: ['d2'], n3: ['d3'], n4: ['d4'], n5: ['d5'], n6: ['d6'], n7: ['e1', 'e2', 'e3'], q1: ['e4'], q2: ['c6'], q3: ['c1'], q4: ['c2'], q5: ['c3'], m1: ['f1'], m2: ['f3', 'f4'], m3: ['f5'], m4: ['f6'] };
function lightLanterns() { const units = store.state().units; for (const [k, ids] of Object.entries(LANTERN)) if (ids.every(passed) && !isLit(k)) units[k] = Object.assign({ days: [], tries: 0, right: 0 }, units[k], { skipped: true }); }
const starsOf = id => { const b = saved(id).best || 0; return b >= .999 ? 3 : b >= .9 ? 2 : b >= PASS ? 1 : 0; };

export function tajweedScreen(view) {
  const done = LESSONS.filter(l => passed(l.id)).length, next = nextLesson(), missed = LESSONS.reduce((n, l) => n + (saved(l.id).miss?.length || 0), 0);
  view.innerHTML = '';
  view.append(el('div', { class: 'night' }, el('button', { class: 'hero', type: 'button', onclick: () => go(next ? '#tajweed/learn.' + next.id : '#tajweed/test.all') },
    el('span', { class: 'moon', html: HILAL }), el('span', { class: 'hero-t' }, el('b', { text: 'Tajweed' }), el('span', { text: next ? 'Next: ' + next.title : 'You passed every lesson. Take the big test!' })), el('span'),
    el('span', { class: 'meter', role: 'img', 'aria-label': `${done} of ${LESSONS.length} lessons passed` }, el('i', { style: { width: 100 * done / LESSONS.length + '%' } })),
    el('span', { class: 'cta big', html: ICON.play + `<span>${next ? (saved(next.id).learned ? 'Carry on' : 'Start') : 'Big test'}</span>` }))),
    el('div', { class: 'quick' },
      el('button', { class: 'pillb', type: 'button', disabled: !canReview(), onclick: () => go('#tajweed/test.mix') }, missed ? `Mixed review (${missed} to fix)` : 'Mixed review'),
      el('button', { class: 'pillb', type: 'button', onclick: () => go('#tajweed/book') }, 'Rule book')));
  COURSE.forEach((u, k) => {
    const n = u.lessons.filter(l => passed(l.id)).length, here = u.lessons.includes(next);
    view.append(el('details', { class: 'unit2', open: here, style: { '--c': u.color } },
      el('summary', { class: 'place' }, el('span', { class: 'pic', 'aria-hidden': 'true', text: u.icon }), el('div', {}, el('small', { text: `Unit ${k + 1}` }), el('h2', { text: u.title }), el('p', { text: u.about })), el('span', { class: 'tally', text: `${n} of ${u.lessons.length}` })),
      el('ol', { class: 'lessons' }, ...u.lessons.map(l => el('li', {}, el('button', { class: 'lesson' + (passed(l.id) ? ' done' : l === next ? ' now' : ''), type: 'button', onclick: () => go('#tajweed/learn.' + l.id) },
        el('span', { class: 'tick', 'aria-hidden': 'true', text: passed(l.id) ? '✓' : u.lessons.indexOf(l) + 1 }), el('span', { class: 'lt2' }, el('b', { text: l.title }), el('small', { text: l.name })),
        el('span', { class: 'term', lang: 'ar', dir: 'rtl', text: l.ar }), passed(l.id) ? h(starsHTML(starsOf(l.id))) : null),
        el('button', { class: 'pillb tst', type: 'button', 'aria-label': 'Test: ' + l.title, onclick: () => go('#tajweed/test.' + l.id) }, 'Test')))),
      el('button', { class: 'cta unit-test', type: 'button', onclick: () => go('#tajweed/test.' + u.id) }, passed(u.id) ? `✓ Unit ${k + 1} test: ${Math.round(100 * saved(u.id).best)}%` : `Unit ${k + 1} test`)));
  });
  view.append(el('button', { class: 'cta big final', type: 'button', onclick: () => go('#tajweed/test.all') }, passed('all') ? `✓ Big test: ${Math.round(100 * saved('all').best)}%` : 'Big test of every rule'));
}

export async function lessonScreen(view, id) {
  const l = lessonById(id); if (!l) return go('#tajweed');
  const D = await loading(view, audio.getTajweed); if (!D) return;
  play(view, { id: null, rounds: lessonRounds(D, l), exit: () => go('#tajweed'), result: () => {
    rec(id).learned = store.today(); store.day().done.taj = id; store.save();
    return { line: 'good2', note: 'You learned it. Now show what you know!', back: 'Tajweed', againLabel: 'Learn it again', again: () => lessonScreen(view, id), next: { label: 'Take the test', go: () => go('#tajweed/test.' + id) } };
  } });
}

/* Which questions a test asks. id: a lesson, a unit, all, or mix (what was missed first, then lessons already passed). */
function paper(D, id) {
  const l = lessonById(id), u = COURSE.find(x => x.id === id);
  if (l) { const b = bank(D, l), of = k => shuffle(b.filter(x => x.kind === k)), looks = of('look'), spots = of('spot').slice(0, 1), know = of('know').slice(0, looks.length ? 4 : 9); return [...know, ...looks.slice(0, 10 - know.length - spots.length), ...spots].slice(0, 10); }
  const pool = u ? u.lessons : id === 'mix' ? LESSONS.filter(known2) : LESSONS, size = u ? 14 : id === 'mix' ? 10 : 25, out = [];
  if (id === 'mix') for (const x of shuffle(pool)) for (const m of saved(x.id).miss || []) { const c = sample([...bank(D, x), ...named(D, x, x.unit.lessons)].filter(b => b.id === m), 1); if (out.length < 7) out.push(...c); }
  // Every lesson gives a question before any gives a second one
  const piles = shuffle(pool).map(x => { const b = shuffle(bank(D, x)), n = shuffle(named(D, x, u ? pool : x.unit.lessons)); return [n[0], b.find(q => q.kind === 'know'), b.find(q => q.kind === 'look'), b.find(q => q.kind === 'spot'), ...b.filter(q => q.kind === 'know').slice(1)].filter(Boolean); });
  for (let i = 0; out.length < size && i < 8; i++) for (const p of piles) if (p[i] && out.length < size) out.push(p[i]);
  return shuffle(out);
}
const nameOfTest = id => lessonById(id)?.title || (id === 'all' ? 'Big test' : id === 'mix' ? 'Mixed review' : `Unit test: ${COURSE.find(u => u.id === id)?.title}`);
export async function testScreen(view, id) {
  if (!lessonById(id) && !COURSE.some(u => u.id === id) && !['all', 'mix'].includes(id)) return go('#tajweed');
  const D = await loading(view, audio.getTajweed); if (!D) return;
  const list = paper(D, id), wrong = new Set(); if (!list.length) return go('#tajweed');
  const note = x => { let told = false; return ok => { // the first try counts
    if (told) return; told = true; const r = rec(x.id.split('.')[0]), m = new Set(r.miss || []); if (ok) m.delete(x.id); else { m.add(x.id); wrong.add(x.id.split('.')[0]); } r.miss = [...m]; if (!r.miss.length) delete r.miss; store.save(); }; };
  play(view, { id: null, rounds: list.map(x => x.make(note(x))), exit: () => go('#tajweed'), result: ({ right, total }) => {
    const part = total ? right / total : 0, ok = part >= PASS, l = lessonById(id), r = id === 'mix' ? {} : rec(id);
    r.goes = (r.goes || 0) + 1; r.best = Math.max(r.best || 0, part); if (ok) r.passed ||= store.today();
    const S = store.state(); S.quizzes.push({ date: store.today(), kind: 'tajweed ' + id, score: right, total }); S.quizzes = S.quizzes.slice(-300); store.markDone('quiz');
    const day = store.day().done; if (id === 'mix') day.review = true; if (l && ok) day.tajtest = id; if (ok) lightLanterns(); store.save();
    const next = nextLesson(), u = l?.unit, unitDone = u && u.lessons.every(x => passed(x.id)) && !passed(u.id);
    return { lit: ok, stars: id === 'mix' ? null : ok ? starsOf(id) : 0, line: ok ? 'good2' : 'Keep going! Look at these again, and then try once more.', note: `${nameOfTest(id)}: ${right} of ${total} right${ok ? '' : `. You need ${Math.ceil(total * PASS)} to pass.`}`,
      extra: wrong.size ? el('div', { class: 'again3' }, el('b', { text: 'Look at these again' }), ...[...wrong].map(w => el('button', { class: 'pillb', type: 'button', onclick: () => go('#tajweed/learn.' + w) }, lessonById(w).title))) : null,
      back: 'Tajweed', againLabel: 'Try the test again', again: () => testScreen(view, id), more: { label: 'All lessons', go: () => go('#tajweed') },
      next: !ok && l ? { label: 'Learn it again', go: () => go('#tajweed/learn.' + id) } : ok && unitDone ? { label: 'Unit test', go: () => go('#tajweed/test.' + u.id) } : ok && next && id !== 'mix' ? { label: 'Go on', go: () => go('#path') } : { label: 'Go on', go: () => go(id === 'mix' ? '#path' : '#tajweed') } };
  } });
}

// Every rule on one page: what to do, and examples to hear.
export async function bookScreen(view) {
  const D = await loading(view, audio.getTajweed); if (!D) return;
  view.innerHTML = '';
  view.append(el('div', { class: 'juzbar' }, el('button', { class: 'mini', type: 'button', 'aria-label': 'Back to Tajweed', html: ICON.back, onclick: () => go('#tajweed') }), el('div', {}, el('h1', { text: 'Rule book' }), el('p', { text: 'Tap a rule to open it. Tap a word to hear it.' }))));
  for (const u of COURSE) {
    const list = u.lessons.filter(l => l.rules.length || l.cards.some(c => /^(mouth|letters)/.test(c[1] || '')));
    view.append(el('h2', { class: 'book-h', text: `${u.icon} ${u.title}` }), ...list.map(l => {
      const body = el('div', { class: 'book-b' }), d = el('details', { class: 'book' }, el('summary', {}, el('b', { text: l.title }), el('span', { class: 'term', lang: 'ar', dir: 'rtl', text: l.ar })), body);
      d.addEventListener('toggle', async () => {
        if (!d.open || body.childNodes.length) return;
        body.append(...l.cards.map(c => el('p', { text: c[0] }))); const letters = l.letters || l.cards.map(c => /^(?:letters:|mouth:\w+:)(.+)/.exec(c[1] || '')?.[1] || '').sort((a, b) => b.length - a.length)[0];
        if (letters) body.append(el('div', { class: 'tletters' + (letters.length > 8 ? ' many' : ''), dir: 'rtl' }, ...[...letters].map(c => el('button', { type: 'button', onclick: () => say({ ar: c }) }, glyph(c)))));
        const row = el('div', { class: 'book-x', dir: 'rtl' }); body.append(row, el('button', { class: 'pillb', type: 'button', onclick: () => go('#tajweed/learn.' + l.id) }, 'Open the lesson'));
        for (const x of l.rules.flatMap(k => D.rules[k].slice(0, l.rules.length > 1 ? 4 : 8))) {
          const ws = phrase(x, (await audio.getSurah(x[0])).v[x[1] - 1], l.color); await known(ws, x[0], x[1], x[2]);
          row.append(el('button', { type: 'button', onclick: () => say({ ref: [x[0], x[1], x[2], lastWord(x)], at: light(ws, x[2]) }) }, el('span', { dir: 'rtl' }, ...ws.flatMap(w => [w, ' '])), el('small', { dir: 'ltr', text: refLabel(x) })));
        }
      });
      return d;
    }));
  }
}
