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

  /* Every lesson question in the subject, in the shape its big quiz uses. */
  G1.all = function (convert) {
    var out = [];
    Object.keys(G1.data).forEach(function (id) {
      [1, 2, 3].forEach(function (level) { G1.questions(id, level).forEach(function (q) { out.push(convert(q, level, G1.data[id].strand)); }); });
    });
    return out;
  };

  /* Runs practice inside box. ids: the lessons to use. key: where the stars are saved. */
  G1.practice = function (box, ids, key, after) {
    function stars() { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }
    function save(level, n) {
      var s = stars();
      s[level] = Math.max(n, s[level] || 0);
      try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) { /* private mode: just don't save */ }
    }
    menu();

    function menu() {
      box.textContent = '';
      var s = stars(), row = el('div', 'g1-levels', null, box);
      [1, 2, 3].forEach(function (l) {
        var b = button('', function () { start(l); }, row, 'g1-btn g1-level l' + l);
        el('b', '', LEVELS[l].join(' '), b);
        el('small', '', LENGTH[l] + ' questions', b);
        var n = s[l] || 0;
        el('span', '', '★★★'.slice(0, n) + '☆☆☆'.slice(n), b).setAttribute('aria-label', n + ' of 3 stars');
      });
    }

    function start(level) {
      var pool = [];
      ids.forEach(function (id) { pool = pool.concat(G1.questions(id, level)); });
      var list = window.G1pick(pool, LENGTH[level], function (q) { return q.k; }, function (q) { return q.q + q.a; });
      var at = 0, right = 0;
      next();

      function next() {
        if (at === list.length) { finish(); return; }
        var q = list[at], missed = false;
        box.textContent = '';
        var top = el('div', 'g1-ptop', null, box);
        el('span', '', LEVELS[level].join(' ') + ' · ' + (at + 1) + ' of ' + list.length, top);
        if (G1.canSpeak && G1.subject !== 'fr') button('🔊', function () { G1.speak(q.q.replace('\n', '. ') + '. ' + q.o.join(', or ')); }, top, 'g1-read').setAttribute('aria-label', 'Read the question to me');
        button('✖ Stop', menu, top, 'g1-read');
        var bar = el('div', 'g1-bar', null, box);
        el('i', '', null, bar).style.width = 100 * at / list.length + '%';
        var text = el('p', 'g1-pq', null, box);
        q.q.split('\n').forEach(function (line, i, all) { el('span', i === all.length - 1 && all.length > 1 ? (Array.from(line).length < 3 ? 'huge' : 'big') : '', line, text); });
        text.tabIndex = -1;
        if (at) text.focus({ preventScroll: true });
        var row = el('div', 'g1-opts', null, box), msg = el('p', 'g1-msg', '', box);
        msg.setAttribute('aria-live', 'polite');
        q.o.forEach(function (o) {
          var b = button(o, function () {
            if (o !== q.a) {
              missed = true;
              b.classList.add('no'); b.disabled = true;
              msg.textContent = 'Not quite. Try again!';
              return;
            }
            b.classList.add('ok');
            [].forEach.call(row.children, function (x) { x.disabled = true; });
            if (!missed) right++;
            msg.textContent = missed ? '✓ You got it!' : ['⭐ Yes!', '⭐ Super!', '⭐ Great thinking!', '⭐ You know this!'][rnd(0, 3)];
            at++;
            button(at === list.length ? 'See my stars →' : 'Next →', next, box, 'g1-btn g1-go').focus({ preventScroll: true });
          }, row, 'g1-opt');
        });
      }

      function finish() {
        var part = right / list.length, n = part >= 0.9 ? 3 : part >= 0.6 ? 2 : 1;
        save(level, n);
        box.textContent = '';
        el('p', 'g1-bigstars', '⭐⭐⭐'.slice(0, n), box);
        el('p', 'g1-idea', right + ' of ' + list.length + ' right the first time. ' + ['', 'Good try! Practice helps you grow.', 'Nice work!', 'Amazing!'][n], box);
        var row = el('div', 'g1-opts', null, box);
        button('↻ Play again', function () { start(level); }, row);
        if (level < 3) button('Try ' + LEVELS[level + 1].join(' ') + ' →', function () { start(level + 1); }, row, 'g1-btn' + (n > 1 ? ' g1-go' : ''));
        button('Choose a level', menu, row);
        if (after) after(level);
      }
    }
  };
})();
