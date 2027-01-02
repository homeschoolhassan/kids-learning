/* The home page: the village, one view for each folder and subject, and the parents' page.
   Views have their own address (#/math), so Back, bookmarks and links work. */
{
const { SUBJECTS, FOLDERS, PLACES, folderOf, all, recent, icon, esc } = KL;
const view = document.getElementById('view');
/* How far this child is in a course, from what the course saves (see site/family.js). */
const progress = c => { const p = Family.progress(c.id, KL.child); return p.text || p.more || ''; };
const flat = s => esc(s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase());
/* full: away from its own subject's page, a school course says which grade it is for. */
const card = (c, { hash = '', full = false, only = false } = {}) => `<li data-find="${flat(`${c.name} ${c.about} ${c.subject.name} ${folderOf(c.subject)?.name || ''}`)}"${only ? ' data-only hidden' : ''}><a href="${esc(c.url + hash)}">${icon(c)}<span><strong>${full && c.subject.in ? `${c.subject.name} ` : ''}${c.name}</strong><small>${c.about}</small>${progress(c) ? `<small class="done">${progress(c)}</small>` : ''}</span></a></li>`;
const gradeCard = s => `<li data-find="${flat(`${s.name} ${s.about} ${folderOf(s).name}`)}"><a href="#/${s.id}">${icon({ color: s.color, icon: s.mark })}<span><strong>${s.name}</strong><small>${s.courses.length} subjects: ${s.courses.slice(0, 3).map(c => c.name).join(', ')} and more</small></span></a></li>`;
const village = (list, cls = '') => `<div class="street${cls}"><svg class="hills" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46C14 24 28 30 42 44S74 18 100 40V100H0Z" fill="var(--hill)"/><path d="M0 66C20 50 38 64 56 60S86 50 100 62V100H0Z" fill="var(--grass)"/></svg>
    <ul class="village">${list.map(s => `<li><a href="#/${s.id}">${VILLAGE[s.id]}<span class="sign">${s.name}</span></a></li>`).join('')}</ul></div>`;
const near = list => `<nav class="band near" aria-label="Other subjects"><ul>${list.map(x => `<li><a href="#/${x.id}" style="--c:${x.color}">${x.name}</a></li>`).join('')}</ul></nav>`;
const cards = list => `<ul class="cards">${list.join('')}</ul>`;
const cloud = k => `<svg class="cloud ${k}" viewBox="0 0 120 50" aria-hidden="true"><path d="M20 46a16 16 0 0 1 2-32 24 24 0 0 1 44-4 18 18 0 0 1 28 10 13 13 0 0 1 4 26z"/></svg>`;

function home() {
  const last = recent().slice(0, 3);
  view.innerHTML = `${FamilyPages.today()}<section class="hero"><div class="orb"></div>${cloud('a')}${cloud('b')}
    <div class="hero-top"><h1>${KL.child ? `What shall we learn, ${esc(KL.child.name)}?` : 'What shall we learn today?'}</h1></div>
    ${village(PLACES)}</section>
  ${last.length ? `<section class="band carry"><h2>Carry on</h2>${cards(last.map(r => card(all.find(c => c.id === r.id), { full: true, hash: typeof r.hash === 'string' && r.hash[0] === '#' ? r.hash : '' })))}</section>` : ''}
  <section class="band find"><div class="find-top"><h2>All courses</h2><input id="q" type="search" placeholder="Find a course" aria-label="Find a course"></div>
    ${PLACES.map(s => `<div class="row"><h3><a href="#/${s.id}">${s.name}</a></h3>${cards(s.subjects ? [...s.subjects.map(gradeCard), ...s.subjects.flatMap(g => g.courses.map(c => card(c, { full: true, only: true })))] : s.courses.map(c => card(c)))}</div>`).join('')}
    <p class="none" role="status" hidden>No course matches that. Try a shorter word.</p></section>
  ${KL.child || KL.family() ? '' : FamilyPages.invite()}`;
  view.querySelector('#q').oninput = e => {
    const words = e.target.value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    view.querySelectorAll('.row').forEach(row => {
      let n = 0;
      row.querySelectorAll('li').forEach(li => { li.hidden = !words.every(w => li.dataset.find.includes(w)) || ('only' in li.dataset && !words.length); n += !li.hidden; });
      row.hidden = !n; shown += n;
    });
    view.querySelector('.none').hidden = shown > 0;
  };
  return '';
}

/* A building with more buildings inside, such as School. */
function folder(f) {
  view.innerHTML = `<section class="hero inside"><div class="orb"></div>${cloud('a')}
    <div class="hero-top"><h1>${f.name}</h1><p>${f.about}</p></div>${village(f.subjects, ' few')}</section>
  ${f.later ? `<section class="band"><p class="later">Coming later: ${f.later.join(', ')}.</p></section>` : ''}
  ${near(PLACES.filter(x => x !== f))}`;
  return f.name;
}

function subject(s) {
  const f = folderOf(s);
  view.innerHTML = `<section class="place"><div class="in"><div class="text">${f ? `<a class="up" href="#/${f.id}">Back to ${f.name}</a>` : ''}<h1>${s.name}</h1><p>${s.about}</p></div>${VILLAGE[s.id]}</div></section>
  <section class="band">${cards(s.courses.map(c => card(c)))}${s.later ? `<p class="later">Coming later: ${s.later.join(', ')}.</p>` : ''}</section>
  ${near(f ? [...f.subjects.filter(x => x !== s), ...PLACES.filter(x => x !== f)] : PLACES.filter(x => x !== s))}`;
  return s.name;
}

/* ---------- for parents: back up and bring back progress, for the whole family ---------- */
/* Recordings live in these databases, laid out exactly as each app creates them. */
const DBS = { noorpath: ['rec', { keyPath: 'id', autoIncrement: true }], 'ijapa-app-voices': ['clips'], 'ijapa-studio': ['clips'], 'yoruba-voices': ['clips'] };
/* Children after the first have their own copy, named noorpath~<child id>. */
const kindOf = name => DBS[String(name).split('~')[0]];
const dbNames = () => [...Object.keys(DBS), ...(KL.family()?.children || []).filter(c => !c.main).map(c => `noorpath~${c.id}`)];
const openDb = name => new Promise((ok, no) => { const [store, opts] = kindOf(name), r = KL.openIdb(name, 1); r.onupgradeneeded = () => r.result.createObjectStore(store, opts); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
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
  await new Promise((ok, no) => { const r = db.transaction(kindOf(name)[0]).objectStore(kindOf(name)[0]).openCursor(); r.onerror = () => no(r.error); r.onsuccess = () => { const c = r.result; if (!c) return ok(); rows.push([c.key, c.value]); c.continue(); }; });
  db.close();
  return Promise.all(rows.map(async ([k, v]) => [k, await pack(v)]));
}
async function makeBackup() {
  const out = { app: 'kids-learning', version: 1, saved: new Date().toISOString(), progress: {}, recordings: {} };
  for (const k of Object.keys(KL.raw || {})) if (!['kl-sync-v1', KL.ROLE].includes(k)) out.progress[k] = KL.raw.getItem(k);
  for (const name of dbNames()) out.recordings[name] = await readAll(name);
  return out;
}
function checkBackup(b) {
  const good = b && b.app === 'kids-learning' && b.version === 1 && b.progress && Object.values(b.progress).every(v => typeof v === 'string')
    && Object.entries(b.recordings || {}).every(([n, rows]) => kindOf(n) && Array.isArray(rows) && rows.every(r => Array.isArray(r) && r.length === 2));
  if (!good) throw new Error('not a backup');
  return b;
}
async function restore(b) {
  for (const [name, rows] of Object.entries(b.recordings || {})) {
    if (!rows.length) continue;
    const ready = rows.map(([k, v]) => [k, unpack(v)]);
    const db = await openDb(name), [store, opts] = kindOf(name);
    await new Promise((ok, no) => { const tx = db.transaction(store, 'readwrite'), st = tx.objectStore(store); ready.forEach(([k, v]) => opts ? st.put(v) : st.put(v, k)); tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error); });
    db.close();
  }
  for (const [k, v] of Object.entries(b.progress)) KL.raw.setItem(k, v);
}
const clips = b => Object.values(b.recordings || {}).reduce((a, r) => a + r.length, 0);

function backup(box) {
  box.innerHTML = `<h2>Keep progress safe</h2>
    <p>The children, the timetable, stars, answers and voice recordings are saved in this browser${Sync.load() ? '. Everything but the recordings is also synced' : ', on this device only'}. Clearing the browser’s data erases them, and some browsers clear a site’s data when it hasn’t been opened for a while.</p>
    <p>Download a backup now and then. You can also use it to move everything to another tablet or computer.</p>
    <button class="btn" id="save" type="button">Download a backup</button>
    <input class="file" id="file" type="file" accept=".json,application/json"><label class="btn-2" for="file">Bring back a backup</label>
    <div id="say" role="status"></div>
    <h2>Record the Yoruba words yourself</h2>
    <p>The children can hear your own voice in Ìjàpá’s Yoruba. Record the words in the <a href="${all.find(c => c.id === 'ijapa-studio').url}">Recording Studio</a>.</p>
    <h2>Day and night colours</h2>
    <p>The night setting on the home page also changes most courses. Beep, Noor Path and Ìjàpá’s Yoruba always keep their daytime colours.</p>
    <h2>Use it like an app</h2>
    <p>On a phone or tablet, open the browser menu and choose “Add to Home Screen”. The lessons need an internet connection.</p>`;
  const $ = id => box.querySelector('#' + id), say = t => { $('say').textContent = t; };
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
    go.onclick = async () => { go.disabled = true; try { await restore(b); say('Done. Everything in the backup is back.'); setTimeout(() => location.reload(), 1500); } catch (err) { say('The backup could not be fully restored. This browser may be out of space.'); } };
    $('say').append(document.createElement('br'), go);
  };
}

