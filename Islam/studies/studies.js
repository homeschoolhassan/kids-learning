/* Islamic Studies: turns lessons.js and sources.js into a course for a child who may not read yet.
   A lesson is Learn (one card at a time), Play (one activity) and Check (its questions). Each part has a quiz with
   three levels. Everything on the screen can be read aloud by Voice, and the verses are recited by Sheikh Husary.
   Saved in islamic-studies-v1: { read: true, lessons: { id: { stars, play } }, quiz: { part: { 1: best % } } }     */
(() => {
const { $, esc, rand, shuffle, load, save, cheer, onLeave } = Kit;
const { verses: VERSES, hadith: HADITH, duas: DUAS } = SOURCES;
const app = $('app');
const KEY = 'islamic-studies-v1', me = load(KEY, { read: true, lessons: {}, quiz: {} });
const keep = () => save(KEY, me);

/* ---------- the lessons ---------- */
const cut = (line, by = '|') => line.split(by).map(x => x.trim());
const PARTS = [];
for (const line of LESSONS.split('\n')) {
  const part = PARTS[PARTS.length - 1], lesson = part && part.lessons[part.lessons.length - 1];
  const [mark] = line.split(' ', 1), rest = cut(line.slice(mark.length));
  if (mark === '#') PARTS.push({ id: rest[0], name: rest[1], pic: rest[2], about: rest[3], lessons: [] });
  else if (mark === '==') part.lessons.push({ id: rest[0], name: rest[1], pic: rest[2], about: rest[3], cards: [], asks: [], part });
  else if (mark === '-') lesson.cards.push({ pic: rest[0], text: rest[1] });
  else if (mark === 'v') lesson.cards.push({ verses: cut(rest[0], ','), text: rest[1] });
  else if (mark === 'h') lesson.cards.push({ hadith: rest[0], text: rest[1] });
  else if (mark === 'd') lesson.cards.push(DUAS[rest[0]] ? { dua: rest[0], text: rest[1] } : { verses: cut(rest[0], ','), text: rest[1], dua: true });
  else if (mark === '!') lesson.play = { kind: rest[0], ask: rest[1], rows: rest.slice(2) };
  else if (/^[123]$/.test(mark)) lesson.asks.push({ level: +mark, ask: rest[0], opts: rest.slice(1), lesson });
  else if (mark === '@') lesson.home = rest[0];
  else if (mark === '~') lesson.from = rest.join(' | ');
}
const ALL = PARTS.flatMap(p => p.lessons);
const done = l => !!me.lessons[l.id]?.stars;
const stars = n => `<span class="is-stars" aria-label="${n} of 3 stars">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
const at = l => `${l.part.id}/${l.id}`;

/* ---------- pictures ----------
   An item is a picture and words, such as "🌙 Ramadan". The prayer positions are drawn, without a face. */
const POSE = (() => {
  const skin = '#c98e62', robe = '#2f8a4a', shade = '#216b38', cap = '#f3ead2';
  const mat = '<path d="M14 142h172l10 14H4z" fill="#b03468"/><path d="M22 145h156l4 7H18z" fill="none" stroke="#ffd24a" stroke-width="2"/>';
  const head = (x, y, turn = 0) => `<g transform="rotate(${turn} ${x} ${y})"><circle cx="${x}" cy="${y}" r="15" fill="${skin}"/><path d="M${x - 16} ${y - 3}a16 16 0 0 1 32 0z" fill="${cap}"/></g>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${skin}"/>`;
  const wrap = d => `<svg viewBox="0 0 200 160" aria-hidden="true">${mat}${d}</svg>`;
  const body = `<path d="M84 54q16-9 32 0l9 86H75z" fill="${robe}"/><path d="M107 50q6 1 9 4l9 86h-16z" fill="${shade}"/><path d="M82 140h14v6H80zM104 140h14l2 6h-16z" fill="${skin}"/>`;
  return {
    /* The robe covers the hands, because where they rest differs between the schools. */
    stand: wrap(body + head(100, 32)),
    takbir: wrap(`<path d="M86 60 66 66 70 40M114 60l20 6-4-26" fill="none" stroke="${robe}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>${hand(70, 32)}${hand(130, 32)}${body}${head(100, 32)}`),
    bow: wrap(`<path d="M116 62h22l4 78h-28z" fill="${shade}"/><path d="M60 56q4-9 14-9h54q14 0 14 14v14H66q-8-8-6-19z" fill="${robe}"/><path d="m76 70 38 30" stroke="${robe}" stroke-width="12" stroke-linecap="round"/>${hand(118, 102)}<path d="M112 140h14v6h-18zM128 140h14v6h-16z" fill="${skin}"/>${head(46, 62, -90)}`),
    sujud: wrap(`<path d="M72 118q6-34 44-42 34-4 42 28l4 36h-34l-8-26-32 14z" fill="${robe}"/><path d="M128 140l-6-20q22-16 36-14l4 34z" fill="${shade}"/><path d="M160 134h16l4 8h-22z" fill="${skin}"/><path d="m84 112-22 24" stroke="${robe}" stroke-width="11" stroke-linecap="round"/><ellipse cx="54" cy="139" rx="10" ry="4" fill="${skin}"/>${head(78, 127, -115)}`),
    sit: wrap(`<path d="M84 60q16-9 32 0l8 48 28 12q12 8 4 22H78z" fill="${robe}"/><path d="M116 60l8 48 28 12q12 8 4 22h-46l-6-32z" fill="${shade}"/><path d="m96 74 12 34 26 8" fill="none" stroke="${robe}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>${hand(140, 117)}<path d="M66 134h20v8H62z" fill="${skin}"/>${head(100, 38)}`),
  };
})();
const picture = p => p.startsWith('pose:') ? POSE[p.slice(5)] : esc(p);
function item(text) {
  const [first, ...rest] = text.split(' ');
  return rest.length && (first.startsWith('pose:') || !/[\p{L}\d]/u.test(first.replace(/[\d#*]\uFE0F?\u20E3/gu, ''))) ? { pic: first, text: rest.join(' ') } : { pic: '', text };
}
const inside = x => `${x.pic ? `<em aria-hidden="true">${picture(x.pic)}</em>` : ''}<span>${esc(x.text)}</span>`;
const tile = (x, more = '') => `<button type="button" class="is-tile${x.pic ? '' : ' plain'}" ${more}>${inside(x)}</button>`;

/* ---------- reading aloud ---------- */
const spoken = t => t.replace(/ ﷺ(?=[.!?:,]|$)/g, ', peace be upon him').replace(/ ﷺ/g, ', peace be upon him,').replace(/([^.!?:…])$/, '$1.');
const cap = t => t[0].toUpperCase() + t.slice(1);
const line = (text, el) => ({ text: spoken(cap(text)), onstart: el && (() => el.classList.add('heard')), onend: el && (() => el.classList.remove('heard')) });
const read = (...lines) => { quiet(); Voice.say(lines.flat().filter(Boolean)); };
const auto = (...lines) => me.read && window.Voice && read(...lines);
const button = '<button type="button" class="is-read" id="is-read"></button>';
function reader(again) {
  const b = $('is-read');
  if (!b) return;
  const label = () => { b.textContent = me.read ? '🔊 Reading aloud' : '🔇 Read to me'; b.setAttribute('aria-pressed', me.read); };
  b.onclick = () => { me.read = !me.read; keep(); label(); if (me.read) again(); else quiet(); };
  label();
}

/* Sheikh Husary's recitation of whole surahs, with the time of each verse. */
const husary = new Audio();
let turn = 0;
function quiet() {
  turn++;
  husary.pause();
  document.querySelectorAll('.is-ar .on').forEach(x => x.classList.remove('on'));
  document.querySelectorAll('.heard').forEach(x => x.classList.remove('heard'));
  window.Voice?.stop();
}
addEventListener('pagehide', quiet);
async function recite(keys, say) {
  quiet();
  const mine = turn;
  try {
    for (const k of keys) {
      const v = VERSES[k], mark = app.querySelector(`[data-verse="${k}"]`);
      if (husary.getAttribute('src') !== v.audio) husary.src = v.audio;
      if (husary.readyState < 1) {
        /* Started inside the tap, so that an iPad allows it. */
        husary.muted = true;
        husary.play().catch(() => {});
        await new Promise((ok, no) => { const t = setTimeout(no, 12000); husary.onloadedmetadata = () => { clearTimeout(t); ok(); }; husary.onerror = () => { clearTimeout(t); no(); }; });
        if (mine !== turn) return;
      }
      if (Math.abs(husary.currentTime - v.from / 1000) > .3) husary.currentTime = v.from / 1000;
      husary.muted = false;
      mark?.classList.add('on');
      await husary.play();
      await new Promise((ok, no) => {
        husary.onerror = no;
        const watch = setInterval(() => { if (mine !== turn || husary.ended || husary.currentTime >= v.to / 1000) { clearInterval(watch); ok(); } }, 40);
      });
      mark?.classList.remove('on');
      if (mine !== turn) return;
    }
    husary.pause();
  } catch (e) {
    if (mine !== turn) return;
    quiet();
    husary.removeAttribute('src');
    say('The recitation could not be played. Check the internet and try again.');
  }
}

/* ---------- the course home and a part ---------- */
const nextUp = () => ALL.find(l => !done(l));
function home() {
  const count = ALL.filter(done).length, next = nextUp() || ALL[0];
  const total = ALL.reduce((a, l) => a + (me.lessons[l.id]?.stars || 0), 0);
  app.innerHTML = `${Kit.hero({ title: 'Islamic Studies', text: 'Short picture lessons about Allah, our Prophet, prayer and good manners.', href: at(next),
    button: count === ALL.length ? 'Do the lessons again' : count ? `Next: ${esc(next.name)}` : 'Start the first lesson', stats: count ? [[count, `of ${ALL.length} lessons`], [total, 'stars']] : [], art: 'quran' })}
  <div class="kl-page"><section class="kl-part"><h2>Choose a part</h2><ul class="kl-cards">${PARTS.map(p => {
    const n = p.lessons.filter(done).length;
    return `<li><a class="kl-card" href="#${p.id}"><span class="is-pic" aria-hidden="true">${p.pic}</span><span><strong>${esc(p.name)}</strong><small>${esc(p.about)}</small>${n ? `<span class="is-mark">${n === p.lessons.length ? '✓ All' : n + ' of'} ${p.lessons.length} lessons done</span>` : ''}</span></a></li>`;
  }).join('')}</ul></section>
  <section class="kl-part"><h2>Quiz about everything</h2><p>Ten questions from all the parts.</p>${levels('all')}</section>
  <details class="kl-more"><summary>For grown-ups: where this comes from</summary>
    <p>The Quran is shown in the Uthmani script and recited by Sheikh Mahmoud Khalil al-Husary. The full translations are Saheeh International. Every hadith shows its book, number and grading, and most are from Sahih al-Bukhari and Sahih Muslim.</p>
    <p>The big, simple sentences are explanations for children, not translations. Tap “For grown-ups” on a card to see the exact words.</p>
    <p>For wudu and prayer, the lessons teach the steps that the four schools of fiqh share. Show your child the small details the way your family does them. People in the Quran and angels are never pictured.</p></details></div>`;
}
const LEVELS = [[1, '🙂', 'Easy'], [2, '🤔', 'Medium'], [3, '🧠', 'Hard']];
const levels = id => `<div class="is-levels">${LEVELS.map(([n, pic, name]) => {
  const best = me.quiz[id]?.[n];
  return `<a class="kl-card" href="#quiz/${id}/${n}"><span class="is-pic" aria-hidden="true">${pic}</span><span><strong>${name}</strong><small>${best === undefined ? 'Not tried yet' : `Best: ${best}%`}</small></span></a>`;
}).join('')}</div>`;
function partPage(p) {
  const next = p.lessons.find(l => !done(l));
  app.innerHTML = `<div class="kl-page">${Kit.crumb('Islamic Studies')}
    <h1>${p.pic} ${esc(p.name)}</h1><p class="kl-soft">${esc(p.about)}</p>
    <ol class="kl-cards">${p.lessons.map(l => `<li><a class="kl-card${l === next ? ' is-next' : ''}" href="#${at(l)}"><span class="is-pic" aria-hidden="true">${l.pic}</span><span><strong>${esc(l.name)}</strong><small>${esc(l.about)}</small>${done(l) ? stars(me.lessons[l.id].stars) : l === next ? '<span class="is-mark">Do this one next</span>' : ''}</span></a></li>`).join('')}</ol>
    <section class="kl-part"><h2>Quiz: ${esc(p.name)}</h2>${levels(p.id)}</section></div>`;
}

/* ---------- a lesson ---------- */
const STEPS = [['', '📖', 'Learn'], ['play', '🎈', 'Play'], ['check', '⭐', 'Check']];
const top = (l, step) => `${Kit.crumb(esc(l.part.name), '', l.part.id)}
  <div class="is-top"><h1>${esc(l.name)}</h1>${button}</div>
  <ol class="is-steps">${STEPS.map(([id, pic, name]) => {
    const over = id === 'check' ? done(l) : id === 'play' ? me.lessons[l.id]?.play : me.lessons[l.id];
    return `<li><a href="#${at(l)}${id && '/' + id}"${id === step ? ' aria-current="step"' : ''}${over ? ' class="done"' : ''}><span aria-hidden="true">${over && id !== step ? '✓' : pic}</span>${name}</a></li>`;
  }).join('')}</ol>`;

function cardHtml(c) {
  if (c.verses) {
    const first = c.verses[0], [surah] = first.split(':'), last = c.verses[c.verses.length - 1].split(':')[1];
    const where = c.verses.length > 1 ? `${first}-${last}` : first, quran = 'https://quran.com/' + where.replace(':', '/');
    return `<span class="is-kind">${c.dua ? '🤲 A dua from the Quran' : '📖 From the Quran'}</span>
      <p class="is-ar quran" lang="ar">${c.verses.map(k => `<span data-verse="${k}">${VERSES[k].ar}</span>`).join(' ۝ ')}</p>
      <button type="button" class="kl-btn-2" id="is-hear">▶ Hear it recited</button>
      <p class="is-text" tabindex="-1">${esc(c.text)}</p><p class="is-msg" id="is-msg" role="status" hidden></p>
      <details class="kl-more"><summary>For grown-ups</summary><p>“${c.verses.map(k => esc(VERSES[k].en)).join('. ')}.”</p><p class="is-src"><a href="${quran}" target="_blank" rel="noopener">Quran ${where}</a>${c.verses.some(k => VERSES[k].part) ? ' (part of the verse)' : ''}, Saheeh International translation</p></details>`;
  }
  if (c.hadith) {
    const h = HADITH[c.hadith];
    return `<span class="is-kind">💬 Hadith</span>${h.ar ? `<p class="is-ar" lang="ar">${h.ar}</p>` : ''}
      <p class="is-text" tabindex="-1">${esc(c.text)}</p>
      <p class="is-src"><a href="${h.url}" target="_blank" rel="noopener">${h.ref}</a>, ${h.grade}</p>
      <details class="kl-more"><summary>For grown-ups</summary><p>“${esc(h.en)}.”</p></details>`;
  }
  if (c.dua) {
    const d = DUAS[c.dua];
    return `<span class="is-kind">🤲 Dua</span><p class="is-text" tabindex="-1">${esc(c.text)}</p>
      ${d.ar.map(a => `<p class="is-ar" lang="ar">${a}</p>`).join('')}<p class="is-said">${esc(d.say.replace(/`/g, '’'))}</p><p>${esc(d.means)}</p>
      <p class="is-src"><a href="${d.url}" target="_blank" rel="noopener">${d.ref}</a>, ${d.grade}<br>Say it together with a grown-up.</p>`;
  }
  return `<div class="is-big" aria-hidden="true">${picture(c.pic)}</div><p class="is-text" tabindex="-1">${esc(c.text)}</p>`;
}
const cardLines = c => [line(c.text), typeof c.dua === 'string' && line('It means: ' + DUAS[c.dua].means)];

let place = {}; /* the card a child was on, so that Back from Play returns to it */
function learn(l) {
  let i = place.id === l.id ? place.i : 0;
  app.innerHTML = `<div class="kl-page kl-narrow">${top(l, '')}<section class="kl-panel is-card" id="is-card" aria-live="polite"></section><div class="is-dots" id="is-dots" aria-hidden="true"></div>
    <div class="kl-foot"><button type="button" class="kl-btn-2" id="is-back">‹ Back</button><button type="button" class="kl-btn" id="is-on"></button></div>
    ${l.from ? `<details class="kl-more"><summary>For grown-ups: more sources</summary><p>${esc(l.from)}</p></details>` : ''}</div>`;
  const show = first => {
    const c = l.cards[i];
    place = { id: l.id, i };
    $('is-card').innerHTML = cardHtml(c);
    $('is-dots').innerHTML = l.cards.map((x, k) => `<i${k === i ? ' class="on"' : ''}></i>`).join('');
    $('is-back').hidden = !i;
    $('is-on').textContent = i + 1 < l.cards.length ? 'Next ›' : 'Now play ›';
    const hear = $('is-hear');
    if (hear) hear.onclick = () => recite(c.verses, t => { const m = $('is-msg'); if (m) { m.hidden = false; m.textContent = t; } });
    if (!first) $('is-card').querySelector('.is-text').focus({ preventScroll: true });
    auto(cardLines(c));
  };
  $('is-back').onclick = () => { i--; show(); };
  $('is-on').onclick = () => {
    if (i + 1 < l.cards.length) { i++; show(); if ($('is-card').getBoundingClientRect().top < 0) $('is-card').scrollIntoView(); return; }
    me.lessons[l.id] ||= {}; keep();
    place = {};
    location.hash = at(l) + '/play';
  };
  reader(() => read(cardLines(l.cards[i])));
  show(true);
}

/* ---------- activities ---------- */
const shake = b => { b.classList.remove('is-shake'); void b.offsetWidth; b.classList.add('is-shake'); };
const items = (row, by = ';') => cut(row, by).filter(Boolean).map(item);
const ACT = {
  /* Tap the box each picture belongs in. */
  sort(box, p, tell, win) {
    const bins = p.rows.map(r => { const k = r.indexOf(':', r.indexOf('pose:') === 0 ? 5 : 0); return { name: r.slice(0, k).trim(), items: items(r.slice(k + 1)) }; });
    let queue = shuffle(bins.flatMap((b, n) => b.items.map(x => ({ ...x, n }))));
    box.innerHTML = `<div class="is-now" id="is-now" aria-live="polite"></div><div class="is-bins">${bins.map(b => `<div>${tile({ pic: '', text: b.name })}<ul></ul></div>`).join('')}</div>`;
    const show = () => {
      if (!queue.length) { $('is-now').innerHTML = '<div class="is-big" aria-hidden="true">🎉</div>'; return win(); }
      $('is-now').innerHTML = `<div class="is-tile">${inside(queue[0])}</div>`;
    };
    box.querySelectorAll('button').forEach((b, n) => { b.onclick = () => {
      if (!queue.length) return;
      if (queue[0].n !== n) { shake(b); return tell('Not that one. Try again!'); }
      b.nextElementSibling.insertAdjacentHTML('beforeend', `<li>${esc(queue[0].pic.startsWith('pose:') ? queue[0].text : `${queue[0].pic} ${queue[0].text}`)}</li>`);
      queue.shift(); show();
      if (queue.length) tell('Yes!', queue[0].text);
    }; });
    show();
    return () => [queue[0] && line(queue[0].text)];
  },
  /* Tap everything in the right order. */
  order(box, p, tell, win) {
    const list = items(p.rows[0], '>');
    let mixed = shuffle(list), n = 0;
    if (mixed[0] === list[0]) mixed.push(mixed.shift());
    box.innerHTML = `<ol class="is-done"></ol><div class="is-tiles">${mixed.map(x => tile(x)).join('')}</div>`;
    const tiles = [...box.querySelectorAll('button')];
    tiles.forEach((b, k) => { b.onclick = () => {
      if (mixed[k].text !== list[n].text) { shake(b); return tell(n ? 'Not yet. What comes next?' : 'Not yet. What comes first?'); }
      n++; b.hidden = true;
      box.querySelector('ol').insertAdjacentHTML('beforeend', `<li><b>${n}</b><span aria-hidden="true">${picture(mixed[k].pic)}</span>${esc(mixed[k].text)}</li>`);
      if (n === list.length) win(); else tell('Yes! What comes next?');
    }; });
    return () => tiles.filter(b => !b.hidden).map(b => line(b.querySelector('span').textContent, b));
  },
  /* Tap one on the left and its partner on the right. */
  match(box, p, tell, win) {
    const pairs = cut(p.rows[0], ';').filter(Boolean).map(x => cut(x, '=').map(item));
    const left = shuffle(pairs), right = shuffle(pairs);
    let pick = null, open = pairs.length;
    box.innerHTML = `<div class="is-pairs"><div>${left.map(x => tile(x[0])).join('')}</div><div>${right.map(x => tile(x[1])).join('')}</div></div>`;
    const [a, b] = [...box.querySelectorAll('.is-pairs > div')].map(d => [...d.children]);
    a.forEach((x, k) => { x.onclick = () => { a.forEach(y => y.classList.remove('on')); x.classList.add('on'); pick = k; tell(null, left[k][0].text); }; });
    b.forEach((y, k) => { y.onclick = () => {
      if (pick === null) return tell('First tap one on the left.');
      if (left[pick] !== right[k]) { shake(y); return tell('Not that one. Try again!'); }
      [a[pick], y].forEach(t => { t.classList.remove('on'); t.classList.add('right'); t.disabled = true; });
      pick = null;
      if (--open) tell('It is a match!'); else win();
    }; });
    return () => [...a, ...b].filter(x => !x.disabled).map(x => line(x.querySelector('span').textContent, x));
  },
  /* Tap every right one. */
  tap(box, p, tell, win) {
    const good = items(p.rows[0]), all = shuffle([...good, ...(p.rows[1] ? items(p.rows[1]) : [])]);
    let open = good.length;
    box.innerHTML = `<div class="is-tiles">${all.map(x => tile(x)).join('')}</div>`;
    const tiles = [...box.querySelectorAll('button')];
    tiles.forEach((b, k) => { b.onclick = () => {
      if (!good.includes(all[k])) { shake(b); b.classList.add('wrong'); return tell('Not that one. Try again!'); }
      b.classList.add('right'); b.disabled = true;
      if (--open) tell('Yes!', all[k].text); else win();
    }; });
    return () => tiles.filter(x => !x.disabled).map(x => line(x.querySelector('span').textContent, x));
  },
};
const HOW = { sort: 'Look at the picture. Then tap where it goes.', order: 'Tap them in the right order.', match: 'Tap one on the left. Then tap its match on the right.', tap: 'Tap all the right ones.' };
function play(l) {
  const p = l.play;
  app.innerHTML = `<div class="kl-page kl-narrow">${top(l, 'play')}<section class="kl-panel"><h2 class="is-do">${esc(p.ask)}</h2><div id="is-box"></div><p class="is-msg" id="is-msg" role="status">${HOW[p.kind]}</p></section>
    <div class="kl-foot"><a class="kl-btn-2" href="#${at(l)}">‹ Learn again</a><a class="kl-btn" id="is-on" href="#${at(l)}/check">Check what I know ›</a></div></div>`;
  const tell = (text, also) => { if (text) $('is-msg').textContent = text; auto(text && line(text), also && line(also)); };
  const win = () => {
    (me.lessons[l.id] ||= {}).play = true; keep(); cheer();
    $('is-msg').textContent = 'Well done! You did it!'; auto(line('Well done! You did it!'));
    $('is-on').focus({ preventScroll: true });
  };
  const rest = ACT[p.kind]($('is-box'), p, tell, win);
  const all = () => [line(p.ask), line(HOW[p.kind]), ...rest()];
  reader(() => read(all()));
  auto(all());
}

/* ---------- questions ---------- */
/* Turns a question into one for Kit.quiz, with picture answers that are read aloud. */
function question(q, wrongs = 2) {
  const [right, ...others] = q.opts, opts = shuffle([right, ...shuffle(others).slice(0, wrongs)]).map(item), good = item(right);
  const last = /[.!?]$/.test(good.text) ? '' : '.';
  let tiles = [];
  return {
    ask: esc(q.ask), good, lines: () => [line(q.ask), ...opts.map((x, k) => line(x.text, tiles[k]))],
    why: `The answer is: ${esc(good.text)}${last}`, review: `${esc(q.ask)} <strong>${esc(good.text)}</strong>`,
    mount(el, finish) {
      el.className = 'is-qs';
      el.innerHTML = `<div class="is-tiles">${opts.map(x => tile(x)).join('')}</div>`;
      tiles = [...el.querySelectorAll('button')];
      tiles.forEach((b, k) => { b.onclick = () => {
        tiles.forEach((t, n) => { t.disabled = true; if (opts[n].text === good.text) t.classList.add('right'); });
        const ok = opts[k].text === good.text;
        if (!ok) b.classList.add('wrong');
        finish(ok);
      }; });
      auto(this.lines());
    },
  };
}
function ask({ list, name, back, again, end }) {
  let now;
  Kit.quiz({
    el: app, name: esc(name), back, total: list.length, again,
    next: i => (now = list[i]),
    onAnswer: ok => auto(ok ? line('Yes, that’s right!') : [line('Not quite.'), line('The answer is'), line(now.good.text)]),
    end,
  });
  app.querySelector('.kl-crumb span').outerHTML = button;
  reader(() => read(now.lines()));
}
function check(l) {
  const list = l.asks.map(q => question(q));
  const next = l.part.lessons[l.part.lessons.indexOf(l) + 1] || PARTS[PARTS.indexOf(l.part) + 1]?.lessons[0];
  ask({
    list, name: l.name, back: at(l), again: () => { quiet(); check(l); },
    end({ right }) {
      const n = right === list.length ? 3 : right >= 3 ? 2 : 1, mine = me.lessons[l.id] ||= {};
      mine.stars = Math.max(mine.stars || 0, n); keep();
      const title = n === 3 ? 'Perfect!' : n === 2 ? 'Well done!' : 'Good try!';
      auto(line(title), l.home && [line('Try this at home.'), line(l.home)]);
      return { title: `${title}<br>${stars(n)}`, next: next && [at(next), `Next: ${esc(next.name)}`], text: l.home && `<span class="is-home" style="display:block"><strong>🏠 Try this at home</strong>${esc(l.home)}</span>` };
    },
  });
}
function quizPage(id, level) {
  const part = PARTS.find(p => p.id === id), pool = (part ? part.lessons : ALL).flatMap(l => l.asks);
  const from = pool.filter(q => level === 1 ? q.level === 1 : level === 2 ? q.level < 3 : q.level > 1);
  const list = shuffle(from).slice(0, 10).map(q => question(q, level === 1 ? 1 : 2));
  ask({
    list, name: part ? part.name : 'Islamic Studies', back: part ? id : '', again: () => { quiet(); quizPage(id, level); },
    end({ right }) {
      const best = me.quiz[id] ||= {}, now = Math.round(right / list.length * 100);
      best[level] = Math.max(best[level] || 0, now); keep();
      auto(line(right >= 8 ? 'Well done!' : 'Good try!'));
      return level < 3 && right >= 8 ? { next: [`quiz/${id}/${level + 1}`, `Try ${LEVELS[level][2]}`] } : {};
    },
  });
}

/* ---------- addresses ---------- */
Kit.pages(slug => {
  onLeave(quiet);
  const [a, b, c] = slug.split('/'), part = PARTS.find(p => p.id === a), lesson = part?.lessons.find(l => l.id === b);
  if (a === 'quiz' && (b === 'all' || PARTS.some(p => p.id === b)) && /^[123]$/.test(c)) quizPage(b, +c);
  else if (lesson) (c === 'play' ? play : c === 'check' ? check : learn)(lesson);
  else if (part) partPage(part);
  else home();
});

/* Every line that can be read aloud, for site/voice/record.py. */
window.STUDIES_LINES = () => {
  const out = new Set(['Not that one. Try again!', 'Not yet. What comes next?', 'Not yet. What comes first?', 'Yes!', 'Yes! What comes next?', 'First tap one on the left.', 'It is a match!', 'Well done! You did it!', 'Yes, that’s right!', 'Not quite.', 'The answer is', 'Perfect!', 'Well done!', 'Good try!', 'Try this at home.', ...Object.values(HOW)].map(t => line(t).text));
  const add = (...t) => t.filter(Boolean).forEach(x => out.add(line(x).text));
  for (const l of ALL) {
    l.cards.forEach(c => cardLines(c).filter(Boolean).forEach(x => out.add(x.text)));
    add(l.home, l.play.ask);
    l.play.rows.forEach(r => (l.play.kind === 'sort' ? items(r.slice(r.indexOf(':') + 1)) : l.play.kind === 'match' ? cut(r, ';').flatMap(x => cut(x, '=')).map(item) : items(r, l.play.kind === 'order' ? '>' : ';')).forEach(x => add(x.text)));
    l.asks.forEach(q => add(q.ask, ...q.opts.map(o => item(o).text)));
  }
  return [...out];
};
})();
