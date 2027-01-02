/* The Yoruba speaking course. The lessons are in levels-*.js and culture.js, and lines.js explains how to write them.
   Addresses: #  the journey,  #u/<unit>  a unit,  #u/<unit>/<step>  a step,  #practice,  #passport,  #voices/<unit>,  #home
   Progress is kept in yoruba-speak-v1: { done: { '<unit>.<step>': stars }, box: { line: [times right, next day] }, shells, days } */
(() => {
const C = window.YoCourse, V = window.YoVoice, app = document.getElementById('app'), SAVE = 'yoruba-speak-v1';
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const wait = ms => new Promise(r => setTimeout(r, ms));
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- progress ---------- */
let P = { done: {}, box: {}, shells: 0, days: [] };
try { P = { ...P, ...JSON.parse(localStorage.getItem(SAVE)) }; } catch { /* a new child */ }
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(P)); } catch { /* storage can be blocked */ } };
const STEPS = {
  words: ['👂🏾', 'Hear the words', 'Listen and catch them'],
  say: ['🗣️', 'Say it', 'Whole sentences, out loud'],
  swap: ['🔁', 'Make it yours', 'Change a sentence to say more'],
  gym: ['🏋🏾', 'Sentence gym', 'I, you, she, we: now, before and later'],
  story: ['📖', 'Story', 'Listen, then answer'],
  talk: ['💬', 'Conversation', 'Talk with someone in Yoruba'],
  basket: ['🧺', 'Word basket', 'More words to take home'],
  culture: ['🥁', 'Culture stop', 'Earn a passport stamp'],
  turn: ['🌟', 'Your turn', 'Your own words, and a mission at home'],
};
const stepsOf = u => Object.keys(STEPS).filter(s => s === 'story' ? u.story : s === 'culture' ? u.culture : s === 'basket' ? u.basket.length : true);
const isDone = (u, s) => P.done[`${u.id}.${s}`] > 0;
const unitDone = u => stepsOf(u).every(s => isDone(u, s));
const stops = us => us.filter(u => u.culture);
const stamps = () => C.units.filter(u => isDone(u, 'culture'));
const nextUnit = () => C.units.find(u => !unitDone(u));
const nextStep = u => stepsOf(u).find(s => !isDone(u, s));

/* Sentences come back after 1, 3, 7, 16 and 35 days, or the next day when they were hard. */
const GAPS = [0, 1, 3, 7, 16, 35];
const all = new Map();
for (const u of C.units) for (const x of [...u.lines, ...u.swaps.flatMap(s => s.all), ...u.talk.turns.filter(t => t.me), ...u.gym]) if (!x.yo.includes('…') && !all.has(V.key(x.yo))) all.set(V.key(x.yo), { ...x, unit: u });
function learned(x) { const k = V.key(x.yo); if (all.has(k)) P.box[k] ||= [1, today() + 1]; }
function rate(x, good) { const k = V.key(x.yo); if (!all.has(k)) return; const n = good ? Math.min(5, (P.box[k]?.[0] || 0) + 1) : 1; P.box[k] = [n, today() + GAPS[n]]; }
const due = () => Object.keys(P.box).filter(k => all.has(k) && P.box[k][1] <= today()).sort((a, b) => P.box[a][0] - P.box[b][0]).map(k => all.get(k));

/* ---------- Ìjàpá and small pieces ---------- */
const IJAPA = `<svg class="ijapa" viewBox="0 0 220 150" aria-hidden="true"><ellipse cx="108" cy="140" rx="86" ry="8" opacity=".15"/><g fill="#9DBB5C"><rect x="44" y="96" width="26" height="40" rx="12"/><rect x="138" y="96" width="26" height="40" rx="12"/></g><g class="head"><ellipse cx="180" cy="80" rx="31" ry="27" fill="#A9C766"/><circle cx="188" cy="72" r="9" fill="#fff"/><circle cx="191" cy="72" r="5" fill="#1C2356"/><path class="mouth" d="M178 92q12 9 24-1" stroke="#1C2356" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M160 60q18-24 42-4z" fill="#a8560a"/></g><path d="M26 104Q28 22 108 20 186 22 188 104Z" fill="#2B3990"/><g fill="none" stroke="#DCE3FF" stroke-width="3"><circle cx="108" cy="58" r="16"/><circle cx="64" cy="76" r="11"/><circle cx="152" cy="76" r="11"/></g><g fill="#FFB020"><circle cx="108" cy="58" r="6"/><circle cx="86" cy="36" r="3"/><circle cx="130" cy="36" r="3"/></g><rect x="18" y="100" width="176" height="11" rx="5.500" fill="#1C2356"/></svg>`;
const pic = p => p?.[0] === '#' ? `<b class="num">${esc(p.slice(1))}</b>` : esc(p || '');
const yo = s => `<span lang="yo">${esc(s)}</span>`;
const hear = (s, big) => `<button class="hear${big ? ' big' : ''}" type="button" data-hear="${esc(s)}" aria-label="Hear it">${V.has(s) ? '🔊' : '🥁'}</button>`;
const slowly = s => V.has(s) ? `<button class="hear" type="button" data-slow="${esc(s)}" aria-label="Hear it slowly">🐢</button>` : '';
/* A child in levels 1 and 2 may not read yet, so the English can be heard too. */
let little = false;
const spoken = s => s.replace(/ \(.*\)$/, ''), plain = s => !/[^\x00-\x7f“”’…—]/.test(s); /* the English voice would say a Yoruba name wrongly */
const english = s => little && plain(s) ? `<button class="hear en" type="button" data-en="${esc(s)}" aria-label="Hear the English">🔈</button>` : '';
const tell = s => { if (little && plain(s)) { V.stop(); window.Voice?.say(spoken(s)); } };
/* The tune of a line: a dot for each syllable, high, middle or low. */
const tune = s => `<span class="tune" aria-hidden="true">${V.tones(s).map(t => `<i class="${t}"></i>`).join('')}</span>`;
app.addEventListener('click', e => {
  const en = e.target.closest('[data-en]'); if (en?.dataset.en) { V.stop(); window.Voice?.say(spoken(en.dataset.en)); return; }
  const b = e.target.closest('[data-hear], [data-slow]'); if (!b) return;
  b.classList.add('on');
  V.play(b.dataset.hear ?? b.dataset.slow, { slow: 'slow' in b.dataset }).finally(() => b.classList.remove('on'));
});
function party(n = 14) {
  if (calm) return;
  for (let i = 0; i < n; i++) { const s = document.createElement('span'); s.className = 'rain'; s.textContent = pick(['🐚', '🥁', '⭐', '🎉']); s.style.cssText = `left:${Math.random() * 94}vw;animation-duration:${1.6 + Math.random() * 1.6}s;animation-delay:${Math.random() * .5}s`; document.body.append(s); setTimeout(() => s.remove(), 4200); }
}

