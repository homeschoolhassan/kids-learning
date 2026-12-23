/* The home page: the village, one view for each subject, and the parents' page.
   Views have their own address (#/math), so Back, bookmarks and links work. */
{
const { SUBJECTS, all, recent, icon, esc } = KL;
const view = document.getElementById('view');
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
const sum = o => Object.values(o || {}).reduce((a, n) => a + (+n || 0), 0);

/* Progress each course already saves, read only. */
const PROGRESS = {
  beep() { const n = Object.values(read('beep-ai-adventure-v1')?.done || {}).filter(Boolean).length; return n && `${n} of 9 stickers`; },
  'compare-bars'() { const n = sum(read('cb-stars')); return n && `${n} star${n > 1 ? 's' : ''}`; },
  'place-value'() { const n = +read('place-value-quest-v1')?.points || 0; return n && `${n} point${n > 1 ? 's' : ''}`; },
  grammar() { const n = +read('gq_state')?.totalStars || 0; return n && `${n} star${n > 1 ? 's' : ''}`; },
  multiplication() { const n = +read('multiplication-adventure-v1')?.stars || 0; return n && `${n} star${n > 1 ? 's' : ''}`; },
  noor() { const n = Object.values(read('noorpath.v1')?.units || {}).reduce((a, u) => a + (u.placed ? 3 : Math.min(3, (u.days || []).length)), 0); return n && `${n} star${n > 1 ? 's' : ''}`; },
};
const progress = c => { try { return PROGRESS[c.id]?.() || ''; } catch (e) { return ''; } };
const card = (c, hash = '') => `<li data-find="${esc(`${c.name} ${c.about} ${c.subject.name}`.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase())}"><a href="${esc(c.url + hash)}">${icon(c)}<span><strong>${c.name}</strong><small>${c.about}</small>${progress(c) ? `<small class="done">${progress(c)}</small>` : ''}</span></a></li>`;
const cards = list => `<ul class="cards">${list.join('')}</ul>`;
const cloud = k => `<svg class="cloud ${k}" viewBox="0 0 120 50" aria-hidden="true"><path d="M20 46a16 16 0 0 1 2-32 24 24 0 0 1 44-4 18 18 0 0 1 28 10 13 13 0 0 1 4 26z"/></svg>`;

function home() {
  const last = recent().slice(0, 3);
  view.innerHTML = `<section class="hero"><div class="orb"></div>${cloud('a')}${cloud('b')}
    <div class="hero-top"><h1>What shall we learn today?</h1></div>
    <div class="street"><svg class="hills" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46C14 24 28 30 42 44S74 18 100 40V100H0Z" fill="var(--hill)"/><path d="M0 66C20 50 38 64 56 60S86 50 100 62V100H0Z" fill="var(--grass)"/></svg>
    <ul class="village">${SUBJECTS.map(s => `<li><a href="#/${s.id}">${VILLAGE[s.id]}<span class="sign">${s.name}</span></a></li>`).join('')}</ul></div></section>
  ${last.length ? `<section class="band carry"><h2>Carry on</h2>${cards(last.map(r => card(all.find(c => c.id === r.id), typeof r.hash === 'string' && r.hash[0] === '#' ? r.hash : '')))}</section>` : ''}
  <section class="band find"><div class="find-top"><h2>All courses</h2><input id="q" type="search" placeholder="Find a course" aria-label="Find a course"></div>
    ${SUBJECTS.map(s => `<div class="row"><h3><a href="#/${s.id}">${s.name}</a></h3>${cards(s.courses.map(c => card(c)))}</div>`).join('')}
    <p class="none" role="status" hidden>No course matches that. Try a shorter word.</p></section>`;
  view.querySelector('#q').oninput = e => {
    const words = e.target.value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    view.querySelectorAll('.row').forEach(row => {
      let n = 0;
      row.querySelectorAll('li').forEach(li => { li.hidden = !words.every(w => li.dataset.find.includes(w)); n += !li.hidden; });
      row.hidden = !n; shown += n;
    });
    view.querySelector('.none').hidden = shown > 0;
  };
  return '';
}

function subject(s) {
  view.innerHTML = `<section class="place"><div class="in"><div class="text"><h1>${s.name}</h1><p>${s.about}</p></div>${VILLAGE[s.id]}</div></section>
  <section class="band">${cards(s.courses.map(c => card(c)))}${s.later ? `<p class="later">Coming later: ${s.later.join(', ')}.</p>` : ''}</section>
  <nav class="band near" aria-label="Other subjects"><ul>${SUBJECTS.filter(x => x !== s).map(x => `<li><a href="#/${x.id}" style="--c:${x.color}">${x.name}</a></li>`).join('')}</ul></nav>`;
  return s.name;
}

/* ---------- parents: back up and bring back progress ---------- */
/* Recordings live in these databases, laid out exactly as each app creates them. */
const DBS = { noorpath: ['rec', { keyPath: 'id', autoIncrement: true }], 'ijapa-app-voices': ['clips'], 'ijapa-studio': ['clips'] };
const openDb = name => new Promise((ok, no) => { const [store, opts] = DBS[name], r = indexedDB.open(name, 1); r.onupgradeneeded = () => r.result.createObjectStore(store, opts); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const b64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.slice(f.result.indexOf(',') + 1)); f.onerror = () => no(f.error); f.readAsDataURL(blob); });
async function pack(v) {
  if (v instanceof Blob) return { $blob: await b64(v), type: v.type };
  if (Array.isArray(v)) return Promise.all(v.map(pack));
  if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = await pack(v[k]); return o; }
  return v;
}
function unpack(v) {
  if (Array.isArray(v)) return v.map(unpack);
  if (v && typeof v === 'object') {
    if (typeof v.$blob === 'string') return new Blob([Uint8Array.from(atob(v.$blob), c => c.charCodeAt(0))], { type: v.type || '' });
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, unpack(x)]));
  }
  return v;
}
async function readAll(name) {
  const db = await openDb(name), rows = [];
  await new Promise((ok, no) => { const r = db.transaction(DBS[name][0]).objectStore(DBS[name][0]).openCursor(); r.onerror = () => no(r.error); r.onsuccess = () => { const c = r.result; if (!c) return ok(); rows.push([c.key, c.value]); c.continue(); }; });
  db.close();
  return Promise.all(rows.map(async ([k, v]) => [k, await pack(v)]));
}
async function makeBackup() {
  const out = { app: 'kids-learning', version: 1, saved: new Date().toISOString(), progress: {}, recordings: {} };
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); out.progress[k] = localStorage.getItem(k); }
  for (const name in DBS) out.recordings[name] = await readAll(name);
  return out;
}
function checkBackup(b) {
  const good = b && b.app === 'kids-learning' && b.version === 1 && b.progress && Object.values(b.progress).every(v => typeof v === 'string')
    && Object.entries(b.recordings || {}).every(([n, rows]) => DBS[n] && Array.isArray(rows) && rows.every(r => Array.isArray(r) && r.length === 2));
  if (!good) throw new Error('not a backup');
  return b;
}
async function restore(b) {
  for (const [name, rows] of Object.entries(b.recordings || {})) {
    if (!rows.length) continue;
    const ready = rows.map(([k, v]) => [k, unpack(v)]);
    const db = await openDb(name), [store, opts] = DBS[name];
    await new Promise((ok, no) => { const tx = db.transaction(store, 'readwrite'), st = tx.objectStore(store); ready.forEach(([k, v]) => opts ? st.put(v) : st.put(v, k)); tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error); });
    db.close();
  }
  for (const [k, v] of Object.entries(b.progress)) localStorage.setItem(k, v);
}
const clips = b => Object.values(b.recordings || {}).reduce((a, r) => a + r.length, 0);

