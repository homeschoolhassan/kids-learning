/* Shared by all Grade 1 pages: the course home, the four steps of a lesson, the quiz and moving between them.
   Colours and buttons come from site/course.css. Loads after play.js, practice.js, data-<subject>.js and bank-<subject>.js. */
(function () {
  'use strict';

  var G1 = window.G1, shuffle = G1.shuffle;

  /* Picks n questions with no repeats, taking turns between topics so a short quiz still covers them all. */
  window.G1pick = function (pool, n, topicOf, textOf) {
    var seen = {}, groups = {}, out = [];
    shuffle(pool).forEach(function (q) {
      var text = String(textOf(q)).trim().toLowerCase();
      if (seen[text]) return;
      seen[text] = true;
      var topic = topicOf(q);
      (groups[topic] = groups[topic] || []).push(q);
    });
    var topics = shuffle(Object.keys(groups));
    while (out.length < n && topics.length) {
      topics = topics.filter(function (t) { return groups[t].length; });
      for (var i = 0; i < topics.length && out.length < n; i++) out.push(groups[topics[i]].pop());
    }
    return shuffle(out);
  };

  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function write(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode: just don't save */ } }

  function startCheck(card) {
    var questions = [].slice.call(card.querySelectorAll('.g1-q'));
    var key = 'g1check_' + card.dataset.key;
    var end = card.querySelector('.g1-end');
    var done = 0, firstTry = 0;

    questions.forEach(function (q) {
      var box = q.querySelector('.g1-opts'), msg = q.querySelector('.g1-msg'), missed = false;
      shuffle([].slice.call(box.children)).forEach(function (b) {
        b.disabled = false;
        b.classList.remove('right', 'wrong');
        b.classList.add('kl-opt');
        box.appendChild(b);
        b.onclick = function () {
          if (b.hasAttribute('data-ok')) {
            b.classList.add('right');
            [].forEach.call(box.children, function (x) { x.disabled = true; });
            msg.textContent = (missed ? '✓ You got it!' : '⭐ Right the first time!') + (q.dataset.why ? ' ' + q.dataset.why : '');
            done++;
            if (!missed) firstTry++;
            if (done === questions.length) finish();
          } else {
            missed = true;
            b.classList.add('wrong');
            b.disabled = true;
            msg.textContent = 'Not quite. Try again!';
          }
        };
      });
      box.classList.add('kl-opts');
      msg.textContent = '';
      if (q.querySelector('.g1-quiet')) return;
      var hear = G1.button('🔊 Read it to me', function () { G1.say([q.querySelector('legend').textContent].concat([].slice.call(box.children))); }, null, 'g1-quiet');
      q.insertBefore(hear, box);
    });

    function finish() {
      write(key, String(Math.max(firstTry, Number(read(key)) || 0)));
      mark(card);
      show('🎉 All done! ' + firstTry + ' of ' + questions.length + ' right the first time.', true);
    }
    function show(text, again) {
      end.textContent = '';
      var s = document.createElement('span');
      s.textContent = text;
      end.appendChild(s);
      if (!again) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'kl-btn-2'; b.textContent = 'Try again';
      b.onclick = function () { startCheck(card); };
      end.appendChild(b);
    }
    var best = read(key);
    show(best === null ? '' : 'Your best: ' + best + ' of ' + questions.length, false);
  }

  /* ---------- reading aloud ---------- */
  var speaking = null;
  /* How a voice should say what is only clear to the eye: letter sounds, signs and pictures. */
  var SOUND = {
    a: 'ah', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'fuh', g: 'guh', h: 'huh', i: 'ih', j: 'juh', k: 'kuh', l: 'luh', m: 'muh', n: 'nuh', o: 'aw',
    p: 'puh', r: 'ruh', s: 'suh', t: 'tuh', u: 'uh', v: 'vuh', w: 'wuh', x: 'ks', y: 'yuh', z: 'zuh', sh: 'shuh', ch: 'chuh', th: 'thuh',
    'ā': 'ay', 'ē': 'ee', 'ī': 'eye', 'ō': 'oh', 'ū': 'you', oi: 'oy', 'ĕ': 'eh'
  };
  var SHAPE = { '🔴': ' red ', '🔵': ' blue ', '🟢': ' green ', '🔺': ' triangle ', '⭐': ' star ', '★': ' star ', '🌟': ' star ', '♥': ' heart ', '□': ' square ', '🌸': ' flower ', '🍭': ' lollipop ' };
  /* Pictures that stand alone on a card. A clock is left out on purpose: its name is the answer. */
  var PICTURE = { '🍌': 'banana', '🐶': 'dog', '🐱': 'cat', '🐟': 'fish', '🌙': 'moon', '🍎': 'apple', '🚗': 'car', '🍇': 'grapes', '🦷': 'tooth' };
  function sayable(text) {
    if (G1.course) text = G1.course.sayable(text);
    text = text.replace(/\.\.\.+/g, '…').replace(/\/([^\s\/]+)\//g, function (all, s) { return ' ' + (SOUND[s] || s) + ' '; })
      .replace(/[●▇]|(\p{Extended_Pictographic})\uFE0F?(\s*\1\uFE0F?)+/gu, '') /* things to count: saying each one gives the answer away */
      .replace(/[\p{L}\d]+/gu, function (w) { return !/^\p{Lu}{2,}$/u.test(w) || /^(ABC?D?|AAB|TV|OK)$/.test(w) ? w : w.toLowerCase(); }) /* a voice may spell out words in capitals */
      .replace(/^>$/, 'greater than').replace(/^<$/, 'less than').replace(/^=$/, 'equals')
      .replace(/> means/g, 'This sign means').replace(/< means/g, 'This sign means').replace(/(^|[.,] )= means/g, '$1This sign means')
      .replace(/→/g, ', then ').replace(/_+|□/g, ' blank ')
      .replace(/ < /g, ' is less than ').replace(/ > /g, ' is greater than ').replace(/ [−-] (?=[\d?]| *blank)/g, ' minus ').replace(/ \+ /g, ' plus ').replace(/ ÷ /g, ' divided by ')
      .replace(/ = \?/g, ' equals what?').replace(/([\d?]|blank *) = /g, '$1 equals ').replace(/ = (?=[\d]| *blank)/g, ' equals ').replace(/ = /g, ' means ').replace(/ ≠ /g, ' does not mean ').replace(/ · /g, '. ')
      .replace(/ \?(?= )/g, ' what').replace(/, \?$/, ', what?').replace(/(\d)¢/g, '$1 cents').replace(/\b(\d+):00\b/g, "$1 o'clock").replace(/°C/g, ' degrees').replace(/~(?=\d)/g, 'about ')
      .replace(/and\/or/g, 'or').replace(/ \/ /g, ', or ').replace(/([^\W\d]) ?\/ ?(?=\p{L})/gu, '$1 or ').replace(/ & /g, ' and ').replace(/([a-z])\+([a-z])/g, '$1 plus $2')
      .replace(/🔴|🔵|🟢|🔺|⭐|★|🌟|♥|🌸|🍭/gu, function (x) { return SHAPE[x]; });
    /* A picture next to words only repeats them. */
    var bare = !/[\p{L}\d]/u.test(text);
    return text.replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{25A0}-\u{2BFF}\u{3030}\u{FE0F}\u{200D}]/gu, function (x) { return bare && PICTURE[x] ? ' ' + PICTURE[x] + ' ' : ''; })
      .replace(/\s+/g, ' ').replace(/ ([?!.…:,])/g, '$1').replace(/([?!.…:,])\.(?!\.)/g, '$1').trim();
  }
  /* One line at a time: sentences apart, and sounds to blend ("/c/ /a/ /t/") apart from the words around them. */
  function sentences(text) {
    var out = [];
    /* "St. Lawrence" is not the end of a sentence. Grade 1 keeps its old lines, which are recorded that way. */
    if (G1.course) text = text.replace(/\b(Ste?|Mrs?|Ms|Dr)\. (?=\p{Lu})/gu, '$1.\u00a0');
    text.replace(/([.!?…]["”’)]*) +(?=["“‘(]?[A-ZÀ-Þ\d])/g, '$1\n').split('\n').forEach(function (s) {
      s = s.replace(/\u00a0/g, ' ');
      var sounds = s.match(/\/[^\s\/]+\//g) || [];
      if (sounds.length > 1 || sounds[0] === s.trim()) s.split(/(\/[^\s\/]+\/)/).forEach(function (x) { out.push(x.replace(/^[\s,.]+$/, '').replace(/^\s*,/, '')); });
      else out.push(s);
    });
    return out;
  }
  /* The voice itself is window.Voice, from site/voice.js. It loads after the page does. */
  function hush() {
    if (window.Voice) Voice.stop();
    [].forEach.call(document.querySelectorAll('.g1-said'), function (e) { e.classList.remove('g1-said'); });
  }
  G1.hush = hush;
  /* Reads a list aloud, one thing after another. Things on the page light up while they are read.
     French words get a French voice: those the lessons teach, and anything inside « ». */
  G1.say = function (list, onend) {
    hush();
    if (!window.Voice) { if (onend) onend(); return; }
    if (G1.course) Voice.topic(G1.topic ? 'lesson-' + G1.subject + '-' + G1.topic : null);
    Voice.say(G1.lines(list).map(function (line) {
      return {
        text: line.text, lang: line.lang,
        onstart: function () { if (line.on) line.on.classList.add('g1-said'); },
        onend: function () { if (line.on) line.on.classList.remove('g1-said'); }
      };
    }), { onend: onend });
  };
  /* The text of an element, with its French parts in « ». */
  function written(on) {
    if (on.lang || !on.querySelector('[lang=fr]')) return on.lang === 'fr' ? '«' + on.textContent + '»' : on.textContent;
    return [].map.call(on.childNodes, function (n) { return n.lang === 'fr' ? '«' + n.textContent + '»' : n.textContent; }).join('');
  }
  /* What G1.say reads for a list, line by line: { text, lang, on, raw }. raw is the text as the page shows it. */
  G1.lines = function (list) {
    var out = [];
    list.forEach(function (x) {
      var on = x.nodeType ? x : null, text = on ? written(on) : x;
      (isFrench(text, on) ? [text] : text.split(/(«[^»]*»)/)).forEach(function (part) {
        var lang = part[0] === '«' || isFrench(part, on) ? 'fr-CA' : 'en-CA';
        sentences(part.replace(/[«»]|\(e\)/g, '').replace(/^[\s,;:.]+(?=\p{L})/u, '')).forEach(function (s) {
          var said = sayable(s);
          if (/[\p{L}\d]/u.test(said)) out.push({ text: said, lang: lang, on: on, raw: s.trim() });
        });
      });
    });
    return out;
  };
  /* The same for a French text: speakers and choices ("content / contente") apart, and an English aside in English. */
  G1.french = function (text) {
    var out = [];
    text.split(/(\([^)]*\?\)|[«»]| \/ |(?:^| )– )/).forEach(function (part) {
      var aside = /^\((Who|What|Smaller|Where|How|Why)/.test(part);
      if (part === ' / ') return;
      sentences(part.replace(/[«»()]/g, '')).forEach(function (s) {
        var said = sayable(s.replace(/_+/g, '…').replace(/ — /g, ', ').replace(/(\d) \$ ?/g, '$1 dollars. ')).replace(/^[\s.,?!…]+/, '');
        if (/[\p{L}\d]/u.test(said)) out.push({ text: said, lang: aside ? 'en-CA' : 'fr-CA', on: null, raw: s.trim() });
      });
    });
    return out;
  };
  /* A few words, such as "table", are the same in both languages: choices go by the ones beside them. */
  var french = null;
  function isFrench(text, on) {
    if (!/fr$/.test(G1.subject)) return false;
    if (!french) {
      french = {};
      Object.keys(G1.data).forEach(function (id) {
        (G1.data[id].words || G1.data[id].pairs).forEach(function (p) { french[p[0]] = true; });
        G1.data[id].check.concat((G1.data[id].extra || []).map(function (x) { return [x.q, x.a].concat(x.others); })).forEach(function (c) { if (/in French\?$/.test(c[0])) c.slice(1).forEach(function (x) { french[x] = true; }); });
      });
    }
    return on ? [].every.call(on.parentNode.children, function (e) { return french[e.textContent]; }) : !!french[text];
  }
  /* For children who can't read yet: read every question aloud. Remembered for all the subjects. */
  G1.reading = function (on) {
    if (on !== undefined) write('g1read', on ? '1' : '');
    return !!read('g1read');
  };
  /* The two reading buttons above a question. things(): what to read. */
  G1.reader = function (parent, things) {
    function hear() { G1.say(things()); }
    G1.button('🔊 Read it to me', hear, parent, 'g1-quiet');
    var always = G1.button('', function () { if (G1.reading(!G1.reading())) hear(); else hush(); [].forEach.call(document.querySelectorAll('.g1-always'), label); }, parent, 'g1-quiet g1-always');
    function label(b) { b.textContent = G1.reading() ? '✓ Always reading' : 'Always read'; b.setAttribute('aria-pressed', String(G1.reading())); }
    label(always);
  };
  function stopReading() {
    if (speaking) speaking.textContent = '🔊 Read to me';
    speaking = null;
    hush();
  }
  function readCard(card, button) {
    var was = speaking;
    stopReading();
    if (was === button) return;
    speaking = button;
    button.textContent = '⏹ Stop';
    G1.say([].slice.call(card.querySelectorAll('.g1-words b,.g1-words .en,.g1-idea,.g1-learn li,.g1-try')), function () { if (speaking === button) stopReading(); });
  }

  /* ---------- the page ----------
     Every subject has the same four views, and the address says which one is showing:
       (nothing)       the course home
       #lesson=<key>   one lesson, in four steps
       #quiz or #quiz=<strand>
       #more=<key>     something for grown-ups; #games is the French games
     PAGE says how each page's own strand tabs and lesson buttons are found. They are hidden,
     but they still open the right part of the page. */
  var PAGE = {
    sci: { name: 'Science', tab: '.strand-tab[data-strand="$"]', lesson: function (id) { return '#strand-' + id[0] + ' .lesson-btn[data-lesson="' + id.slice(2) + '"]'; } },
    arts: { name: 'The Arts', tab: '#tab-$', lesson: '.lesson-btn[data-lesson="$"]' },
    hpe: { name: 'Health and PE', tab: '.strand-tab[data-strand="$"]', lesson: '.lesson-btn[data-lesson="$"]' },
    ss: { name: 'Social Studies', tab: '.tab-btn[data-strand="strand-$"]', lesson: '.lesson-nav-btn[data-lesson="$"]' },
    math: { name: 'Mathematics', tab: '#main-strand-tabs [data-strand="$"]', lesson: '.lesson-btn[data-lesson="$"]' },
    lang: { name: 'Language', tab: '.tab[data-strand="$"]', lesson: '.lnav [data-panel="$"]' },
    fr: { name: 'French', tab: '.stab[data-strand="$"]', lesson: function (id) { return '.ln[data-target="' + id.slice(2) + '"]'; } }
  };
  var ABOUT = {
    sci: 'Ask questions, try things out and find out how the world works.', arts: 'Dance, act, make music and make art.',
    hpe: 'Move, play, stay safe and look after your feelings.', ss: 'Find out about families, communities and the places people live.',
    math: 'Count, build, measure, find patterns and use money.', lang: 'Talk, read, write and crack the code of words.',
    fr: 'Listen, speak, read and write your first French words.'
  };
  var LIST = '.lesson-nav,.lesson-sidebar,.lnav';
  var page, cards = [], strands = [], extras = [], app, homeY = 0, view = '', el = G1.el;

  function find(rule, id) { return document.querySelector(typeof rule === 'function' ? rule(id) : rule.replace('$', id)); }
  function idOf(card) { return card.dataset.key.slice(G1.subject.length + 1); }
  function cardOf(id) { return cards.filter(function (c) { return idOf(c) === id; })[0]; }
  function strandOf(card) { return G1.data[idOf(card)].strand; }
  function lessonsIn(strand) { return cards.filter(function (c) { return strandOf(c) === strand; }); }
  function tabOf(strand) { return find(page.tab, G1.subject === 'math' ? strand.toUpperCase() : strand); }
  function isDone(card) { return read('g1check_' + card.dataset.key) !== null; }
  function a(href, text, parent, cls) { var x = el('a', cls || '', text, parent); x.href = href; return x; }

  G1.open = function (id) { location.hash = 'lesson=' + id; };

  function strandName(strand) {
    if (G1.course) return G1.course.strands[strand];
    var t = tabOf(strand), s = t.querySelector('.tab-en') || t;
    return s.textContent.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/^\s*(Strand )?[A-F]\d?\s*[·:]\s*|^\s*Strand [A-F]:\s*/, '').replace(/ & /g, ' and ').trim();
  }
  function titleOf(card) {
    if (G1.course) return G1.data[idOf(card)].title;
    var b = find(page.lesson, idOf(card)), en = b.querySelector('.ln-en');
    var c = (en || b).cloneNode(true);
    [].forEach.call(c.querySelectorAll('[class*="num"]'), function (n) { n.remove(); });
    return c.textContent.replace(/^\s*\d+(?!D )\s*[.·]?\s*/, '').replace(/^[\s\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]+/u, '').split(' — ')[0].trim();
  }

  /* The French under a title. */
  function frenchOf(card) {
    if (G1.course) return G1.data[idOf(card)].french;
    var fr = find(page.lesson, idOf(card)).querySelector('[lang="fr"]');
    return fr && fr.textContent;
  }
  /* Shows a lesson's own part of the page. */
  function reveal(card) {
    if (G1.course) { cards.forEach(function (c) { c.parentNode.hidden = c !== card; }); return; }
    tabOf(strandOf(card)).click();
    find(page.lesson, idOf(card)).click();
  }

  /* ---------- course home ---------- */
  function current() {
    var last = cardOf(read('g1last_' + G1.subject) || '');
    if (last && !isDone(last)) return last;
    var from = last ? cards.indexOf(last) + 1 : 0, rest = cards.slice(from).concat(cards.slice(0, from));
    return rest.filter(function (c) { return !isDone(c); })[0] || cards[0];
  }
  function lessonCard(parent, card, n) {
    var x = a('#lesson=' + idOf(card), null, el('li', '', null, parent), 'kl-card' + (isDone(card) ? ' done' : ''));
    el('span', 'kl-num', isDone(card) ? '✓' : String(n), x);
    var t = el('span', '', null, x);
    el('strong', '', titleOf(card), t);
    var fr = frenchOf(card);
    if (fr) el('small', '', fr, t).lang = 'fr';
    if (isDone(card)) el('small', '', 'Done', t);
  }
  function drawHome() {
    var now = current(), done = cards.filter(isDone).length, stars = 0;
    cards.forEach(function (c) { stars += G1.stars('g1prac_' + c.dataset.key); });
    [''].concat(strands).forEach(function (s) { stars += G1.stars('g1prac_' + G1.subject + '-quiz-' + (s || 'all')); });
    var hero = el('header', 'kl-hero', null, app);
    el('h1', '', page.name, hero);
    el('p', '', G1.course ? G1.course.about : ABOUT[G1.subject], hero);
    var row = el('div', 'g1-herorow', null, hero);
    a('#lesson=' + idOf(now), (done || read('g1last_' + G1.subject) ? 'Carry on: ' : 'Start: ') + titleOf(now), row, 'kl-btn');
    a('#quiz', 'Take a quiz', row, 'g1-ghost');
    if (G1.subject === 'fr') a('#games', 'Play games', row, 'g1-ghost');
    var st = el('div', 'kl-stats', null, hero);
    [[done, ' of ' + cards.length + ' lessons done'], [stars, stars === 1 ? ' star' : ' stars']].forEach(function (x) { var s = el('span', '', null, st); el('b', '', String(x[0]), s); s.append(x[1]); });

    var main = el('main', 'kl-page', null, app);
    strands.forEach(function (s) {
      var mates = lessonsIn(s), d = mates.filter(isDone).length;
      var part = el('details', 'g1-strand', null, main), sum = el('summary', '', null, part);
      part.open = s === strandOf(now);
      el('h2', '', strandName(s), sum);
      el('span', 'kl-soft', d ? d + ' of ' + mates.length + ' done' : mates.length + ' lessons', sum);
      var ul = el('ul', 'kl-cards', null, part);
      mates.forEach(function (c, i) { lessonCard(ul, c, i + 1); });
      var q = a('#quiz=' + s, null, el('li', '', null, ul), 'kl-card g1-quizcard');
      el('span', 'kl-num', '?', q);
      var t = el('span', '', null, q);
      el('strong', '', strandName(s) + ' quiz', t);
      el('small', '', 'Easy, Medium or Hard', t);
    });
    var more = el('details', 'kl-more', null, main);
    el('summary', '', 'For grown-ups', more);
    if (G1.course) { G1.course.grownUps(more, strands, lessonsIn, titleOf, idOf); return; }
    el('p', 'kl-soft', 'Word lists, skill checklists and planning notes. The full-length version of each lesson is at the bottom of that lesson, under “Want more?”.', more);
    var groups = {};
    extras.forEach(function (x) { (groups[x.group] = groups[x.group] || []).push(x); });
    Object.keys(groups).forEach(function (g) {
      el('h3', '', g, more);
      var ul = el('ul', 'g1-links', null, more);
      groups[g].forEach(function (x) { a('#more=' + x.key, x.name, el('li', '', null, ul)); });
    });
  }

  /* The line above everything but the course home: where you are, and the way back. */
  function drawTop(where, title, fr) {
    var top = el('div', 'kl-page kl-narrow g1-head', null, app), crumb = el('nav', 'kl-crumb', null, top);
    crumb.setAttribute('aria-label', 'Back');
    a('#', '← ' + page.name, crumb);
    el('span', '', where, crumb);
    var h = el('h1', '', title, top);
    h.tabIndex = -1;
    if (fr) el('p', 'kl-soft', fr, top).lang = 'fr';
    return top;
  }

  /* ---------- finding extras: every button in the page's own lists that isn't a lesson ---------- */
  function findExtras() {
    var lessons = cards.map(function (c) { return find(page.lesson, idOf(c)); });
    [].forEach.call(document.querySelectorAll('.lesson-btn,.lesson-nav-btn,.sidebar-extra-btn,.lnav button,.tab-btn,.tab[data-strand="start"]'), function (b) {
      var d = b.dataset, list = b.closest(LIST), strand = null;
      if (lessons.indexOf(b) >= 0 || (G1.subject === 'ss' && /^strand-/.test(d.strand))) return;
      lessons.forEach(function (l, i) { if (list && l.closest(LIST) === list) strand = strandOf(cards[i]); });
      if (G1.subject === 'ss') strand = d.strand.slice(-1);
      var en = b.querySelector('.ln-en') || b, name = en.textContent.replace(/^(Aa|✓)/, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B50}]/gu, '').split(' · ')[0].trim();
      if (/vocab|word wall/i.test(name)) name = 'Word list';
      if (/^progress|progress tracker/i.test(name)) name = 'Skills checklist';
      if (d.strand === 'start') name = 'How to use this course';
      extras.push({ key: d.extra || d.lesson || d.panel || d.target || d.strand, name: name, group: strand ? strandName(strand) : 'Planning', strand: strand || (list ? 'start' : ''), button: b });
    });
    extras.sort(function (x, y) { return (x.group === 'Planning' ? 0 : 1) - (y.group === 'Planning' ? 0 : 1); });
  }

  /* ---------- showing a view ---------- */
  function go() {
    var h = decodeURIComponent(location.hash).slice(1), i = h.indexOf('='), what = i < 0 ? h : h.slice(0, i), id = i < 0 ? '' : h.slice(i + 1);
    var card = what === 'lesson' && cardOf(id), extra = what === 'more' && extras.filter(function (x) { return x.key === id; })[0];
    if (view === 'home') homeY = window.scrollY;
    stopReading();
    var popup = document.querySelector('#gov .gov-x');
    if (popup) popup.click();
    app.textContent = '';
    var title = page.name;
    if (card) {
      var mates = lessonsIn(strandOf(card));
      view = 'lesson';
      title = titleOf(card);
      drawTop(strandName(strandOf(card)) + ', lesson ' + (mates.indexOf(card) + 1) + ' of ' + mates.length, title, frenchOf(card));
      reveal(card);
      G1.topic = id;
      write('g1last_' + G1.subject, id);
      step(card, 0);
    } else if (extra) {
      view = 'more';
      title = extra.name;
      drawTop('For grown-ups', extra.group === 'Planning' ? title : extra.group + ': ' + title.toLowerCase());
      if (extra.strand && G1.subject !== 'ss') tabOf(extra.strand).click();
      extra.button.click();
    } else if (what === 'quiz') {
      view = 'quiz';
      title = page.name + ' quiz';
      var top = drawTop('Quiz', title);
      G1.quiz(el('div', 'kl-panel g1-quiz', null, top), strands.map(function (s) { return [s, strandName(s)]; }), strands.indexOf(id) >= 0 ? id : '');
    } else if (what === 'games' && G1.subject === 'fr') {
      view = 'games';
      title = 'French games';
      drawTop('Games', title);
      tabOf('play').click();
      if (G1.onGames) G1.onGames();
    } else {
      view = 'home';
      drawHome();
    }
    document.documentElement.dataset.g1view = view;
    if (G1.subject === 'fr') document.body.classList.toggle('child-mode', view !== 'more');
    document.title = (view === 'home' ? '' : title + ' · ') + (G1.course ? G1.course.grade : 'Grade 1') + ' ' + page.name;
    window.scrollTo({ top: view === 'home' ? homeY : 0, behavior: 'instant' });
    var head = app.querySelector('h1');
    if (view !== 'home') head.focus({ preventScroll: true });
  }

  /* ---------- a lesson in four steps ---------- */
  var STEPS = [['learn', 'Learn'], ['play', 'Play'], ['check', 'Check'], ['practise', 'Practise']];

  function step(card, n) {
    stopReading();
    card.parentNode.dataset.g1step = STEPS[n][0];
    [].forEach.call(card.querySelectorAll('.g1-steps button'), function (b, i) { if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    var foot = card.querySelector('.g1-foot'), i = cards.indexOf(card);
    foot.textContent = '';
    if (n) G1.button('← ' + STEPS[n - 1][1], function () { move(card, n - 1); }, foot, 'kl-btn-2');
    else if (cards[i - 1]) a('#lesson=' + idOf(cards[i - 1]), '← Lesson before', foot, 'kl-btn-2');
    if (n < 3) G1.button('Next: ' + STEPS[n + 1][1], function () { move(card, n + 1); }, foot, 'kl-btn');
    else if (cards[i + 1]) a('#lesson=' + idOf(cards[i + 1]), 'Next lesson: ' + titleOf(cards[i + 1]), foot, 'kl-btn');
    else a('#quiz', 'Take the big quiz', foot, 'kl-btn');
    mark(card);
  }
  function move(card, n) {
    step(card, n);
    window.scrollTo({ top: 0, behavior: 'instant' });
    card.querySelectorAll('.g1-steps button')[n].focus({ preventScroll: true });
  }
  function mark(card) {
    var key = card.dataset.key, done = [null, read('g1play_' + key), read('g1check_' + key), read('g1prac_' + key)];
    [].forEach.call(card.querySelectorAll('.g1-steps button'), function (b, i) { b.classList.toggle('done', !!done[i]); });
  }
  function dress(card) {
    var id = idOf(card), d = G1.data[id], key = card.dataset.key, box = card.parentNode, parts = {};
    var checkHead = card.querySelector('.g1-q').previousElementSibling, kids = [].slice.call(card.children), at = kids.indexOf(checkHead);
    STEPS.forEach(function (s) { parts[s[0]] = el('div', 'g1-part-' + s[0], null, card); });
    kids.forEach(function (k, i) { parts[i < at ? 'learn' : 'check'].appendChild(k); });
    if (G1.walk) G1.walk(parts.learn, id);
    G1.play(parts.play, d, function () { write('g1play_' + key, '1'); mark(card); });
    G1.practice(el('div', '', null, parts.practise), id, 'g1prac_' + key, function () { mark(card); });
    var bar = el('nav', 'g1-steps');
    bar.setAttribute('aria-label', 'Steps in this lesson');
    STEPS.forEach(function (s, n) { var b = G1.button('', function () { move(card, n); }, bar); el('i', '', String(n + 1), b); el('span', '', s[1], b); });
    card.insertBefore(bar, card.firstChild);
    el('div', 'kl-foot g1-foot', null, card);
    /* The page's own lesson heading has the curriculum codes, so it goes with the full-length lesson. */
    var more = box.querySelector(':scope > .g1-more'), heads = [].slice.call(box.children, 0, [].indexOf.call(box.children, card));
    if (more) heads.reverse().forEach(function (h) { more.querySelector('summary').after(h); });
    if (more) more.classList.add('kl-more');
  }

  /* French words are already on each card, so its activity is built from them. */
  function frenchData(card) {
    var seen = {}, pairs = [].map.call(card.querySelectorAll('.g1-words .ph'), function (p) {
      return [p.querySelector('b').textContent.trim(), p.querySelector('.en').textContent.trim()];
    }).filter(function (p) { return !seen[p[0]] && !seen[p[1]] && (seen[p[0]] = seen[p[1]] = true); });
    var check = [].map.call(card.querySelectorAll('.g1-q'), function (q) {
      var title = q.querySelector('legend');
      title.textContent = title.textContent.replace(/« /g, '«\u00A0').replace(/ »/g, '\u00A0»'); /* keeps the quote marks on the same line as the word */
      var ok = q.querySelector('[data-ok]').textContent, all = [].map.call(q.querySelectorAll('.g1-opt'), function (b) { return b.textContent; });
      return [q.querySelector('legend').textContent, ok].concat(all.filter(function (x) { return x !== ok; }));
    });
    return { kind: 'match', ask: 'French and English', say: 'fr-CA', pairs: pairs, check: check, strand: idOf(card)[2] };
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (G1.course) G1.course.build();
    cards = [].slice.call(document.querySelectorAll('.g1'));
    page = G1.course || PAGE[G1.subject];
    if (G1.subject === 'fr') {
      G1.data = {};
      cards.sort(function (x, y) { return idOf(x)[2] < idOf(y)[2] ? -1 : idOf(x)[2] > idOf(y)[2] ? 1 : idOf(x).slice(3) - idOf(y).slice(3); });
      cards.forEach(function (c) { G1.data[idOf(c)] = frenchData(c); });
      var ctrls = document.querySelector('.ctrls'), play = document.querySelector('#strand-play');
      if (ctrls && play) play.insertBefore(ctrls, play.firstChild);
    }
    cards.forEach(function (c) { if (strands.indexOf(strandOf(c)) < 0) strands.push(strandOf(c)); });
    if (!G1.course) findExtras();
    cards.forEach(function (card) {
      dress(card);
      startCheck(card);
      var button = card.querySelector('.g1-top .g1-read');
      if (!button) return;
      button.onclick = function () { readCard(card, button); };
    });
    app = el('div', '');
    app.id = 'g1-app';
    document.body.insertBefore(app, document.body.querySelector(G1.course ? 'main' : 'header'));
    window.addEventListener('pagehide', stopReading);
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    /* Day or night follows the choice made on the site's home page, then the device. */
    var theme = read('portal-theme');
    if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
    else document.documentElement.removeAttribute('data-theme');
    G1.keepOldScores();
    go();
    window.addEventListener('popstate', go);
    /* A link inside the older pages can open a lesson too; keep the address in step. */
    document.addEventListener('click', function (e) {
      if (app.contains(e.target) || !e.isTrusted) return;
      setTimeout(function () {
        var seen = cards.filter(function (c) { return c.offsetParent; })[0];
        if (seen && location.hash !== '#lesson=' + idOf(seen)) G1.open(idOf(seen));
      }, 0);
    });
  });
})();
