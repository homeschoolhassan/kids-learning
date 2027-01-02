/* The family: children, the timetable, class time and how long each child learns.
   Loaded on every page once a child has been added (see site/nav.js for the part that keeps
   each child's saved progress apart), and always on the home page.

   kl-family-v1        { pin, auto, children: [{ id, name, face, pin, main, made }], classes: [...] }
     a class           { id, kids: [child ids], title, course (an id from nav.js, or ''), note, days: [0-6], start: '17:30', mins, made }
   kl-log-v1           one for each child: { days: { '2026-01-31': { t: { course: seconds }, c: { class: { sec, began, finished } }, p: [that day's classes], pt: when p was noted } } }
   kl-logs-v1          the same from the child's other devices: { device: log } (see site/sync.js)  */
(() => {
if (window.Family) return;
const { raw, family, child, storeOf, all, course, homeUrl, icon, esc, FAMILY, ACTIVE, ROLE } = KL;
const LOG = 'kl-log-v1', LOGS = 'kl-logs-v1', SEEN = 'kl-seen-v1';

/* ---------- days and times, always the device's own ---------- */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayOf = key => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (key, n) => { const d = dayOf(key); d.setDate(d.getDate() + n); return dayKey(d); };
const minuteOf = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const nowMinute = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; };
const clock = m => `${Math.floor(m / 60) % 12 || 12}:${String(Math.floor(m) % 60).padStart(2, '0')} ${m % 1440 < 720 ? 'AM' : 'PM'}`;
const span = c => `${clock(minuteOf(c.start))} to ${clock(minuteOf(c.start) + c.mins)}`;
const long = mins => { mins = Math.round(mins); const h = Math.floor(mins / 60), m = mins % 60; return h ? `${h} hour${h > 1 ? 's' : ''}${m ? ` ${m} min` : ''}` : `${m} min`; };

/* ---------- saving ---------- */
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function save(f) { plan(); raw.setItem(FAMILY, JSON.stringify(f)); }
/* What this device noted, and what every device noted put together. */
function ownLog(c) { try { const l = JSON.parse(storeOf(c).getItem(LOG)); if (l && l.days) return l; } catch (e) {} return { days: {} }; }
function readLog(c) {
  let others = []; try { others = Object.values(JSON.parse(storeOf(c).getItem(LOGS)) || {}); } catch (e) {}
  const out = ownLog(c); if (!others.length) return out;
  for (const l of others) for (const [key, d] of Object.entries(l.days || {})) {
    const o = dayIn(out, key);
    for (const [id, s] of Object.entries(d.t || {})) o.t[id] = (o.t[id] || 0) + s;
    for (const [id, x] of Object.entries(d.c || {})) { const y = o.c[id] ||= {}; if (x.sec) y.sec = (y.sec || 0) + x.sec; if (x.began) y.began = Math.min(x.began, y.began || x.began); if (x.finished) y.finished = true; }
    /* The device that noted the day's classes first knew the timetable of that day best. */
    if (d.p && (!o.p || (d.pt || 0) < (o.pt || 0))) { o.p = d.p; o.pt = d.pt || 0; }
  }
  return out;
}
function writeLog(c, l) { try { storeOf(c).setItem(LOG, JSON.stringify(l)); } catch (e) {} }
const dayIn = (l, key) => { const d = l.days[key] ||= {}; d.t ||= {}; d.c ||= {}; return d; };
function change(c, fn) { const l = ownLog(c); fn(dayIn(l, dayKey()), l); writeLog(c, l); }

/* A PIN keeps children out of the grown-ups' pages. It is a child lock, not real security:
   everything is on this device, so this only avoids storing the digits as they are. */
function scramblePin(pin, salt) { let h = 2166136261; for (let r = 0; r < 500; r++) for (const ch of salt + pin) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
const makePin = pin => { const salt = newId(); return { salt, hash: scramblePin(pin, salt) }; };
const isPin = (lock, pin) => !lock || scramblePin(pin, lock.salt) === lock.hash;

/* ---------- the timetable ---------- */
/* A class added after its own time today starts tomorrow, so it doesn't count as missed. */
const classesOn = (c, key = dayKey()) => (family()?.classes || [])
  .filter(k => k.kids.includes(c.id) && k.days.includes(dayOf(key).getDay()))
  .filter(k => { const made = new Date(k.made || 0), day = dayKey(made); return day < key || (day === key && made.getHours() * 60 + made.getMinutes() < minuteOf(k.start) + k.mins); })
  .sort((a, b) => minuteOf(a.start) - minuteOf(b.start));
/* Past days keep the classes they had, so changing the timetable doesn't change what happened. */
function plan() {
  const f = family(), today = dayKey(); if (!f) return;
  for (const c of f.children) {
    const l = ownLog(c), first = [dayKey(new Date(c.made || Date.now())), addDays(today, -60)].sort()[1];
    let changed = false;
    for (let d = addDays(today, -1); d >= first && !l.days[d]?.p; d = addDays(d, -1)) {
      dayIn(l, d).p = classesOn(c, d).map(({ id, title, course, start, mins }) => ({ id, title, course, start, mins }));
      l.days[d].pt = Date.now(); changed = true;
    }
    for (const d in l.days) if (d < addDays(today, -400)) { delete l.days[d]; changed = true; }
    if (changed) writeLog(c, l);
  }
}
const planOf = (c, key, l = readLog(c)) => key === dayKey() ? classesOn(c, key) : l.days[key]?.p || [];
/* now, later, done, part (some of it) or missed */
function status(k, key, l) {
  const got = l.days[key]?.c?.[k.id] || {}, sec = got.sec || 0, today = dayKey(), start = minuteOf(k.start), m = nowMinute();
  const live = key === today && m >= start && m < start + k.mins;
  const state = got.finished ? 'done' : live ? 'now' : sec >= k.mins * 48 ? 'done' : key === today && m < start ? 'later' : sec >= 60 ? 'part' : 'missed';
  return { state, sec, left: Math.ceil(start + k.mins - m) };
}
const current = c => { const l = readLog(c), key = dayKey(); return classesOn(c, key).find(k => status(k, key, l).state === 'now') || null; };
const courseOf = k => all.find(c => c.id === k.course) || null;
const look = k => { const c = courseOf(k); return c ? icon(c) : `<span class="ic" style="--c:#5a4fc4" aria-hidden="true">${KL.ICONS.bulb}</span>`; };
/* A course opens where the child left it. */
function linkOf(k) {
  const c = courseOf(k); if (!c) return homeUrl('class/' + k.id);
  const last = KL.recent().find(r => r.id === c.id);
  return c.url + (typeof last?.hash === 'string' && last.hash[0] === '#' ? last.hash : '');
}

/* ---------- how far a child is in a course, from what the course saves ---------- */
const LESSONS = { 'g1-language': ['lang', 51], 'g1-math': ['math', 34], 'g1-science': ['sci', 61], 'g1-social': ['ss', 16], 'g1-arts': ['arts', 32], 'g1-health': ['hpe', 23], 'g1-french': ['fr', 36],
  'g2-language': ['g2-lang', 38], 'g2-math': ['g2-math', 35], 'g2-science': ['g2-sci', 27], 'g2-social': ['g2-ss', 14], 'g2-arts': ['g2-arts', 21], 'g2-health': ['g2-hpe', 21], 'g2-french': ['g2-fr', 15],
  'g3-language': ['g3-lang', 45], 'g3-math': ['g3-math', 42], 'g3-science': ['g3-sci', 29], 'g3-social': ['g3-ss', 23], 'g3-arts': ['g3-arts', 21], 'g3-health': ['g3-hpe', 22], 'g3-french': ['g3-fr', 21] };
const some = (n, word) => n ? `${n} ${word}${n > 1 ? 's' : ''}` : '';
const of = (done, total, word) => ({ done, total, text: done ? `${done} of ${total} ${word}` : '' });
const values = o => Object.values(o || {});
const COURSES = {
  iqra(r) { const d = r('iqra-path-v1'), k = d?.kids?.find(x => x.id === d.active) || d?.kids?.[0]; return { ...of(values(k?.lessons).filter(x => x.passed).length, 61, 'lessons'), more: some(k?.stars, 'star') }; },
  'islamic-studies'(r) { const l = values(r('islamic-studies-v1')?.lessons).filter(x => x.stars); return { ...of(l.length, 142, 'lessons'), more: some(l.reduce((a, x) => a + x.stars, 0), 'star') }; },
  noor(r) { const n = values(r('noorpath.v1')?.units).reduce((a, u) => a + (u.placed ? 3 : Math.min(3, (u.days || []).length)), 0); return { more: some(n, 'star') }; },
  beep(r) { return of(values(r('beep-ai-adventure-v1')?.done).filter(Boolean).length, 9, 'stickers'); },
  grammar(r) { const g = r('gq_state'); return { ...of(values(g?.topicProgress).filter(t => t.bestScore >= 80).length, 11, 'topics'), more: some(g?.totalStars, 'star') }; },
  multiplication(r) { const m = r('multiplication-adventure-v1'); return { ...of(values(m?.tables).filter(n => n >= 11).length, 12, 'times tables'), more: some(m?.stars, 'star') }; },
  'place-value'(r) { return { more: some(r('place-value-quest-v1')?.points, 'point') }; },
  'compare-bars'(r) { return { more: some(values(r('cb-stars')).reduce((a, n) => a + (+n || 0), 0), 'star') }; },
  spelling(r) { const d = r('academy-v1'), p = d?.profiles?.[d.active] || d?.profiles?.[0]; return { more: [some(values(p?.topics).filter(t => t.passed).length, 'reading') && `${some(values(p.topics).filter(t => t.passed).length, 'reading')} passed`, some(values(p?.bank).filter(w => w.level >= 4).length, 'word') && `${some(values(p.bank).filter(w => w.level >= 4).length, 'word')} mastered`].filter(Boolean).join(', ') }; },
  'yoruba-speak'(r) { const s = r('yoruba-speak-v1'); return { ...of(values(s?.done).filter(Boolean).length, 963, 'steps'), more: some(s?.shells, 'shell') }; },
  ijapa(r) { const n = values(r('ijapa-yo')?.kids).reduce((a, k) => a + values(k.acts).filter(Boolean).length, 0); return { more: n ? `${n} ${n > 1 ? 'activities' : 'activity'} done` : '' }; },
};
function progress(id, c) {
  const st = storeOf(c), read = k => { try { return JSON.parse(st.getItem(k)); } catch (e) { return null; } };
  try {
    if (LESSONS[id]) {
      const [short, total] = LESSONS[id], keys = st.keys();
      const stars = keys.filter(k => k.startsWith(`g1prac_${short}-`)).reduce((a, k) => a + values(read(k)).reduce((x, n) => x + (+n || 0), 0), 0);
      return { ...of(keys.filter(k => k.startsWith(`g1check_${short}-`)).length, total, 'lessons'), more: some(stars, 'practice star') };
    }
    return COURSES[id]?.(read) || {};
  } catch (e) { return {}; }
}

/* ---------- pictures for the children ---------- */
const eyes = '<circle cx="18" cy="26" r="2.6" fill="#16243f"/><circle cx="30" cy="26" r="2.6" fill="#16243f"/>', smile = '<path d="M20 34q4 4 8 0" fill="none" stroke="#16243f" stroke-width="2" stroke-linecap="round"/>';
const FACES = {
  cat: ['Cat', '#ffd9a0', '<path d="M10 22 9 7l11 7zM38 22l1-15-11 7z" fill="#e8893a"/><circle cx="24" cy="27" r="15" fill="#f29a4a"/>' + eyes + '<path d="m22 30 2 2 2-2z" fill="#16243f"/>' + smile],
  bear: ['Bear', '#cfeefd', '<circle cx="12" cy="14" r="6" fill="#8a5a3a"/><circle cx="36" cy="14" r="6" fill="#8a5a3a"/><circle cx="24" cy="27" r="15" fill="#a06c46"/><ellipse cx="24" cy="33" rx="7" ry="5.500" fill="#e8c9a4"/>' + eyes + '<ellipse cx="24" cy="31" rx="2.500" ry="1.800" fill="#16243f"/>'],
  rabbit: ['Rabbit', '#dcd2ff', '<ellipse cx="17" cy="11" rx="4.500" ry="10" fill="#fff"/><ellipse cx="31" cy="11" rx="4.500" ry="10" fill="#fff"/><ellipse cx="17" cy="12" rx="2" ry="7" fill="#f6a9bd"/><ellipse cx="31" cy="12" rx="2" ry="7" fill="#f6a9bd"/><circle cx="24" cy="29" r="14" fill="#fff"/>' + eyes + '<ellipse cx="24" cy="31" rx="2" ry="1.500" fill="#e0708d"/>' + smile],
  lion: ['Lion', '#d8f3c9', '<circle cx="24" cy="25" r="19" fill="#c9672a"/><circle cx="24" cy="26" r="13.500" fill="#ffc94d"/>' + eyes + '<path d="m21.500 30 2.500 2.500 2.500-2.500z" fill="#16243f"/>' + smile],
  owl: ['Owl', '#ffe7b0', '<path d="m9 9 9 4h12l9-4-2 14H11z" fill="#5f4bb0"/><ellipse cx="24" cy="27" rx="15" ry="16" fill="#7765c9"/><circle cx="18" cy="24" r="6.500" fill="#fff"/><circle cx="30" cy="24" r="6.500" fill="#fff"/><circle cx="18" cy="24" r="3" fill="#16243f"/><circle cx="30" cy="24" r="3" fill="#16243f"/><path d="m21.500 29 2.500 5 2.500-5z" fill="#ffb02e"/>'],
  frog: ['Frog', '#ffd3dc', '<circle cx="14" cy="14" r="7" fill="#3f9a4a"/><circle cx="34" cy="14" r="7" fill="#3f9a4a"/><ellipse cx="24" cy="28" rx="17" ry="13" fill="#55b85f"/><circle cx="14" cy="14" r="4" fill="#fff"/><circle cx="34" cy="14" r="4" fill="#fff"/><circle cx="14" cy="14" r="2.200" fill="#16243f"/><circle cx="34" cy="14" r="2.200" fill="#16243f"/><path d="M15 30q9 8 18 0" fill="none" stroke="#16243f" stroke-width="2" stroke-linecap="round"/>'],
  turtle: ['Turtle', '#fff0bf', '<path d="M7 24a17 15 0 0 1 34 0z" fill="#2c7a3c"/><circle cx="24" cy="29" r="12" fill="#8ccf6a"/><path d="M13 16h22M18 11l-3 9M30 11l3 9" stroke="#1c5a2a" stroke-width="2"/><g transform="translate(0 2)">' + eyes + smile + '</g>'],
  panda: ['Panda', '#c9f0e4', '<circle cx="12" cy="13" r="6" fill="#16243f"/><circle cx="36" cy="13" r="6" fill="#16243f"/><circle cx="24" cy="27" r="16" fill="#fff"/><ellipse cx="17.500" cy="26" rx="4.500" ry="5.500" fill="#16243f"/><ellipse cx="30.500" cy="26" rx="4.500" ry="5.500" fill="#16243f"/><circle cx="18" cy="26" r="1.800" fill="#fff"/><circle cx="30" cy="26" r="1.800" fill="#fff"/><ellipse cx="24" cy="32" rx="2.500" ry="1.800" fill="#16243f"/><path d="M21 36q3 2.500 6 0" fill="none" stroke="#16243f" stroke-width="2" stroke-linecap="round"/>'],
};
const face = id => { const f = FACES[id] || FACES.cat; return `<svg class="face" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${f[1]}"/>${f[2]}</svg>`; };

/* ---------- the clock: counts learning time while the page is seen and used ---------- */
const IDLE = 5 * 60000;
let used = Date.now(), last = Date.now(), waiting = 0;
for (const t of ['pointerdown', 'keydown', 'scroll', 'touchmove']) addEventListener(t, () => { used = Date.now(); }, { capture: true, passive: true });
const playing = () => window.Voice?.playing || window.speechSynthesis?.speaking || [...document.querySelectorAll('audio,video')].some(a => !a.paused);
function count() {
  const now = Date.now(), gone = Math.min(now - last, 30000); last = now;
  if (playing()) used = now;
  if (!child || !course || course.id === 'ijapa-studio' || document.visibilityState !== 'visible' || now - used > IDLE) return;
  waiting += gone;
  if (waiting >= 10000) keep();
}
function keep() {
  const s = Math.round(waiting / 1000); waiting = 0;
  if (!s || !child || !course || !family()?.children.some(c => c.id === child.id)) return;
  const l = readLog(child);
  change(child, d => {
    d.t[course.id] = (d.t[course.id] || 0) + s;
    /* The class on now gets the time. After that, doing a class late still counts for it. */
    const mine = classesOn(child).filter(k => k.course === course.id).map(k => [k, status(k, dayKey(), l).state]);
    const k = (mine.find(x => x[1] === 'now') || mine.find(x => x[1] === 'missed' || x[1] === 'part') || [])[0];
    if (k) { const got = d.c[k.id] ||= {}; got.sec = (got.sec || 0) + s; }
  });
  raw.setItem(SEEN, Date.now());
}

/* ---------- class time: the bar, and taking the child to class ---------- */
const told = k => `kl-told-${child.id}-${k.id}-${dayKey()}`;
const wasTold = k => { try { return sessionStorage.getItem(told(k)); } catch (e) { return null; } };
const tell = (k, v = 'yes') => { try { sessionStorage.setItem(told(k), v); } catch (e) {} };
const route = () => location.hash.replace(/^#\/?/, '');
const inClass = k => course ? k.course === course.id : route() === 'class/' + k.id;
const away = () => !course && /^(parents|who)/.test(route());
let note = null, noteFor = '', timer = 0, attending = null;

function closeNote() { clearInterval(timer); note?.remove(); note = null; noteFor = ''; }
/* o: { id, look, title, text, go: [label, url], stay: [label, fn], seconds, full } */
function showNote(o) {
  closeNote(); noteFor = o.id;
  note = document.createElement('kl-note');
  note.attachShadow({ mode: 'open' }).innerHTML = `<style>*{box-sizing:border-box}:host{all:initial}
  dialog{border:0;padding:0;margin:0;color:#16243f;font:600 18px/1.4 Nunito,"Segoe UI",system-ui,sans-serif;text-align:left;direction:ltr}
  .box{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;align-items:center;padding:18px 20px}
  h2{font:600 24px/1.15 Fredoka,Nunito,sans-serif;margin:0}p{margin:4px 0 0;color:#4c5b78}
  .row{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
  a,button{font:600 19px/1.2 Fredoka,Nunito,sans-serif;min-height:52px;padding:10px 22px;border-radius:16px;border:0;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
  a{background:#ffd24a;color:#16243f;box-shadow:0 4px 0 #c99a17;flex:1 1 auto}a:hover{background:#ffe07d}button{background:#eaf0f8;color:#16243f;flex:1 1 auto}button:hover{background:#d9e4f2}
  :focus-visible{outline:3px solid #1759ad;outline-offset:3px}${KL.ICON_CSS}
  .small{position:fixed;inset:auto max(12px,env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) auto;width:min(460px,calc(100vw - 24px));background:#fff;border-radius:22px;border:3px solid #16325c;box-shadow:0 12px 40px #0b1a3366;z-index:2147483000;animation:up .25s ease-out}
  .full{width:100vw;height:100dvh;max-width:none;max-height:none;background:linear-gradient(#8fd3f5,#dff4fd 70%);place-items:center;overflow:auto}.full[open]{display:grid}
  .full .box{display:block;text-align:center;width:min(560px,100%);padding:24px}.full .ic{width:112px;height:112px;border-radius:32px;font-size:54px;margin:0 auto 20px}.full .ic svg{width:64px;height:64px}.full .ic b[data-n="3"]{font-size:40px}
  .full h2{font-size:clamp(34px,8vw,56px)}.full p{font-size:21px;color:#16243f}.full .row{margin-top:28px}.full a,.full button{min-height:64px;font-size:23px}.full button{background:#ffffffb3}
  @keyframes up{from{transform:translateY(30px);opacity:0}}@media(prefers-reduced-motion:reduce){.small{animation:none}}</style>
  <dialog class="${o.full ? 'full' : 'small'}" aria-labelledby="t"><div class="box">${o.look}<div><h2 id="t">${esc(o.title)}</h2><p>${o.text}</p></div>
  <div class="row"><a href="${esc(o.go[1])}">${esc(o.go[0])}<span id="n" aria-hidden="true"></span></a><button type="button">${esc(o.stay[0])}</button></div></div></dialog>`;
  document.body.append(note);
  const d = note.shadowRoot.querySelector('dialog'), a = d.querySelector('a'), n = d.querySelector('#n');
  /* Pages listen for keys (space, arrows); don't let the note trigger them. */
  note.addEventListener('keydown', e => e.stopPropagation());
  const stay = () => { closeNote(); o.stay[1]?.(); };
  d.querySelector('button').onclick = stay;
  a.addEventListener('click', () => { o.onGo?.(); keep(); setTimeout(closeNote); });
  d.addEventListener('cancel', e => { e.preventDefault(); stay(); });
  if (o.full) { d.showModal(); a.focus(); } else { d.setAttribute('role', 'alertdialog'); d.show(); d.querySelector('a').blur(); }
  if (o.seconds) {
    const end = Date.now() + o.seconds * 1000, draw = () => {
      const left = Math.ceil((end - Date.now()) / 1000);
      n.textContent = `\u00a0(${Math.max(0, left)})`;
      if (left <= 0) { clearInterval(timer); if (document.visibilityState === 'visible') a.click(); else closeNote(); }
    };
    draw(); timer = setInterval(draw, 250);
  }
}

function drawBar(k) {
  const root = KL.barRoot, menu = root.querySelector('.menu');
  let kid = root.querySelector('.kid'), chip = root.querySelector('.class');
  if (!kid) { kid = document.createElement('a'); kid.className = 'kid'; kid.href = homeUrl('who'); menu.before(kid); kid.innerHTML = `${face(child.face)}<span>${esc(child.name)}</span>`; kid.setAttribute('aria-label', `${child.name} is learning. Change child`); }
  if (!k) return chip?.remove();
  if (!chip) { chip = document.createElement('a'); chip.className = 'class'; kid.before(chip); }
  const here = inClass(k), left = status(k, dayKey(), readLog(child)).left;
  chip.classList.toggle('on', here); chip.href = here ? homeUrl() : linkOf(k);
  chip.textContent = here ? `${left} min left` : `${k.title} now`;
  chip.setAttribute('aria-label', here ? `${k.title}: ${left} minutes left. See today’s classes` : `${k.title} is on now. Go to class`);
}

let shown = '';
function check() {
  if (!child) return;
  const f = family(); if (!f?.children.some(c => c.id === child.id)) return;
  if (!course && askWho()) { closeNote(); dispatchEvent(new Event('kl-day')); return; }
  const k = current(child);
  drawBar(k);
  if (away()) { closeNote(); return; }
  if (k && inClass(k)) { tell(k); attending = k; if (noteFor.startsWith('go')) closeNote(); }
  else if (k) {
    const say = wasTold(k), later = say > '0' && say !== 'yes' && Date.now() > +say;
    const left = status(k, dayKey(), readLog(child)).left;
    /* A class with a minute or two to go isn't worth stopping for. */
    if ((!say || later) && noteFor !== 'go' + k.id && left > 2) {
      const url = linkOf(k);
      const text = `${span(k)}.${k.note ? ` Today: ${esc(k.note)}` : ''}`;
      if (!course) { tell(k); showNote({ id: 'go' + k.id, full: true, look: look(k), title: `It’s time for ${k.title}`, text, go: ['Start now', url], stay: ['Stay here'], seconds: f.auto === false ? 0 : 10 }); }
      else showNote({ id: 'go' + k.id, look: look(k), title: `It’s time for ${k.title}`, text, go: ['Go to class', url], onGo: () => tell(k),
        stay: later || left <= 6 ? ['Not now', () => tell(k)] : ['5 more minutes', () => tell(k, Date.now() + 5 * 60000)], seconds: f.auto === false ? 0 : 60 });
    }
  } else if (noteFor.startsWith('go')) closeNote();
  /* The class this page was used for has just ended. */
  if (attending && (!k || k.id !== attending.id) && noteFor !== 'end') {
    const was = attending; attending = null; keep();
    const got = readLog(child).days[dayKey()]?.c?.[was.id];
    if (!got?.finished && classesOn(child).some(x => x.id === was.id)) {
      const next = classesOn(child).find(x => status(x, dayKey(), readLog(child)).state === 'later');
      const text = `${got?.sec >= 60 ? `You learned for ${long(got.sec / 60)}. ` : ''}${next ? `Next is ${esc(next.title)} at ${clock(minuteOf(next.start))}.` : 'That was the last class today.'}`;
      if (!k) showNote({ id: 'end', look: look(was), title: `${was.title} is finished. Well done!`, text, go: ['See my day', homeUrl()], stay: ['Keep going'] });
    }
  }
  /* Lets the home page redraw today's classes when something changes. */
  const l = readLog(child), now = classesOn(child).map(x => { const s = status(x, dayKey(), l); return `${x.id}${x.title}${x.start}${s.state}${s.state === 'now' ? s.left : ''}`; }).join() + dayKey();
  if (now !== shown) { shown = now; dispatchEvent(new Event('kl-day')); }
}

/* Asks who is learning after two hours without anyone, when there is more than one child. */
const askWho = () => !KL.grownUp() && (family()?.children.length || 0) > 1 && Date.now() - (+raw.getItem(SEEN) || 0) > 2 * 3600000;
const seen = () => { try { raw.setItem(SEEN, Date.now()); } catch (e) {} };
function choose(id) { raw.setItem(ACTIVE, id); raw.setItem(ROLE, 'child'); seen(); }

window.Family = { LOG, LOGS, family, save, child, readLog, ownLog, change, newId, makePin, isPin, classesOn, planOf, status, current, courseOf, look, linkOf, progress, FACES, face,
  dayKey, dayOf, addDays, minuteOf, clock, span, long, choose, askWho, seen, check, closeNote };
if (raw) {
  try { plan(); } catch (e) {}
  if (child) {
    /* On the home page, wait until its view is drawn. */
    if (document.readyState === 'loading') addEventListener('DOMContentLoaded', check); else check();
    setInterval(() => { count(); check(); }, 5000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { count(); keep(); } else { last = used = Date.now(); check(); } });
    addEventListener('pagehide', () => { count(); keep(); });
    addEventListener('hashchange', () => setTimeout(check));
    addEventListener('pageshow', e => { if (e.persisted) { last = used = Date.now(); closeNote(); check(); } });
  }
}
/* Home loads this itself, because its own views need it. */
if (course) { const x = document.createElement('script'); x.src = new URL('site/sync.js', homeUrl()).href; document.body.append(x); }
})();
