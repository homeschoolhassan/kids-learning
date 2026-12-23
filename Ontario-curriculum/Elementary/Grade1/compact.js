/* Shared by all Grade 1 pages: the lesson card, the 3-question check, "Read to me", and moving between
   lessons, activities and quizzes. Loads after play.js, practice.js and data-<subject>.js. */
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
        b.classList.remove('ok', 'no');
        box.appendChild(b);
        b.onclick = function () {
          if (b.hasAttribute('data-ok')) {
            b.classList.add('ok');
            [].forEach.call(box.children, function (x) { x.disabled = true; });
            msg.textContent = missed ? '✓ You got it!' : '⭐ Right the first time!';
            done++;
            if (!missed) firstTry++;
            if (done === questions.length) finish();
          } else {
            missed = true;
            b.classList.add('no');
            b.disabled = true;
            msg.textContent = 'Not quite. Try again!';
          }
        };
      });
      msg.textContent = '';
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
      b.type = 'button'; b.className = 'g1-again'; b.textContent = '↻ Try again';
      b.onclick = function () { startCheck(card); };
      end.appendChild(b);
    }
    var best = read(key);
    show(best === null ? '' : 'Your best: ' + best + ' of ' + questions.length, false);
  }

  /* ---------- reading aloud ---------- */
  var speaking = null;
  G1.canSpeak = !!window.speechSynthesis;
  G1.speak = function (text, lang, onend) {
    if (!G1.canSpeak) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/→/g, ', then ').replace(/_+/g, ' blank ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ''));
    u.lang = lang || 'en-CA';
    u.rate = 0.9;
    if (onend) u.onend = onend;
    window.speechSynthesis.speak(u);
  };
  function stopReading() {
    if (speaking) speaking.textContent = '🔊 Read to me';
    speaking = null;
    window.speechSynthesis.cancel();
  }
  function readCard(card, button) {
    var was = speaking;
    stopReading();
    if (was === button) return;
    speaking = button;
    button.textContent = '⏹ Stop';
    G1.speak([].map.call(card.querySelectorAll('.g1-idea,.g1-learn li,.g1-try'), function (e) { return e.textContent; }).join(' '), 'en-CA', function () { if (speaking === button) stopReading(); });
  }

  /* ---------- moving around ----------
     How each page's own strand tabs, lesson buttons and quiz are found. */
  var PAGE = {
    sci: { tab: '.strand-tab[data-strand="$"]', lesson: function (id) { return '#strand-' + id[0] + ' .lesson-btn[data-lesson="' + id.slice(2) + '"]'; }, quiz: 'Q', strands: '#qzStrandChips [data-val="$"]', panel: '#strand-Q' },
    arts: { tab: '#tab-$', lesson: '.lesson-btn[data-lesson="$"]', quiz: 'quiz', panel: '#panel-quiz' },
    hpe: { tab: '.strand-tab[data-strand="$"]', lesson: '.lesson-btn[data-lesson="$"]', quiz: '', strands: '#qz-strand-row [data-val="$"]', panel: '#qz-start' },
    ss: { tab: '.tab-btn[data-strand="strand-$"]', lesson: '.lesson-nav-btn[data-lesson="$"]', quiz: '', strands: '#strand-group [data-val="$"]', panel: '#quiz-start' },
    math: { tab: '#main-strand-tabs [data-strand="$"]', lesson: '.lesson-btn[data-lesson="$"]', quiz: 'Q', strands: '.sf-btn[data-s="$"]', panel: '.strand-panel[data-strand="Q"]' },
    lang: { tab: '.tab[data-strand="$"]', lesson: '.lnav [data-panel="$"]', quiz: 'Q', panel: '#strand-Q' },
    fr: { tab: '.stab[data-strand="$"]', lesson: function (id) { return '.ln[data-target="' + id.slice(2) + '"]'; } }
  };
  var page, cards = [], here = '', moving = false;

  function find(rule, id) { return document.querySelector(typeof rule === 'function' ? rule(id) : rule.replace('$', id)); }
  function idOf(card) { return card.dataset.key.slice(G1.subject.length + 1); }
  function cardOf(id) { return cards.filter(function (c) { return idOf(c) === id; })[0]; }
  function lessonsIn(strand) { return cards.filter(function (c) { return G1.data[idOf(c)].strand === strand; }); }
  function quizTab() {
    return page.quiz ? find(page.tab, page.quiz) : [].filter.call(document.querySelectorAll('.strand-tab,.tab-btn'), function (b) { return /quiz/i.test(b.textContent); })[0];
  }
  function toTop(e) { if (e) e.scrollIntoView({ block: 'start', behavior: 'auto' }); }

  G1.open = function (id) {
    var d = G1.data[id], card = cardOf(id);
    if (!card) return;
    moving = true;
    find(page.tab, G1.subject === 'math' ? d.strand.toUpperCase() : d.strand).click();
    find(page.lesson, id).click();
    moving = false;
    find(page.tab, G1.subject === 'math' ? d.strand.toUpperCase() : d.strand).scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' });
    toTop(card);
    remember();
  };
  G1.openQuiz = function (strand) {
    var card = lessonsIn(strand || G1.data[idOf(cards[0])].strand)[0];
    if (G1.subject === 'fr') { frenchQuiz(strand); return; }
    moving = true;
    quizTab().click();
    if (strand && page.strands) {
      var b = find(page.strands, G1.subject === 'ss' || G1.subject === 'math' ? strand.toUpperCase() : strand);
      if (b) b.click();
    } else if (strand && G1.subject === 'arts') {
      [].forEach.call(document.querySelectorAll('.strand-cb'), function (c) { c.checked = c.value.toLowerCase().indexOf(G1.data[idOf(card)].strand) === 0; });
    } else if (strand && G1.pickStrand) G1.pickStrand(strand);
    moving = false;
    window.scrollTo(0, 0);
    remember();
  };

  /* French has no big quiz of its own, so all its lessons share one practice window. */
  function frenchQuiz(strand) {
    var box = document.querySelector('.g1-dialog');
    if (!box) {
      box = G1.el('dialog', 'g1 g1-dialog', null, document.body);
      box.addEventListener('close', remember);
    }
    box.textContent = '';
    G1.el('h2', 'g1-idea', '🏆 French quiz' + (strand ? ': ' + strandName(strand) : ''), box);
    var area = G1.el('div', '', null, box);
    G1.practice(area, (strand ? lessonsIn(strand) : cards).map(idOf), 'g1prac_fr-' + (strand || 'all'));
    var row = G1.el('div', 'g1-opts g1-foot', null, box);
    if (strand) G1.button('Quiz on every strand', function () { frenchQuiz(); }, row);
    G1.button('✖ Close', function () { box.close(); }, row);
    if (!box.open) box.showModal();
    remember();
  }

  /* Keeps the address in step with the page, so links and the Back button work. */
  function whereAmI() {
    var dialog = document.querySelector('.g1-dialog');
    if (dialog && dialog.open) return '#quiz';
    var seen = cards.filter(function (c) { return c.offsetParent; })[0];
    if (seen) return '#lesson=' + idOf(seen);
    var quiz = page.panel && document.querySelector(page.panel);
    return quiz && quiz.offsetParent ? '#quiz' : '';
  }
  function remember() {
    if (moving) return;
    var now = whereAmI();
    if (!now || now === here) return;
    here = now;
    history.pushState(null, '', now);
  }
  function go() {
    var h = decodeURIComponent(location.hash), dialog = document.querySelector('.g1-dialog');
    here = h;
    if (dialog && dialog.open && h !== '#quiz') dialog.close();
    if (h === '#quiz') G1.openQuiz();
    else if (h.indexOf('#lesson=') === 0 && G1.data[h.slice(8)]) G1.open(h.slice(8));
  }

  /* ---------- the lesson card ---------- */
  function strandName(strand) {
    var t = find(page.tab, G1.subject === 'math' ? strand.toUpperCase() : strand), s = t.querySelector('.tab-en') || t;
    return s.textContent.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/^\s*(Strand )?[A-F]\d?\s*[·:]\s*|^\s*Strand [A-F]:\s*/, '').trim();
  }
  function titleOf(card) {
    var b = find(page.lesson, idOf(card)), en = b.querySelector('.ln-en');
    var c = (en || b).cloneNode(true);
    [].forEach.call(c.querySelectorAll('[class*="num"]'), function (n) { n.remove(); });
    return c.textContent.replace(/^\s*\d+(?!D )\s*[.·]?\s*/, '').split(' — ')[0].trim();
  }
  function mark(card) {
    var id = idOf(card), done = {
      play: read('g1play_' + card.dataset.key), check: read('g1check_' + card.dataset.key), practise: read('g1prac_' + card.dataset.key)
    };
    [].forEach.call(card.querySelectorAll('.g1-steps button'), function (b) { b.classList.toggle('done', !!done[b.dataset.to]); });
    var b = find(page.lesson, id);
    if (b) b.toggleAttribute('data-g1done', done.check !== null); /* an attribute, because some pages reset their buttons' classes */
  }
  function dress(card, i) {
    var id = idOf(card), d = G1.data[id], mates = lessonsIn(d.strand), el = G1.el;
    /* activity */
    var play = el('div', 'g1-part-play');
    el('h3', 'g1-h', '🎮 Play and learn', play);
    G1.play(play, d, function () { write('g1play_' + card.dataset.key, '1'); mark(card); });
    var check = card.querySelector('.g1-q').previousElementSibling;
    card.insertBefore(play, check);
    /* practice */
    var prac = el('div', 'g1-part-prac', null, card);
    el('h3', 'g1-h', '🏆 Practise: pick your level', prac);
    G1.practice(el('div', '', null, prac), [id], 'g1prac_' + card.dataset.key, function () { mark(card); });
    /* steps at the top */
    var bar = el('div', 'g1-steps');
    el('span', 'g1-where', strandName(d.strand) + ' · Lesson ' + (mates.indexOf(card) + 1) + ' of ' + mates.length, bar);
    [['🎮 Play', 'play', play], ['✅ Check', 'check', check], ['🏆 Practise', 'practise', prac]].forEach(function (s) {
      G1.button(s[0], function () { toTop(s[2]); }, bar).dataset.to = s[1];
    });
    card.insertBefore(bar, card.firstChild);
    /* links to what comes next */
    var foot = el('nav', 'g1-foot', null, card);
    foot.setAttribute('aria-label', 'Lessons');
    link(foot, cards[i - 1], '← Back to', 'g1-btn');
    G1.button('🏆 ' + strandName(d.strand) + ' quiz', function () { G1.openQuiz(d.strand); }, foot);
    if (cards[i + 1]) link(foot, cards[i + 1], 'Next lesson:', 'g1-btn g1-go');
    else G1.button('Next: the big quiz 🎉', function () { G1.openQuiz(); }, foot, 'g1-btn g1-go');
    mark(card);
  }
  function link(foot, card, words, cls) {
    if (!card) return;
    var b = G1.button('', function () { G1.open(idOf(card)); }, foot, cls);
    G1.el('small', '', words, b);
    G1.el('b', '', titleOf(card), b);
  }

  /* French words are already on each card, so its activity is built from them. */
  function frenchData(card) {
    var seen = {}, pairs = [].map.call(card.querySelectorAll('.g1-words .ph'), function (p) {
      return [p.querySelector('b').textContent.trim(), p.querySelector('.en').textContent.trim()];
    }).filter(function (p) { return !seen[p[0]] && !seen[p[1]] && (seen[p[0]] = seen[p[1]] = true); });
    var check = [].map.call(card.querySelectorAll('.g1-q'), function (q) {
      var ok = q.querySelector('[data-ok]').textContent, all = [].map.call(q.querySelectorAll('.g1-opt'), function (b) { return b.textContent; });
      return [q.querySelector('legend').textContent, ok].concat(all.filter(function (x) { return x !== ok; }));
    });
    return { kind: 'match', ask: 'French and English', say: 'fr-CA', pairs: pairs, check: check, strand: idOf(card)[2] };
  }

  document.addEventListener('DOMContentLoaded', function () {
    cards = [].slice.call(document.querySelectorAll('.g1'));
    page = PAGE[G1.subject];
    if (G1.subject === 'fr') {
      G1.data = {};
      cards.sort(function (a, b) { return idOf(a)[2] < idOf(b)[2] ? -1 : idOf(a)[2] > idOf(b)[2] ? 1 : idOf(a).slice(3) - idOf(b).slice(3); });
      cards.forEach(function (c) { G1.data[idOf(c)] = frenchData(c); });
      var tab = G1.button('🏆 Quiz', function () { G1.openQuiz(); }, document.querySelector('.stab').parentNode, 'stab g1-quiztab');
      tab.title = 'French quiz';
    }
    cards.forEach(function (card, i) {
      dress(card, i);
      startCheck(card);
      var button = card.querySelector('.g1-top .g1-read');
      if (!button) return;
      if (!G1.canSpeak) { button.hidden = true; return; }
      button.onclick = function () { readCard(card, button); };
    });
    if (G1.canSpeak) window.addEventListener('pagehide', stopReading);
  });
  window.addEventListener('load', function () {
    if (location.hash) go();
    else { here = whereAmI(); if (here) history.replaceState(null, '', here); }
    window.addEventListener('popstate', go);
    /* The page's own tabs and lesson buttons update the address too. */
    document.addEventListener('click', function () {
      setTimeout(function () {
        var before = here;
        remember();
        /* On a phone the lesson list sits above the lesson, so go straight to the lesson. */
        if (here !== before && here.indexOf('#lesson=') === 0 && window.innerWidth <= 760) toTop(cardOf(here.slice(8)));
      }, 0);
    });
  });
})();