/* ---------- a step: one screen after another ---------- */
let live = 0;
const gone = mine => mine !== live;
function frame(title, back) {
  app.innerHTML = `<div class="kl-page kl-narrow"><div class="kl-crumb"><a href="${back}">← Stop</a><span>${esc(title)}</span></div><div class="kl-prog" role="progressbar" aria-label="How far you are"><i style="width:0"></i></div><div id="stage" aria-live="polite"></div></div>`;
  return { stage: $('#stage'), bar: f => { const i = $('.kl-prog i'); if (i) i.style.width = `${Math.round(f * 100)}%`; } };
}
const tapped = (root, sel) => new Promise(ok => { for (const b of $$(sel, root)) b.onclick = () => ok(b); });
/* Runs the screens in turn. Each gets the stage and answers with 1 (right), 0 (wrong) or null (nothing to mark). */
async function run(title, back, screens) {
  const mine = ++live, f = frame(title, back); let right = 0, marked = 0;
  for (let i = 0; i < screens.length; i++) {
    f.bar(i / screens.length); scrollTo(0, 0);
    const r = await screens[i](f.stage, () => gone(mine));
    if (gone(mine)) return null;
    if (r !== null && r !== undefined) { marked++; right += r; }
  }
  f.bar(1);
  return { stars: !marked || right / marked >= .9 ? 3 : right / marked >= .6 ? 2 : 1 };
}

/* One question: what is heard or shown, and answers to tap. */
const ask = ({ top, options, sound, after, cls = '' }) => async (stage, off) => {
  stage.innerHTML = `<div class="kl-center">${top}</div><div class="kl-opts ${cls}${little && options[0].en ? ' spoken' : ''}">${options.map((o, i) => `<button class="kl-opt" type="button" data-i="${i}">${o.html}</button>${o.en && little ? english(o.en) || '<span></span>' : ''}`).join('')}</div>`;
  if (sound) wait(350).then(() => { if (!off() && stage.querySelector('.kl-opts')) V.play(sound); });
  let first = true;
  return new Promise(ok => { for (const b of $$('.kl-opt', stage)) b.onclick = async () => {
    if (options[b.dataset.i].ok) {
      $$('.kl-opt', stage).forEach(x => { x.disabled = true; }); b.classList.add('right'); V.stop(); V.effect('yes');
      await wait(450); if (off()) return; if (after) await V.play(after); await wait(350); ok(first ? 1 : 0);
    } else { first = false; b.disabled = true; b.classList.add('wrong'); V.effect('no'); }
  }; });
};
const others = (x, pool, n) => { const seen = new Set([x.en]); return mix(pool).filter(o => !seen.has(o.en) && seen.add(o.en)).slice(0, n); };
/* Hear it, and choose what it means. The Yoruba isn't written, so it has to be understood by ear. */
const means = (x, pool) => ask({ sound: x.yo, after: x.yo, cls: 'one',
  top: V.has(x.yo) ? `<h2>What did you hear?</h2><div class="kl-row">${hear(x.yo, 1)}${slowly(x.yo)}</div>` : `<h2>What does it mean?</h2><p class="yo">${yo(x.yo)}</p><div class="kl-row">${hear(x.yo)}</div>`,
  options: mix([x, ...others(x, pool, 2)].map(o => ({ html: esc(o.en), en: o.en, ok: o === x }))) });

