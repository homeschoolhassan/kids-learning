import { el, glyph } from './games.js';
import { h, ICON, HILAL, toast, stopAll, starsHTML, esc } from './ui.js';
import { play, leave, lantern } from './play.js';
import { roundsFor, chunk, checkFor, PLAY } from './rounds.js';
import { STAGES, JUZ, UNITS, unitById, isLit, isOpen, nextStep, nextIn, canRead } from './path.js';
import * as store from './store.js';
import * as audio from './audio.js';
import { say } from './sound.js';
import { speak, text } from './voice.js';
import { nextLesson, canReview } from './tajscreens.js';
import { lessonById, COURSE, LESSONS } from './tajweed.js';

export const go = hash => { if (location.hash === hash) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = hash; };
const busy = async (view, make) => { view.innerHTML = '<p class="center muted" style="margin-top:30vh">Loading…</p>'; try { return await make(); } catch (e) { console.error(e); view.innerHTML = ''; view.append(h('<div class="card center" style="margin-top:20vh"><p>This needs the internet. Please check the connection.</p></div>'), Object.assign(h('<button class="cta">Try again</button>'), { onclick: () => location.reload() })); return null; } };
const childName = () => window.KL?.child?.name || store.state().name || '';

// ---------- the path ----------
/* One lesson a day, always in the same order: review, learn a rule, take its test, read. Tajweed joins in once letters can be read together. */
function today() {
  const d = store.day().done, next = nextStep(), rule = nextLesson(), ready = STAGES[1].steps.every(u => isLit(u.id));
  const read = { id: 'read', title: next ? `Read: ${next.title}` : 'Read a page of the Quran', note: next?.stage.juz || next?.kind === 'surah' ? 'Listen, then read it yourself' : 'The next lantern on your path', done: !!d.read2, to: next ? '#step/' + next.id : '#quran' };
  if (!ready) return [read];
  const taught = d.taj || d.tajtest || rule?.id, l = taught && lessonById(taught);
  return [canReview() && (d.review || !d.taj) && { id: 'review', title: 'Review', note: 'Ten questions on rules you met before', done: !!d.review, to: '#tajweed/test.mix' },
    l && { id: 'learn', title: `Learn: ${l.title}`, note: 'One new rule, with real ayat', done: !!d.taj, to: '#tajweed/learn.' + l.id },
    l && { id: 'test', title: 'Take the test', note: '80% to pass', done: !!d.tajtest, to: '#tajweed/test.' + l.id }, read].filter(Boolean);
}
function todayCard() {
  const plan = today(), at = plan.find(x => !x.done), name = childName(), n = plan.filter(x => x.done).length;
  return el('section', { class: 'today' }, el('div', { class: 'today-h' }, el('span', { class: 'moon', html: HILAL }), el('div', {}, el('h1', { text: name ? `Salaam, ${name}!` : 'Salaam!' }), el('p', { text: at ? (n ? `Today’s lesson: ${n} of ${plan.length} done` : 'Today’s lesson') : 'You finished today’s lesson. MashaAllah!' })),
    el('button', { class: 'ear', type: 'button', 'aria-label': 'Hear Hilal', html: ICON.spk, onclick: () => say(at ? 'hello' : 'good2') })),
    el('ol', { class: 'today-l' }, ...plan.map((x, i) => el('li', { class: x.done ? 'done' : x === at ? 'now' : '' }, el('button', { type: 'button', 'data-step': x.id, onclick: () => go(x.to) }, el('span', { class: 'tick', 'aria-hidden': 'true', text: x.done ? '✓' : i + 1 }), el('span', {}, el('b', { text: x.title }), el('small', { text: x.note })))))),
    el('button', { class: 'cta big', type: 'button', html: ICON.play + `<span>${at ? (n ? 'Go on' : 'Start') : 'Do a little more'}</span>`, onclick: () => go(at ? at.to : nextStep() ? '#step/' + nextStep().id : '#quran') }));
}
export function pathScreen(view) {
  const st = store.state(); view.innerHTML = '';
  if (!st.started) return startScreen(view);
  const next = nextStep();
  view.append(todayCard());
  // The place after this one is always drawn too, so nobody thinks that the path is over.
  const places = STAGES.filter(s => !s.juz), here = places.findIndex(s => s.steps.includes(next));
  places.forEach((s, k) => {
    const lit = s.steps.filter(u => isLit(u.id)).length, far = !lit && k !== here, soon = far && k === here + 1;
    const sec = el('section', { class: 'stage' + (far ? ' far' : '') + (soon ? ' soon' : ''), style: { '--c': s.color } }, el('div', { class: 'place' }, el('span', { class: 'pic', 'aria-hidden': 'true', text: s.icon }), el('div', {}, soon && el('small', { text: 'Next place' }), el('h2', { text: s.title }), el('p', { text: s.about })),
      far ? el('button', { class: 'pillb', type: 'button', 'aria-label': 'Start at ' + s.title, onclick: () => check(view, s) }, 'Start here') : el('span', { class: 'tally', text: `${lit} of ${s.steps.length}` })));
    if (!far || soon) sec.append(road(s, next, k));
    view.append(sec);
  });
  const open = canRead();
  view.append(el('section', { class: 'whole-q' }, el('h2', { text: 'The whole Quran' }), el('p', { text: open ? 'Pick any juz. Each lantern is about a page.' : 'After the letters and signs, every juz opens.' }),
    el('div', { class: 'juzgrid' }, ...JUZ.map(s => { const lit = s.steps.filter(u => isLit(u.id)).length; return el('button', { class: 'juz' + (s.steps.includes(next) ? ' now' : '') + (open ? '' : ' shut'), type: 'button', style: { '--c': s.color, '--w': lit / s.steps.length }, onclick: () => open ? go('#juz/' + s.juz) : say('locked') }, el('b', { text: s.title }), el('span', { text: s.about }), el('small', { text: lit ? `${lit} of ${s.steps.length} lit` : `${s.steps.length} lanterns` }), el('i', { class: 'bar' })); }))));
}

