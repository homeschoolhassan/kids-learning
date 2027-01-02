/* Reads text aloud in a natural recorded voice. nav.js loads it on every page.
     Voice.say(text or list, options)   reads it, one sentence after another
        text      'Hello.' or { text, lang: 'fr-CA', onstart, onend }, and so is each item of a list
        options   { lang, rate, volume, onstart, onend }
     Voice.stop(), Voice.pause(), Voice.resume(), Voice.playing
     Voice.topic(id)                    the spelling topic that is open, so its own recordings are used too; null when none is
     Voice.speaker(), Voice.choose(id)  'woman' or 'man'; the choice is in the "All courses" menu
   The recordings are in voice/, 16 lines to a file, and voice/record.py makes them. A line with no
   recording, such as one with a child's name in it, is read by the device's own voice.
   Most spelling topics have too many recordings for this folder. Each has one file for each voice in Cloudflare
   storage, at /voices/topics/<id>/<version>/, and voice/topics.txt lists the topics that do
   with their version and voices.                                                                  */
window.Voice = window.Voice || (() => {
  const BASE = new URL('voice/', document.currentScript.src).href;
  const KEY = 'kl-voice';
  /* The shortest sound there is. Playing it inside the tap lets an iPad play the real one when it has loaded. */
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  const synth = window.speechSynthesis;
  const player = new Audio();
  let run = 0, playing = false, paused = false, waiting = null, url = '', unlocked = false, using = '', topicId = null;

  const speaker = () => { try { return localStorage.getItem(KEY) === 'man' ? 'man' : 'woman'; } catch { return 'woman'; } };
  function choose(who) { try { localStorage.setItem(KEY, who); } catch { /* storage can be blocked */ } }

  function name(text) {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
    return (h % 36 ** 6).toString(36).padStart(6, '0');
  }

  /* ---- finding a recording ---- */
  const kept = new Map();
  function once(path, read) {
    if (!kept.has(path)) {
      const got = fetch(new URL(path, BASE)).then((r) => {
        /* The site answers an unknown address with its home page. */
        if (!r.ok || /html/.test(r.headers.get('content-type') || '')) throw Error('No ' + path);
        return read(r);
      });
      got.catch(() => kept.delete(path));
      kept.set(path, got);
      if (kept.size > 30) for (const old of kept.keys()) if (/bin$/.test(old)) { kept.delete(old); break; }
    }
    return kept.get(path);
  }
  const places = (lang) => once(`index-${lang}.txt`, async (r) => {
    const map = new Map();
    (await r.text()).split('\n').forEach((row, pack) => {
      for (let i = 0; i * 6 < row.length; i++) map.set(row.substr(i * 6, 6), [pack, i]);
    });
    return map;
  });
  async function recording(text, lang) {
    const place = (await places(lang)).get(name(text));
    if (!place) return null;
    const [pack, i] = place;
    const open = (who) => once(`${who}/${pack}.bin`, (r) => r.arrayBuffer());
    const file = lang === 'fr' ? await open('french') : await open(speaker()).catch(() => open('woman'));
    const head = new DataView(file), count = head.getUint32(0, true);
    let from = 4 + 4 * count;
    for (let k = 0; k < i; k++) from += head.getUint32(4 + 4 * k, true);
    return new Blob([file.slice(from, from + head.getUint32(4 + 4 * i, true))], { type: 'audio/mpeg' });
  }
  /* A topic's file: how many clips, the length of each, their names, then the clips. */
  const versions = () => once('topics.txt', async (r) => new Map((await r.text()).trim().split('\n').map((row) => row.split(' ')).map(([id, ...rest]) => [id, rest])));
  async function topicFile(id, folder) {
    const [version, ...folders] = (await versions()).get(id) || [];
    return folders.includes(folder) ? once(`../../voices/topics/${id}/${version}/${folder}.bin`, (r) => r.arrayBuffer()) : null;
  }
  const topicVoice = async (id) => (await topicFile(id, speaker()).catch(() => null)) || topicFile(id, 'woman');
  async function topicRecording(id, text, lang) {
    const file = await (lang === 'fr' ? topicFile(id, 'french') : topicVoice(id));
    if (!file) return null;
    const head = new DataView(file), count = head.getUint32(0, true), wanted = name(text);
    let from = 4 + 10 * count;
    for (let k = 0; k < count; k++) {
      const size = head.getUint32(4 + 4 * k, true), at = 4 + 4 * count + 6 * k;
      if (String.fromCharCode(...new Uint8Array(file, at, 6)) === wanted) return new Blob([file.slice(from, from + size)], { type: 'audio/mpeg' });
      from += size;
    }
    return null;
  }
  function topic(id) {
    topicId = id || null;
    if (!topicId) return;
    for (const file of [topicVoice(topicId), topicFile(topicId, 'french')]) file.catch(() => {}); /* loaded now, so the first line starts at once */
  }
  async function find({ text, lang }) {
    const short = lang.slice(0, 2);
    return (topicId && await topicRecording(topicId, text, short).catch(() => null)) || recording(text, short).catch(() => null);
  }

  /* ---- playing ---- */
  const sentences = (text) => text.replace(/([.!?…]["”’)]*)\s+(?=["“‘(]?[A-ZÀ-Þ\d])/g, '$1\n').split('\n').map((s) => s.trim()).filter((s) => /[\p{L}\d]/u.test(s)); /* not a quotation mark by itself */

  function playBlob(blob, o) {
    return new Promise((done, fail) => {
      URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      using = 'recording';
      player.onended = done;
      player.onerror = () => fail(Error('Could not play'));
      player.src = url;
      player.volume = o.volume ?? 1;
      player.defaultPlaybackRate = player.playbackRate = o.rate || 1;
      if (!paused) player.play().catch((e) => { if (e.name !== 'AbortError') fail(e); });
    });
  }
  function playDevice(line, o) {
    return new Promise((done) => {
      if (!synth || !window.SpeechSynthesisUtterance) return done();
      using = 'device';
      const u = new SpeechSynthesisUtterance(line.text), lang = line.lang.slice(0, 2);
      const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
      u.lang = line.lang;
      u.voice = voices.find((v) => /[-_]CA/i.test(v.lang)) || voices[0] || null;
      u.rate = 0.9 * (o.rate || 1);
      u.volume = o.volume ?? 1;
      u.onend = u.onerror = () => done();
      player.line = u; /* some browsers forget a line that nothing points to, and then it never ends */
      synth.speak(u);
    });
  }
  function stop() {
    run++;
    playing = paused = false;
    waiting?.();
    waiting = null;
    player.onended = player.onerror = null;
    player.pause();
    if (synth) { synth.cancel(); synth.resume(); }
  }
  async function say(what, o = {}) {
    stop();
    const mine = run, items = [];
    for (const x of [what].flat()) {
      const item = typeof x === 'string' ? { text: x } : x;
      items.push({ ...item, text: String(item.text).trim(), lang: item.lang || o.lang || 'en-CA' });
    }
    playing = true;
    if (!unlocked) {
      player.src = SILENCE;
      player.play().then(() => { unlocked = true; }, () => {});
    }
    o.onstart?.();
    /* A whole text that has one recording is played as it is. Otherwise it is read sentence by sentence. */
    const split = async (item) => {
      const blob = await find(item);
      if (blob) return [{ ...item, blob: Promise.resolve(blob) }];
      const parts = sentences(item.text);
      return parts.length < 2 ? [{ ...item, blob: Promise.resolve(null) }] : parts.map((text) => ({ ...item, text }));
    };
    let next = items.length ? split(items[0]) : null;
    for (let i = 0; i < items.length; i++) {
      const lines = await next;
      if (mine !== run) return;
      next = i + 1 < items.length ? split(items[i + 1]) : null; /* ready in time, so there is no gap */
      items[i].onstart?.();
      for (let k = 0; k < lines.length; k++) {
        const blob = await (lines[k].blob ??= find(lines[k]));
        if (lines[k + 1]) lines[k + 1].blob ??= find(lines[k + 1]);
        if (paused) await new Promise((go) => { waiting = go; });
        if (mine !== run) return;
        /* Before the first tap a browser may refuse to play. That is no reason to use the device's voice. */
        if (blob) await playBlob(blob, o).catch(() => mine === run && navigator.userActivation?.hasBeenActive !== false && playDevice(lines[k], o));
        else await playDevice(lines[k], o);
        if (mine !== run) return;
      }
      items[i].onend?.();
      if (mine !== run) return;
    }
    playing = false;
    o.onend?.();
  }
  function pause() {
    if (!playing) return;
    paused = true;
    player.pause();
    synth?.pause();
  }
  function resume() {
    if (!paused) return;
    paused = false;
    if (waiting) { waiting(); waiting = null; }
    else if (using === 'recording') player.play().catch(() => {});
    synth?.resume();
  }
  addEventListener('pagehide', stop);

  return { say, find, stop, pause, resume, topic, speaker, choose, get playing() { return playing; } };
})();
