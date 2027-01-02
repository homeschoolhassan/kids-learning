/* Islamic Studies: turns lessons.js and sources.js into a course for a child who may not read yet.
   A lesson is Learn (one card at a time), Play (one activity) and Check (its questions). Older children get the same
   lesson with the cards and questions below its "+", and their own stars. Each part has a quiz with three levels, a pairs
   game and a certificate. Also here: praying and wudu step by step, learning by heart, and a daily review.
   Everything on the screen can be read aloud by Voice, and the verses are recited by Sheikh Husary.
   Saved in islamic-studies-v1: { read, older, lessons: { id: { stars, deep, play } }, quiz: { part: { 1: best % } },
   miss: { "lesson/question": times }, heart: { text: true }, review: { on: day, days } }. A quiz of the older level is
   saved under "part+".                                                                                                 */
(() => {
const { $, esc, rand, shuffle, load, save, cheer, onLeave } = Kit;
const { verses: VERSES, hadith: HADITH, duas: DUAS } = SOURCES;
const app = $('app');
const KEY = 'islamic-studies-v1', me = load(KEY, { read: true, older: false, lessons: {}, quiz: {}, miss: {}, heart: {}, review: {} });
const keep = () => save(KEY, me);

/* ---------- the lessons ---------- */
const cut = (line, by = '|') => line.split(by).map(x => x.trim());
const PARTS = [];
for (const line of LESSONS.split('\n')) {
  const part = PARTS[PARTS.length - 1], lesson = part && part.lessons[part.lessons.length - 1];
  const [mark] = line.split(' ', 1), rest = cut(line.slice(mark.length));
  if (mark === '#') PARTS.push({ id: rest[0], name: rest[1], pic: rest[2], about: rest[3], lessons: [] });
  else if (mark === '==') part.lessons.push({ id: rest[0], name: rest[1], pic: rest[2], about: rest[3], cards: [], more: null, asks: [], from: [], part });
  else if (mark === '+') lesson.more = [];
  else if (mark === '-') (lesson.more || lesson.cards).push({ pic: rest[0], text: rest[1] });
  else if (mark === 'v') (lesson.more || lesson.cards).push({ verses: cut(rest[0], ','), text: rest[1] });
  else if (mark === 'h') (lesson.more || lesson.cards).push({ hadith: rest[0], text: rest[1] });
  else if (mark === 'd') (lesson.more || lesson.cards).push(DUAS[rest[0]] ? { dua: rest[0], text: rest[1] } : { verses: cut(rest[0], ','), text: rest[1], dua: true });
  else if (mark === '!') lesson.play = { kind: rest[0], ask: rest[1], rows: rest.slice(2) };
  else if (/^[123]$/.test(mark)) lesson.asks.push({ level: +mark, ask: rest[0], opts: rest.slice(1), key: `${lesson.id}/${lesson.asks.length}`, more: !!lesson.more });
  else if (mark === '@') lesson.home = rest[0];
  else if (mark === '~') lesson.from.push({ text: rest[0], more: !!lesson.more });
}
const ALL = PARTS.flatMap(p => p.lessons);
/* What a child of this level sees: the older ones skip the two easiest questions and get the deeper ones. */
const cardsOf = l => me.older ? [...l.cards, ...l.more] : l.cards;
const asksOf = l => l.asks.filter(q => me.older ? q.more || q.level > 1 : !q.more);
const starsOf = l => me.lessons[l.id]?.[me.older ? 'deep' : 'stars'] || 0;
const done = l => !!starsOf(l);
const quizOf = id => me.older ? id + '+' : id;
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

/* ---------- no taps by mistake ----------
   A button that has just appeared under a child's finger does nothing until it has filled up. */
function steady(b, ms) {
  if (!b) return;
  clearTimeout(b.wait);
  b.style.setProperty('--wait', ms + 'ms');
  b.classList.remove('is-wait'); void b.offsetWidth; b.classList.add('is-wait');
  b.setAttribute('aria-disabled', 'true');
  b.wait = setTimeout(() => { b.classList.remove('is-wait'); b.removeAttribute('aria-disabled'); }, ms);
}
addEventListener('click', e => { if (e.target.closest?.('.is-wait')) { e.preventDefault(); e.stopPropagation(); } }, true);
const seen = new Set(); /* cards that were already shown: going through them again is quicker */
const cardWait = c => { const t = seen.has(c) ? 700 : Math.min(4000, Math.max(1500, (c.text || '').length * 30)); seen.add(c); return t; };

/* ---------- the course home and a part ---------- */
const today = () => new Date().toLocaleDateString('en-CA');
const card = (href, pic, name, text) => `<li><a class="kl-card" href="#${href}"><span class="is-pic" aria-hidden="true">${pic}</span><span><strong>${name}</strong><small>${text}</small></span></a></li>`;
const nextUp = () => ALL.find(l => !done(l));
function home() {
  const count = ALL.filter(done).length, next = nextUp() || ALL[0];
  const total = ALL.reduce((a, l) => a + starsOf(l), 0);
  app.innerHTML = `${Kit.hero({ title: 'Islamic Studies', text: me.older ? 'Lessons about Allah, the Quran, our Prophet, prayer and good character.' : 'Short picture lessons about Allah, our Prophet, prayer and good manners.', href: at(next),
    button: count === ALL.length ? 'Do the lessons again' : count ? `Next: ${esc(next.name)}` : 'Start the first lesson', stats: count ? [[count, `of ${ALL.length} lessons`], [total, 'stars']] : [], art: 'quran' })}
  <div class="kl-page">
  <section class="is-who" aria-label="Who is learning?"><h2>Who is learning?</h2><div>
    <button type="button" data-older="" aria-pressed="${!me.older}"><span aria-hidden="true">🌱</span><span><strong>Younger child</strong><small>Short lessons, about 4 to 7 years</small></span></button>
    <button type="button" data-older="1" aria-pressed="${me.older}"><span aria-hidden="true">🌳</span><span><strong>Older child</strong><small>Deeper lessons, about 8 and up</small></span></button></div></section>
  <section class="kl-part"><h2>Every day</h2><ul class="kl-cards">
    ${count ? card('review', '🔁', 'Today’s review', me.review.on === today() ? `✓ Done today. ${me.review.days} ${me.review.days === 1 ? 'day' : 'days'} so far` : 'A few questions from your lessons') : ''}
    ${card('walk/pray', '🕌', 'Pray step by step', 'Two rakahs, one step at a time')}
    ${card('walk/wudu', '💧', 'Wudu step by step', 'Do it with me at the sink')}
    ${card('heart', '💛', 'Learn by heart', `${HEART.filter(h => me.heart[h.id]).length} of ${HEART.length} duas and hadith`)}</ul></section>
  <section class="kl-part"><h2>Choose a part</h2><ul class="kl-cards">${PARTS.map(p => {
    const n = p.lessons.filter(done).length;
    return `<li><a class="kl-card" href="#${p.id}"><span class="is-pic" aria-hidden="true">${p.pic}</span><span><strong>${esc(p.name)}</strong><small>${esc(p.about)}</small>${n ? `<span class="is-mark">${n === p.lessons.length ? '✓ All' : n + ' of'} ${p.lessons.length} lessons done</span>` : ''}</span></a></li>`;
  }).join('')}</ul></section>
  <section class="kl-part"><h2>Quiz about everything</h2><p>Ten questions from all the parts.</p>${levels('all')}</section>
  <details class="kl-more"><summary>For grown-ups: where this comes from</summary>
    <p>The Quran is shown in the Uthmani script and recited by Sheikh Mahmoud Khalil al-Husary. The full translations are Saheeh International. Every hadith shows its book, number and grading, and most are from Sahih al-Bukhari and Sahih Muslim.</p>
    <p>The big, simple sentences are explanations for children, not translations. Tap “For grown-ups” on a card to see the exact words.</p>
    <p>For wudu and prayer, the lessons teach the steps that the four schools of fiqh share. Show your child the small details the way your family does them. People in the Quran and angels are never pictured.</p></details></div>`;
  app.querySelectorAll('[data-older]').forEach(b => { b.onclick = () => { me.older = !!b.dataset.older; keep(); home(); app.querySelector('.is-who [aria-pressed="true"]').focus({ preventScroll: true }); }; });
}
const LEVELS = [[1, '🙂', 'Easy'], [2, '🤔', 'Medium'], [3, '🧠', 'Hard']];
const levels = id => `<div class="is-levels">${LEVELS.map(([n, pic, name]) => {
  const best = me.quiz[quizOf(id)]?.[n];
  return `<a class="kl-card" href="#quiz/${id}/${n}"><span class="is-pic" aria-hidden="true">${pic}</span><span><strong>${name}</strong><small>${best === undefined ? 'Not tried yet' : `Best: ${best}%`}</small></span></a>`;
}).join('')}</div>`;
function partPage(p) {
  const next = p.lessons.find(l => !done(l));
  app.innerHTML = `<div class="kl-page">${Kit.crumb('Islamic Studies')}
    <h1>${p.pic} ${esc(p.name)}</h1><p class="kl-soft">${esc(p.about)}</p>
    <ol class="kl-cards">${p.lessons.map(l => `<li><a class="kl-card${l === next ? ' is-next' : ''}" href="#${at(l)}"><span class="is-pic" aria-hidden="true">${l.pic}</span><span><strong>${esc(l.name)}</strong><small>${esc(l.about)}</small>${done(l) ? stars(starsOf(l)) : l === next ? '<span class="is-mark">Do this one next</span>' : ''}</span></a></li>`).join('')}</ol>
    <section class="kl-part"><h2>Quiz: ${esc(p.name)}</h2>${levels(p.id)}</section>
    <section class="kl-part"><h2>More to do</h2><ul class="kl-cards">${card('pairs/' + p.id, '🃏', 'Pairs game', 'Find the cards that belong together')}
      ${next ? `<li><div class="kl-card is-locked"><span class="is-pic" aria-hidden="true">🔒</span><span><strong>Certificate</strong><small>Finish all ${p.lessons.length} lessons to get it</small></span></div></li>` : card('certificate/' + p.id, '🏅', 'My certificate', 'You finished every lesson. Print it!')}</ul></section></div>`;
}

/* ---------- a lesson ---------- */
const STEPS = [['', '📖', 'Learn'], ['play', '🎈', 'Play'], ['check', '⭐', 'Check']];
const top = (l, step) => `${Kit.crumb(esc(l.part.name), '', l.part.id)}
  <div class="is-top"><h1>${esc(l.name)}</h1>${button}</div>
  <ol class="is-steps">${STEPS.map(([id, pic, name]) => {
    const over = id === 'check' ? done(l) : id === 'play' ? me.lessons[l.id]?.play : me.lessons[l.id] && (!me.older || done(l) || me.lessons[l.id].deeper);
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
  const cards = cardsOf(l), from = l.from.filter(f => me.older || !f.more).map(f => f.text).join('; ');
  let i = place.id === l.id ? place.i : 0;
  app.innerHTML = `<div class="kl-page kl-narrow">${top(l, '')}<section class="kl-panel is-card" id="is-card" aria-live="polite"></section><div class="is-dots" id="is-dots" aria-hidden="true"></div>
    <div class="kl-foot"><button type="button" class="kl-btn-2" id="is-back">‹ Back</button><button type="button" class="kl-btn" id="is-on"></button></div>
    ${from ? `<details class="kl-more"><summary>For grown-ups: more sources</summary><p>${esc(from)}</p></details>` : ''}</div>`;
  const show = first => {
    const c = cards[i];
    place = { id: l.id, i };
    $('is-card').innerHTML = (i >= l.cards.length ? '<span class="is-deep">🔎 Look deeper</span>' : '') + cardHtml(c);
    $('is-dots').innerHTML = cards.map((x, k) => `<i${k === i ? ' class="on"' : ''}></i>`).join('');
    $('is-back').classList.toggle('is-off', !i); $('is-back').disabled = !i;
    $('is-on').textContent = i + 1 < cards.length ? 'Next ›' : 'Now play ›';
    steady($('is-on'), cardWait(c));
    const hear = $('is-hear');
    if (hear) hear.onclick = () => recite(c.verses, t => { const m = $('is-msg'); if (m) { m.hidden = false; m.textContent = t; } });
    if (!first) $('is-card').querySelector('.is-text').focus({ preventScroll: true });
    auto(cardLines(c));
  };
  $('is-back').onclick = () => { i--; show(); };
  $('is-on').onclick = () => {
    if (i + 1 < cards.length) { i++; show(); if ($('is-card').getBoundingClientRect().top < 0) $('is-card').scrollIntoView(); return; }
    (me.lessons[l.id] ||= {})[me.older ? 'deeper' : 'read'] = true; keep();
    place = {};
    location.hash = at(l) + '/play';
  };
  reader(() => read(cardLines(cards[i])));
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
    key: q.key, ask: esc(q.ask), good, lines: () => [line(q.ask), ...opts.map((x, k) => line(x.text, tiles[k]))],
    why: `The answer is: ${esc(good.text)}${last}`, review: `${esc(q.ask)} <strong>${esc(good.text)}</strong>`,
    mount(el, finish) {
      el.className = 'is-qs';
      el.innerHTML = `<div class="is-tiles">${opts.map(x => tile(x)).join('')}</div>`;
      tiles = [...el.querySelectorAll('button')];
      tiles.forEach(t => steady(t, 700));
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
    onAnswer(ok) {
      /* A missed question comes back in the daily review until it is answered right. */
      if (ok) { if (me.miss[now.key] && --me.miss[now.key] < 1) delete me.miss[now.key]; } else me.miss[now.key] = 1;
      keep();
      setTimeout(() => steady($('q-next'), ok ? 700 : 1500));
      auto(ok ? line('Yes, that’s right!') : [line('Not quite.'), line('The answer is'), line(now.good.text)]);
    },
    end,
  });
  app.querySelector('.kl-crumb span').outerHTML = button;
  reader(() => read(now.lines()));
}
function check(l) {
  const list = asksOf(l).map(q => question(q));
  const next = l.part.lessons[l.part.lessons.indexOf(l) + 1] || PARTS[PARTS.indexOf(l.part) + 1]?.lessons[0];
  ask({
    list, name: l.name, back: at(l), again: () => { quiet(); check(l); },
    end({ right }) {
      const n = right === list.length ? 3 : right >= list.length * .6 ? 2 : 1, mine = me.lessons[l.id] ||= {};
      mine.stars = Math.max(mine.stars || 0, n);
      if (me.older) mine.deep = Math.max(mine.deep || 0, n);
      keep();
      const title = n === 3 ? 'Perfect!' : n === 2 ? 'Well done!' : 'Good try!';
      auto(line(title), l.home && [line('Try this at home.'), line(l.home)]);
      if (l.part.lessons.every(done)) return { title: `${title}<br>${stars(n)}`, next: ['certificate/' + l.part.id, '🏅 Get my certificate'], text: `You finished every lesson in “${esc(l.part.name)}”!` };
      return { title: `${title}<br>${stars(n)}`, next: next && [at(next), `Next: ${esc(next.name)}`], text: l.home && `<span class="is-home" style="display:block"><strong>🏠 Try this at home</strong>${esc(l.home)}</span>` };
    },
  });
}
function quizPage(id, level) {
  const part = PARTS.find(p => p.id === id), pool = (part ? part.lessons : ALL).flatMap(l => l.asks);
  const from = pool.filter(q => me.older ? (level === 1 ? q.level === 2 : level === 2 ? q.level > 1 : q.level === 3) : !q.more && (level === 1 ? q.level === 1 : level === 2 ? q.level < 3 : q.level > 1));
  const list = shuffle(from).slice(0, 10).map(q => question(q, level === 1 ? 1 : 2));
  ask({
    list, name: part ? part.name : 'Islamic Studies', back: part ? id : '', again: () => { quiet(); quizPage(id, level); },
    end({ right }) {
      const best = me.quiz[quizOf(id)] ||= {}, now = Math.round(right / list.length * 100);
      best[level] = Math.max(best[level] || 0, now); keep();
      auto(line(right >= 8 ? 'Well done!' : 'Good try!'));
      return level < 3 && right >= 8 ? { next: [`quiz/${id}/${level + 1}`, `Try ${LEVELS[level][2]}`] } : {};
    },
  });
}

/* ---------- the daily review: missed questions first, then others from the finished lessons ---------- */
function review() {
  const known = ALL.filter(done).flatMap(asksOf), hard = shuffle(ALL.flatMap(l => l.asks).filter(q => me.miss[q.key]));
  const list = [...new Set([...hard, ...shuffle(known)])].slice(0, 8).map(q => question(q));
  if (!list.length) { location.hash = ''; return; }
  ask({
    list, name: 'Islamic Studies', back: '', again: () => { quiet(); review(); },
    end() {
      if (me.review.on !== today()) { me.review = { on: today(), days: (me.review.days || 0) + 1 }; keep(); }
      auto(line('Well done!'));
      return { title: 'Today’s review is done!', text: Object.keys(me.miss).length ? 'The questions you missed will come back, so you can get them right.' : '' };
    },
  });
}

/* ---------- praying and wudu, one step at a time ---------- */
const FATIHAH = { pic: 'pose:stand', text: 'Recite Surah Al-Fatihah. At the end, say: ameen.', verses: ['1:1', '1:2', '1:3', '1:4', '1:5', '1:6', '1:7'] };
const RAKAH = [
  { pic: 'pose:bow', text: 'Say Allahu Akbar and bow. Keep your back straight. Say this three times.', dua: 'ruku' },
  { pic: 'pose:stand', text: 'Stand up straight and say this.', dua: 'rise' },
  { pic: 'pose:stand', text: 'Then say this.', dua: 'praise' },
  { pic: 'pose:sujud', text: 'Say Allahu Akbar and go down to sujud. Say this three times.', dua: 'sujud' },
  { pic: 'pose:sit', text: 'Say Allahu Akbar and sit up. Stay calm for a moment.' },
  { pic: 'pose:sujud', text: 'Say Allahu Akbar and do sujud again. Say this three times.', dua: 'sujud' },
];
const WALKS = {
  pray: { name: 'Pray step by step', end: 'You prayed two rakahs! May Allah accept it.', steps: [
    { pic: '💧', text: 'Do you have wudu? Are your clothes and your place clean? Then we can start.' },
    { pic: '🕋', text: 'Face the qiblah. Think in your heart: I am praying for Allah.' },
    { pic: 'pose:takbir', text: 'Raise your hands and say: Allahu Akbar.' },
    FATIHAH,
    { pic: 'pose:stand', text: 'Recite a short surah that you know, such as Surah Al-Ikhlas.', verses: ['112:1', '112:2', '112:3', '112:4'] },
    ...RAKAH,
    { pic: 'pose:stand', text: 'That was one rakah! Say Allahu Akbar and stand up for the second one.' },
    FATIHAH,
    { pic: 'pose:stand', text: 'Recite another short surah, such as Surah Al-Kawthar.', verses: ['108:1', '108:2', '108:3'] },
    ...RAKAH,
    { pic: 'pose:sit', text: 'Say Allahu Akbar and sit. Now say the tashahhud, the way your family says it.' },
    { pic: 'pose:sit', text: 'Ask Allah to bless the Prophet. It starts like this.', dua: 'blessing' },
    { pic: 'pose:sit', text: 'Finish the prayer. Turn your head to the right and say: as-salamu alaykum wa rahmatullah. Then do the same to the left.' },
    { pic: '📿', text: 'Stay for a moment. Say astaghfirullah three times, and make your own dua.' },
  ] },
  wudu: { name: 'Wudu step by step', end: 'You have wudu! Now you are ready to pray.', steps: [
    { pic: '💚', text: 'Think in your heart: I am making wudu for Allah. Then say bismillah.' },
    { pic: '👐', text: 'Wash both hands up to the wrists. Do it three times.' },
    { pic: '👄', text: 'Rinse your mouth with water. Do it three times.' },
    { pic: '👃', text: 'Take a little water into your nose and blow it out. Do it three times.' },
    { pic: '😊', text: 'Wash your whole face, from your forehead to your chin and from ear to ear. Do it three times.' },
    { pic: '💪', text: 'Wash your right arm up to and including the elbow. Then your left arm. Do each one three times.' },
    { pic: '💆', text: 'Wet your hands and wipe over your head.' },
    { pic: '👂', text: 'Wipe your ears, inside and outside.' },
    { pic: '🦶', text: 'Wash your right foot up to and including the ankle. Then your left foot. Do each one three times. Don’t forget between your toes!' },
    { pic: '☝️', text: 'Say these words at the end.', dua: 'shahadah' },
    { pic: '🚰', text: 'Did you turn off the tap? We don’t waste water, even when we make wudu.' },
  ] },
};
function walk(id) {
  const w = WALKS[id];
  let i = 0;
  const show = first => {
    const c = w.steps[i], end = i === w.steps.length - 1, d = c.dua && DUAS[c.dua];
    app.innerHTML = `<div class="kl-page kl-narrow">${Kit.crumb('Islamic Studies')}<div class="is-top"><h1>${w.name}</h1>${button}</div>
      <div class="kl-status"><span>Step ${i + 1} of ${w.steps.length}</span></div><div class="kl-prog"><i style="width:${(i + 1) / w.steps.length * 100}%"></i></div>
      <section class="kl-panel is-card" aria-live="polite"><div class="is-big" aria-hidden="true">${picture(c.pic)}</div><p class="is-text" tabindex="-1">${esc(c.text)}</p>
        ${d ? `${d.ar.map(a => `<p class="is-ar" lang="ar">${a}</p>`).join('')}<p class="is-said">${esc(d.say.replace(/`/g, '’'))}</p><p>${esc(d.means)}</p><p class="is-src"><a href="${d.url}" target="_blank" rel="noopener">${d.ref}</a>, ${d.grade}</p>` : ''}
        ${c.verses ? `<p class="is-ar quran" lang="ar">${c.verses.map(k => `<span data-verse="${k}">${VERSES[k].ar}</span>`).join(' ۝ ')}</p><button type="button" class="kl-btn-2" id="is-hear">▶ Hear it recited</button><p class="is-msg" id="is-msg" role="status" hidden></p>` : ''}</section>
      <div class="kl-foot"><button type="button" class="kl-btn-2${i ? '' : ' is-off'}" id="is-back"${i ? '' : ' disabled'}>‹ Back</button><button type="button" class="kl-btn" id="is-on">${end ? 'Finish ✓' : 'Next step ›'}</button></div>
      <details class="kl-more"><summary>For grown-ups</summary><p>These are the steps that the four schools of fiqh share. Washing three times is the sunnah; once is enough. Show your child the small details, such as where the hands rest and the words of the tashahhud, the way your family does them.</p></details></div>`;
    const lines = () => [line(c.text), d && line('It means: ' + d.means)];
    if (c.verses) $('is-hear').onclick = () => recite(c.verses, t => { const m = $('is-msg'); if (m) { m.hidden = false; m.textContent = t; } });
    $('is-back').onclick = () => { quiet(); i--; show(); };
    $('is-on').onclick = () => {
      quiet();
      if (!end) { i++; return show(); }
      cheer(); auto(line(w.end));
      app.querySelector('.is-card').innerHTML = `<div class="is-big" aria-hidden="true">🎉</div><p class="is-text">${esc(w.end)}</p>`;
      app.querySelector('.kl-foot').innerHTML = `<a class="kl-btn" href="#${id === 'wudu' ? 'walk/pray' : ''}">${id === 'wudu' ? 'Pray step by step ›' : 'Done'}</a>`;
    };
    steady($('is-on'), 1500);
    if (!first) { app.querySelector('.is-text').focus({ preventScroll: true }); scrollTo(0, 0); }
    reader(() => read(lines()));
    auto(lines());
  };
  show(true);
}

