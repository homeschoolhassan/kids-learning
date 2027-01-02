/* The family's own views on the home page: today's classes, who is learning, a class away from
   the screen, and the parents' pages (progress, timetable, children, settings). The rules for
   classes, time and progress are in site/family.js. */
window.FamilyPages = (() => {
const { SUBJECTS, all, child, storeOf, icon, esc, homeUrl } = KL;
const F = Family;
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], WEEK = [1, 2, 3, 4, 5, 6, 0];
const list = names => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
const daysText = d => d.length === 7 ? 'Every day' : d.length === 5 && !d.includes(0) && !d.includes(6) ? 'Monday to Friday' : list(WEEK.filter(x => d.includes(x)).map(x => DAYS[x]));
const go = r => { location.hash = '#/' + r; };

/* ---------- today, at the top of the home page ---------- */
const SAY = { now: 'On now', later: 'Later', done: 'Done', part: 'Started', missed: 'Not done yet' };
const MARK = { now: '●', later: '○', done: '✓', part: '½', missed: '○' };
function today() {
  if (KL.grownUp() && F.family()) return overview();
  if (!child) return '';
  const l = F.readLog(child), key = F.dayKey(), items = F.classesOn(child).map(k => ({ k, ...F.status(k, key, l) }));
  if (!items.length) return F.family().classes.some(k => k.kids.includes(child.id)) ? '<section class="band today"><h2>No classes today</h2><p>Choose anything you like below.</p></section>' : '<section class="today" hidden></section>';
  const left = items.filter(x => x.state !== 'done').length;
  return `<section class="band today" aria-label="Today’s classes"><h2>${left ? `${esc(child.name)}’s classes today` : `All done today, ${esc(child.name)}!`}</h2>
    <ol>${items.map(({ k, state, sec, left: mins }) => { const c = F.courseOf(k), inside = `${F.look(k)}<span class="what"><strong>${esc(k.title)}</strong><small>${state === 'now' ? `${mins} min left` : F.span(k)}</small>${k.note ? `<small class="aim">${esc(k.note)}</small>` : ''}</span>
      <span class="state">${state === 'now' ? 'Go to class' : `<span aria-hidden="true">${MARK[state]}</span> ${state === 'later' ? `At ${F.clock(F.minuteOf(k.start))}` : state === 'part' ? `${F.long(sec / 60)} of ${F.long(k.mins)}` : SAY[state]}`}</span>`;
      return `<li class="${state}"><a href="${esc(F.linkOf(k))}">${inside}</a></li>`; }).join('')}</ol></section>`;
}
/* On a grown-up's own device: how every child is doing today. */
function overview() {
  const key = F.dayKey();
  return `<section class="band today kids-today" aria-label="The children today"><h2>Today</h2><ol>${F.family().children.map(c => { const l = F.readLog(c), items = F.classesOn(c).map(k => F.status(k, key, l)), mins = Object.values(l.days[key]?.t || {}).reduce((a, n) => a + n, 0) / 60, on = F.current(c);
    return `<li><a href="#/parents/progress/${c.id}">${F.face(c.face)}<span class="what"><strong>${esc(c.name)}</strong><small>${mins >= 1 ? `${F.long(mins)} of learning` : 'Not started yet'}${on ? `. ${esc(on.title)} is on now` : ''}</small></span><span class="state">${items.length ? `${items.filter(x => x.state === 'done').length} of ${items.length} classes done` : 'No classes today'}</span></a></li>`; }).join('')}</ol></section>`;
}
const invite = () => `<section class="band invite"><div><h2>Grown-ups: make a daily timetable</h2><p>Add each child, choose what they learn and when, and see how they are doing.</p></div><a class="btn" href="#/parents">Set it up</a></section>`;

/* ---------- a PIN pad made of one box ---------- */
const pinBox = (id, label, hint = '') => `<label class="f" for="${id}">${label}${hint ? `<small>${hint}</small>` : ''}<input id="${id}" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off"></label>`;
const okPin = v => /^\d{4}$/.test(v);

/* ---------- who is learning ---------- */
function who(view) {
  const f = F.family(); if (!f) { location.replace('#/parents'); return ''; }
  view.innerHTML = `<section class="band who"><h1>Who is learning?</h1><ul>${f.children.map(c => `<li><button type="button" data-id="${c.id}">${F.face(c.face)}<strong>${esc(c.name)}</strong>${c.pin ? '<small>Needs a PIN</small>' : ''}</button></li>`).join('')}</ul>
    <form hidden novalidate>${pinBox('kid-pin', 'Type your PIN')}<p class="err" role="alert"></p></form><p class="edit"><a href="#/parents/children">Grown-ups: add or change a child</a></p></section>`;
  const form = view.querySelector('form'), pin = view.querySelector('#kid-pin'); let picked;
  const enter = c => { F.choose(c.id); history.replaceState(null, '', homeUrl()); location.reload(); };
  view.querySelectorAll('[data-id]').forEach(b => { b.onclick = () => {
    picked = f.children.find(c => c.id === b.dataset.id);
    view.querySelectorAll('[data-id]').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (!picked.pin) return enter(picked);
    form.hidden = false; form.querySelector('.err').textContent = ''; form.querySelector('label').firstChild.data = `${picked.name}, type your PIN`; pin.value = ''; pin.focus();
  }; });
  pin.oninput = () => { if (pin.value.length < 4) return; if (F.isPin(picked.pin, pin.value)) return enter(picked); form.querySelector('.err').textContent = 'That isn’t right. Try again, or ask a grown-up.'; pin.value = ''; };
  form.onsubmit = e => e.preventDefault();
  return 'Who is learning?';
}

/* ---------- a class away from the screen ---------- */
function own(view, id) {
  const k = F.classesOn(child).find(x => x.id === id); if (!k) return '';
  const draw = () => {
    const got = F.readLog(child).days[F.dayKey()]?.c?.[id] || {}, s = F.status(k, F.dayKey(), F.readLog(child));
    view.innerHTML = `<section class="band own">${F.look(k)}<h1>${esc(k.title)}</h1><p class="when">${F.span(k)}</p>${k.note ? `<p class="aim">${esc(k.note)}</p>` : ''}
      ${got.finished ? '<p class="well">Well done! This one is finished.</p><a class="btn" href="#/">See my day</a>'
        : got.began ? '<p>Off you go. Come back and press the button when you have finished.</p><button class="btn" id="end" type="button">I’ve finished</button>'
        : `<p>${s.state === 'later' ? 'This starts later, but you can do it now.' : 'You don’t need the screen for this one.'}</p><button class="btn" id="begin" type="button">Start</button>`}</section>`;
    const on = (b, fn) => { const x = view.querySelector(b); if (x) x.onclick = () => { F.change(child, d => fn(d.c[id] ||= {})); draw(); F.check(); view.querySelector('h1').tabIndex = -1; view.querySelector('h1').focus({ preventScroll: true }); }; };
    on('#begin', d => { d.began = Date.now(); });
    on('#end', d => { d.sec = Math.min(k.mins * 60, Math.round((Date.now() - d.began) / 1000)); d.finished = true; });
  };
  draw();
  return k.title;
}

/* ---------- the parents' pages ---------- */
const OPEN = 'kl-parent-open';
const unlock = () => { try { sessionStorage.setItem(OPEN, Date.now()); } catch (e) {} };
const lock = () => { try { sessionStorage.removeItem(OPEN); } catch (e) {} };
const unlocked = () => { try { return Date.now() - sessionStorage.getItem(OPEN) < 10 * 60000; } catch (e) { return false; } };
addEventListener('pointerdown', () => { if (location.hash.startsWith('#/parents') && unlocked()) unlock(); }, true);

const TABS = [['progress', 'Progress'], ['timetable', 'Timetable'], ['children', 'Children'], ['settings', 'Settings']];
let shownChild = '', week = 0;

function parents(view, [tab = 'progress', id], backup) {
  const f = F.family();
  if (!f) { if (tab === 'settings') { view.innerHTML = '<div class="band"><div class="grown"><a href="#/parents">‹ For parents</a><h1>Settings</h1><div id="bk"></div></div></div>'; backup(view.querySelector('#bk')); } else setup(view); return 'For parents'; }
  if (f.pin && !unlocked()) { gate(view, f); return 'For parents'; }
  if (!TABS.some(t => t[0] === tab)) tab = 'progress';
  view.innerHTML = `<div class="band parents"><div class="p-top"><h1>For parents</h1>${f.pin ? '<button class="link" id="lock" type="button">Lock</button>' : ''}</div>
    <nav aria-label="For parents"><ul>${TABS.map(([t, name]) => `<li><a href="#/parents/${t}"${t === tab ? ' aria-current="page"' : ''}>${name}</a></li>`).join('')}</ul></nav><div id="p"></div></div>`;
  const box = view.querySelector('#p');
  if (f.pin) view.querySelector('#lock').onclick = () => { lock(); go(''); };
  if (!f.children.some(c => c.id === shownChild)) shownChild = (child && f.children.some(c => c.id === child.id) ? child : f.children[0]).id;
  if (tab === 'progress') { if (f.children.some(c => c.id === id)) shownChild = id; progress(box, f); }
  if (tab === 'timetable') id ? editClass(box, f, id) : timetable(box, f);
  if (tab === 'children') id ? editChild(box, f, id) : children(box, f);
  if (tab === 'settings') settings(box, f, backup);
  return 'For parents';
}
const again = () => dispatchEvent(new HashChangeEvent('hashchange'));

function gate(view, f) {
  const a = 12 + Math.floor(Math.random() * 7), b = 13 + Math.floor(Math.random() * 6);
  view.innerHTML = `<section class="band gate"><h1>For parents</h1><form novalidate>${pinBox('pin', 'Type your PIN')}<p class="err" role="alert"></p></form>
    <details><summary>I forgot the PIN</summary><form id="sum" novalidate><label class="f" for="ans">What is ${a} × ${b}?<small>The right answer removes the PIN, so you can set a new one in Settings.</small><input id="ans" inputmode="numeric" autocomplete="off"></label><button class="btn">Remove the PIN</button><p class="err" role="alert"></p></form></details></section>`;
  const pin = view.querySelector('#pin'); pin.focus({ preventScroll: true });
  const enter = () => { unlock(); again(); };
  pin.oninput = () => { if (pin.value.length < 4) return; if (F.isPin(f.pin, pin.value)) return enter(); pin.value = ''; view.querySelector('.err').textContent = 'That isn’t the PIN. Try again.'; };
  view.querySelector('form').onsubmit = e => e.preventDefault();
  view.querySelector('#sum').onsubmit = e => { e.preventDefault(); if (+view.querySelector('#ans').value === a * b) { F.save({ ...F.family(), pin: null }); enter(); } else view.querySelector('#sum .err').textContent = 'That isn’t right.'; };
}

/* ---------- children ---------- */
const faces = picked => `<fieldset class="f"><legend>Picture</legend><div class="faces">${Object.entries(F.FACES).map(([id, [name]]) => `<label><input type="radio" name="face" value="${id}"${id === picked ? ' checked' : ''}><span class="sr">${name}</span>${F.face(id)}</label>`).join('')}</div></fieldset>`;
const nameBox = v => `<label class="f" for="name">Child’s name<input id="name" maxlength="24" autocomplete="off" value="${esc(v)}"></label>`;
const pickedFace = box => box.querySelector('[name=face]:checked')?.value || 'cat';

function setup(view) {
  view.innerHTML = `<div class="band parents"><h1>For parents</h1><p class="lead">Give your child an account. Their stars and scores are then kept apart from anyone else’s, and the app takes them to each class on time.</p>
    <form novalidate class="panel">${nameBox('')}${faces('cat')}
    ${pinBox('pin', 'A PIN for you', 'Four digits. It keeps children out of these pages. You can leave it empty.')}
    <label class="check"><input type="checkbox" id="arabic" checked><span><strong>Start with Arabic every day, 5:30 PM to 6:30 PM</strong><small>It opens Iqra Path. You can change the time, the course and the days next.</small></span></label>
    <p class="err" role="alert"></p><button class="btn">Create the account</button></form>
    <p class="panel other">Already set up on another device? <a href="#/join">Join with your family code</a></p>
    <p>Progress already saved on this device will belong to this first child. <a href="#/parents/settings">Backups and other settings</a></p></div>`;
  view.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const $ = q => view.querySelector(q), name = $('#name').value.trim(), pin = $('#pin').value, err = $('.err');
    if (!name) { err.textContent = 'Type your child’s name.'; return $('#name').focus(); }
    if (pin && !okPin(pin)) { err.textContent = 'The PIN needs four digits.'; return $('#pin').focus(); }
    const kid = { id: F.newId(), name, face: pickedFace(view), pin: null, main: true, made: Date.now() };
    const classes = $('#arabic').checked ? [{ id: F.newId(), kids: [kid.id], title: 'Arabic', course: 'iqra', note: '', days: [...WEEK], start: '17:30', mins: 60, made: Date.now() }] : [];
    try { F.save({ v: 1, pin: pin ? F.makePin(pin) : null, auto: true, children: [kid], classes }); F.choose(kid.id); } catch (x) { err.textContent = 'This browser is blocking saved data, so the account can’t be kept. Turn off private browsing and try again.'; return; }
    unlock(); history.replaceState(null, '', '#/parents/timetable'); location.reload();
  };
}