/* ---------- saying it aloud ---------- */
let mic = null, micOff = false;
async function openMic() {
  if (mic?.active) return mic;
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw Error('No microphone');
  return (mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }));
}
const closeMic = () => { mic?.getTracks().forEach(t => t.stop()); mic = null; };
async function record(button, max = 12000) {
  V.stop();
  const stream = await openMic(), parts = [], rec = new MediaRecorder(stream);
  rec.ondataavailable = e => parts.push(e.data);
  const ended = new Promise(ok => { rec.onstop = ok; });
  rec.start(); button.classList.add('live'); button.setAttribute('aria-pressed', 'true');
  const label = $('.lbl', button), old = label.textContent; label.textContent = 'Tap when you finish';
  await Promise.race([new Promise(ok => { button.onclick = ok; }), wait(max), new Promise(ok => { const t = setInterval(() => { if (!button.isConnected) { clearInterval(t); ok(); } }, 300); rec.addEventListener('stop', () => clearInterval(t)); })]);
  if (rec.state !== 'inactive') rec.stop();
  await ended; button.classList.remove('live'); button.removeAttribute('aria-pressed'); label.textContent = old;
  return new Blob(parts, { type: rec.mimeType || 'audio/webm' });
}
/* The pitch of a recording as it rises and falls, in semitones around its own middle, so a child and a grown-up can be compared. */
async function melody(blob) {
  const a = await V.audio().decodeAudioData(await blob.arrayBuffer()), step = Math.max(1, Math.floor(a.sampleRate / 8000)), x = a.getChannelData(0), rate = a.sampleRate / step;
  const y = new Float32Array(Math.floor(x.length / step)); for (let i = 0; i < y.length; i++) { let s = 0; for (let k = 0; k < step; k++) s += x[i * step + k]; y[i] = s / step; }
  const size = 400, hop = Math.round(rate / 50), lo = Math.floor(rate / 480), hi = Math.floor(rate / 80), out = []; let top = 0;
  for (let i = 0; i < y.length; i++) top = Math.max(top, Math.abs(y[i]));
  for (let at = 0; at + size + hi < y.length; at += hop) {
    let power = 0; for (let i = 0; i < size; i++) power += y[at + i] ** 2;
    if (Math.sqrt(power / size) < top * .08) { out.push(null); continue; }
    const fit = []; let best = 0;
    for (let lag = lo; lag <= hi; lag++) { let s = 0, p = 0; for (let i = 0; i < size; i++) { s += y[at + i] * y[at + i + lag]; p += y[at + i + lag] ** 2; } fit[lag] = s / Math.sqrt(power * p || 1); best = Math.max(best, fit[lag]); }
    if (best < .6) { out.push(null); continue; }
    let lag = lo; while (fit[lag] < best * .92) lag++; while (fit[lag + 1] > fit[lag]) lag++;
    out.push(12 * Math.log2(rate / lag));
  }
  const first = out.findIndex(v => v !== null), last = out.findLastIndex(v => v !== null); if (first < 0 || last - first < 5) return null;
  const part = out.slice(first, last + 1), mid = part.filter(v => v !== null).sort((p, q) => p - q), m = mid[mid.length >> 1];
  return part.map(v => v === null || Math.abs(v - m) > 11 ? null : v - m);
}
const curve = (m, cls) => { let d = '', pen = false; m.forEach((v, i) => { if (v === null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${(10 + i / (m.length - 1) * 300).toFixed(1)} ${(45 - v * 4).toFixed(1)}`; pen = true; }); return `<path class="${cls}" d="${d}"/>`; };
async function compare(box, text, mine) {
  const model = await V.blob(text).catch(() => null); if (!model) return;
  const [a, b] = await Promise.all([melody(model), melody(mine)]).catch(() => []);
  if (a && b && box.isConnected) box.innerHTML = `<svg viewBox="0 0 320 90" role="img" aria-label="The tune of the teacher and your tune">${curve(a, 'them')}${curve(b, 'me')}</svg><p class="kl-soft"><b class="them">●</b> the teacher’s tune &nbsp; <b class="me">●</b> your tune. Do they go up and down together?</p>`;
}
/* The speaking part of a card: record, hear both, or simply say it when there is no microphone. Answers true when spoken. */
function speaking(box, text, { free } = {}) {
  return new Promise(ok => {
    const plain = () => { box.innerHTML = `<div class="kl-row"><button class="kl-btn" type="button" data-said>I said it out loud</button></div>`; $('[data-said]', box).onclick = () => ok(true); };
    if (micOff) return plain();
    box.innerHTML = `<div class="kl-row"><button class="kl-btn mic" type="button"><span aria-hidden="true">🎤</span><span class="lbl">${free ? 'Tap and answer' : 'Tap and say it'}</span></button></div><div class="mine"></div>`;
    const b = $('.mic', box), mine = $('.mine', box);
    const go = async () => {
      let clip; try { clip = await record(b, free ? 60000 : 12000); } catch { micOff = true; return plain(); }
      if (!box.isConnected) return;
      b.onclick = go; b.classList.add('again'); $('.lbl', b).textContent = 'Record again';
      mine.innerHTML = `<div class="kl-row">${free ? '' : '<button class="kl-btn-2" type="button" data-both>▶ Teacher, then me</button>'}<button class="kl-btn-2" type="button" data-me>▶ Hear me</button><button class="kl-btn" type="button" data-ok>Next →</button></div><div class="tunes"></div>`;
      $('[data-me]', mine).onclick = () => V.playBlob(clip);
      $('[data-ok]', mine).onclick = () => { V.stop(); ok(true); };
      if (!free) { const both = async () => { await V.play(text); if (mine.isConnected) { await wait(250); await V.playBlob(clip); } }; $('[data-both]', mine).onclick = both; compare($('.tunes', mine), text, clip); await both(); }
      else V.playBlob(clip);
    };
    b.onclick = go;
  });
}
/* Learn a sentence: hear it, see its tune, say it. */
const learn = x => async (stage, off) => {
  stage.innerHTML = `<div class="kl-panel kl-center"><p class="yo">${yo(x.yo)}</p>${tune(x.yo)}<p class="means">${esc(x.en)}</p><div class="kl-row">${hear(x.yo, 1)}${slowly(x.yo)}</div></div><div class="say"></div>`;
  const spoken = speaking($('.say', stage), x.yo);
  wait(350).then(() => { if (!off()) V.play(x.yo); });
  await spoken; learned(x); return null;
};
/* Say it from the English, then check. This is what makes it stick. */
const recall = (x, { note = 'How do you say it in Yoruba?' } = {}) => async (stage, off) => {
  stage.innerHTML = `<div class="kl-panel tint kl-center"><p class="kl-soft">${note}</p><h2>${esc(x.en)}</h2>${little ? `<div class="kl-row">${english(x.en)}</div>` : ''}</div><div class="kl-row kl-mid"><button class="kl-btn" type="button" data-show>I said it. Show me</button></div>`;
  tell(x.en);
  await tapped(stage, '[data-show]'); if (off()) return null;
  stage.innerHTML = `<div class="kl-panel kl-center"><p class="yo">${yo(x.yo)}</p>${tune(x.yo)}<p class="means">${esc(x.en)}</p><div class="kl-row">${hear(x.yo, 1)}${slowly(x.yo)}</div></div><div class="kl-row kl-mid"><button class="kl-btn-2" type="button" data-ok="0">Not yet</button><button class="kl-btn" type="button" data-ok="1">I knew it!</button></div>`;
  V.play(x.yo);
  const good = (await tapped(stage, '[data-ok]')).dataset.ok === '1'; if (off()) return null;
  rate(x, good); V.effect(good ? 'yes' : 'no');
  if (!good) { stage.querySelector('.kl-mid').outerHTML = '<div class="say"></div>'; await speaking($('.say', stage), x.yo); }
  return good ? 1 : 0;
};
/* Put the words of a sentence in order. */
const build = x => async (stage, off) => {
  const words = x.yo.replace(/[.!?]$/, '').split(' '), tiles = [...words, ...(x.extra || [])];
  stage.innerHTML = `<div class="kl-center"><p class="kl-soft">Build the sentence</p><h2>${esc(x.en)}</h2><div class="kl-row">${hear(x.yo)}</div></div><div class="line" aria-label="Your sentence"></div><div class="tiles">${mix(tiles).map(w => `<button class="tile" type="button" lang="yo">${esc(w)}</button>`).join('')}</div>`;
  const line = $('.line', stage); let at = 0, clean = true;
  return new Promise(ok => { for (const b of $$('.tile', stage)) b.onclick = async () => {
    if (b.textContent !== words[at]) { clean = false; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); V.effect('no'); return; }
    line.append(b); b.disabled = true; at++; V.effect('yes');
    if (at === words.length) { await wait(400); if (!off()) { await V.play(x.yo); await wait(300); ok(clean ? 1 : 0); } }
  }; });
};
/* Words float up like balloons: hear one and catch it. */
const balloons = pool => async (stage, off) => {
  const rounds = mix(pool).slice(0, 7); let score = 0;
  for (let i = 0; i < rounds.length; i++) {
    const x = rounds[i], show = mix([x, ...others(x, pool, 3)]), heard = V.has(x.yo); let first = true;
    stage.innerHTML = `<div class="kl-center"><h2>${heard ? 'Catch the word you hear!' : `Catch: ${yo(x.yo)}`}</h2><div class="kl-row">${hear(x.yo, 1)}<span class="kl-soft">${i + 1} of ${rounds.length}</span></div></div><div class="sky${calm ? ' still' : ''}">${show.map((o, j) => `<button class="balloon b${j}" type="button" aria-label="${esc(o.en)}"><span>${pic(o.pic)}</span><small>${esc(o.en)}</small></button>`).join('')}</div>`;
    wait(300).then(() => { if (!off() && $('.sky', stage)) V.play(x.yo); });
    await new Promise(ok => $$('.balloon', stage).forEach((b, j) => { b.onclick = async () => {
      if (show[j] === x) { b.classList.add('pop'); $$('.balloon', stage).forEach(o => { o.disabled = true; }); V.stop(); V.effect('yes'); score += first; await wait(300); await V.play(x.yo); ok(); } else { first = false; b.classList.add('gone'); b.disabled = true; V.effect('no'); }
    }; }));
    if (off()) return null;
  }
  return score / rounds.length;
};
/* Only the drum: which word has this tune? */
const drumGame = set => async (stage, off) => {
  stage.innerHTML = `<div class="kl-panel kl-center"><h2>Same letters, different tune!</h2><p>Listen to the drum. It goes high, middle or low.</p><div class="tuneset">${set.map(x => `<div><p class="yo sm">${yo(x.yo)}</p>${tune(x.yo)}<p>${esc(x.en)}</p><div class="kl-row"><button class="hear" type="button" data-drum="${esc(x.yo)}" aria-label="Hear the drum">🥁</button>${V.has(x.yo) ? hear(x.yo) : ''}</div></div>`).join('')}</div></div><div class="kl-row kl-mid"><button class="kl-btn" type="button" data-go>I’m ready to guess</button></div>`;
  $$('[data-drum]', stage).forEach(b => { b.onclick = () => V.drum(b.dataset.drum); });
  await tapped(stage, '[data-go]'); let score = 0;
  for (const x of mix([...set, ...set]).slice(0, 4)) {
    if (off()) return null; V.stop();
    stage.innerHTML = '<div></div>';
    const q = ask({ top: `<h2>Which word did the drum say?</h2><div class="kl-row"><button class="hear big" type="button" data-drum aria-label="Hear the drum">🥁</button></div>`, options: set.map(o => ({ html: `${yo(o.yo)} ${tune(o.yo)}<small>${esc(o.en)}</small>`, ok: o === x })) })(stage, off);
    $('[data-drum]', stage).onclick = () => V.drum(x.yo); wait(400).then(() => { if (!off()) V.drum(x.yo); });
    score += await q;
  }
  return score / 4;
};
const note = (title, text, button = 'Let’s go') => async stage => { stage.innerHTML = `<div class="kl-panel tint kl-center">${IJAPA}<h2>${title}</h2><p>${text}</p></div><div class="kl-row kl-mid"><button class="kl-btn" type="button" data-go>${button}</button></div>`; await tapped(stage, '[data-go]'); return null; };

/* ---------- the steps of a unit ---------- */
const meet = list => async (stage, off) => {
  let i = 0;
  await new Promise(ok => { const show = () => {
    const x = list[i];
    stage.innerHTML = `<div class="kl-panel kl-center"><div class="pic">${pic(x.pic)}</div><p class="yo">${yo(x.yo)}</p>${tune(x.yo)}<p class="means">${esc(x.en)}</p><div class="kl-row">${hear(x.yo, 1)}${slowly(x.yo)}</div><p class="kl-soft">Say it after the voice.</p></div><div class="kl-foot">${i ? '<button class="kl-btn-2" type="button" data-b>← Back</button>' : ''}<button class="kl-btn" type="button" data-n>Next →</button></div>`;
    wait(300).then(() => { if (!off() && list[i] === x) V.play(x.yo); });
    if (i) $('[data-b]', stage).onclick = () => { i--; show(); };
    $('[data-n]', stage).onclick = () => { if (++i < list.length) show(); else ok(); };
  }; show(); });
  return null;
};
const PLAN = {
  words: u => [meet(u.words), balloons(u.words)],
  say: u => { const l = u.lines.filter(x => !x.yo.includes('…')), half = Math.ceil(l.length / 2);
    return [l.slice(0, half), l.slice(half)].flatMap(part => [...part.map(learn), ...mix(part).slice(0, 3).map(x => means(x, u.lines))]).concat(u.tip ? [note('Ìjàpá’s tip', esc(u.tip), 'Got it')] : []); },
  swap: u => [...u.swaps.flatMap(s => [
    async (stage, off) => { const x = s.all[0];
      stage.innerHTML = `<div class="kl-panel kl-center"><p class="kl-soft">One sentence, many things to say</p><p class="yo">${s.yo.split('_').map(esc).join('<mark></mark>')}</p><p class="means"></p><div class="chips">${s.all.map((a, i) => `<button class="kl-btn-2" type="button" data-i="${i}">${esc(a.b)}</button>`).join('')}</div><p class="kl-soft">Tap each one, listen, and say it.</p></div><div class="kl-row kl-mid"><button class="kl-btn" type="button" data-go disabled>Now you say them</button></div>`;
      const seen = new Set(), set = i => { const a = s.all[i]; $('mark', stage).textContent = a.a; $('.means', stage).textContent = a.en; $$('[data-i]', stage).forEach(b => b.classList.toggle('on', +b.dataset.i === i)); seen.add(i); $('[data-go]', stage).disabled = seen.size < s.all.length; V.play(a.yo); };
      $('mark', stage).textContent = x.a; $('.means', stage).textContent = x.en;
      $$('[data-i]', stage).forEach(b => { b.onclick = () => set(+b.dataset.i); });
      await tapped(stage, '[data-go]'); s.all.forEach(learned); return null; },
    ...mix(s.all).slice(0, 3).map(x => recall(x)),
  ]), ...mix([...u.lines, ...u.swaps.flatMap(s => s.all)].filter(x => x.yo.split(' ').length > 2 && x.yo.split(' ').length < 9 && !/[…“]/.test(x.yo))).slice(0, 3).map(build), ...(u.tune ? [drumGame(u.tune)] : [])],
  gym: u => { const f = C.FORMS[u.form], six = u.gym.slice(0, 6), more = mix(u.gym.slice(6)), near = x => C.near(x).filter(o => o.en !== x.en);
    return [...(u.fresh ? [note(`New: ${f[1]} ${f[0]}`, esc(f[2]))] : []), async (stage, off) => {
      stage.innerHTML = `<div class="kl-panel kl-center"><p class="kl-soft">${f[1]} ${esc(f[0])} · Who is it? Tap each one, listen, and say it.</p><p class="yo"></p><p class="means"></p><div class="who">${six.map((x, i) => `<button type="button" data-i="${i}" aria-label="${esc(C.WHO[x.who].en)}">${C.WHO[x.who].pic}<small>${esc(C.WHO[x.who].en.replace(/ \(.*/, x.who === 4 ? ' all' : ''))}</small></button>`).join('')}</div></div><div class="kl-row kl-mid"><button class="kl-btn" type="button" data-go disabled>I said them all</button></div>`;
      const seen = new Set(), set = i => { $('.yo', stage).innerHTML = yo(six[i].yo); $('.means', stage).textContent = six[i].en; $$('[data-i]', stage).forEach(b => b.classList.toggle('on', +b.dataset.i === i)); seen.add(i); $('[data-go]', stage).disabled = seen.size < six.length; V.play(six[i].yo); };
      $$('[data-i]', stage).forEach(b => { b.onclick = () => set(+b.dataset.i); }); wait(300).then(() => { if (!off() && !seen.size) set(0); });
      await tapped(stage, '[data-go]'); return null; },
    ...mix(six).slice(0, 2).map(x => means(x, near(x))), ...more.slice(0, 3).map(x => means(x, near(x))),
    ...[...mix(six).slice(0, 1), ...more.slice(3, 6)].map(x => build({ ...x, extra: mix([...new Set(near(x).flatMap(o => o.yo.replace(/[.?]$/, '').split(' ')))].filter(w => !x.yo.replace(/[.?]$/, '').split(' ').includes(w))).slice(0, 2) })),
    ...mix(u.gym).slice(0, 4).map(x => recall(x))]; },
  basket: u => [meet(u.basket), ...(u.basket.length > 2 ? [balloons(u.basket)] : u.basket.map(x => means(x, [...u.basket, ...u.words])))],
  story: u => [async (stage, off) => {
    const s = u.story;
    stage.innerHTML = `<div class="kl-center"><h2>${yo(s.yo)}</h2><p class="kl-soft">${esc(s.en)}</p><div class="kl-row"><button class="kl-btn" type="button" data-all>▶ Tell me the story</button><button class="kl-btn-2" type="button" data-en aria-pressed="false">Show English</button></div></div><ol class="tale">${s.lines.map(l => `<li><button type="button">${yo(l.yo)}<small>${esc(l.en)}</small></button></li>`).join('')}</ol><div class="kl-row kl-mid"><button class="kl-btn" type="button" data-go>Ask me about it</button></div>`;
    const rows = $$('.tale li', stage); let turn = 0;
    const one = async i => { rows.forEach((r, k) => r.classList.toggle('on', k === i)); return V.play(s.lines[i].yo); };
    rows.forEach((r, i) => { $('button', r).onclick = () => { turn++; one(i); }; });
    $('[data-all]', stage).onclick = async () => { const t = ++turn; for (let i = 0; i < rows.length; i++) { await one(i); if (t !== turn || off() || !rows[0].isConnected) return; rows[i + 1]?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); await wait(350); } };
    $('[data-en]', stage).onclick = e => { const on = $('.tale', stage).classList.toggle('en'); e.target.textContent = on ? 'Hide English' : 'Show English'; e.target.setAttribute('aria-pressed', on); };
    await tapped(stage, '[data-go]'); turn++; V.stop(); return null;
  }, ...u.story.asks.map(a => ask({ top: `<h2>${esc(a.q)}</h2>`, cls: 'one', options: mix([{ html: esc(a.right), ok: 1 }, ...a.wrong.map(w => ({ html: esc(w) }))]) })),
  ...mix(u.story.lines.filter(x => x.yo.length < 90)).slice(0, 3).map(x => means(x, u.story.lines))],
  talk: u => [chat(u, false), note('Now without help', 'The same conversation again. This time there are no answers to choose. You will see what to say in English. Say it in Yoruba!', 'I’m ready'), chat(u, true)],
  culture: u => { const c = u.culture; return [async stage => {
    stage.innerHTML = `<div class="kl-panel"><div class="kl-center"><div class="pic">${c.pic}</div><h2>${esc(c.title)}</h2></div><ul class="facts">${c.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${u.level < 3 ? '<p class="kl-soft kl-center">Read this page together with a grown-up.</p>' : ''}</div>${c.say.map(x => `<div class="saycard">${hear(x.yo)}<p><b class="yo sm">${yo(x.yo)}</b><br>${esc(x.en)}</p></div>`).join('')}<div class="kl-row kl-mid"><button class="kl-btn" type="button" data-go>Next →</button></div>`;
    await tapped(stage, '[data-go]'); V.stop(); return null;
  }, ...c.say.slice(0, 1).map(x => learn(x)), ask({ top: `<h2>${esc(c.ask.q)}</h2>`, cls: 'one', options: mix([{ html: esc(c.ask.right), ok: 1 }, ...c.ask.wrong.map(w => ({ html: esc(w) }))]) }),
  note('Do it together', esc(c.together), 'Stamp my passport!')]; },
  turn: u => [...u.asks.map(q => async (stage, off) => {
    stage.innerHTML = `<div class="kl-panel kl-center"><p class="kl-soft">Answer about you. There is no wrong answer.</p><p class="yo">${yo(q.yo)}</p><p class="means">${esc(q.en)}</p><div class="kl-row">${hear(q.yo, 1)}${slowly(q.yo)}</div><details><summary>Help me start</summary><p class="yo sm">${yo(q.start)}</p><p>${esc(q.startEn)}</p></details></div><div class="say"></div>`;
    wait(350).then(() => { if (!off()) V.play(q.yo); });
    await speaking($('.say', stage), '', { free: 1 }); return null; }),
  ...mix([...u.lines, ...u.talk.turns.filter(t => t.me)].filter(x => !x.yo.includes('…'))).slice(0, 5).map(x => recall(x, { note: 'Can you say this without help?' })),
  note(`Mission at home`, `${esc(u.mission)}<br><br><b>Now you can say:</b> ${esc(u.can)}`, 'I will do it!')],
};
/* A conversation. First the child chooses the reply; the second time they say it from the English. */
const chat = (u, alone) => async (stage, off) => {
  const t = u.talk; let right = 0, mine = 0;
  stage.innerHTML = `<div class="kl-center"><div class="pic sm">${t.pic}</div><h2>${esc(t.place)}</h2></div><div class="chat"></div><div class="reply"></div>`;
  const log = $('.chat', stage), box = $('.reply', stage);
  const bubble = (x, who) => { const d = document.createElement('div'); d.className = `bub ${who ? '' : 'me'}`; d.innerHTML = `${who ? `<span class="face" title="${esc(C.PEOPLE[who][0])}">${C.PEOPLE[who][1]}</span>` : ''}<div>${who ? `<small>${esc(C.PEOPLE[who][0])}</small>` : ''}${x.pic ? `<span class="pic sm">${pic(x.pic)}</span>` : ''}<p class="yo sm">${yo(x.yo)}</p><p class="tr" ${who ? 'hidden' : ''}>${esc(x.en)}</p><span class="tools">${hear(x.yo)}${slowly(x.yo)}${who ? '<button class="hear" type="button" data-tr aria-label="What does it mean?">?</button>' : ''}</span></div>`;
    log.append(d); const b = $('[data-tr]', d); if (b) b.onclick = () => { $('.tr', d).hidden = !$('.tr', d).hidden; }; d.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); };
  for (const x of t.turns) {
    if (off()) return null;
    if (!x.me) { bubble(x, x.who); await V.play(x.yo); await wait(400); continue; }
    mine++;
    if (!alone) {
      let first = true; const opts = mix([{ ...x, ok: 1 }, x.wrong]);
      box.innerHTML = `<p class="kl-soft">What do you say?</p>${opts.map((o, i) => `<div class="choice">${hear(o.yo)}<button class="kl-opt" type="button" data-i="${i}">${yo(o.yo)}<small>${esc(o.en)}</small></button></div>`).join('')}`;
      box.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' });
      await new Promise(ok => $$('.kl-opt', box).forEach(b => { b.onclick = () => { if (opts[b.dataset.i].ok) { V.effect('yes'); right += first; ok(); } else { first = false; b.disabled = true; b.classList.add('wrong'); V.effect('no'); } }; }));
      if (off()) return null; box.innerHTML = ''; bubble(x); await V.play(x.yo); learned(x);
    } else {
      box.innerHTML = `<div class="kl-panel tint"><p class="kl-soft">Your turn. Say:</p><h3>${esc(x.en)} ${english(x.en)}</h3><div class="say"></div><details><summary>I need help</summary><p class="yo sm">${yo(x.yo)}</p>${hear(x.yo)}</details></div>`;
      box.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' });
      tell(x.en); const help = $('details', box); await speaking($('.say', box), x.yo, { free: 1 }); if (off()) return null;
      const good = !help.open; right += good; rate(x, good); box.innerHTML = ''; bubble(x); await V.play(x.yo);
    }
    await wait(300);
  }
  box.innerHTML = '<div class="kl-row kl-mid"><button class="kl-btn" type="button" data-go>Next →</button></div>'; await tapped(box, '[data-go]');
  return right / mine;
};

async function step(u, s) {
  little = u.level < 3; document.body.classList.add('busy');
  const r = await run(`${u.en.replace(/[!.]$/, '')} · ${STEPS[s][1]}`, `#u/${u.id}`, PLAN[s](u)); closeMic(); if (!r) return;
  const key = `${u.id}.${s}`, fresh = !P.done[key]; P.done[key] = Math.max(P.done[key] || 0, r.stars);
  finish({ stars: r.stars, earn: r.stars * 3 + (fresh ? 5 : 0), stamp: s === 'culture' && fresh ? u : null, unit: u });
}
function finish({ stars, earn, stamp, unit }) {
  const t = today(); if (!P.days.includes(t)) P.days = [...P.days, t].slice(-400);
  P.shells += earn; save(); ++live;
  const praise = stars === 3 ? C.PRAISE[1] : stars === 2 ? C.PRAISE[0] : C.PRAISE[3], n = unit && nextStep(unit), level = unit && C.levels[unit.level - 1];
  const whole = unit && !n && level.units.every(unitDone);
  app.innerHTML = `<div class="kl-page kl-narrow kl-center done">${stamp ? `<div class="stamp new"><span>${stamp.culture.pic}</span><b>${esc(stamp.culture.title)}</b></div>` : IJAPA}<p class="stars" role="img" aria-label="${stars} of 3 stars">${'★'.repeat(stars)}<span>${'★'.repeat(3 - stars)}</span></p><p class="yo">${yo(praise[0])}</p><p class="means">${esc(praise[1])}</p><p class="earn">+${earn} 🐚</p>
  ${whole ? `<div class="kl-panel tint"><h2>You finished ${esc(level.city.name)}!</h2><p>${esc(level.goal)}</p></div>` : ''}
  <div class="kl-row">${unit ? n ? `<a class="kl-btn" href="#u/${unit.id}/${n}">${STEPS[n][0]} ${STEPS[n][1]} →</a>` : `<a class="kl-btn" href="#">Back to the journey</a>` : '<a class="kl-btn" href="#">Back to the journey</a>'}${unit && n ? `<a class="kl-btn-2" href="#u/${unit.id}">Stop for now</a>` : ''}</div></div>`;
  V.effect('win'); party(whole ? 34 : 14); const mine = live; wait(700).then(() => { if (!gone(mine)) V.play(praise[0]); });
}

/* ---------- the screens ---------- */
function streak() { const d = new Set(P.days); let n = 0, t = today(); if (!d.has(t)) t--; while (d.has(t)) { n++; t--; } return n; }
function journey() {
  const now = nextUnit(), d = due().length, started = P.days.length;
  const voiced = V.count() > 0;
  app.innerHTML = `<section class="kl-hero hero"><div class="herotext"><h1><span lang="yo">${started ? 'Ẹ kú àbọ̀!' : 'Káàbọ̀!'}</span></h1><p>${started ? 'Welcome back. Ìjàpá is ready to walk on with you.' : 'Travel across Yorubaland with Ìjàpá the tortoise. Talk with people on the way, and collect a stamp at every culture stop.'}</p>
  ${now ? `<a class="kl-btn" href="#u/${now.id}/${nextStep(now)}">${started ? 'Carry on' : 'Start'}: ${now.pic} ${esc(now.en)}</a>` : '<p><b>You finished the whole journey. O káre!</b></p>'}
  <div class="kl-stats"><span><b>${P.shells}</b>🐚 shells</span><span><b>${stamps().length}</b>of ${stops(C.units).length} stamps</span>${streak() > 1 ? `<span><b>${streak()}</b>days in a row</span>` : ''}</div></div>${IJAPA}</section>
  <div class="kl-page">${voiced ? '' : '<div class="kl-panel tint"><b>For grown-ups:</b> there is no Yoruba voice yet, so children hear a drum that plays the tune of each line. <a href="#voices">Record the lines in your own voice</a>.</div>'}
  <ul class="kl-cards"><li><a class="kl-card" href="#practice"><span class="kl-num">🔁</span><span><strong>Today’s practice</strong><small>${d ? `${d} sentence${d > 1 ? 's' : ''} to say again today` : 'Nothing to repeat today'}</small></span></a></li><li><a class="kl-card" href="#passport"><span class="kl-num">🛂</span><span><strong>My passport</strong><small>${stamps().length} culture stamps</small></span></a></li><li><a class="kl-card" href="#voices"><span class="kl-num">🎙️</span><span><strong>For grown-ups</strong><small>How to help, and record your own voice</small></span></a></li></ul>
  ${C.levels.map(l => { const n = l.units.filter(unitDone).length; return `<section class="city" id="city-${l.n}"><header><span class="citypic" aria-hidden="true">${l.city.pic}</span><div><p class="kl-soft">Level ${l.n} · ${esc(l.age)} · ${n} of ${l.units.length} done</p><h2>${yo(l.city.name)}: ${esc(l.en)}</h2><p>${esc(l.goal)}</p><p class="kl-soft">${esc(l.city.about)}</p></div></header><ol class="road">${l.units.map(u => { const k = stepsOf(u), c = k.filter(s => isDone(u, s)).length; return `<li class="${c === k.length ? 'full' : ''}${u === now ? ' here' : ''}"><a href="#u/${u.id}"><span class="stop">${c === k.length ? '✓' : u.pic}</span><strong>${esc(u.en)}</strong><small lang="yo">${esc(u.yo)}</small><i class="dots" aria-label="${c} of ${k.length} done">${k.map((_, i) => `<b class="${i < c ? 'on' : ''}"></b>`).join('')}</i></a></li>`; }).join('')}</ol></section>`; }).join('')}</div>`;
  document.title = 'Speak Yoruba';
}
function unit(u) {
  const n = nextStep(u);
  app.innerHTML = `<div class="kl-page kl-narrow"><div class="kl-crumb"><a href="#">← The journey</a><span>Level ${u.level}</span></div><div class="kl-center"><div class="pic">${u.pic}</div><h1>${esc(u.en)}</h1><p class="yo sm">${yo(u.yo)}</p><p>${esc(u.can)}</p></div><ol class="steps">${stepsOf(u).map(s => { const r = P.done[`${u.id}.${s}`] || 0; return `<li><a class="kl-card${r ? ' done' : ''}${s === n ? ' next' : ''}" href="#u/${u.id}/${s}"><span class="kl-num">${STEPS[s][0]}</span><span><strong>${STEPS[s][1]}</strong><small>${s === 'culture' ? esc(u.culture.title) : s === 'talk' ? esc(u.talk.place) : s === 'story' ? esc(u.story.en) : STEPS[s][2]}</small></span>${r ? `<span class="stars" role="img" aria-label="${r} of 3 stars">${'★'.repeat(r)}</span>` : s === n ? '<span class="go">Next</span>' : ''}</a></li>`; }).join('')}</ol></div>`;
  document.title = `${u.en} · Speak Yoruba`;
}
async function practice() {
  little = !nextUnit() ? false : nextUnit().level < 3;
  const list = due().slice(0, 12);
  if (!list.length) { app.innerHTML = `<div class="kl-page kl-narrow kl-center"><div class="kl-crumb"><a href="#">← The journey</a></div>${IJAPA}<h2>Nothing to repeat today</h2><p>${Object.keys(P.box).length ? 'You know your sentences well. They will come back another day.' : 'Sentences you learn come back here, just before you would forget them.'}</p><div class="kl-row"><a class="kl-btn" href="#">Carry on the journey</a></div></div>`; return; }
  const pool = [...all.values()];
  const r = await run('Today’s practice', '#', list.map((x, i) => i % 3 === 0 ? async (s, off) => { const got = await means(x, pool)(s, off); if (!off()) { rate(x, got); save(); } return got; } : async (s, off) => { const got = await recall(x)(s, off); save(); return got; }));
  closeMic(); if (r) finish({ stars: r.stars, earn: list.length });
}
function passport() {
  app.innerHTML = `<div class="kl-page"><div class="kl-crumb"><a href="#">← The journey</a></div><h1>My passport</h1><p class="kl-soft">One stamp for every culture stop. Tap a stamp to visit again.</p>${C.levels.map(l => `<section class="kl-part"><h2>${l.city.pic} ${yo(l.city.name)}</h2><ul class="stamps">${stops(l.units).map(u => `<li><a class="stamp${isDone(u, 'culture') ? '' : ' empty'}" href="#u/${u.id}/culture"><span>${isDone(u, 'culture') ? u.culture.pic : '?'}</span><b>${esc(u.culture.title)}</b></a></li>`).join('')}</ul></section>`).join('')}</div>`;
}
/* ---------- for grown-ups: how to help, and their own voice ---------- */
function voices(id) {
  const u = C.byId[id];
  if (!u) {
    app.innerHTML = `<div class="kl-page kl-narrow"><div class="kl-crumb"><a href="#">← The journey</a></div><h1>For grown-ups</h1>
    <div class="kl-panel"><h2>How to help</h2><ul class="facts"><li>Two steps and today’s practice are enough for a day: about 15 to 20 minutes. A unit takes one to two weeks, so all ${C.units.length} units take about three to five years. A child who starts at five can finish before ten.</li><li>Ages are a guide. An older beginner starts at level 1 too, and simply goes faster.</li><li>The course gives a child something to say. Speaking clearly comes from using it with people, so do the mission at home, and answer in Yoruba when your child speaks Yoruba to you.</li><li>When a tone is wrong, don’t stop them. Just say the sentence back correctly.</li><li>The course can’t judge pronunciation. It shows the child’s tune beside the teacher’s, and your ear is the best check.</li></ul></div>
    <div class="kl-panel tint"><h2>Yoruba at home, every day</h2><p>This matters as much as the lessons. Choose one time of day, and speak only Yoruba then. Start with the first lines below, and add a time of day when it feels easy.</p><a class="kl-btn" href="#home">Open the home plan</a></div>
    <div class="kl-panel"><h2>Your voice</h2><p>${V.count() ? 'The voice in the course is made by a computer. Yoruba depends on tone, and it can get some tones wrong. Listen to a unit before your child does it, and record any line that sounds wrong. Lines marked “check this one” didn’t match their accents well when the tune was measured.' : 'There is no recorded voice yet. Record a unit, and your child will hear you in every game and conversation.'} Your recordings stay on this device and are part of the backup under “For parents” on the home page.</p><ul class="kl-cards">${C.units.map(x => { const s = lines(x), m = s.filter(l => V.isOwn(l.yo)).length; return `<li><a class="kl-card" href="#voices/${x.id}"><span class="kl-num">${x.pic}</span><span><strong>${esc(x.en)}</strong><small>Level ${x.level} · ${m ? `${m} of ${s.length} in your voice` : `${s.length} lines${s.some(l => V.doubt(l.yo)) ? `, ${s.filter(l => V.doubt(l.yo)).length} to check` : ''}`}</small></span></a></li>`; }).join('')}</ul></div></div>`;
    return;
  }
  app.innerHTML = `<div class="kl-page kl-narrow"><div class="kl-crumb"><a href="#voices">← All units</a></div><h1>${esc(u.en)}</h1><p class="kl-soft">Tap 🎤, say the line, tap again to finish. Your recording replaces the voice straight away.</p><p class="kl-panel tint" id="micnote" hidden>The microphone is not available. Allow it for this site in your browser’s settings, then open this page again.</p><ul class="rows">${lines(u).map((l, i) => `<li data-i="${i}"></li>`).join('')}</ul></div>`;
  lines(u).forEach((l, i) => { const li = $(`[data-i="${i}"]`);
    const draw = () => { li.innerHTML = `${hear(l.yo)}<p><b class="yo sm">${yo(l.yo)}</b><br><small>${esc(l.en)}${V.isOwn(l.yo) ? ' · <b class="ok">your voice</b>' : V.doubt(l.yo) ? ' · <b class="doubt">check this one</b>' : ''}</small></p><button class="hear rec" type="button" aria-label="Record this line">🎤<span class="lbl" hidden></span></button>${V.isOwn(l.yo) ? '<button class="hear" type="button" data-del aria-label="Remove your recording">✕</button>' : ''}`;
      const b = $('.rec', li), go = async () => { try { const clip = await record(b); await V.keep(l.yo, clip); draw(); V.play(l.yo); } catch { $('#micnote').hidden = false; draw(); } }; b.onclick = go;
      const x = $('[data-del]', li); if (x) x.onclick = async () => { await V.forget(l.yo); draw(); }; };
    draw(); });
}
/* The home plan: what to say at each time of day. home.js has the lines. */
function home() {
  app.innerHTML = `<div class="kl-page kl-narrow"><div class="kl-crumb"><a href="#voices">← For grown-ups</a></div><h1>Yoruba at home</h1><ul class="facts"><li>Twenty minutes of Yoruba a day with you does what no app can: real talk.</li><li>Speak Yoruba even when the answer comes in English. Then say the answer in Yoruba, and carry on.</li><li>Praise every try. Never laugh at a mistake, and ask relatives to do the same.</li><li>Call a grandparent, aunt or uncle each week, and let the child start the call.</li></ul>
  ${C.home.map(t => `<section class="kl-part"><h2>${t.pic} ${esc(t.title)}</h2><p class="kl-soft">${esc(t.when)}</p>${t.lines.map(l => `<div class="saycard">${hear(l.yo)}<p><small>${l.child ? 'Your child' : 'You'}</small><br><b class="yo sm">${yo(l.yo)}</b><br>${esc(l.en)}</p></div>`).join('')}</section>`).join('')}</div>`;
  document.title = 'Yoruba at home';
}
const lines = u => { const seen = new Set(); return C.said(u).filter(x => { const k = V.key(x.yo); return !seen.has(k) && seen.add(k); }); };

/* ---------- addresses ---------- */
function route() {
  document.body.classList.remove('busy'); ++live; V.stop(); closeMic(); scrollTo(0, 0);
  const [a, b, c] = location.hash.replace(/^#\/?/, '').split('/'), u = C.byId[b];
  if (a === 'u' && u && STEPS[c] && stepsOf(u).includes(c)) return step(u, c);
  if (a === 'u' && u) return unit(u);
  if (a === 'practice') return practice();
  if (a === 'passport') return passport();
  if (a === 'voices') return voices(b);
  if (a === 'home') return home();
  journey();
}
V.ready.then(() => { addEventListener('hashchange', route); route(); });
addEventListener('pagehide', closeMic);
})();
