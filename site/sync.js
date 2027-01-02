/* Keeps the family's devices in step, once a parent turns it on in Settings.
   A random family code locks everything on this device before it is sent. The server
   (functions/api/family.js) only ever sees locked boxes and a number worked out from the code.

   Boxes      family                 children, timetable, settings
              child:<id>             the child's saved course progress, every key and value
              log:<id>:<device>      learning time noted by one device, which only that device writes
   Changes on two devices are combined by comparing both with what they last agreed on.

   kl-sync-v1  { code, dev, have: { box: version }, family: last agreed, kids: { id: { key: hash } }, logs: { id: hash }, at, trouble } */
window.Sync = (() => {
const { raw, storeOf, family, FAMILY, ROLE, course, child, homeUrl } = KL, F = Family;
const KEY = 'kl-sync-v1', LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const API = new URL('api/family', homeUrl()).href;
const load = () => { try { return JSON.parse(raw.getItem(KEY)); } catch (e) { return null; } };
const store = s => raw.setItem(KEY, JSON.stringify(s));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- the code, and locking ---------- */
const newCode = () => [...crypto.getRandomValues(new Uint8Array(20))].map(b => LETTERS[b & 31]).join('');
const tidy = s => String(s).toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/[^0-9A-Z]/g, '');
const isCode = s => s.length === 20 && [...s].every(c => LETTERS.includes(c));
const spaced = code => code.match(/.{5}/g).join('-');
const digest = text => crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
let keys = {};
async function keysOf(code) {
  if (keys.code !== code) keys = { code, id: [...new Uint8Array(await digest('kids-learning id ' + code))].map(b => b.toString(16).padStart(2, '0')).join(''),
    lock: await crypto.subtle.importKey('raw', await digest('kids-learning lock ' + code), 'AES-GCM', false, ['encrypt', 'decrypt']) };
  return keys;
}
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
/* The box's name is sealed in, so the server can't pass one box off as another. */
async function lock(code, box, value) {
  let bytes = new TextEncoder().encode(JSON.stringify(value)), squeezed = 0;
  if (window.CompressionStream) { bytes = await through(bytes, new CompressionStream('gzip')); squeezed = 1; }
  const iv = crypto.getRandomValues(new Uint8Array(12)), body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(box) }, (await keysOf(code)).lock, bytes));
  let text = ''; const out = new Uint8Array(13 + body.length); out[0] = squeezed; out.set(iv, 1); out.set(body, 13);
  for (let i = 0; i < out.length; i += 8192) text += String.fromCharCode(...out.subarray(i, i + 8192));
  return btoa(text);
}
async function unlock(code, box, text) {
  const all = Uint8Array.from(atob(text), c => c.charCodeAt(0));
  let bytes = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(1, 13), additionalData: new TextEncoder().encode(box) }, (await keysOf(code)).lock, all.slice(13)));
  if (all[0]) bytes = await through(bytes, new DecompressionStream('gzip'));
  return JSON.parse(new TextDecoder().decode(bytes));
}
class Trouble extends Error {}
async function ask(code, body, opts) {
  let r; try { r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: (await keysOf(code)).id, ...body }), ...opts }); } catch (e) { throw new Trouble('offline'); }
  let a = null; try { a = await r.json(); } catch (e) {}
  if (!r.ok || !a) throw new Trouble(a?.error || 'not-set-up');
  return a;
}

/* ---------- combining ---------- */
const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
/* Course progress: what changed on one side wins. When both sides changed, the higher score or the fuller record does. */
const fuller = (a, b) => { const x = +a, y = +b; return a !== '' && b !== '' && !isNaN(x) && !isNaN(y) ? (x >= y ? a : b) : b.length > a.length ? b : a; };
function mergeKeys(mine, theirs, base) {
  const out = {};
  for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) {
    const a = mine[k], b = theirs[k], was = base[k];
    if (a === b) out[k] = a;
    else if (a === undefined) { if (was === undefined || was !== hash(b)) out[k] = b; }
    else if (b === undefined) { if (was === undefined || was !== hash(a)) out[k] = a; }
    else out[k] = was === hash(a) ? b : was === hash(b) ? a : fuller(a, b);
  }
  return out;
}
function mergeList(mine, theirs, base) {
  const get = (l, id) => l.find(x => x.id === id), out = [];
  for (const id of new Set([...mine, ...theirs].map(x => x.id))) {
    const a = get(mine, id), b = get(theirs, id), was = get(base, id);
    if (a && b) out.push(same(a, was) ? b : a);
    else if (!was || !same(a || b, was)) out.push(a || b);
  }
  return out;
}
/* `main` says whose progress has no prefix in this browser, so it is never shared. */
const shared = f => f && { v: 1, pin: f.pin || null, auto: f.auto !== false, children: f.children.map(({ id, name, face, pin, made }) => ({ id, name, face, pin: pin || null, made })), classes: f.classes.map(({ id, kids, title, course, note, days, start, mins, made }) => ({ id, kids, title, course, note, days, start, mins, made })) };
function mergeFamily(mine, theirs, base) {
  base ||= { children: [], classes: [] };
  const pick = k => same(mine[k], base[k]) ? theirs[k] : mine[k];
  const children = mergeList(mine.children, theirs.children, base.children), ids = children.map(c => c.id);
  return { v: 1, pin: pick('pin'), auto: pick('auto'), children, classes: mergeList(mine.classes, theirs.classes, base.classes).map(k => ({ ...k, kids: k.kids.filter(x => ids.includes(x)) })).filter(k => k.kids.length) };
}
function putFamily(f) {
  const old = family(), next = { ...f, children: f.children.map(c => ({ ...c, main: !!old?.children.find(x => x.id === c.id)?.main })) };
  /* Removed on another device, so their progress goes from here too. */
  for (const c of old?.children || []) if (!next.children.some(x => x.id === c.id)) storeOf(c).keys().forEach(storeOf(c).removeItem);
  if (next.children.length) F.save(next);
}
const NOT = [F.LOG, F.LOGS];
const read = c => { const s = storeOf(c), out = {}; for (const k of s.keys()) if (!NOT.includes(k)) out[k] = s.getItem(k); return out; };
const hashes = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hash(v)]));