function children(box, f) {
  box.innerHTML = `<p class="lead">Each child has their own stars, lessons and scores. They tap their picture to start.</p><ul class="kids">${f.children.map(c => `<li>${F.face(c.face)}<div><strong>${esc(c.name)}</strong><small>${c.pin ? 'Uses a PIN' : 'No PIN'}</small></div><a class="btn-2" href="#/parents/children/${c.id}">Change<span class="sr"> ${esc(c.name)}</span></a></li>`).join('')}</ul><a class="btn" href="#/parents/children/new">Add a child</a>`;
}
function editChild(box, f, id) {
  const c = f.children.find(x => x.id === id);
  if (!c && id !== 'new') return children(box, f);
  const free = Object.keys(F.FACES).find(x => !f.children.some(k => k.face === x)) || 'cat';
  box.innerHTML = `<a class="back" href="#/parents/children">‹ Children</a><h2>${c ? `Change ${esc(c.name)}` : 'Add a child'}</h2><form novalidate class="panel">${nameBox(c?.name || '')}${faces(c?.face || free)}
    ${pinBox('pin', c?.pin ? 'New PIN for this child' : 'A PIN for this child', c?.pin ? 'Leave it empty to keep the PIN they have.' : 'Four digits, or leave it empty. Handy when a brother or sister might open the wrong account.')}
    ${c?.pin ? '<label class="check"><input type="checkbox" id="nopin"><span><strong>Remove the PIN</strong></span></label>' : ''}<p class="err" role="alert"></p><button class="btn">${c ? 'Save' : 'Add this child'}</button></form>
    ${c && f.children.length > 1 ? `<details class="danger"><summary>Remove ${esc(c.name)}</summary><p>This deletes ${esc(c.name)}’s stars, scores and learning history from this device. It can’t be undone. Download a backup in Settings first if you may want them again.</p><button class="btn-2" id="remove" type="button">Remove ${esc(c.name)} and delete their progress</button></details>` : ''}`;
  const $ = q => box.querySelector(q);
  $('form').onsubmit = e => {
    e.preventDefault();
    const name = $('#name').value.trim(), pin = $('#pin').value, err = $('.err');
    if (!name) { err.textContent = 'Type the child’s name.'; return $('#name').focus(); }
    if (f.children.some(x => x !== c && x.name.toLowerCase() === name.toLowerCase())) { err.textContent = 'Another child already has that name.'; return $('#name').focus(); }
    if (pin && !okPin(pin)) { err.textContent = 'The PIN needs four digits.'; return $('#pin').focus(); }
    const kid = c || { id: F.newId(), main: false, made: Date.now(), pin: null };
    Object.assign(kid, { name, face: pickedFace(box) });
    if (pin) kid.pin = F.makePin(pin); else if ($('#nopin')?.checked) kid.pin = null;
    if (!c) f.children.push(kid);
    F.save(f); history.replaceState(null, '', '#/parents/children'); location.reload();
  };
  const rm = $('#remove');
  if (rm) rm.onclick = () => {
    storeOf(c).keys().forEach(k => storeOf(c).removeItem(k));
    try { indexedDB.deleteDatabase(c.main ? 'noorpath' : `noorpath~${c.id}`); } catch (e) {}
    f.children = f.children.filter(x => x !== c);
    f.classes = f.classes.map(k => ({ ...k, kids: k.kids.filter(x => x !== c.id) })).filter(k => k.kids.length);
    F.save(f); if (child?.id === c.id) F.choose(f.children[0].id);
    history.replaceState(null, '', '#/parents/children'); location.reload();
  };
}
const chips = (f, redraw) => f.children.length < 2 ? '' : `<div class="chips" role="group" aria-label="Child">${f.children.map(c => `<button type="button" data-kid="${c.id}" aria-pressed="${c.id === shownChild}">${F.face(c.face)}${esc(c.name)}</button>`).join('')}</div>`;
const wireChips = (box, redraw) => box.querySelectorAll('[data-kid]').forEach(b => { b.onclick = () => { shownChild = b.dataset.kid; redraw(); box.querySelector(`[data-kid="${shownChild}"]`)?.focus(); }; });