function road(s, next, k = 0) {
  return el('div', { class: 'road' }, ...s.steps.map((u, i) => {
    const on = isLit(u.id), now = u === next, n = store.stars(u.id);
    return el('button', { class: 'stop' + (on ? ' on' : now ? ' now' : ' shut'), type: 'button', 'data-id': u.id, style: { '--x': Math.round(Math.sin((i + k) * 1.05) * 100) / 100 }, 'aria-label': `${u.title}${on ? `, ${n} of 3 stars` : now ? ', next' : ', not open yet'}`, onclick: () => isOpen(u) ? go('#step/' + u.id) : say('locked') },
      lantern(on), el('span', { class: 'lbl' }, u.ar ? glyph(u.ar) : null, el('b', { text: u.title }), on ? h(starsHTML(n)) : null));
  }));
}
export function juzScreen(view, n) {
  const s = JUZ.find(s => s.juz === n); if (!s || !canRead()) return go('#path');
  const next = nextIn(s), at = JUZ.indexOf(s), side = i => JUZ[i] ? el('button', { class: 'pillb', type: 'button', onclick: () => go('#juz/' + JUZ[i].juz) }, JUZ[i].title) : el('span');
  view.innerHTML = '';
  view.append(el('div', { class: 'juzbar' }, el('button', { class: 'mini', type: 'button', 'aria-label': 'Back to the path', html: ICON.back, onclick: () => go('#path') }), el('div', {}, el('h1', { text: s.title }), el('p', { text: s.about })), next && el('button', { class: 'cta', type: 'button', html: ICON.play + '<span>Play</span>', onclick: () => go('#step/' + next.id) })),
    road(s, next), el('div', { class: 'juzbar' }, side(at - 1), side(at + 1)));
  requestAnimationFrame(() => { const e = view.querySelector('.stop.now'); if (e && s.steps.indexOf(next) > 2) e.scrollIntoView({ block: 'center' }); });
}