/* ---------- one round ----------
   On a course page the child's own progress is in use by the course, so news about it waits for the home page. */
async function round(extra = {}) {
  let s = load(); if (!s) return null;
  const { code } = s, news = { family: false, kids: [], logs: false };
  const inUse = course && child ? 'child:' + child.id : '';
  for (let turn = 0; turn < 6; turn++) {
    let a = await ask(code, { have: s.have, ...extra });
    for (;;) {
      const open = [];
      for (const x of a.items) if (x.item !== inUse) open.push([x, await unlock(code, x.item, x.data)]);
      /* From here to store(s) nothing waits, so the courses can't change anything in between. */
      open.sort((p, q) => (q[0].item === 'family') - (p[0].item === 'family'));
      for (const [x, v] of open) { take(s, x.item, v, news); s.have[x.item] = x.ver; }
      /* If the child is still here, a missing box is sent again. */
      for (const box of a.gone) { const [kind, id] = box.split(':'); delete s.have[box]; if (kind === 'child') delete s.kids[id]; if (kind === 'log') delete s.logs[id]; if (kind === 'family') s.family = null; }
      store(s);
      if (!a.more || !open.length) break;
      a = await ask(code, { have: s.have });
    }
    let send = changes(s); if (!send.length) break;
    if (send[0].box === 'family') send = send.slice(0, 1); /* children need to be known before their progress */
    const alone = send[0].box === 'family';
    const put = []; for (const c of send.slice(0, 12)) put.push({ item: c.box, base: s.have[c.box] || 0, data: c.value === null ? null : await lock(code, c.box, c.value) });
    const b = await ask(code, { have: s.have, put });
    for (const c of send) { if (c.box in b.saved) { c.agreed(); if (c.value === null) delete s.have[c.box]; else s.have[c.box] = b.saved[c.box]; } }
    store(s);
    if (!alone && send.length <= 12 && b.late.every(x => x === inUse)) break;
  }
  if (!load() || load().code !== code) return null;
  s.at = Date.now(); delete s.trouble; store(s);
  return news;
}
function take(s, box, v, news) {
  const [kind, id, dev] = box.split(':');
  if (kind === 'family') {
    const mine = shared(family()), next = mine ? mergeFamily(mine, v, s.family) : v;
    if (!same(next, mine)) { putFamily(next); news.family = true; }
    s.family = v; return;
  }
  const c = family()?.children.find(x => x.id === id); if (!c) return;
  if (kind === 'child') {
    const mine = read(c), next = mergeKeys(mine, v, s.kids[id] || {}), st = storeOf(c);
    for (const k of Object.keys(mine)) if (!(k in next)) st.removeItem(k);
    for (const k in next) if (next[k] !== mine[k]) st.setItem(k, next[k]);
    if (!same(mine, next)) news.kids.push(id);
    s.kids[id] = hashes(v);
  } else if (kind === 'log' && dev !== s.dev) {
    const st = storeOf(c); let logs = {}; try { logs = JSON.parse(st.getItem(F.LOGS)) || {}; } catch (e) {}
    logs[dev] = v; st.setItem(F.LOGS, JSON.stringify(logs)); news.logs = true;
  }
}
/* What this device has that the others don't. agreed() is called once the server has it. */
function changes(s) {
  const f = shared(family()), out = []; if (!f) return out;
  if (!same(f, s.family)) out.push({ box: 'family', value: f, agreed: () => { s.family = f; } });
  for (const c of family().children) {
    const box = 'child:' + c.id, now = read(c), h = hashes(now), was = s.kids[c.id] || {};
    if (Object.keys(h).length !== Object.keys(was).length || Object.keys(h).some(k => h[k] !== was[k])) out.push({ box, value: now, agreed: () => { s.kids[c.id] = h; } });
    const log = F.ownLog(c), text = JSON.stringify(log);
    if (Object.keys(log.days).length && s.logs[c.id] !== hash(text)) out.push({ box: `log:${c.id}:${s.dev}`, value: log, agreed: () => { s.logs[c.id] = hash(text); } });
  }
  for (const box of Object.keys(s.have)) { const id = box.split(':')[1]; if (id && !f.children.some(c => c.id === id)) out.push({ box, value: null, agreed: () => { delete s.kids[id]; delete s.logs[id]; } }); }
  return out;
}