/* ---------- timetable ---------- */
function timetable(box, f) {
  const c = f.children.find(x => x.id === shownChild), mine = f.classes.filter(k => k.kids.includes(c.id)), t = new Date().getDay();
  box.innerHTML = `${chips(f)}${Sync.load() ? '' : '<div class="panel"><strong>Progress is saved on this device only</strong><p>Clearing the browser would erase it. Turn on syncing and it is kept online too, so you can bring it back or see it on your phone.</p><a class="btn" href="#/parents/settings">Keep it online</a></div>'}<div class="t-top"><h2>${esc(c.name)}’s week</h2><a class="btn" href="#/parents/timetable/new">Add a class</a></div>
    ${mine.length ? `<ol class="week">${WEEK.map(d => { const on = mine.filter(k => k.days.includes(d)).sort((a, b) => F.minuteOf(a.start) - F.minuteOf(b.start));
      return `<li${d === t ? ' class="is-today"' : ''}><h3>${DAYS[d]}</h3>${on.length ? on.map(k => { const x = F.courseOf(k); return `<a href="#/parents/timetable/${k.id}" style="--c:${x ? x.color || x.subject.color : '#5a4fc4'}"><strong>${esc(k.title)}</strong><span>${F.clock(F.minuteOf(k.start))}</span><span>${F.long(k.mins)}</span></a>`; }).join('') : '<p>Free</p>'}</li>`; }).join('')}</ol><p class="hint">Choose a class to change or remove it.</p>`
    : `<p class="lead">Nothing here yet. Add what ${esc(c.name)} should learn, on which days and for how long.</p>`}
    <p class="hint">${f.auto === false ? 'At class time, the app shows a button to the class.' : 'At class time, the app takes the child to the class by itself.'} It works while the app is open, and uses this device’s clock.</p>`;
  wireChips(box, () => timetable(box, f));
}
const LENGTHS = [10, 15, 20, 30, 40, 45, 60, 75, 90, 120, 150, 180];
function editClass(box, f, id) {
  const old = f.classes.find(k => k.id === id);
  if (!old && id !== 'new') return timetable(box, f);
  const k = old || { kids: [shownChild], title: '', course: '', note: '', days: [...WEEK], start: '17:30', mins: 30 };
  box.innerHTML = `<a class="back" href="#/parents/timetable">‹ Timetable</a><h2>${old ? `Change ${esc(k.title)}` : 'Add a class'}</h2><form novalidate class="panel">
    <label class="f" for="course">What should the child learn?<select id="course">${old ? '' : '<option value="?" selected disabled>Choose a course</option>'}${SUBJECTS.map(s => `<optgroup label="${s.name}">${s.courses.filter(c => c.id !== 'ijapa-studio').map(c => `<option value="${c.id}"${c.id === k.course ? ' selected' : ''}>${c.name}</option>`).join('')}</optgroup>`).join('')}<optgroup label="Away from the screen"><option value=""${old && !k.course ? ' selected' : ''}>Something else</option></optgroup></select></label>
    <label class="f" for="title">Name of the class<small>What the child sees, such as Arabic or Reading.</small><input id="title" maxlength="40" autocomplete="off" value="${esc(k.title)}"></label>
    <label class="f" for="note">What to work on<small>Optional. For example: letters Alif to Thaa.</small><input id="note" maxlength="140" autocomplete="off" value="${esc(k.note)}"></label>
    ${f.children.length > 1 ? `<fieldset class="f"><legend>Who is it for?</legend><div class="pills">${f.children.map(c => `<label><input type="checkbox" name="kid" value="${c.id}"${k.kids.includes(c.id) ? ' checked' : ''}><span>${esc(c.name)}</span></label>`).join('')}</div></fieldset>` : ''}
    <fieldset class="f"><legend>Which days?</legend><div class="pills">${WEEK.map(d => `<label><input type="checkbox" name="day" value="${d}"${k.days.includes(d) ? ' checked' : ''}><span aria-hidden="true">${DAYS[d].slice(0, 3)}</span><span class="sr">${DAYS[d]}</span></label>`).join('')}</div>
      <div class="quick"><button class="link" type="button" data-set="0123456">Every day</button><button class="link" type="button" data-set="12345">Monday to Friday</button></div></fieldset>
    <div class="two"><label class="f" for="start">Starts at<input id="start" type="time" value="${k.start}"></label>
    <label class="f" for="mins">How long?<select id="mins">${[...new Set([...LENGTHS, k.mins])].sort((a, b) => a - b).map(m => `<option value="${m}"${m === k.mins ? ' selected' : ''}>${F.long(m)}</option>`).join('')}</select></label></div>
    <p class="sum" aria-live="polite"></p><p class="err" role="alert"></p><button class="btn">${old ? 'Save' : 'Add to the timetable'}</button></form>
    ${old ? '<button class="link danger-link" id="remove" type="button">Remove this class</button>' : ''}`;
  const $ = q => box.querySelector(q), picked = n => [...box.querySelectorAll(`[name=${n}]:checked`)].map(x => x.value);
  /* The name follows the course until someone types their own. */
  let typed = !!old;
  $('#title').oninput = () => { typed = !!$('#title').value; };
  $('#course').onchange = () => { if (!typed) { const c = all.find(x => x.id === $('#course').value); $('#title').value = !c ? '' : c.subject.id === 'quran' ? 'Arabic' : c.name; } };
  const take = () => ({ days: picked('day').map(Number), start: $('#start').value, mins: +$('#mins').value });
  const tell = () => { const n = take(); $('.sum').textContent = n.start && n.days.length ? `${daysText(n.days)}, ${F.span(n)}.` : ''; };
  $('form').addEventListener('change', tell); tell();
  box.querySelectorAll('[data-set]').forEach(b => { b.onclick = () => { box.querySelectorAll('[name=day]').forEach(x => { x.checked = b.dataset.set.includes(x.value); }); tell(); }; });
  $('form').onsubmit = e => {
    e.preventDefault();
    const n = { ...take(), course: $('#course').value, title: $('#title').value.trim(), note: $('#note').value.trim(), kids: f.children.length > 1 ? picked('kid') : [f.children[0].id] };
    const no = (text, q) => { $('.err').textContent = text; $(q)?.focus(); };
    if (n.course === '?') return no('Choose what the child should learn.', '#course');
    if (!n.title) return no('Give the class a name.', '#title');
    if (!n.kids.length) return no('Choose at least one child.', '[name=kid]');
    if (!n.days.length) return no('Choose at least one day.', '[name=day]');
    if (!n.start) return no('Choose a start time.', '#start');
    const a = F.minuteOf(n.start), z = a + n.mins;
    if (z > 1440) return no('The class has to end before midnight.', '#start');
    for (const x of f.classes) {
      if (x === old) continue;
      const b = F.minuteOf(x.start), day = x.days.find(d => n.days.includes(d)), kid = f.children.find(c => x.kids.includes(c.id) && n.kids.includes(c.id));
      if (kid && day !== undefined && a < b + x.mins && b < z) return no(`${kid.name} already has ${x.title} on ${DAYS[day]}, ${F.span(x)}. Choose another time.`, '#start');
    }
    if (old) Object.assign(old, n); else f.classes.push({ id: F.newId(), ...n, made: Date.now() });
    F.save(f); if (!n.kids.includes(shownChild)) shownChild = n.kids[0];
    go('parents/timetable');
  };
  if (old) $('#remove').onclick = e => {
    if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Press again to remove it from every day'; return; }
    f.classes = f.classes.filter(x => x !== old); F.save(f); go('parents/timetable');
  };
}