function startScreen(view) {
  const st = store.state(), begin = async where => { st.started = true; store.save(); if (where) check(view, where); else go('#path'); pathIfHome(); };
  const pathIfHome = () => { if (!document.body.classList.contains('focus') && !view.querySelector('.muted')) pathScreen(view); };
  const c = (ar, t, d, to) => el('button', { class: 'choice2', type: 'button', onclick: () => begin(to) }, glyph(ar), el('span', {}, el('b', { text: t }), el('small', { text: d })));
  view.append(el('div', { class: 'night start' }, el('span', { class: 'moon', html: HILAL }), el('h1', { text: text('where_start') }), el('button', { class: 'ear', type: 'button', 'aria-label': 'Hear Hilal', html: ICON.spk, onclick: () => say('hello_new', 'where_start') })),
    el('div', { class: 'choices' }, c('ا ب ت', 'I am new', 'Start with the letters', null), c('بِرَبِّ', 'I know my letters', 'Six quick questions, then joining words', STAGES[1]), c('قُلۡ هُوَ', 'I can read words', 'Six quick questions, then reading surahs', STAGES[3])));
}

// Steps before a later stage are opened, not starred, when the child shows they know them.
export function openUpTo(stage) {
  const units = store.state().units;
  for (const u of STAGES.slice(0, STAGES.indexOf(stage)).flatMap(s => s.steps)) if (!isLit(u.id)) units[u.id] = Object.assign({ days: [], tries: 0, right: 0 }, units[u.id], { skipped: true });
  store.save();
}
async function check(view, stage) {
  const rounds = await busy(view, () => checkFor(stage)); if (!rounds) return;
  play(view, { id: null, rounds, exit: () => go('#path'), result: ({ right, total }) => {
    const ok = right >= total - 1; if (ok) openUpTo(stage);
    const n = nextStep(); return { lit: ok, line: ok ? 'can_start' : 'learn_more', note: n && (ok ? stage.title : n.title), next: n && { label: 'Go on', go: () => go('#step/' + n.id) }, again: () => check(view, stage) };
  } });
}

// ---------- one step ----------
export async function stepScreen(view, id) {
  const u = unitById(id); if (!u) return go('#path');
  if (!isOpen(u)) return go('#path');
  const part = u.c ? await busy(view, () => chunk(u)) : null; if (u.c && !part) return;
  const rounds = await busy(view, () => roundsFor(u, part)); if (!rounds || !location.hash.endsWith(id)) return;
  const wasLit = isLit(id), home = u.stage.juz ? '#juz/' + u.stage.juz : '#path';
  const again = () => { if (part) { store.state().at[id] = part.at; store.save(); } stepScreen(view, id); };
  play(view, { id, rounds, exit: () => go(home), result: ({ right, total }) => {
    store.markDone('lesson'); store.markDone('read2');
    if (part) {
      part.ayat.forEach(n => { store.state().readDone[`${u.c}:${n}`] ||= store.today(); });
      if (part.last) delete store.state().at[id]; else store.state().at[id] = part.next;
      store.save();
      if (!part.last) return { line: 'good2', note: `${u.title}: ${part.next} of ${part.of} parts done`, next: { label: 'Go on', go: () => stepScreen(view, id) }, again };
    }
    store.recordUnitScore(id, right, total);
    const lit = isLit(id), n = u.stage.juz ? nextIn(u.stage) || nextStep() : nextStep();
    return { lit, stars: store.stars(id), line: !lit ? 'nearly_lit' : u.kind === 'surah' ? 'surah_done' : wasLit ? 'lit_again' : 'lit', again,
      note: lit && store.stars(id) < 3 ? 'Come back another day for the next star.' : '', next: !lit ? { label: 'Try again', go: () => stepScreen(view, id) } : n && { label: 'Next lantern', go: () => go('#step/' + n.id) }, more: { label: 'Today', go: () => go('#path') } };
  } });
}

// ---------- games to play again ----------
export function playScreen(view) {
  view.innerHTML = '';
  view.append(el('div', { class: 'night start' }, el('span', { class: 'moon', html: HILAL }), el('h1', { text: text('practice') }), el('button', { class: 'ear', type: 'button', 'aria-label': 'Hear Hilal', html: ICON.spk, onclick: () => say('practice') })),
    el('div', { class: 'gamegrid' }, ...PLAY.filter(g => !g.needs || g.needs()).map(g => el('button', { class: 'gamecard', type: 'button', onclick: () => start(g) }, el('span', { class: 'pic', 'aria-hidden': 'true', text: g.icon }), el('b', { text: g.title })))));
  async function start(g) {
    const rounds = await busy(view, g.make); if (!rounds) return;
    play(view, { id: null, rounds, exit: () => { leave(); playScreen(view); }, result: () => { store.markDone('quiz'); return { line: 'good2', again: () => start(g) }; } });
  }
}