/* ---------- when ---------- */
let busy = null;
const alone = fn => navigator.locks ? navigator.locks.request('kl-sync', fn) : fn();
function now(extra) {
  if (!load()) return Promise.resolve(null);
  return busy ||= alone(() => round(extra)).then(news => { if (news && (news.family || news.kids.length || news.logs)) dispatchEvent(new CustomEvent('kl-news', { detail: news })); dispatchEvent(new Event('kl-synced')); return news; }, e => {
    const s = load(); if (s) { s.trouble = e instanceof Trouble ? e.message : e.name === 'OperationError' ? 'wrong-code' : 'try-again'; store(s); }
    if (!(e instanceof Trouble)) console.error(e);
    dispatchEvent(new Event('kl-synced')); return null;
  }).finally(() => { busy = null; });
}

/* ---------- turning on, joining, stopping ---------- */
async function start() {
  const code = newCode();
  await ask(code, { create: true });
  /* Time from devices synced before becomes part of what this device passes on. */
  for (const c of family().children) { const l = F.readLog(c), st = storeOf(c); st.setItem(F.LOG, JSON.stringify(l)); st.removeItem(F.LOGS); }
  store({ code, dev: F.newId(), have: {}, family: null, kids: {}, logs: {} });
  return now();
}
/* Progress saved on this device before anyone had an account here. */
const loose = () => !family() && KL.all.some(c => { const p = F.progress(c.id, { main: true }); return p.text || p.more; });
/* Looks before anything changes: gives the family behind a code, or says what is wrong. */
async function look(text) {
  const code = tidy(text); if (!isCode(code)) throw new Trouble('unknown-code');
  const a = await ask(code, {}); let box = a.items.find(x => x.item === 'family'), have = {};
  for (let b = a; !box && b.more;) { b.items.forEach(x => { have[x.item] = x.ver; }); b = await ask(code, { have }); box = b.items.find(x => x.item === 'family'); if (!b.items.length) break; }
  if (!box) throw new Trouble('unknown-code');
  return { code, family: await unlock(code, 'family', box.data) };
}
/* o.whose: the child who owns the progress already on this device. o.role: 'child' or 'parent' */
async function join({ code, family: theirs }, o) {
  const mine = family(), next = { ...theirs, children: theirs.children.map(c => ({ ...c, main: !mine && c.id === o.whose })) };
  if (mine) {
    const moved = {};
    for (const c of mine.children) {
      const twin = next.children.find(x => x.id === c.id) || next.children.find(x => !Object.values(moved).includes(x.id) && x.name.trim().toLowerCase() === c.name.trim().toLowerCase());
      if (!twin) { next.children.push(c); continue; }
      moved[c.id] = twin.id; twin.main = !!c.main;
      /* The same child under two accounts: their progress moves to the shared one. */
      if (c.id !== twin.id && !c.main) { const from = storeOf(c), to = storeOf(twin); for (const k of from.keys()) { to.setItem(k, from.getItem(k)); from.removeItem(k); } }
      /* The same account came here in a backup. That time is already counted where it was learned. */
      if (c.id === twin.id) NOT.forEach(storeOf(twin).removeItem);
    }
    const extra = mine.children.filter(c => !moved[c.id]).map(c => c.id);
    next.classes = [...theirs.classes, ...mine.classes.map(k => ({ ...k, kids: k.kids.filter(x => extra.includes(x)) })).filter(k => k.kids.length)];
  }
  raw.setItem(FAMILY, JSON.stringify(next));
  raw.setItem(KL.ACTIVE, o.whose || next.children[0].id);
  raw.setItem(ROLE, o.role === 'parent' ? 'parent' : 'child');
  store({ code, dev: F.newId(), have: {}, family: theirs, kids: {}, logs: {} });
  await now();
}
const stop = () => { raw.removeItem(KEY); };
async function wipe() { const s = load(); if (s) { await ask(s.code, { wipe: true }); stop(); } }
const SAY = { 'not-set-up': 'Syncing isn’t ready yet. The site’s database still has to be connected.', offline: 'No internet connection right now. It will try again by itself.', 'unknown-code': 'That code doesn’t match a family. Check each letter and number.', full: 'This site can’t take another family.', 'too-big': 'There is too much to sync. Remove a child you no longer need.', 'wrong-code': 'Something online couldn’t be opened with this family’s code.' };
const say = t => SAY[t] || 'Syncing didn’t work this time. It will try again by itself.';

if (raw && window.crypto?.subtle) {
  const go = () => { if (document.visibilityState === 'visible' && load()) now(); };
  if (course) setTimeout(go, 4000); else go();
  setInterval(go, 60000);
  document.addEventListener('visibilitychange', () => { if (load()) now(); });
}
return { load, now, start, look, join, stop, wipe, loose, say, spaced, Trouble, test: { mergeKeys, mergeFamily } };
})();