/* ---------- learning duas and short hadith by heart ---------- */
const HEART = (() => {
  const out = new Map(), cards = ALL.flatMap(l => [...l.cards, ...l.more].map(c => ({ ...c, pic: l.pic, name: l.name })));
  for (const c of cards) {
    if (typeof c.dua === 'string' && DUAS[c.dua].say) { const d = DUAS[c.dua]; out.has(c.dua) || out.set(c.dua, { id: c.dua, kind: 'Duas', pic: c.pic, name: c.name, ar: d.ar.join(' '), say: d.say, means: d.means, ref: d.ref, url: d.url, grade: d.grade }); }
    else if (c.dua) { const id = c.verses.join(','); out.has(id) || out.set(id, { id, kind: 'Duas', pic: c.pic, name: c.name, verses: c.verses, ar: c.verses.map(k => VERSES[k].ar).join(' '), means: c.verses.map(k => VERSES[k].en).join('. ') + '.', ref: 'Quran ' + c.verses.join(', '), url: 'https://quran.com/' + c.verses[0].replace(':', '/'), grade: 'Saheeh International translation' }); }
    else if (c.hadith && HADITH[c.hadith].ar) { const h = HADITH[c.hadith]; out.has(c.hadith) || out.set(c.hadith, { id: c.hadith, kind: 'Hadith', pic: c.pic, name: c.name, ar: h.ar, means: c.text, ref: h.ref, url: h.url, grade: h.grade }); }
  }
  return [...out.values()].filter(h => h.ar.split(' ').length > 1);
})();
function heartList() {
  app.innerHTML = `<div class="kl-page">${Kit.crumb('Islamic Studies')}<h1>💛 Learn by heart</h1><p class="kl-soft">Say it with a grown-up first. Then find the missing words, and put it in order.</p>
    ${['Duas', 'Hadith'].map(k => `<section class="kl-part"><h2>${k}</h2><ul class="kl-cards">${HEART.filter(h => h.kind === k).map(h => `<li><a class="kl-card" href="#heart/${h.id}"><span class="is-pic" aria-hidden="true">${h.pic}</span><span><strong>${esc(h.name)}</strong><small lang="ar" dir="rtl" class="is-line">${h.ar}</small>${me.heart[h.id] ? '<span class="is-mark">✓ I know it</span>' : ''}</span></a></li>`).join('')}</ul></section>`).join('')}</div>`;
}
function heart(h) {
  const words = h.ar.split(/\s+/), per = Math.ceil(words.length / 8), chunks = [];
  for (let i = 0; i < words.length; i += per) chunks.push(words.slice(i, i + per).join(' '));
  const gaps = shuffle(words.map((_, i) => i)).slice(0, Math.min(3, words.length - 1)).sort((a, b) => a - b);
  const others = [...new Set(HEART.flatMap(x => x.verses || h.verses ? [] : x.ar.split(/\s+/)).concat(words))];
  let step = 0;
  const font = h.verses ? 'is-ar quran' : 'is-ar';
  app.innerHTML = `<div class="kl-page kl-narrow">${Kit.crumb('Learn by heart', '', 'heart')}<div class="is-top"><h1>${esc(h.name)}</h1></div><div class="kl-prog"><i id="is-bar"></i></div><section class="kl-panel is-card" id="is-card"></section><div class="kl-foot" id="is-foot"></div></div>`;
  const total = gaps.length + 2, bar = () => { $('is-bar').style.width = `${step / total * 100}%`; };
  const msg = t => { $('is-msg').hidden = false; $('is-msg').textContent = t; };
  const on = (label, go) => { $('is-foot').innerHTML = `<button type="button" class="kl-btn" id="is-on">${label}</button>`; $('is-on').onclick = go; steady($('is-on'), 1500); };
  function look() {
    $('is-card').innerHTML = `<p class="is-text" tabindex="-1">Say it three times.</p><p class="${font}" lang="ar">${h.verses ? h.verses.map(k => `<span data-verse="${k}">${VERSES[k].ar}</span>`).join(' ۝ ') : h.ar}</p>${h.say ? `<p class="is-said">${esc(h.say.replace(/`/g, '’'))}</p>` : ''}<p>${esc(h.means)}</p>
      ${h.verses ? '<button type="button" class="kl-btn-2" id="is-hear">▶ Hear it recited</button>' : ''}<p class="is-msg" id="is-msg" role="status" hidden></p><p class="is-src"><a href="${h.url}" target="_blank" rel="noopener">${h.ref}</a>, ${h.grade}</p>`;
    if (h.verses) $('is-hear').onclick = () => recite(h.verses, msg);
    on('I said it three times ›', () => { quiet(); step++; next(); });
  }
  function gap(at) {
    const bareWord = w => w.replace(/[^\u0621-\u064a]/g, ''), wrong = shuffle(others.filter(w => bareWord(w) !== bareWord(words[at]))).slice(0, 2), opts = shuffle([words[at], ...wrong]);
    $('is-card').innerHTML = `<p class="is-text" tabindex="-1">Which word is missing?</p><p class="${font}" lang="ar">${words.map((w, i) => i === at ? '<span class="is-gap" id="is-gap">؟</span>' : w).join(' ')}</p><div class="is-tiles is-words" dir="rtl">${opts.map(w => `<button type="button" class="is-tile plain"><span class="${font}" lang="ar">${w}</span></button>`).join('')}</div><p class="is-msg" id="is-msg" role="status" hidden></p>`;
    $('is-foot').innerHTML = '';
    [...$('is-card').querySelectorAll('.is-tile')].forEach((b, k) => { steady(b, 700); b.onclick = () => {
      if (opts[k] !== words[at]) { b.classList.add('wrong'); shake(b); return msg('Not that one. Try again!'); }
      $('is-card').querySelectorAll('.is-tile').forEach(t => { t.disabled = true; });
      b.classList.add('right'); $('is-gap').textContent = words[at]; msg('Yes! Read it all once more.');
      on('Next ›', () => { step++; next(); });
    }; });
  }
  function build() {
    let n = 0;
    const mixed = shuffle(chunks);
    if (mixed[0] === chunks[0]) mixed.push(mixed.shift());
    $('is-card').innerHTML = `<p class="is-text" tabindex="-1">Now put it in order.</p><p class="${font} is-made" lang="ar" id="is-made"></p><div class="is-tiles is-words" dir="rtl">${mixed.map(w => `<button type="button" class="is-tile plain"><span class="${font}" lang="ar">${w}</span></button>`).join('')}</div><p class="is-msg" id="is-msg" role="status" hidden></p>`;
    $('is-foot').innerHTML = '';
    [...$('is-card').querySelectorAll('.is-tile')].forEach((b, k) => { b.onclick = () => {
      if (mixed[k] !== chunks[n]) { shake(b); return msg('Not yet. What comes next?'); }
      b.disabled = true; b.classList.add('is-used'); $('is-made').textContent = chunks.slice(0, ++n).join(' ');
      if (n < chunks.length) return msg('Yes! What comes next?');
      me.heart[h.id] = true; keep(); cheer(); step = total; bar();
      msg('Well done! Now say it without looking.');
      $('is-foot').innerHTML = `<button type="button" class="kl-btn-2" id="is-back">Practise again</button><a class="kl-btn" href="#heart">Choose another ›</a>`;
      $('is-back').onclick = () => heart(h);
    }; });
  }
  function next() {
    bar();
    if (!step) look(); else if (step <= gaps.length) gap(gaps[step - 1]); else build();
    if (step) $('is-card').querySelector('.is-text').focus({ preventScroll: true });
  }
  next();
}

/* ---------- the pairs game ---------- */
function pairs(p) {
  const all = p.lessons.filter(l => l.play.kind === 'match').flatMap(l => cut(l.play.rows[0], ';').filter(Boolean).map(x => cut(x, '=').map(item)));
  const names = new Set();
  const list = shuffle([...all, ...p.lessons.map(l => [{ pic: l.pic, text: '' }, { pic: '', text: l.name }])].filter(([a, b]) => {
    /* Nothing twice, so that every card has only one partner. */
    const keys = [a.pic || a.text, a.text, b.text].filter(Boolean);
    if (keys.some(k => names.has(k))) return false;
    keys.forEach(k => names.add(k));
    return true;
  })).slice(0, me.older ? 8 : 6);
  const deck = shuffle(list.flatMap((x, n) => x.map(y => ({ ...y, n }))));
  let open = [], found = 0, tries = 0;
  app.innerHTML = `<div class="kl-page kl-narrow">${Kit.crumb(esc(p.name), '', p.id)}<div class="is-top"><h1>Pairs game</h1>${button}</div>
    <section class="kl-panel"><h2 class="is-do">Turn over two cards that belong together.</h2><div class="is-pairs-game">${deck.map((_, i) => `<button type="button" class="is-tile is-flip" aria-label="Card ${i + 1}"></button>`).join('')}</div><p class="is-msg" id="is-msg" role="status"></p></section>
    <div class="kl-foot"><a class="kl-btn-2" href="#${p.id}">‹ ${esc(p.name)}</a><button type="button" class="kl-btn-2" id="is-again">New game</button></div></div>`;
  const tiles = [...app.querySelectorAll('.is-flip')];
  const face = (i, up) => { const b = tiles[i]; b.classList.toggle('up', up); b.innerHTML = up ? (deck[i].text ? inside(deck[i]) : `<em aria-hidden="true">${picture(deck[i].pic)}</em>`) : ''; b.setAttribute('aria-label', up ? deck[i].text || p.lessons.find(l => l.pic === deck[i].pic)?.name || 'Picture' : `Card ${i + 1}`); };
  tiles.forEach((b, i) => { b.onclick = () => {
    if (open.length > 1 || open.includes(i) || b.disabled) return;
    face(i, true); open.push(i);
    if (open.length === 1) { if (deck[i].text) auto(line(deck[i].text)); return; }
    tries++;
    const [x, y] = open;
    if (deck[x].n === deck[y].n) {
      [x, y].forEach(k => { tiles[k].disabled = true; tiles[k].classList.add('right'); });
      open = []; found++;
      const won = found === list.length;
      $('is-msg').textContent = won ? `Well done! You found all ${list.length} pairs in ${tries} tries.` : 'It is a match!';
      auto(deck[i].text && line(deck[i].text), line(won ? 'Well done!' : 'It is a match!'));
      if (won) cheer();
    } else {
      if (deck[i].text) auto(line(deck[i].text));
      setTimeout(() => { if (!b.isConnected) return; face(x, false); face(y, false); open = []; }, 1600);
    }
  }; });
  $('is-again').onclick = () => { quiet(); pairs(p); };
  reader(() => read(line('Turn over two cards that belong together.')));
  auto(line('Turn over two cards that belong together.'));
}

/* ---------- a certificate to print ---------- */
function certificate(p) {
  if (!p.lessons.every(done)) { location.hash = p.id; return; }
  const name = KL.child?.name || '', total = p.lessons.reduce((a, l) => a + starsOf(l), 0);
  app.innerHTML = `<div class="kl-page kl-narrow">${Kit.crumb(esc(p.name), '', p.id)}<h1 class="is-noprint">My certificate</h1>
    <section class="is-cert"><div class="is-big" aria-hidden="true">${p.pic}</div><p>Masha’Allah!</p>
      <p class="is-name">${name ? esc(name) : '<input aria-label="Your name" placeholder="Write your name" maxlength="40">'}</p>
      <p>finished all ${p.lessons.length} lessons in</p><h2>${esc(p.name)}</h2><p>${me.older ? 'Older level, ' : ''}${total} of ${p.lessons.length * 3} stars</p>
      <p>${new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}</p><p class="is-src">May Allah increase you in knowledge.</p></section>
    <div class="kl-foot"><a class="kl-btn-2" href="#${p.id}">‹ ${esc(p.name)}</a><button type="button" class="kl-btn" id="is-print">🖨️ Print</button></div></div>`;
  $('is-print').onclick = () => print();
}

/* ---------- addresses ---------- */
Kit.pages(slug => {
  onLeave(quiet);
  const [a, b, c] = slug.split('/'), part = PARTS.find(p => p.id === a), lesson = part?.lessons.find(l => l.id === b);
  if (a === 'quiz' && (b === 'all' || PARTS.some(p => p.id === b)) && /^[123]$/.test(c)) quizPage(b, +c);
  else if (a === 'review') review();
  else if (a === 'walk' && WALKS[b]) walk(b);
  else if (a === 'heart') { const h = HEART.find(x => x.id === b); if (h) heart(h); else heartList(); }
  else if (a === 'pairs' && PARTS.some(p => p.id === b)) pairs(PARTS.find(p => p.id === b));
  else if (a === 'certificate' && PARTS.some(p => p.id === b)) certificate(PARTS.find(p => p.id === b));
  else if (lesson) (c === 'play' ? play : c === 'check' ? check : learn)(lesson);
  else if (part) partPage(part);
  else home();
});

/* Every line that can be read aloud, for site/voice/record.py. */
window.STUDIES_LINES = () => {
  const out = new Set(['Not that one. Try again!', 'Not yet. What comes next?', 'Not yet. What comes first?', 'Yes!', 'Yes! What comes next?', 'First tap one on the left.', 'It is a match!', 'Well done! You did it!', 'Yes, that’s right!', 'Not quite.', 'The answer is', 'Perfect!', 'Well done!', 'Good try!', 'Try this at home.', 'Turn over two cards that belong together.', ...Object.values(HOW)].map(t => line(t).text));
  const add = (...t) => t.filter(Boolean).forEach(x => out.add(line(x).text));
  for (const l of ALL) {
    [...l.cards, ...l.more].forEach(c => cardLines(c).filter(Boolean).forEach(x => out.add(x.text)));
    add(l.home, l.play.ask);
    l.play.rows.forEach(r => (l.play.kind === 'sort' ? items(r.slice(r.indexOf(':') + 1)) : l.play.kind === 'match' ? cut(r, ';').flatMap(x => cut(x, '=')).map(item) : items(r, l.play.kind === 'order' ? '>' : ';')).forEach(x => add(x.text)));
    l.asks.forEach(q => add(q.ask, ...q.opts.map(o => item(o).text)));
  }
  for (const w of Object.values(WALKS)) { add(w.end); w.steps.forEach(c => add(c.text, c.dua && 'It means: ' + DUAS[c.dua].means)); }
  PARTS.forEach(p => p.lessons.forEach(l => add(l.name)));
  return [...out];
};
})();
