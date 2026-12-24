/* Grade 1 activities. Each lesson's activity comes from data-<subject>.js.
   Three activity shapes (sort, order, match) also supply the practice questions in practice.js.
   A lesson may add a "lab": a small hands-on tool such as a clock, a drum or a circuit. */
(function () {
  'use strict';

  var G1 = window.G1 = window.G1 || {};

  G1.el = function (tag, cls, text, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  };
  G1.button = function (text, onclick, parent, cls) {
    var b = G1.el('button', cls || 'g1-btn', text, parent);
    b.type = 'button';
    b.onclick = onclick;
    return b;
  };
  G1.shuffle = function (list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  G1.rnd = function (min, max) { return min + Math.floor(Math.random() * (max - min + 1)); };
  var el = G1.el, button = G1.button, shuffle = G1.shuffle, rnd = G1.rnd;

  /* ---------- sound ---------- */
  var audio = null;
  G1.tone = function (freq, seconds, volume, wave) {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audio = audio || new Ctx();
    if (audio.state === 'suspended') audio.resume();
    var o = audio.createOscillator(), g = audio.createGain(), now = audio.currentTime;
    o.type = wave || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(volume || 0.2, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + seconds);
    o.connect(g); g.connect(audio.destination);
    o.start(now); o.stop(now + seconds);
  };

  function wrong(b) {
    b.classList.remove('shake');
    void b.offsetWidth; /* restarts the shake if the same button is tapped twice */
    b.classList.add('shake');
  }

  /* ---------- the three activity shapes ----------
     Each one gets (box, data, say, done): say(text) shows a message, done() marks it finished. */
  var ACT = {};

  ACT.sort = function (box, d, say, done) {
    var items = [];
    d.bins.forEach(function (bin, i) { bin[1].forEach(function (x) { items.push([x, i]); }); });
    items = shuffle(items);
    var at = 0;
    var card = el('div', 'g1-now', '', box);
    card.setAttribute('aria-live', 'polite');
    var row = el('div', 'g1-bins', null, box);
    d.bins.forEach(function (bin, i) {
      var col = el('div', 'g1-bin', null, row);
      var b = button(bin[0], function () {
        if (at >= items.length) return;
        if (items[at][1] !== i) { wrong(b); say('Not that one. Try again!'); return; }
        el('span', 'g1-in', items[at][0], list);
        at++;
        say(at % 3 ? 'Yes!' : 'Yes! You are doing great!');
        next();
        if (at < items.length && G1.reading()) G1.say([card]);
      }, col, 'g1-btn g1-binb');
      var list = el('div', 'g1-inl', null, col);
    });
    function next() {
      if (at < items.length) { card.textContent = items[at][0]; return; }
      card.textContent = '🎉 All sorted!';
      done();
    }
    next();
  };

  ACT.order = function (box, d, say, done) {
    var at = 0;
    var list = el('ol', 'g1-seq', null, box);
    var row = el('div', 'g1-opts', null, box);
    var mixed = shuffle(d.items);
    if (mixed[0] === d.items[0]) mixed.push(mixed.shift());
    mixed.forEach(function (x) {
      var b = button(x, function () {
        if (x !== d.items[at]) { wrong(b); say(at ? 'Not yet. What comes next?' : 'Not yet. What comes first?'); return; }
        b.remove();
        el('li', '', x, list);
        at++;
        if (at === d.items.length) { say('Perfect order!'); done(); } else say('Yes! What comes next?');
      }, row);
    });
  };

  ACT.match = function (box, d, say, done) {
    var picked = null, left = d.pairs.length;
    var grid = el('div', 'g1-match', null, box);
    var a = el('div', 'g1-col', null, grid), b = el('div', 'g1-col', null, grid);
    shuffle(d.pairs).forEach(function (p) {
      var x = button(p[0], function () {
        if (picked) picked[0].classList.remove('on');
        picked = [x, p];
        x.classList.add('on');
        if (d.say || G1.reading()) G1.say([x]);
        say('Now tap its match.');
      }, a);
      if (Array.from(p[0]).length < 3) x.classList.add('pic'); /* a lone picture, such as a clock, needs to be big */
    });
    shuffle(d.pairs).forEach(function (p) {
      var y = button(p[1], function () {
        if (!picked) { say('First tap one on the left.'); return; }
        if (picked[1] !== p) { wrong(y); say('Not that one. Try again!'); return; }
        var colour = 'm' + (d.pairs.indexOf(p) % 6);
        [picked[0], y].forEach(function (e) { e.classList.remove('on'); e.classList.add('ok', colour); e.disabled = true; });
        picked = null;
        left--;
        say(left ? 'It is a match!' : 'You matched them all!');
        if (!left) done();
      }, b);
    });
  };

  var HOW = {
    sort: 'Look at the card, then tap where it goes.',
    order: 'Tap them in the right order.',
    match: 'Tap one on the left, then its match on the right.'
  };

  /* ---------- labs ---------- */
  var LAB = {};

  LAB.mix = ['🎨 Mix the paint', function (box) {
    var PAINT = { red: '#e53935', blue: '#1e63d6', yellow: '#fdd835', white: '#ffffff' };
    var MADE = {
      'blue+red': ['purple', '#7b3fa0'], 'red+yellow': ['orange', '#fb8c00'], 'blue+yellow': ['green', '#43a047'],
      'red+white': ['pink', '#f48fb1'], 'blue+white': ['light blue', '#90caf9'], 'white+yellow': ['light yellow', '#fff59d']
    };
    var cup = [], blob = el('div', 'g1-blob', '', box), out = el('p', 'g1-say', 'Tap two paints.', box);
    var row = el('div', 'g1-opts', null, box);
    Object.keys(PAINT).forEach(function (c) {
      var b = button(c, function () {
        if (cup.length === 2) cup = [];
        if (cup[0] === c) { out.textContent = 'Pick a different paint to mix in.'; return; }
        cup.push(c);
        if (cup.length === 1) { blob.style.background = PAINT[c]; out.textContent = c + ' + …'; return; }
        var m = MADE[cup.slice().sort().join('+')];
        blob.style.background = m[1];
        out.textContent = cup.join(' + ') + ' makes ' + m[0] + '!';
      }, row);
      b.style.borderBottom = '8px solid ' + PAINT[c];
    });
  }];

  LAB.beat = ['🥁 Copy the beat', function (box) {
    var PADS = [['🥁 Drum', 110], ['👏 Clap', 330], ['🔔 Bell', 880]];
    var tune = [], at = -1, out = el('p', 'g1-say', 'Tap the pads to hear them. Then press Play a beat.', box);
    var row = el('div', 'g1-opts', null, box);
    var pads = PADS.map(function (p, i) {
      return button(p[0], function () {
        hit(i);
        if (at < 0) return;
        if (tune[at] !== i) { at = -1; out.textContent = 'Oops! Press Play a beat to try again.'; tune = []; return; }
        at++;
        if (at === tune.length) { at = -1; out.textContent = '🎉 You copied it! Play a longer one?'; }
      }, row, 'g1-btn g1-pad');
    });
    function hit(i) {
      G1.tone(PADS[i][1], 0.35, 0.3, i === 2 ? 'sine' : 'triangle');
      pads[i].classList.add('on');
      setTimeout(function () { pads[i].classList.remove('on'); }, 250);
    }
    var play = button('▶ Play a beat', function () {
      if (!tune.length) tune = [rnd(0, 2), rnd(0, 2)];
      tune.push(rnd(0, 2));
      if (tune.length > 7) tune = tune.slice(0, 3);
      at = -1;
      play.disabled = true;
      out.textContent = 'Listen…';
      tune.forEach(function (n, k) { setTimeout(function () { hit(n); }, 600 * k + 300); });
      setTimeout(function () { play.disabled = false; at = 0; out.textContent = 'Your turn! Tap the same beat.'; }, 600 * tune.length + 300);
    }, box, 'g1-btn g1-go');
  }];

  LAB.notes = ['🎹 Play a tune', function (box) {
    var KEYS = [['C', 262], ['D', 294], ['E', 330], ['F', 349], ['G', 392], ['A', 440]];
    var TUNE = 'CCGGAAGFFEEDDC'.split(''), at = 0;
    var out = el('p', 'g1-say', 'Tap the glowing key to play Twinkle Twinkle. Or play your own tune!', box);
    var row = el('div', 'g1-opts g1-keys', null, box);
    var keys = {};
    KEYS.forEach(function (k, i) {
      keys[k[0]] = button(k[0], function () {
        G1.tone(k[1], 0.7, 0.3, 'triangle');
        if (k[0] !== TUNE[at]) return;
        at++;
        if (at === TUNE.length) { at = 0; out.textContent = '🎉 You played it! Low keys are on the left. High keys are on the right.'; }
        glow();
      }, row, 'g1-btn g1-pad m' + i);
    });
    function glow() { KEYS.forEach(function (k) { keys[k[0]].classList.toggle('glow', k[0] === TUNE[at]); }); }
    glow();
  }];

  LAB.loud = ['🔊 Loud and soft', function (box) {
    var WHO = [['🐭', 'very soft'], ['🐱', 'soft'], ['🐶', 'medium'], ['🦁', 'loud'], ['🐘', 'very loud']];
    var big = el('div', 'g1-big', '', box), out = el('p', 'g1-say', '', box);
    var s = slider(box, 'How loud?', 0, 4, 1, show);
    button('▶ Play the sound', function () {
      G1.tone(300, 0.8, [0.02, 0.06, 0.14, 0.28, 0.45][s.value], 'triangle');
    }, box, 'g1-btn g1-go');
    function show(v) { big.textContent = WHO[v][0]; big.style.fontSize = 2 + v * 0.9 + 'rem'; out.textContent = 'This is ' + WHO[v][1] + '.'; }
    show(1);
  }];

  LAB.move = ['🏃 Move your body', function (box, arg) {
    var moves = arg.split(';'), at = 0, timer = null;
    var card = el('div', 'g1-now', '⭐ ' + moves[0], box), bar = el('div', 'g1-bar', null, box), fill = el('i', '', null, bar);
    var out = el('p', 'g1-say', 'Make some space. Then press Go!', box);
    var go = button('▶ Go!', function () {
      var left = 10;
      go.disabled = true;
      card.textContent = '⭐ ' + moves[at];
      tick();
      timer = setInterval(tick, 1000);
      function tick() {
        fill.style.width = left * 10 + '%';
        out.textContent = left ? 'Keep going! ' + left : 'Stop and freeze!';
        if (left-- > 0) return;
        clearInterval(timer);
        at = (at + 1) % moves.length;
        go.disabled = false;
        go.textContent = at ? '▶ Next move' : '↻ Again';
        if (!at) out.textContent = '🎉 You did them all!';
      }
    }, box, 'g1-btn g1-go');
  }];

  LAB.breathe = ['🎈 Breathe with the balloon', function (box) {
    var ball = el('div', 'g1-balloon', '', box), out = el('p', 'g1-say', 'Press Start. Breathe in as it grows and out as it shrinks.', box);
    var go = button('▶ Start', function () {
      var step = 0;
      go.disabled = true;
      (function next() {
        if (step === 6) { go.disabled = false; go.textContent = '↻ Again'; out.textContent = '😌 How does your body feel now?'; return; }
        ball.classList.toggle('in', step % 2 === 0);
        out.textContent = step % 2 ? 'Breathe out… slowly' : 'Breathe in… slowly';
        step++;
        setTimeout(next, 4000);
      })();
    }, box, 'g1-btn g1-go');
  }];

  LAB.sun = ['☀️ Move the sun', function (box) {
    var sky = el('div', 'g1-sky', null, box);
    sky.innerHTML = '<svg viewBox="0 0 320 170" role="img" aria-label="A tree, the sun and a shadow">' +
      '<rect class="s" width="320" height="170"/><circle class="u" r="16" fill="#ffc928"/><rect y="135" width="320" height="35" fill="#6fae5b"/>' +
      '<polygon class="w" fill="#24421d" opacity=".55"/><rect x="156" y="105" width="8" height="32" fill="#7a5230"/><circle cx="160" cy="92" r="20" fill="#2f7d3a"/></svg>';
    var out = el('p', 'g1-say', '', box);
    slider(box, 'Time of day', 0, 12, 3, show);
    function show(v) {
      var night = v < 1 || v > 11, t = (v - 1) / 10, x = 20 + 280 * t, y = 125 - Math.sin(Math.PI * t) * 105;
      var tip = 160 + (160 - x) * 0.95;
      sky.querySelector('.s').setAttribute('fill', night ? '#16213f' : v < 3 || v > 9 ? '#ffc79a' : '#9fd8ff');
      var sun = sky.querySelector('.u');
      sun.setAttribute('cx', x); sun.setAttribute('cy', y); sun.style.display = night ? 'none' : '';
      sky.querySelector('.w').setAttribute('points', night ? '' : '152,137 168,137 ' + (tip + 8) + ',148 ' + (tip - 8) + ',148');
      out.textContent = night ? '🌙 Night. The sun is on the other side of Earth.' :
        v < 4 ? '🌅 Morning. The sun is low, so the shadow is long.' :
        v > 8 ? '🌇 Evening. The sun is low, so the shadow is long.' : '☀️ Near noon. The sun is high, so the shadow is short.';
    }
    show(3);
  }];

  LAB.robot = ['🤖 Guide the robot', function (box) {
    var N = 4, me, star, code = [];
    var grid = el('div', 'g1-grid', null, box), cells = [];
    for (var i = 0; i < N * N; i++) cells.push(el('div', '', '', grid));
    var line = el('p', 'g1-code', '', box), out = el('p', 'g1-say', '', box), row = el('div', 'g1-opts', null, box);
    var STEP = { '⬆️': [0, -1], '⬇️': [0, 1], '⬅️': [-1, 0], '➡️': [1, 0] };
    var NAME = { '⬆️': 'up', '⬇️': 'down', '⬅️': 'left', '➡️': 'right' };
    Object.keys(STEP).forEach(function (a) {
      button(a, function () { if (code.length < 10) code.push(a); draw(); }, row, 'g1-btn g1-pad').setAttribute('aria-label', NAME[a]);
    });
    var go = button('▶ Run', function () {
      var steps = code.slice();
      if (!steps.length) { out.textContent = 'Add some arrows first.'; return; }
      go.disabled = true;
      (function next() {
        var a = steps.shift();
        if (a) {
          me = [Math.min(N - 1, Math.max(0, me[0] + STEP[a][0])), Math.min(N - 1, Math.max(0, me[1] + STEP[a][1]))];
          draw();
          setTimeout(next, 400);
          return;
        }
        go.disabled = false;
        if (me[0] === star[0] && me[1] === star[1]) { fresh(); out.textContent = '🎉 You got the star! Here is a new one.'; }
        else { me = [0, N - 1]; code = []; draw(); out.textContent = 'Not there yet. Fix your code and try again!'; }
      })();
    }, row, 'g1-btn g1-go');
    button('✖ Clear', function () { code = []; draw(); }, row);
    function draw() {
      cells.forEach(function (c, i) {
        var x = i % N, y = Math.floor(i / N);
        c.textContent = x === me[0] && y === me[1] ? '🤖' : x === star[0] && y === star[1] ? '⭐' : '';
      });
      line.textContent = 'My code: ' + (code.join(' ') || '…');
    }
    function fresh() {
      me = [0, N - 1]; code = [];
      do { star = [rnd(0, N - 1), rnd(0, N - 1)]; } while (star[0] + (N - 1 - star[1]) < 2);
      draw();
    }
    fresh();
    out.textContent = 'Add arrows to reach the star. Then press Run.';
  }];

  LAB.count = ['🔢 Build the number', function (box, arg) {
    var top = Number(arg), goal, n;
    var ask = el('p', 'g1-now', '', box), dots = el('div', 'g1-tens', null, box), out = el('p', 'g1-say', '', box), row = el('div', 'g1-opts', null, box);
    [['+ 10', 10], ['+ 1', 1], ['− 1', -1], ['− 10', -10]].forEach(function (s) {
      button(s[0], function () {
        if (n + s[1] < 0 || n + s[1] > 50) return;
        n += s[1]; draw();
        if (n === goal) { out.textContent = '🎉 Yes! ' + tens(n) + '.'; setTimeout(fresh, 2200); }
      }, row);
    });
    function tens(v) { var t = Math.floor(v / 10), o = v % 10; return v + ' is ' + t + (t === 1 ? ' ten' : ' tens') + ' and ' + o + (o === 1 ? ' one' : ' ones'); }
    function draw() {
      dots.textContent = '';
      for (var f = 0; f < Math.max(1, Math.ceil(n / 10)); f++) {
        var frame = el('div', 'g1-frame', null, dots);
        for (var i = 0; i < 10; i++) el('i', f * 10 + i < n ? 'on' : '', null, frame);
      }
      out.textContent = 'You have ' + n + '.';
    }
    function fresh() { goal = rnd(6, top); n = 0; ask.textContent = 'Make ' + goal; draw(); }
    fresh();
  }];

  LAB.balance = ['⚖️ Make it balance', function (box) {
    var a, b, right, left = el('span', ''), ask, beam = el('div', 'g1-beam', null, box);
    beam.appendChild(left); el('b', '', '=', beam); right = el('span', '', '', beam);
    var out = el('p', 'g1-say', '', box), row = el('div', 'g1-opts', null, box);
    function fresh() {
      a = rnd(1, 9); b = rnd(1, 9); ask = rnd(1, a + b - 1);
      left.textContent = a + ' + ' + b; right.textContent = ask + ' + ?';
      beam.style.transform = 'rotate(-3deg)';
      out.textContent = 'Which number makes both sides the same?';
      row.textContent = '';
      var ok = a + b - ask, set = [ok];
      while (set.length < 4) { var x = rnd(1, 12); if (set.indexOf(x) < 0) set.push(x); }
      shuffle(set).forEach(function (v) {
        var btn = button(String(v), function () {
          right.textContent = ask + ' + ' + v;
          if (v === ok) { beam.style.transform = ''; out.textContent = '🎉 It balances! Both sides are ' + (a + b) + '.'; setTimeout(fresh, 2200); return; }
          beam.style.transform = 'rotate(' + (v > ok ? 3 : -3) + 'deg)';
          wrong(btn);
          out.textContent = 'Now the right side is ' + (v > ok ? 'too heavy.' : 'too light.') + ' Try again!';
        }, row);
      });
    }
    fresh();
  }];

  LAB.clock = ['🕐 Set the clock', function (box) {
    var h = 12, half = 0, goal, ask = el('p', 'g1-now', '', box), face = el('div', 'g1-clock', null, box), nums = '';
    for (var i = 1; i <= 12; i++) {
      var r = i * Math.PI / 6;
      nums += '<text x="' + (100 + 76 * Math.sin(r)).toFixed(1) + '" y="' + (107 - 76 * Math.cos(r)).toFixed(1) + '" text-anchor="middle" font-size="19" font-weight="700" fill="#1f2330">' + i + '</text>';
    }
    face.innerHTML = '<svg viewBox="0 0 200 200" role="img" aria-label="Clock"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#1f2330" stroke-width="5"/>' + nums +
      '<line class="m" x1="100" y1="100" x2="100" y2="38" stroke="#1e63d6" stroke-width="5" stroke-linecap="round"/><line class="h" x1="100" y1="100" x2="100" y2="58" stroke="#c62828" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#1f2330"/></svg>';
    var out = el('p', 'g1-say', '', box), row = el('div', 'g1-opts', null, box);
    button('+ 1 hour', function () { h = h % 12 + 1; draw(); }, row);
    button('+ half an hour', function () { if (half) h = h % 12 + 1; half = half ? 0 : 1; draw(); }, row);
    button('✓ Check', function () {
      if (h === goal[0] && half === goal[1]) { fresh(); out.textContent = '🎉 Yes! Here is a new time.'; }
      else out.textContent = 'Not yet. The short red hand shows the hour.';
    }, row, 'g1-btn g1-go');
    function draw() {
      face.querySelector('.h').setAttribute('transform', 'rotate(' + (h * 30 + half * 15) + ' 100 100)');
      face.querySelector('.m').setAttribute('transform', 'rotate(' + half * 180 + ' 100 100)');
      out.textContent = 'The clock says ' + h + (half ? ':30' : ':00') + '.';
    }
    function fresh() {
      do { goal = [rnd(1, 12), rnd(0, 1)]; } while (goal[0] === h && goal[1] === half);
      ask.textContent = 'Make ' + goal[0] + (goal[1] ? ':30 (half past ' + goal[0] + ')' : ':00 (' + goal[0] + ' o’clock)');
      draw();
    }
    fresh();
  }];

  LAB.coins = ['🪙 Pay with coins', function (box) {
    var goal, n, ask = el('p', 'g1-now', '', box), tray = el('div', 'g1-tray', null, box), out = el('p', 'g1-say', '', box), row = el('div', 'g1-opts', null, box);
    [['nickel', 5], ['dime', 10], ['quarter', 25]].forEach(function (c) {
      button(c[0] + ' ' + c[1] + '¢', function () {
        if (n >= goal) return;
        n += c[1];
        el('span', 'g1-coin c' + c[1], c[1] + '¢', tray);
        if (n === goal) { out.textContent = '🎉 Paid! You used ' + tray.children.length + (tray.children.length === 1 ? ' coin.' : ' coins.'); setTimeout(fresh, 2400); }
        else out.textContent = n > goal ? n + '¢ is too much. Start again!' : 'So far: ' + n + '¢';
      }, row);
    });
    button('↻ Start again', function () { clear(); }, row);
    function clear() { n = 0; tray.textContent = ''; out.textContent = 'Tap coins to pay.'; }
    function fresh() { goal = rnd(2, 12) * 5; ask.textContent = ['🍎 Apple', '✏️ Pencil', '🎈 Balloon', '🍪 Cookie'][rnd(0, 3)] + ': ' + goal + '¢'; clear(); }
    fresh();
  }];

  LAB.share = ['🍕 Colour a fair share', function (box) {
    var parts, want, ask = el('p', 'g1-now', '', box), shape = el('div', 'g1-share', null, box), out = el('p', 'g1-say', '', box);
    function fresh() {
      var t = [[2, 1, 'one half'], [4, 1, 'one fourth'], [4, 2, 'two fourths. That is the same as one half'], [2, 2, 'the whole'], [4, 4, 'the whole']][rnd(0, 4)];
      parts = t[0]; want = t[1];
      ask.textContent = 'Colour ' + want + ' of the ' + parts + ' equal parts';
      out.textContent = 'Tap the parts.';
      shape.textContent = '';
      for (var i = 0; i < parts; i++) {
        var b = button('', function () {
          this.classList.toggle('on');
          this.setAttribute('aria-pressed', this.classList.contains('on'));
          if (shape.querySelectorAll('.on').length !== want) return;
          out.textContent = '🎉 That is ' + t[2] + '!';
          setTimeout(fresh, 2600);
        }, shape, 'g1-part');
        b.setAttribute('aria-label', 'Part ' + (i + 1));
      }
    }
    fresh();
  }];

  LAB.spin = ['🎡 Spin and see', function (box, arg) {
    var parts = arg === '2' ? [['blue', '#1e63d6', 1], ['orange', '#ef6c00', 1]] : [['blue', '#1e63d6', 4], ['orange', '#ef6c00', 1], ['green', '#2e7d32', 1]];
    var total = parts.reduce(function (s, p) { return s + p[2]; }, 0), from = 0, turn = 0, tally = parts.map(function () { return 0; });
    var stops = parts.map(function (p) { var s = p[1] + ' ' + from + 'deg '; from += 360 * p[2] / total; return s + from + 'deg'; });
    el('div', 'g1-pin', '▼', box);
    var wheel = el('div', 'g1-wheel', '', box), out = el('p', 'g1-say', 'Which colour will come up most? Guess, then spin!', box);
    wheel.style.background = 'conic-gradient(' + stops.join(',') + ')';
    var go = button('🎡 Spin', function () {
      var deg = Math.random() * 360, at = 0, sum = 0;
      while (sum + 360 * parts[at][2] / total < deg) { sum += 360 * parts[at][2] / total; at++; }
      turn += 720 + (360 - deg) - turn % 360;
      wheel.style.transform = 'rotate(' + turn + 'deg)';
      go.disabled = true;
      setTimeout(function () {
        go.disabled = false;
        tally[at]++;
        out.textContent = 'It is ' + parts[at][0] + '! So far: ' + parts.map(function (p, i) { return p[0] + ' ' + tally[i]; }).join(', ') + '.';
      }, 1100);
    }, box, 'g1-btn g1-go');
  }];

  LAB.graph = ['📊 Make your own graph', function (box, arg) {
    var cut = arg.indexOf(':'), names = arg.slice(cut + 1).split(','), votes = names.map(function () { return 0; });
    el('p', 'g1-now', arg.slice(0, cut), box);
    var rows = names.map(function (name, i) {
      var r = el('div', 'g1-vote', null, box);
      button(name + ' +1', function () { if (votes[i] < 12) votes[i]++; draw(); }, r);
      return el('div', 'g1-votes', '', r);
    });
    var out = el('p', 'g1-say', 'Ask your family. Tap one time for each answer.', box);
    button('↻ Clear', function () { votes = votes.map(function () { return 0; }); draw(); }, box);
    function draw() {
      rows.forEach(function (r, i) {
        r.textContent = '';
        for (var k = 0; k < votes[i]; k++) el('i', 'm' + i, null, r);
        el('b', '', String(votes[i]), r);
      });
      var most = Math.max.apply(null, votes), win = names.filter(function (n, i) { return votes[i] === most; });
      out.textContent = !most ? 'Ask your family. Tap one time for each answer.' : win.length > 1 ? 'It is a tie so far: ' + win.join(' and ') + '.' : win[0] + ' has the most, with ' + most + '.';
    }
    draw();
  }];

  LAB.draw = ['✏️ Drawing board', function (box, arg) {
    el('p', 'g1-say', arg, box);
    var c = el('canvas', 'g1-canvas', null, box), pen = '#1f2330', last = null;
    c.width = 900; c.height = 420;
    c.setAttribute('aria-label', 'Drawing board');
    var g = c.getContext('2d');
    g.lineCap = 'round'; g.lineWidth = 12;
    function at(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; }
    function line(p) { g.strokeStyle = pen; g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); last = p; }
    c.onpointerdown = function (e) { c.setPointerCapture(e.pointerId); last = at(e); line(last); };
    c.onpointermove = function (e) { if (last) line(at(e)); };
    c.onpointerup = c.onpointercancel = function () { last = null; };
    var row = el('div', 'g1-opts', null, box);
    [['black', '#1f2330'], ['red', '#e53935'], ['blue', '#1e63d6'], ['green', '#2e7d32'], ['yellow', '#fbc02d']].forEach(function (p) {
      button(p[0], function () { pen = p[1]; }, row).style.borderBottom = '8px solid ' + p[1];
    });
    button('↻ Clear', function () { g.clearRect(0, 0, c.width, c.height); }, row);
  }];

  LAB.plant = ['🌱 Grow a plant', function (box) {
    var STAGE = ['🌰', '🌱', '🌿', '🪴', '🌻'], at, sun, water, day;
    var pic = el('div', 'g1-big', '', box), out = el('p', 'g1-say', '', box), row = el('div', 'g1-opts', null, box);
    var s = button('☀️ Sunlight', function () { sun = true; s.disabled = true; out.textContent = 'Warm sunlight!'; }, row);
    var w = button('💧 Water', function () { water = true; w.disabled = true; out.textContent = 'The roots drink the water.'; }, row);
    button('🌙 Next day', function () {
      if (at === STAGE.length - 1) { start(); return; }
      day++;
      if (sun && water) { at++; out.textContent = at === STAGE.length - 1 ? '🎉 It has a flower! Press Next day to plant a new seed.' : 'Day ' + day + '. It grew!'; }
      else out.textContent = 'Day ' + day + '. It did not grow. It needs ' + (sun ? 'water.' : water ? 'sunlight.' : 'sunlight and water.');
      reset();
    }, row, 'g1-btn g1-go');
    function reset() { sun = water = false; s.disabled = w.disabled = false; pic.textContent = STAGE[at]; }
    function start() { at = 0; day = 1; reset(); out.textContent = 'Day 1. What does your seed need?'; }
    start();
  }];

  LAB.circuit = ['💡 Light the bulb', function (box) {
    var on = {}, pic = el('div', 'g1-big', '⚫', box), out = el('p', 'g1-say', 'Tap each part to join the circuit.', box), row = el('div', 'g1-opts', null, box);
    ['🔋 battery', '➰ wire', '💡 bulb', '🎚️ switch'].forEach(function (p) {
      var b = button(p, function () {
        on[p] = !on[p];
        b.classList.toggle('on', on[p]);
        b.setAttribute('aria-pressed', !!on[p]);
        var n = Object.keys(on).filter(function (k) { return on[k]; }).length;
        pic.textContent = n === 4 ? '💡' : '⚫';
        pic.classList.toggle('lit', n === 4);
        out.textContent = n === 4 ? '🎉 The loop is closed, so the light is on! Take one part away. What happens?' : n ? 'The loop is still open. ' + (4 - n) + ' to go.' : 'Tap each part to join the circuit.';
      }, row);
    });
  }];

  LAB.bridge = ['🌉 Test a bridge', function (box) {
    var KIND = { 'flat paper': 2, 'folded paper': 5, 'triangles': 9 }, kind = 'flat paper', load = 0, best = {};
    var pic = el('div', 'g1-bridge', null, box), out = el('p', 'g1-say', 'Pick a bridge. Add blocks until it falls.', box), row = el('div', 'g1-opts', null, box);
    var picks = Object.keys(KIND).map(function (k) { return button(k, function () { kind = k; load = 0; draw(); out.textContent = 'How many blocks will it hold? Guess first!'; }, row); });
    button('🧱 Add a block', function () {
      if (load > KIND[kind]) load = 0;
      load++;
      draw();
      if (load <= KIND[kind]) { out.textContent = 'It holds ' + load + '.'; return; }
      best[kind] = KIND[kind];
      out.textContent = '💥 It fell! ' + Object.keys(best).map(function (k) { return k + ' held ' + best[k]; }).join(', ') + '.';
    }, row, 'g1-btn g1-go');
    function draw() {
      var fell = load > KIND[kind], deck = { 'flat paper': 'M40 100H280', 'folded paper': 'M40 100l12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14', 'triangles': 'M40 100H280L250 62H70L40 100M70 62l30 38 30-38 30 38 30-38 30 38 30-38' }[kind];
      if (fell) deck = 'M40 100L155 150L170 150L280 100';
      var top = kind === 'triangles' ? 62 : kind === 'folded paper' ? 86 : 100, blocks = '';
      for (var i = 0; i < load; i++) blocks += '<rect x="' + (142 + (i % 3) * 15 - 5) + '" y="' + ((fell ? 150 : top) - 14 - Math.floor(i / 3) * 14) + '" width="13" height="12" rx="2" fill="#c0562f"/>';
      pic.innerHTML = '<svg viewBox="0 0 320 170" role="img" aria-label="' + kind + ' bridge with ' + load + ' blocks"><rect x="10" y="100" width="32" height="65" fill="#8d99a6"/><rect x="278" y="100" width="32" height="65" fill="#8d99a6"/><path d="' + deck + '" fill="none" stroke="#1e63d6" stroke-width="5" stroke-linejoin="round"/>' + blocks + '</svg>';
      picks.forEach(function (b) { b.classList.toggle('on', b.textContent === kind); });
    }
    draw();
  }];

  /* The other grades add to these, in ../lessons/. */
  G1.ACT = ACT; G1.HOW = HOW; G1.LAB = LAB; G1.slider = slider; G1.wrong = wrong;

  function slider(box, label, min, max, value, onchange) {
    var l = el('label', 'g1-slide', label, box), s = el('input', '', null, l);
    s.type = 'range'; s.min = min; s.max = max; s.step = 1; s.value = value;
    s.oninput = function () { onchange(Number(s.value)); };
    return s;
  }

  /* Builds a lesson's activity inside box. */
  G1.play = function (box, d, onDone) {
    var act = el('div', 'g1-act', null, box);
    (function start() {
      act.textContent = '';
      if (d.ask) el('p', 'g1-ask', d.ask, act);
      el('p', 'g1-how', HOW[d.kind], act);
      var tools = el('div', 'g1-tools', null, act), area = el('div', '', null, act), msg = el('p', 'g1-msg', '', act);
      msg.setAttribute('aria-live', 'polite');
      ACT[d.kind](area, d, function (t) { msg.textContent = t; }, function () {
        onDone();
        button('↻ Play again', start, act, 'g1-again');
      });
      G1.reader(tools, function () { return [d.ask || '', HOW[d.kind]].concat([].slice.call(area.querySelectorAll('.g1-now,button:not(:disabled)'))); });
    })();
    if (!d.lab) return;
    var cut = (d.lab + ':').indexOf(':'), lab = LAB[d.lab.slice(0, cut)];
    var more = el('div', 'g1-lab', null, box);
    el('h4', 'g1-labh', lab[0], more);
    lab[1](more, d.lab.slice(cut + 1));
  };
})();