function parents() {
  view.innerHTML = `<div class="band"><div class="grown"><h1>For parents</h1>
    <h2>Keep progress safe</h2>
    <p>Stars, answers and voice recordings are saved in this browser, on this device only. Clearing the browser’s data erases them, and some browsers clear a site’s data when it hasn’t been opened for a while.</p>
    <p>Download a backup now and then. You can also use it to move everything to another tablet or computer.</p>
    <button class="btn" id="save" type="button">Download a backup</button>
    <input class="file" id="file" type="file" accept=".json,application/json"><label class="btn-2" for="file">Bring back a backup</label>
    <div id="say" role="status"></div>
    <h2>Record the Yoruba words yourself</h2>
    <p>The children can hear your own voice in Ìjàpá’s Yoruba. Record the words in the <a href="${all.find(c => c.id === 'ijapa-studio').url}">Recording Studio</a>.</p>
    <h2>Day and night colours</h2>
    <p>The night setting on the home page also changes most courses. Beep, Noor Path and Ìjàpá’s Yoruba always keep their daytime colours.</p>
    <h2>Use it like an app</h2>
    <p>On a phone or tablet, open the browser menu and choose “Add to Home Screen”. The lessons need an internet connection.</p></div></div>`;
  const $ = id => view.querySelector('#' + id), say = t => { $('say').textContent = t; };
  $('save').onclick = async () => {
    $('save').disabled = true; say('Preparing the backup…');
    try {
      const b = await makeBackup(), a = document.createElement('a'), d = new Date();
      a.href = URL.createObjectURL(new Blob([JSON.stringify(b)], { type: 'application/json' }));
      a.download = `kids-learning-backup-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      say(`Backup downloaded, with ${clips(b)} voice recordings. Keep the file somewhere safe.`);
    } catch (e) { say('The backup could not be made. Close the other learning pages and try again.'); }
    $('save').disabled = false;
  };
  $('file').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    let b; try { b = checkBackup(JSON.parse(await f.text())); } catch (err) { return say('That file isn’t a Kids Learning backup. Nothing was changed.'); }
    say(`This backup is from ${new Date(b.saved).toLocaleDateString('en-CA', { dateStyle: 'long' })} and has ${clips(b)} voice recordings. It will replace the progress in this browser. `);
    const go = document.createElement('button'); go.className = 'btn'; go.type = 'button'; go.textContent = 'Replace with this backup';
    go.onclick = async () => { go.disabled = true; try { await restore(b); say('Done. Everything in the backup is back.'); } catch (err) { say('The backup could not be fully restored. This browser may be out of space.'); } };
    $('say').append(document.createElement('br'), go);
  };
  return 'For parents';
}

/* ---------- addresses ---------- */
let route = null;
function show() {
  const next = location.hash.replace(/^#\/?/, ''), first = route === null;
  const s = SUBJECTS.find(x => x.id === next);
  const title = s ? subject(s) : next === 'parents' ? parents() : home();
  document.title = title ? `${title} | Kids Learning` : 'Kids Learning';
  route = next;
  if (!first) { scrollTo({ top: history.state?.y || 0, behavior: 'instant' }); view.focus({ preventScroll: true }); }
}
/* Keep the scroll position with each view, so Back returns to the same spot. */
addEventListener('click', e => { if (e.composedPath().some(n => n.tagName === 'A')) history.replaceState({ y: scrollY }, ''); }, true);
addEventListener('hashchange', () => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !calm) document.startViewTransition(show).ready.catch(() => {}); else show();
});
addEventListener('pageshow', e => { if (e.persisted && route !== 'parents') show(); });
show();

/* ---------- day and night ---------- */
const btn = document.getElementById('theme'), el = document.documentElement;
const dark = () => el.dataset.theme ? el.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const label = () => { btn.textContent = dark() ? 'Switch to day' : 'Switch to night'; };
btn.onclick = () => { el.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('portal-theme', el.dataset.theme); } catch (e) {} label(); };
label();
}