/* ---------- progress ---------- */
const WORD = { done: ['✓', 'Done'], part: ['½', 'Part done'], missed: ['✕', 'Missed'], now: ['●', 'On now'], later: ['○', 'Later'] };
const short = m => { m = Math.round(m); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60}` : ''}`; };
function progress(box, f) {
  const c = f.children.find(x => x.id === shownChild), l = F.readLog(c), now = F.dayKey();
  const monday = F.addDays(now, -((F.dayOf(now).getDay() + 6) % 7) + week * 7), keys = WEEK.map((_, i) => F.addDays(monday, i));
  const secs = d => { const x = l.days[d] || {}; const off = F.planOf(c, d, l).filter(k => !k.course).reduce((a, k) => a + (x.c?.[k.id]?.sec || 0), 0); return Object.values(x.t || {}).reduce((a, n) => a + n, 0) + off; };
  const days = keys.map(d => ({ d, mins: secs(d) / 60, classes: d > now ? [] : F.planOf(c, d, l).map(k => ({ k, ...F.status(k, d, l) })) }));
  const total = days.reduce((a, x) => a + x.mins, 0), due = days.flatMap(x => x.classes).filter(x => !['later', 'now'].includes(x.state) || x.state === 'done'), top = Math.max(30, ...days.map(x => x.mins));
  const nice = d => F.dayOf(d).toLocaleDateString('en-CA', { month: 'long', day: 'numeric' });
  const used = {}; for (const d of keys) for (const [id, s] of Object.entries(l.days[d]?.t || {})) used[id] = (used[id] || 0) + s;
  const ever = {}; for (const [d, x] of Object.entries(l.days)) for (const [id, s] of Object.entries(x.t || {})) if (s) ever[id] = [ever[id]?.[0] > d ? ever[id][0] : d, (ever[id]?.[1] || 0) + s];
  const courses = all.map(x => ({ x, p: F.progress(x.id, c), last: ever[x.id] })).filter(r => r.p.text || r.p.more || r.last).sort((a, b) => (b.last?.[0] || '').localeCompare(a.last?.[0] || ''));
  const breakdown = d => Object.entries(l.days[d]?.t || {}).filter(e => e[1] >= 30).sort((a, b) => b[1] - a[1]).map(([id, s]) => [all.find(x => x.id === id)?.name || id, s]);
  box.innerHTML = `${chips(f)}<div class="t-top"><h2>${week ? `${nice(monday)} to ${nice(keys[6])}` : `${esc(c.name)}’s week so far`}</h2><div class="step"><button class="btn-2" type="button" data-w="-1">Week before</button>${week ? '<button class="btn-2" type="button" data-w="1">Week after</button>' : ''}</div></div>
    <p class="big">${total >= 1 ? `<b>${F.long(total)}</b> of learning${due.length ? `, and <b>${due.filter(x => x.state === 'done').length} of ${due.length}</b> classes done` : ''}.` : due.length ? `No learning time yet, and <b>0 of ${due.length}</b> classes done.` : 'Nothing yet. Learning time shows here as soon as a course is used.'}</p>
    <figure class="chart"><figcaption>Learning time each day</figcaption><ol>${days.map(({ d, mins }) => `<li${d === now ? ' class="is-today"' : ''}><button type="button" ${mins < 1 ? 'disabled' : ''} aria-label="${DAYS[F.dayOf(d).getDay()]}: ${F.long(mins)}"><span class="v">${mins >= 1 ? short(mins) : ''}</span><i style="height:${mins >= 1 ? Math.max(4, Math.round(mins / top * 156)) : 0}px"></i>
      ${mins >= 1 ? `<span class="tip" role="tooltip"><b>${DAYS[F.dayOf(d).getDay()]}, ${F.long(mins)}</b>${breakdown(d).map(([n, s]) => `<span>${esc(n)}<em>${short(s / 60)}</em></span>`).join('')}</span>` : ''}</button><span aria-hidden="true">${DAYS[F.dayOf(d).getDay()].slice(0, 3)}</span></li>`).join('')}</ol></figure>
    <div class="cols"><div><h2>Classes</h2>${days.some(x => x.classes.length) ? `<table class="log"><thead><tr><th scope="col">Day</th><th scope="col">Class</th><th scope="col">Learned</th><th scope="col">Result</th></tr></thead><tbody>${[...days].reverse().map(({ d, classes }) => classes.map(({ k, state, sec }, i) => `<tr>${i ? '' : `<th scope="row" rowspan="${classes.length}">${d === now ? 'Today' : DAYS[F.dayOf(d).getDay()]}</th>`}<td>${esc(k.title)}<small>${F.clock(F.minuteOf(k.start))}</small></td><td>${short(sec / 60)} of ${short(k.mins)}</td><td class="s-${state}"><span aria-hidden="true">${WORD[state][0]}</span> ${WORD[state][1]}</td></tr>`).join('')).join('')}</tbody></table>` : `<p class="lead">No classes ${week ? 'were planned that week' : 'so far this week'}. <a href="#/parents/timetable">Open the timetable</a></p>`}</div>
    <div><h2>Courses</h2>${courses.length ? `<ul class="courses">${courses.map(({ x, p, last }) => `<li>${icon(x)}<div><strong>${x.name}</strong>${p.total ? `<span class="meter" aria-hidden="true"><i style="width:${Math.min(100, p.done / p.total * 100)}%"></i></span>` : ''}<small>${[p.text || (p.total ? `0 of ${p.total} so far` : ''), p.more].filter(Boolean).join(', ') || 'Opened, nothing finished yet'}</small></div>
      <p>${used[x.id] >= 30 ? `<b>${short(used[x.id] / 60)}</b> this week` : last ? `Last used ${last[0] === now ? 'today' : nice(last[0])}` : 'Before accounts'}</p></li>`).join('')}</ul>` : '<p class="lead">No course has been started yet.</p>'}</div></div>
    <p class="hint">Time counts only while a course is open and in use. A class is done when the child learns for most of its length. ${Sync.load() ? `It covers all your synced devices. ${lastSync()}` : 'Everything here is from this device. <a href="#/parents/settings">See it on your phone too</a>'}</p>`;
  wireChips(box, () => progress(box, f));
  box.querySelectorAll('[data-w]').forEach(b => { b.onclick = () => { week = Math.min(0, week + +b.dataset.w); progress(box, f); (box.querySelector(`[data-w="${b.dataset.w}"]`) || box.querySelector('[data-w]')).focus(); }; });
}

