/* The Yoruba voice: YoVoice.play('Ẹ káàárọ̀.'). It looks for a line in this order:
     1. a parent's own recording, made on the "Voices" page of the course and kept on this device
     2. the recorded voice in voice/, made by record.py
     3. a talking drum that plays the tune of the line, so a line is never silent
   voice/index.txt has a row for each file: its name, then six letters for each line in it. The file holds the number
   of clips, the length of each, then the clips.                                                                      */
window.YoVoice = (() => {
  const BASE = new URL('voice/', document.currentScript.src).href, DB = 'yoruba-voices';
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  /* Capitals and stops don't change how a line sounds. */
  const key = s => String(s).normalize('NFC').toLowerCase().replace(/[.,!?“”"’‘'…:;()]/g, '').replace(/\s+/g, ' ').trim();
  function name(text) {
    let h = 2166136261; text = key(text);
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
    return (h % 36 ** 6).toString(36).padStart(6, '0');
  }
  const where = new Map(), files = new Map(), own = new Map(), doubts = new Set();

  /* ---- a parent's recordings ---- */
  const open = () => new Promise((ok, no) => { const r = (window.KL?.openIdb || indexedDB.open.bind(indexedDB))(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  async function store(mode, job) {
    const db = await open();
    return new Promise((ok, no) => { const t = db.transaction('clips', mode), r = job(t.objectStore('clips')); t.oncomplete = () => { db.close(); ok(r?.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; });
  }
  async function loadOwn() {
    const db = await open();
    await new Promise((ok, no) => { const r = db.transaction('clips').objectStore('clips').openCursor(); r.onsuccess = () => { const c = r.result; if (!c) return ok(); own.set(c.key, c.value); c.continue(); }; r.onerror = () => no(r.error); });
    db.close();
  }
  const keep = (text, blob) => store('readwrite', s => s.put(blob, key(text))).then(() => own.set(key(text), blob));
  const forget = text => store('readwrite', s => s.delete(key(text))).then(() => own.delete(key(text)));

  /* ---- the recorded voice ---- */
  async function loadIndex() {
    const r = await fetch(BASE + 'index.txt', { cache: 'no-cache' });
    if (!r.ok || /html/.test(r.headers.get('content-type') || '')) return;
    for (const row of (await r.text()).trim().split('\n')) { const [file, names = ''] = row.split(' '); for (let i = 0; i * 6 < names.length; i++) where.set(names.substr(i * 6, 6), [file, i]); }
  }
  /* check.txt: the lines whose tune was furthest from their accents when record.py measured it. */
  async function loadDoubts() { const r = await fetch(BASE + 'check.txt'); if (r.ok && !/html/.test(r.headers.get('content-type') || '')) for (const n of (await r.text()).match(/.{6}/g) || []) doubts.add(n); }
  const doubt = text => !isOwn(text) && doubts.has(name(text));
  const ready = Promise.all([loadOwn().catch(() => {}), loadIndex().catch(() => {}), loadDoubts().catch(() => {})]);
  function file(id) {
    if (!files.has(id)) {
      const got = fetch(`${BASE}${id}.bin`, { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error('No ' + id); return r.arrayBuffer(); });
      got.catch(() => files.delete(id));
      files.set(id, got);
    }
    return files.get(id);
  }
  async function blob(text) {
    await ready;
    const mine = own.get(key(text)); if (mine) return mine;
    const at = where.get(name(text)); if (!at) return null;
    const buf = await file(at[0]), head = new DataView(buf), n = head.getUint32(0, true);
    let from = 4 + 4 * n;
    for (let i = 0; i < at[1]; i++) from += head.getUint32(4 + 4 * i, true);
    return new Blob([buf.slice(from, from + head.getUint32(4 + 4 * at[1], true))], { type: 'audio/mpeg' });
  }
  const has = text => own.has(key(text)) || where.has(name(text));
  const isOwn = text => own.has(key(text));

  /* ---- the drum ---- */
  function tones(s) {
    const d = String(s).normalize('NFD'), out = [];
    for (let i = 0; i < d.length; i++) {
      const c = d[i].toLowerCase(), vowel = 'aeiou'.includes(c);
      if (!vowel && c !== 'n' && c !== 'm') continue;
      let t = vowel ? 'M' : null, j = i + 1;
      for (; j < d.length && /\p{M}/u.test(d[j]); j++) { if (d[j] === '\u0301') t = 'H'; if (d[j] === '\u0300') t = 'L'; }
      if (t) { out.push(t); i = j - 1; }
    }
    return out;
  }
  let ctx = null;
  const audio = () => { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  function beat(at, f, from, len, loud) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(from || f, at); o.frequency.exponentialRampToValueAtTime(f, at + .05);
    g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + .01); g.gain.exponentialRampToValueAtTime(.0001, at + len);
    o.connect(g).connect(ctx.destination); o.start(at); o.stop(at + len + .02);
  }
  const PITCH = { L: 118, M: 157, H: 210 };
  function drum(text) {
    audio();
    const list = tones(text), mine = ++run; let at = ctx.currentTime + .05, before = null;
    for (const t of list) { beat(at, PITCH[t], before, .28, .55); before = PITCH[t]; at += .25; }
    return new Promise(ok => setTimeout(() => ok(mine === run), (list.length * .25 + .2) * 1000));
  }
  function effect(kind) {
    try { audio(); } catch { return; }
    const t = ctx.currentTime + .02, notes = { yes: [[0, 392], [.1, 523]], no: [[0, 196], [.13, 165]], win: [[0, 392], [.12, 523], [.24, 659], [.4, 784]] }[kind];
    for (const [d, f] of notes) beat(t + d, f, null, .25, .22);
  }

  /* ---- playing ---- */
  const player = new Audio(); let run = 0, url = '', finish = null, unlocked = false;
  /* An iPad plays later sounds only after one was started inside a tap. */
  addEventListener('pointerdown', () => { if (unlocked) return; player.src = SILENCE; player.play().then(() => { unlocked = true; }, () => {}); }, true);
  function stop() { run++; finish?.(false); finish = null; player.pause(); window.Voice?.stop?.(); }
  function playBlob(b, rate = 1) {
    stop();
    return new Promise(ok => {
      finish = ok;
      URL.revokeObjectURL(url); url = URL.createObjectURL(b);
      player.src = url; player.preservesPitch = true; player.defaultPlaybackRate = player.playbackRate = rate;
      player.onended = () => { finish = null; ok(true); };
      player.onerror = () => { finish = null; ok(false); };
      player.play().catch(() => { if (finish === ok) { finish = null; ok(false); } });
    });
  }
  /* Ends with true when it was heard to the end, and false when something else was played instead. */
  async function play(text, { slow } = {}) {
    stop();
    const mine = run, b = await blob(text).catch(() => null);
    if (mine !== run) return false;
    return b ? playBlob(b, slow ? .7 : 1) : drum(text);
  }
  return { ready, play, playBlob, stop, blob, has, isOwn, doubt, keep, forget, drum, tones, effect, audio, key, name, count: () => where.size };
})();