// ---------- for grown-ups ----------
export async function parentsScreen(view) {
  const st = store.state(), idx = await audio.getIndex(), next = nextStep();
  view.innerHTML = '<h1>For parents</h1>';
  const mins = Object.entries(st.days).sort().slice(-7).reduce((a, [, d]) => a + d.mins, 0);
  const stat = (n, t) => `<div class="card"><div class="muted small">${t}</div><div class="statn">${n}</div></div>`;
  view.append(h(`<div class="grid">${stat(`${UNITS.filter(u => isLit(u.id)).length} / ${UNITS.length}`, 'Lanterns lit')}${stat(Math.round(mins), 'Minutes, last 7 days')}${stat(Object.keys(st.readDone).length, 'Ayat read')}${stat(Object.keys(st.weak).length, 'Words to practise')}</div>`),
    h('<p class="small muted">About 20 minutes a day is plenty. A lantern lights after one good round. Its three stars come on three different days, so the learning lasts.</p>'),
    h('<div class="card notice"><b>The app does not judge her reading.</b><p class="small" style="margin:6px 0 0">It teaches the rules and lets her compare herself with Sheikh Al-Husary. For correct tajwid, someone who reads well should also listen, live or to the recordings below.</p></div>'.replace(/her reading/, 'your child’s reading').replace('lets her compare herself', 'lets a child compare their reading')));

  view.append(h('<h2>Recordings to check</h2>'));
  const recs = await store.listRecordings().catch(() => []), rbox = h('<div class="path"></div>'), player = new Audio();
  if (!recs.length) rbox.append(h('<div class="card muted">No recordings yet.</div>'));
  recs.slice(0, 40).forEach(r => {
    const e = h(`<div class="card"><div class="row" style="justify-content:space-between"><b>${idx.surahs[r.c - 1].en} ${r.v}${r.words ? `, words ${r.words.join('–')}` : ''}</b><span class="pill ${r.status === 'good' ? 'pill-green' : r.status === 'again' ? 'pill-gold' : 'pill-soft'}">${r.status === 'good' ? 'Good' : r.status === 'again' ? 'Practise again' : 'New'}</span></div><div class="small muted">${esc(r.date)} · ${r.secs}s</div><div class="row" style="margin-top:8px"></div></div>`), row = e.querySelector('.row:last-child');
    const b = (html, fn) => { const x = h(`<button class="btn">${html}</button>`); x.onclick = fn; row.append(x); };
    b(ICON.spk + ' Child’s reading', () => { stopAll(); player.src = URL.createObjectURL(r.blob); player.play(); });
    b(ICON.spk + ' Husary', () => { player.pause(); const [from, to] = r.words || []; audio.playWords(r.c, r.v, { from, to }); });
    b('✓ Good', async () => { r.status = 'good'; await store.updateRecording(r); parentsScreen(view); });
    b('↺ Practise again', async () => { r.status = 'again'; await store.updateRecording(r); delete st.readDone[`${r.c}:${r.v}`]; store.save(); toast('This ayah comes back in the surah’s lantern'); parentsScreen(view); });
    b('Delete', async () => { if (!confirm('Delete this recording?')) return; await store.deleteRecording(r.id); parentsScreen(view); });
    rbox.append(e);
  });
  view.append(rbox, h('<h2>Progress</h2>'));
  STAGES.forEach(s => view.append(h(`<details class="card"><summary><b>${s.title}</b> <span class="muted">${s.about} · ${s.steps.filter(u => isLit(u.id)).length} of ${s.steps.length}</span></summary><table class="t"><tr><th>Step</th><th>Stars</th><th>Right first time</th></tr>${s.steps.map(u => { const r = st.units[u.id]; return `<tr><td>${u.title}</td><td>${starsHTML(store.stars(u.id))}${r?.skipped ? ' <span class="pill pill-soft">started later</span>' : ''}</td><td>${r?.tries ? Math.round(100 * r.right / r.tries) + '%' : '-'}</td></tr>`; }).join('')}</table></details>`)));

  const taj = st.tajweed || {}, pc = x => x?.best == null ? '-' : Math.round(100 * x.best) + '%', weakest = LESSONS.filter(l => taj[l.id]?.miss?.length).map(l => l.title);
  view.append(h('<h2>Tajweed</h2>'), h(`<div class="card small">${LESSONS.filter(l => taj[l.id]?.passed).length} of ${LESSONS.length} lessons passed. ${weakest.length ? `Needs more practice: ${weakest.slice(0, 5).join('; ')}. The daily review brings these back.` : 'Missed questions are listed here, and the daily review brings them back.'}</div>`));
  COURSE.forEach((u, i) => view.append(h(`<details class="card"><summary><b>${u.title}</b> <span class="muted">${u.lessons.filter(l => taj[l.id]?.passed).length} of ${u.lessons.length} · unit test ${pc(taj[u.id])}</span></summary><table class="t"><tr><th>Lesson</th><th>Best score</th><th>Tests taken</th></tr>${u.lessons.map(l => `<tr><td>${l.title}</td><td>${pc(taj[l.id])}${taj[l.id]?.passed ? ' ✓' : ''}</td><td>${taj[l.id]?.goes || 0}</td></tr>`).join('')}</table></details>`)));
  view.append(h('<h2>Settings</h2>'));
  const set = h(`<div class="card path">
    <label class="row">Start at: <select class="at">${STAGES.map((s, i) => `<option value="${i}" ${next && s === next.stage ? 'selected' : ''}>${s.title}: ${s.about}</option>`).join('')}</select></label>
    <label class="row"><input type="checkbox" class="taj" ${st.settings.tajweed ? 'checked' : ''}> Show tajwid colours on the Quran pages</label>
    <label class="row"><input type="checkbox" class="von" ${st.settings.voiceOn !== false ? 'checked' : ''}> Hilal speaks</label>
    <div class="row">Hilal's voice: <select class="vname"><option value="woman">Voice 1 (woman)</option><option value="man">Voice 2 (man)</option></select><button class="btn vtest">▶ Test</button></div>
    <div class="row">Speed: <input type="range" class="vrate" aria-label="Speed" min="0.7" max="1.1" step="0.05" value="${st.settings.voiceRate || 0.92}"></div>
    <div class="row"><button class="btn exp">Save a backup</button><label class="btn">Restore backup<input type="file" accept=".json" class="imp" hidden></label><button class="btn rst">Reset all progress</button></div>
  </div>`), $ = c => set.querySelector(c);
  $('.at').onchange = e => { const s = STAGES[+e.target.value], i = UNITS.indexOf(s.steps[0]); openUpTo(s); UNITS.slice(i).forEach(u => { if (st.units[u.id]?.skipped) delete st.units[u.id]; }); st.started = true; store.save(); toast('Saved'); parentsScreen(view); };
  $('.taj').onchange = e => { st.settings.tajweed = e.target.checked; store.save(); };
  $('.vname').value = window.Voice?.speaker() || 'woman';
  $('.vname').onchange = e => { window.Voice?.choose(e.target.value); speak('good2'); };
  $('.vtest').onclick = () => speak('hello');
  $('.von').onchange = e => { st.settings.voiceOn = e.target.checked; store.save(); };
  $('.vrate').onchange = e => { st.settings.voiceRate = +e.target.value; store.save(); speak('good2'); };
  $('.exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: 'application/json' })); a.download = 'noor-path-backup.json'; a.click(); };
  $('.imp').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { store.importState(JSON.parse(await f.text())); toast('Backup restored'); } catch { toast('That file did not work.'); } parentsScreen(view); };
  $('.rst').onclick = () => { if (confirm('Reset all progress on this device? Recordings stay.')) { store.reset(); go('#path'); } };
  view.append(set, h('<p class="small muted" style="margin-top:16px">Quran text and page layout: Quran.com (KFGQPC Madani Hafs). Recitation: Sheikh Mahmoud Khalil Al-Husary. Tajwid rules: A Classical Primer on Tajwid (commentary on Tuhfat al-Atfal, RISSC) and An Introduction to Tajweed (Saheeh International); every example is marked the same way in the Madinah mushaf and in Quran.com’s tajweed data. Letter names: a person’s recordings (arabic-alphabet-audio, MIT). Short sounds and picture words: a computer voice. Progress is saved in this browser.</p>'));
}