/* ---------- settings ---------- */
function settings(box, f, backup) {
  box.innerHTML = `<div class="grown"><h2>At class time</h2><label class="check"><input type="checkbox" id="auto"${f.auto === false ? '' : ' checked'}><span><strong>Take the child to class by itself</strong><small>The app counts down, then opens the class. When this is off, it shows a button instead.</small></span></label>
    <h2>Your PIN</h2><form novalidate id="pinform">${pinBox('pin', f.pin ? 'New PIN' : 'Choose a PIN', 'Four digits. It keeps children out of these pages, but it isn’t strong security.')}<button class="btn">${f.pin ? 'Change the PIN' : 'Set the PIN'}</button>${f.pin ? '<button class="btn-2" type="button" id="nopin">Remove the PIN</button>' : ''}<p class="err" role="status"></p></form><div id="sync"></div><div id="bk"></div></div>`;
  const $ = q => box.querySelector(q);
  $('#auto').onchange = e => { f.auto = e.target.checked; F.save(f); };
  $('#pinform').onsubmit = e => { e.preventDefault(); const v = $('#pin').value; if (!okPin(v)) { $('.err').textContent = 'The PIN needs four digits.'; return; } f.pin = F.makePin(v); F.save(f); unlock(); $('#pin').value = ''; $('.err').textContent = 'Your new PIN is set.'; };
  if ($('#nopin')) $('#nopin').onclick = () => { f.pin = null; F.save(f); again(); };
  syncing($('#sync'));
  backup($('#bk'));
}