/* ---------- addresses ---------- */
let route = null;
function show() {
  const next = location.hash.replace(/^#\/?/, ''), first = route === null;
  const s = SUBJECTS.find(x => x.id === next), f = FOLDERS.find(x => x.id === next), [page, ...rest] = next.split('/');
  const title = page === 'parents' ? FamilyPages.parents(view, rest, backup) : page === 'join' ? FamilyPages.join(view, rest[0]) : page === 'who' || (next === '' && Family.askWho()) ? FamilyPages.who(view)
    : page === 'class' && KL.child ? FamilyPages.own(view, rest[0]) || home() : s ? subject(s) : f ? folder(f) : home();
  document.title = title ? `${title} | Kids Learning` : 'Kids Learning';
  route = next;
  if (!first) { scrollTo({ top: history.state?.y || 0, behavior: 'instant' }); if (!view.contains(document.activeElement)) view.focus({ preventScroll: true }); }
}
/* Keep the scroll position with each view, so Back returns to the same spot. */
addEventListener('click', e => { if (e.composedPath().some(n => n.tagName === 'A')) history.replaceState({ y: scrollY }, ''); }, true);
addEventListener('hashchange', () => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !calm) document.startViewTransition(show).ready.catch(() => {}); else show();
});
addEventListener('pageshow', e => { if (e.persisted && !/^(parents|class|join)/.test(route)) show(); });
/* Something came in from another device. */
addEventListener('kl-news', e => {
  if (e.detail.family && KL.child && !KL.family()?.children.some(c => c.id === KL.child.id)) return location.reload();
  if (route === '') { if (scrollY < 80 && !document.querySelector('kl-note')) show(); else dispatchEvent(new Event('kl-day')); }
  else if (/^parents(\/(progress|timetable|children))?$/.test(route)) { const y = scrollY; show(); scrollTo({ top: y, behavior: 'instant' }); }
});
/* A class started or ended, or nobody has been here for a while. */
addEventListener('kl-day', () => {
  if (route !== '') return;
  const old = view.querySelector('.today');
  if (Family.askWho() || !old) return show();
  old.outerHTML = FamilyPages.today();
});
show();

/* ---------- day and night ---------- */
const btn = document.getElementById('theme'), el = document.documentElement;
const dark = () => el.dataset.theme ? el.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const label = () => { btn.textContent = dark() ? 'Switch to day' : 'Switch to night'; };
btn.onclick = () => { el.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('portal-theme', el.dataset.theme); } catch (e) {} label(); };
label();
}
