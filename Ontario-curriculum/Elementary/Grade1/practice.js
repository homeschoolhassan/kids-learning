/* Grade 1 practice: turns each lesson's activity and quick check into Easy, Medium and Hard questions.
   Easy has 2 choices, Medium has 3, and Hard has 4 and asks the question a harder way.
   A question is { q, a, o, k }: the text, the right answer, all the choices, and the lesson key. */
(function () {
  'use strict';

  var G1 = window.G1 = window.G1 || {};
  var el = G1.el, button = G1.button, shuffle = G1.shuffle, rnd = G1.rnd;
  var LEVELS = [null, ['🌱', 'Easy'], ['🌟', 'Medium'], ['🚀', 'Hard']];
  var LENGTH = [0, 6, 8, 10];

  function pick(list, n) { return shuffle(list).slice(0, n); }
  function ask(q, a, others, n) { return { q: q, a: String(a), o: shuffle([String(a)].concat(pick(others, n - 1).map(String))) }; }

  var FROM = {
    sort: function (d, level) {
      var out = [];
      d.bins.forEach(function (bin, i) {
        var rest = [];
        d.bins.forEach(function (b, j) { if (j !== i) rest = rest.concat(b[1]); });
        if (level === 1) {
          bin[1].forEach(function (x) { out.push(ask(x + '\n' + d.ask, bin[0], d.bins.filter(function (b) { return b !== bin; }).map(function (b) { return b[0]; }), 2)); });
        } else if (level === 2) {
          bin[1].forEach(function (x) { out.push(ask(d.ask + '\nWhich one fits “' + bin[0] + '”?', x, rest, 3)); });
        } else {
          rest.forEach(function (x) { out.push(ask(d.ask + '\nWhich one does NOT fit “' + bin[0] + '”?', x, bin[1], 4)); });
        }
      });
      return out;
    },
    match: function (d, level) {
      return d.pairs.map(function (p) {
        var from = level === 3 ? 1 : 0, to = 1 - from;
        return ask((d.ask || 'Find the match') + '\n' + p[from], p[to], d.pairs.filter(function (x) { return x !== p; }).map(function (x) { return x[to]; }), level + 1);
      });
    },
    order: function (d, level) {
      var out = [], s = d.items;
      s.forEach(function (x, i) {
        var rest = s.filter(function (y, j) { return y !== x && j !== i + 1; });
        if (level === 1 && i < s.length - 1) out.push(ask(d.ask + '\nWhich one comes first?', x, s.slice(i + 1), 2));
        if (level === 2 && i < s.length - 1) out.push(ask(d.ask + '\nWhat comes right after “' + x + '”?', s[i + 1], rest, 3));
        if (level === 3 && i > 0) out.push(ask(d.ask + '\nWhat comes right before “' + x + '”?', s[i - 1], s.filter(function (y, j) { return y !== x && j !== i - 1; }), 4));
      });
      return out;
    }
  };

  /* Maths lessons where fresh numbers are better than a fixed list. */
  function near(a, n) { var o = []; [1, -1, 2, -2, 10, 3, 5].forEach(function (k) { if (a + k >= 0) o.push(a + k); }); return o.slice(0, n + 2); }
  var MAKE = {
    'lesson-B-1': function (l) { var n = rnd(2, [0, 10, 20, 49][l]); return l === 3 ? ask('What number comes right before ' + n + '?', n - 1, [n + 1, n - 2, n + 2, n], 4) : ask('What number comes right after ' + n + '?', n + 1, [n - 1, n + 2, n], l + 1); },
    'lesson-B-2': function (l) { var n = rnd(1, [0, 5, 8, 10][l]); return ask('How many dots?\n' + '●●●●●●●●●●'.slice(0, n).replace(/(●{5})(?=●)/, '$1  '), n, near(n, l), l + 1); },
    'lesson-B-3': function (l) { var t = rnd(1, l + 1), o = rnd(0, 9), n = t * 10 + o; return ask(t + (t === 1 ? ' ten' : ' tens') + ' and ' + o + (o === 1 ? ' one' : ' ones') + ' make…', n, [n + 10, n + 1, n - 10 > 0 ? n - 10 : n + 20, n + 2], l + 1); },
    'lesson-B-4': function (l) { var s = [], top = [0, 10, 20, 50][l]; while (s.length < l + 1) { var x = rnd(1, top); if (s.indexOf(x) < 0) s.push(x); } var a = Math[l === 3 ? 'min' : 'max'].apply(null, s); return ask('Which number is the ' + (l === 3 ? 'smallest' : l === 2 ? 'greatest' : 'greater one') + '?', a, s.filter(function (x) { return x !== a; }), l + 1); },
    'lesson-B-5': function (l) { var s = rnd(2, [0, 6, 12, 20][l]), a = rnd(1, s - 1); return ask(a + ' + ' + (s - a) + ' = ?', s, near(s, l), l + 1); },
    'lesson-B-6': function (l) { var s = rnd(2, [0, 6, 12, 20][l]), a = rnd(1, s); return ask(s + ' − ' + a + ' = ?', s - a, near(s - a, l), l + 1); },
    'lesson-C-2': function (l) { var by = [0, 1, 2, [2, 5, 10][rnd(0, 2)]][l], down = l === 3 && Math.random() < 0.5, n = down ? by * rnd(4, 8) : by * rnd(1, 5), k = down ? -by : by; return ask('What comes next?\n' + [n, n + k, n + 2 * k].join(', ') + ', ?', n + 3 * k, near(n + 3 * k, l), l + 1); },
    'lesson-C-4': function (l) { var s = rnd(3, [0, 5, 10, 20][l]), a = rnd(1, s - 1); return ask('What number is hiding?\n' + a + ' + ? = ' + s, s - a, near(s - a, l), l + 1); },
    'lesson-E-6': function (l) { var h = rnd(1, 12), half = l > 1 && Math.random() < 0.6, face = String.fromCodePoint((half ? 0x1F55C : 0x1F550) + h - 1), end = half ? ':30' : ':00'; return ask('What time is it?\n' + face, h + end, [h % 12 + 1 + end, (h + 9) % 12 + 1 + end, h + (half ? ':00' : ':30')], l + 1); },
    'lesson-F-2': function (l) { var d = rnd(1, 4), n = rnd(1, 3), q = l === 3 ? 1 : 0, s = l === 1 ? d * 10 : d * 10 + n * 5 + q * 25; return ask('How much money?\n' + (q ? '1 quarter + ' : '') + d + (d === 1 ? ' dime' : ' dimes') + (l === 1 ? '' : ' + ' + n + (n === 1 ? ' nickel' : ' nickels')), s + '¢', [s + 5 + '¢', s + 10 + '¢', s + 15 + '¢'], l + 1); }
  };

  /* All questions for one lesson at one level (1 easy, 2 medium, 3 hard). */
  G1.questions = function (id, level) {
    var d = G1.data[id], out = FROM[d.kind](d, level);
    (d.check || []).forEach(function (c) { out.push(ask(c[0], c[1], c.slice(2), level + 1)); });
    if (G1.subject === 'math' && MAKE[id]) for (var i = 0; i < 12; i++) out.push(MAKE[id](level));
    var seen = {};
    return out.filter(function (q) {
      var t = q.q + '|' + q.a;
      if (seen[t]) return false;
      q.k = id;
      return (seen[t] = true);
    });
  };

  /* Questions worded alike ("What is 3 + 4?", "What is 5 + 2?") share one of 8 families, so a quiz doesn't fill up with them. */
  function family(text) {
    var words = text.replace(/[“"][^”"]*[”"]/g, '').replace(/[^A-Za-z ]/g, ' ').trim().split(/\s+/).slice(0, 4).join(' '), n = 0;
    for (var i = 0; i < words.length; i++) n = (n * 31 + words.charCodeAt(i)) % 9973;
    return n % 8;
  }

  /* Every question for some strands at one level: the lessons' own, then the extra quiz questions. */
  function strandPool(strand, level) {
    var pool = [];
    Object.keys(G1.data).forEach(function (id) { if (!strand || G1.data[id].strand === strand) pool = pool.concat(G1.questions(id, level)); });
    (G1.bank || []).forEach(function (r) {
      if (r[6] !== level || (strand && r[5] !== strand)) return;
      var q = { q: r[0], a: r[1], h: r[3], why: r[4], k: 'extra-' + r[5] + family(r[0]) }, tf = /^(True|False)$/.test(r[1]);
      if (tf) q.o = ['True', 'False'];
      else if (r[2]) q.o = shuffle([r[1]].concat(pick(r[2], level)));
      else if (level === 1 && /^\d+$/.test(r[1])) q.o = ask('', +r[1], near(+r[1], 1), 3).o; /* easy: choose the number instead of typing it */
      pool.push(q);
    });
    return pool;
  }

  function read(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }
  function save(key, level, n) {
    var s = read(key);
    s[level] = Math.max(n, s[level] || 0);
    try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) { /* private mode: just don't save */ }
  }
  G1.stars = function (key) { var s = read(key); return (s[1] || 0) + (s[2] || 0) + (s[3] || 0); };

  /* Best scores from the quizzes these pages had before. A percentage at a known level becomes stars.
     Points can't: the old quizzes gave them for speed and streaks too, so those are shown as they are. */
  var BEFORE = {
    math: function (star) {
      var old = read('quiz_g1_best');
      Object.keys(old).forEach(function (k) {
        var p = k.split('_'), level = ['easy', 'medium', 'hard'].indexOf(p[0]) + 1;
        if (level && old[k]) star(level, /^[B-F]$/.test(p[1]) ? p[1].toLowerCase() : 'all', old[k].pct);
      });
    },
    lang: function (star) {
      var old = read('language1_quiz').best || {};
      [1, 2, 3].forEach(function (l) { if (old[l]) star(l, 'all', old[l].pct); });
    },
    arts: function () { var n = +read('arts1_quiz_best').pct; return n ? n + '%' : ''; },
    hpe: function () { return points([read('hpe1_quiz_best')]); },
    ss: function () { var old = read('ss1_quiz_best'); return points(Object.keys(old).map(function (k) { return old[k]; })); },
    sci: function () {
      var all = [];
      ['easy', 'medium', 'hard', 'all'].forEach(function (d) { ['all', 'a', 'b', 'c', 'd', 'e'].forEach(function (s) { all.push(read('g1sci_quiz_best_' + d + '_' + s)); }); });
      return points(all);
    }
  };
  function points(list) { var n = Math.max.apply(null, [0].concat(list.map(Number).filter(isFinite))); return n ? n + ' points' : ''; }
  var before = '';
  G1.keepOldScores = function () {
    if (BEFORE[G1.subject]) before = BEFORE[G1.subject](function (level, strand, percent) {
      if (percent > 0) save('g1prac_' + G1.subject + '-quiz-' + strand, level, starsFor(percent / 100));
    }) || '';
  };
  function starsFor(part) { return part >= 0.9 ? 3 : part >= 0.6 ? 2 : 1; }

  function levels(box, key, words, start) {
    var s = read(key), row = el('div', 'g1-levels', null, box);
    [1, 2, 3].forEach(function (l) {
      var b = button('', function () { start(l); }, row, 'kl-card g1-level'), n = s[l] || 0;
      el('span', 'g1-face', LEVELS[l][0], b).setAttribute('aria-hidden', 'true');
      var t = el('span', '', null, b);
      el('strong', '', LEVELS[l][1], t);
      el('small', '', words(l), t);
      el('span', 'g1-stars', '★★★'.slice(0, n) + '☆☆☆'.slice(n), t).setAttribute('aria-label', n + ' of 3 stars');
    });
  }

  /* For children who can't read yet: read every question aloud. Remembered for all the subjects. */
  function reading(on) {
    try {
      if (on !== undefined) localStorage.setItem('g1read', on ? '1' : '');
      return !!localStorage.getItem('g1read');
    } catch (e) { return false; }
  }

  /* Asks the questions one at a time, then shows the stars.
     o: { level, list, key, again(level), menu(), after(level) } */
  function run(box, o) {
    var list = o.list, at = 0, right = 0;
    next();

    function next() {
      if (at === list.length) { finish(); return; }
      var q = list[at], missed = false, over = false;
      box.textContent = '';
      var top = el('div', 'g1-ptop', null, box);
      el('strong', '', (at + 1) + ' of ' + list.length, top);
      el('span', 'kl-soft', LEVELS[o.level].join(' '), top);
      button('Stop', o.menu, top, 'g1-quiet');
      el('i', '', null, el('div', 'kl-prog', null, box)).style.width = 100 * at / list.length + '%';
      var text = el('p', 'g1-pq', null, box);
      q.q.split('\n').forEach(function (line, i, all) { el('span', i === all.length - 1 && all.length > 1 ? (Array.from(line).length < 3 ? 'huge' : 'big') : '', line, text); });
      text.tabIndex = -1;
      if (at) text.focus({ preventScroll: true });
      var tools = el('div', 'g1-tools', null, box);
      if (G1.canSpeak && G1.subject !== 'fr') {
        var hear = function () { G1.speak(q.q.replace(/\n/g, '. ') + '. ' + (q.o ? q.o.join(', or ') : '')); };
        button('🔊 Read it to me', hear, tools, 'g1-quiet');
        var always = button('', function () { reading(!reading()); label(); if (reading()) hear(); else window.speechSynthesis.cancel(); }, tools, 'g1-quiet');
        var label = function () { always.textContent = reading() ? '✓ Reading every question' : 'Read every question'; always.setAttribute('aria-pressed', String(reading())); };
        label();
        if (reading()) hear();
      }
      if (q.h) button('💡 Hint', function () { say('', '', q.h); }, tools, 'g1-quiet');
      var area = el('div', q.o ? 'kl-opts' : 'kl-row', null, box), msg = el('div', '', null, box);
      msg.setAttribute('aria-live', 'polite');

      function say(kind, head, more) {
        msg.textContent = '';
        msg.className = 'kl-say ' + kind;
        if (head) el('strong', '', head, msg);
        if (more) el('span', '', more, msg);
      }
      function yes() {
        over = true;
        [].forEach.call(area.querySelectorAll('button,input'), function (x) { x.disabled = true; });
        if (!missed) right++;
        say('ok', missed ? 'You got it!' : ['Yes!', 'Super!', 'Great thinking!', 'You know this!'][rnd(0, 3)], q.why);
        at++;
        button(at === list.length ? 'See my stars' : 'Next question', next, el('div', 'kl-foot', null, box), 'kl-btn').focus({ preventScroll: true });
      }
      function no() { missed = true; say('no', 'Not quite. Try again!', q.h); }

      if (q.o) q.o.forEach(function (choice) {
        var b = button(choice, function () {
          if (over) return;
          if (choice === q.a) { b.classList.add('right'); yes(); } else { b.classList.add('wrong'); b.disabled = true; no(); }
        }, area, 'kl-opt');
      }); else {
        var answers = q.a.split('|').map(tidy), input = el('input', 'kl-in', null, area), tries = 0;
        input.setAttribute('aria-label', 'Your answer');
        input.autocomplete = 'off'; input.autocapitalize = 'off'; input.spellcheck = false;
        if (/^\d+$/.test(q.a)) input.inputMode = 'numeric';
        var check = function () {
          if (over || !tidy(input.value)) return;
          if (answers.indexOf(tidy(input.value)) >= 0) { yes(); return; }
          no();
          if (++tries === 2) say('no', 'The answer is “' + q.a.split('|')[0] + '”.', 'Type it in to go on.');
        };
        input.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } };
        button('Check', check, area, 'kl-btn');
      }
    }

    function finish() {
      var part = right / list.length, n = starsFor(part);
      save(o.key, o.level, n);
      box.textContent = '';
      var end = el('div', 'kl-center', null, box);
      el('p', 'g1-bigstars', '★★★'.slice(0, n) + '☆☆☆'.slice(n), end).setAttribute('aria-label', n + ' of 3 stars');
      el('h2', '', ['', 'Good try!', 'Nice work!', 'Amazing!'][n], end);
      el('p', '', right + ' of ' + list.length + ' right the first time.', end);
      var row = el('div', 'kl-row', null, end), up = o.level < 3 && n > 1;
      button('Play again', function () { o.again(o.level); }, row, up ? 'kl-btn-2' : 'kl-btn');
      if (o.level < 3) button('Try ' + LEVELS[o.level + 1][1], function () { o.again(o.level + 1); }, row, up ? 'kl-btn' : 'kl-btn-2');
      button('Choose a level', o.menu, row, 'kl-btn-2');
      if (o.after) o.after(o.level);
    }
  }
  function tidy(t) { return String(t).trim().toLowerCase().replace(/[.!?“”"]/g, '').replace(/’/g, "'").replace(/\s+/g, ' '); }
  function choose(pool, n) { return window.G1pick(pool, n, function (q) { return q.k; }, function (q) { return q.q + '|' + q.a; }); }

  /* Practice for one lesson, inside box. key: where the stars are saved. */
  G1.practice = function (box, id, key, after) {
    function menu() { box.textContent = ''; levels(box, key, function (l) { return LENGTH[l] + ' questions'; }, start); }
    function start(level) { run(box, { level: level, list: choose(G1.questions(id, level), LENGTH[level]), key: key, again: start, menu: menu, after: after }); }
    menu();
  };

  /* The subject quiz. strands: [[key, name], ...]; strand: the one to begin with, or ''. */
  G1.quiz = function (box, strands, strand) {
    var size = 10;
    function key() { return 'g1prac_' + G1.subject + '-quiz-' + (strand || 'all'); }
    function seg(title, options, now, set) {
      el('h2', '', title, box);
      var row = el('div', 'kl-seg', null, box);
      options.forEach(function (x) {
        button(x[1], function () { set(x[0]); menu(); }, row).setAttribute('aria-pressed', String(x[0] === now));
      });
    }
    function menu() {
      box.textContent = '';
      seg('What is it about?', [['', 'Everything']].concat(strands), strand, function (x) { strand = x; });
      seg('How many questions?', [[5, '5'], [10, '10'], [20, '20'], [30, '30']], size, function (x) { size = x; });
      el('h2', '', 'Tap a level to start', box);
      levels(box, key(), function (l) { return ['', 'A gentle start', 'A bit more thinking', 'A real challenge'][l]; }, start);
      if (before) el('p', 'kl-soft', 'Your best score in the earlier quiz: ' + before, box);
    }
    function start(level) { run(box, { level: level, list: choose(strandPool(strand, level), size), key: key(), again: start, menu: menu }); }
    menu();
  };
  G1.pool = strandPool;
})();