/* ---------- the family's other devices ---------- */
const lastSync = () => { const s = Sync.load(); if (!s) return ''; if (s.trouble) return s.trouble === 'unknown-code' ? 'The online copy was deleted, so this device has stopped syncing. Join again with the new code.' : Sync.say(s.trouble); if (!s.at) return 'Syncing now.'; const m = Math.floor((Date.now() - s.at) / 60000); return `Last synced ${m < 1 ? 'just now' : m < 60 ? `${m} min ago` : `on ${new Date(s.at).toLocaleString('en-CA', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })}`}.`; };
addEventListener('kl-synced', () => { const x = document.getElementById('last-sync'); if (x) x.textContent = lastSync(); });
function syncing(box) {
  const s = Sync.load(), say = t => { box.querySelector('.err').textContent = t; };
  const lost = s?.trouble === 'unknown-code';
  if (!s || lost) {
    box.innerHTML = `<h2>See progress on your other devices</h2><p>Turn on syncing to follow the children from your own phone, and to use the same accounts and timetable on every device. Names and progress are locked with a private family code before they are saved online.</p>${lost ? `<p><strong>${lastSync()}</strong></p>` : ''}
      <button class="btn" id="on" type="button">Turn on syncing</button> <a class="btn-2" href="#/join">I have a family code</a><p class="err" role="alert"></p>`;
    box.querySelector('#on').onclick = async e => { e.target.disabled = true; say(''); try { await Sync.start(); syncing(box); box.querySelector('h2').scrollIntoView(); } catch (x) { e.target.disabled = false; say(Sync.say(x.message)); } };
    return;
  }
  const link = `${homeUrl()}#/join/${s.code}`, parent = KL.grownUp();
  box.innerHTML = `<h2>Your other devices</h2><p id="last-sync" role="status">${lastSync()}</p>
    <div class="panel link-card"><div>${QR.svg(link)}</div><div><strong>Add another device</strong><p>Point its camera at this square, or open <b>For parents</b> there and choose “Join with your family code”.</p><p class="code">${Sync.spaced(s.code)}</p><button class="btn-2" id="copy" type="button">Copy the link</button><p>Anyone with this code can see and change the children’s progress. Share it only with your family.</p></div></div>
    <fieldset class="f"><legend>Who uses this device?</legend><div class="pills"><label><input type="radio" name="role" value="child"${parent ? '' : ' checked'}><span>The children</span></label><label><input type="radio" name="role" value="parent"${parent ? ' checked' : ''}><span>A grown-up</span></label></div><small>On a grown-up’s device nobody is taken to class, and nothing done there counts for a child.</small></fieldset>
    <p class="err" role="alert"></p><details class="danger"><summary>Stop syncing</summary><p>Stopping on this device keeps what is here. Your other devices go on syncing.</p><button class="btn-2" id="stop" type="button">Stop on this device</button>
    <p>Deleting the online copy stops syncing for every device. Each one keeps what it has. Do this if someone else has your code, then turn syncing on again to get a new one.</p><button class="btn-2" id="wipe" type="button">Delete the online copy</button></details><p class="hint">Recordings from Noor Path and the Yoruba Recording Studio stay on the device they were made on.</p>`;
  const $ = q => box.querySelector(q);
  $('#copy').onclick = async e => { try { await navigator.clipboard.writeText(link); e.target.textContent = 'Copied'; } catch (x) { say('This browser didn’t allow copying. Type the code instead.'); } };
  box.querySelectorAll('[name=role]').forEach(r => { r.onchange = () => { KL.raw.setItem(KL.ROLE, r.value); location.reload(); }; });
  $('#stop').onclick = () => { Sync.stop(); syncing(box); };
  $('#wipe').onclick = async e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Press again to delete the online copy'; return; } try { await Sync.wipe(); syncing(box); } catch (x) { say(Sync.say(x.message)); } };
}
function join(view, given = '') {
  const f = F.family();
  if (f?.pin && !unlocked()) { gate(view, f); return 'Join your family'; }
  if (Sync.load() && Sync.load().trouble !== 'unknown-code') { location.replace('#/parents/settings'); return ''; }
  view.innerHTML = `<div class="band parents"><a class="back" href="#/parents">‹ For parents</a><h1>Join your family</h1><p class="lead">The code is on the device you set up first, under For parents, Settings.</p>
    <form novalidate class="panel"><label class="f" for="code">Family code<input id="code" class="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="30" value="${esc(given)}"></label><p class="err" role="alert"></p><button class="btn">Find my family</button></form></div>`;
  const form = view.querySelector('form'), err = () => form.querySelector('.err');
  form.onsubmit = async e => {
    e.preventDefault(); const b = form.querySelector('button'); b.disabled = true; err().textContent = '';
    let found; try { found = await Sync.look(form.querySelector('#code').value); } catch (x) { b.disabled = false; err().textContent = Sync.say(x.message); return; }
    const kids = found.family.children, loose = Sync.loose();
    form.innerHTML = `<p><strong>Found ${esc(list(kids.map(c => c.name)))}.</strong>${f ? ` ${esc(list(f.children.map(c => c.name)))} on this device will be added. A child with the same name is treated as the same child, and their progress is joined.` : ''}</p>
      <fieldset class="f"><legend>Who uses this device?</legend><div class="pills"><label><input type="radio" name="role" value="parent"${f || loose ? '' : ' checked'}><span>A grown-up</span></label><label><input type="radio" name="role" value="child"${f || loose ? ' checked' : ''}><span>The children</span></label></div></fieldset>
      ${loose ? `<label class="f" for="whose">Whose progress is already on this device?<select id="whose">${kids.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}<option value="">Nobody’s, leave it out</option></select></label>` : ''}<p class="err" role="alert"></p><button class="btn">Join</button>`;
    form.onsubmit = async v => {
      v.preventDefault(); form.querySelector('button').disabled = true;
      const role = form.querySelector('[name=role]:checked').value;
      await Sync.join(found, { role, whose: form.querySelector('#whose')?.value || '' });
      unlock(); history.replaceState(null, '', role === 'parent' ? '#/parents/progress' : '#/who'); location.reload();
    };
  };
  /* Don't leave the code in the address bar. */
  if (given) { history.replaceState(null, '', '#/join'); form.requestSubmit(); }
  return 'Join your family';
}

return { today, invite, who, own, parents, join };
})();
