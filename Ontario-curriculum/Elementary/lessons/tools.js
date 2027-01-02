/* Activities and hands-on tools for Grade 2 and up. They join the ones in Grade1/play.js. */
(function () {
  'use strict';
  var G1 = window.G1, el = G1.el, button = G1.button, shuffle = G1.shuffle, rnd = G1.rnd, LAB = G1.LAB;

  /* ---------- tap the right words in a text ---------- */
  G1.HOW.tap = 'Read it. Tap each word or group of words that fits.';
  G1.ACT.tap = function (box, d, say, done) {
    var left = 0, p = el('p', 'g1-taptext', null, box);
    pieces(d.text).forEach(function (x) {
      if (!x.word) { p.append(x.text); return; }
      var b = button(x.text, function () {
        if (!x.ok) { G1.wrong(b); say('Not that one. Try again!'); return; }
        b.classList.add('ok', 'm2'); b.disabled = true;
        left--;
        say(left ? 'Yes! ' + left + ' more to find.' : '🎉 You found them all!');
        if (!left) done();
      }, p, 'g1-word');
      if (x.ok) left++;
    });
    say('There are ' + left + ' to find.');
  };
  function pieces(text) {
    var out = [];
    text.split(/(\*[^*]+\*)/).forEach(function (s) {
      if (s[0] === '*') { out.push({ text: s.slice(1, -1), word: true, ok: true }); return; }
      s.split(/([\p{L}\d][\p{L}\d'’-]*)/u).forEach(function (w, i) { if (w) out.push({ text: w, word: i % 2 === 1 }); });
    });
    return out;
  }
  G1.FROM.tap = function (d, level) {
    var out = [];
    d.text.split(/(?<=[.!?]["”]?) +/).forEach(function (s) {
      var all = pieces(s), others = all.filter(function (x) { return x.word && !x.ok && x.text.length > 2; }).map(function (x) { return x.text; });
      others = others.filter(function (x, i) { return !others.slice(0, i).some(function (y) { return y.toLowerCase() === x.toLowerCase(); }); });
      if (others.length < level) return;
      all.forEach(function (x) { if (x.ok && others.indexOf(x.text) < 0) out.push(G1.askOf(d.one + '\n' + s.replace(/\*/g, ''), x.text, others, level + 1)); });
    });
    return out;
  };

  /* ---------- put the missing word in ---------- */
  G1.HOW.fill = 'Read the sentence. Tap the word that belongs in the blank.';
  G1.ACT.fill = function (box, d, say, done) {
    var todo = shuffle(d.gaps), card = el('div', 'g1-now', '', box), row = el('div', 'g1-opts', null, box);
    card.setAttribute('aria-live', 'polite');
    shuffle(bank(d)).forEach(function (w) {
      var b = button(w, function () {
        if (!todo.length) return;
        if (w !== todo[0][1]) { G1.wrong(b); say('Not that one. Read it again with the word in it.'); return; }
        say('Yes! ' + todo[0].join(''));
        todo.shift();
        next();
      }, row);
    });
    function next() {
      if (todo.length) { card.textContent = todo[0][0] + '____' + todo[0][2]; return; }
      card.textContent = '🎉 All filled in!';
      done();
    }
    next();
  };
  function bank(d) { return d.gaps.map(function (g) { return g[1]; }).concat(d.more).filter(function (x, i, all) { return all.indexOf(x) === i; }); }
  G1.FROM.fill = function (d, level) {
    return d.gaps.map(function (g) { return G1.askOf(d.ask + '\n' + g[0] + '____' + g[2], g[1], bank(d).filter(function (x) { return x !== g[1]; }), level + 1); });
  };

  /* ---------- tools ---------- */
  function out(box, t) { return el('p', 'g1-say', t || '', box); }
  function again(f) { setTimeout(f, 2400); }
  function redraw(holder, spec) { holder.textContent = ''; G1.pic(spec, holder); }

  LAB.blocks = ['🧱 Build it with blocks', function (box, arg) {
    var top = +arg || 999, goal, n, ask = el('p', 'g1-now', '', box), pic = el('div', '', null, box), say = out(box), row = el('div', 'g1-opts', null, box);
    [100, 10, 1, -1, -10, -100].forEach(function (s) {
      if (Math.abs(s) > top) return;
      button((s > 0 ? '+ ' : '− ') + Math.abs(s), function () {
        if (n + s < 0 || n + s > 999) return;
        n += s; draw();
        if (n === goal) { say.textContent = '🎉 Yes! ' + n + ' = ' + [Math.floor(n / 100) * 100, Math.floor(n / 10) % 10 * 10, n % 10].filter(Boolean).join(' + '); again(fresh); }
      }, row);
    });
    function draw() { if (n) redraw(pic, 'blocks:' + n); else pic.textContent = ''; say.textContent = 'You have ' + n + '.'; }
    function fresh() { goal = rnd(Math.min(101, top / 3 | 0), top); n = 0; ask.textContent = 'Build ' + goal; draw(); }
    fresh();
  }];

  LAB.array = ['🔵 Make an array', function (box) {
    var pic = el('div', '', null, box), say = out(box), r, c;
    r = G1.slider(box, 'Rows', 1, 10, 3, draw); c = G1.slider(box, 'Dots in each row', 1, 10, 4, draw);
    function draw() { redraw(pic, 'array:' + r.value + 'x' + c.value); say.textContent = r.value + ' × ' + c.value + ' = ' + r.value * c.value + '. Turn it: ' + c.value + ' × ' + r.value + ' = ' + r.value * c.value + '.'; }
    draw();
  }];

  LAB.fracs = ['🍫 Compare fraction bars', function (box) {
    var LIST = ['1/2', '1/3', '2/3', '1/4', '2/4', '3/4', '1/5', '2/5', '3/5', '4/5', '1/6', '2/6', '3/6', '4/6', '5/6', '1/8', '2/8', '4/8', '6/8', '1/10', '5/10'], a, b, streak = 0;
    var pic = el('div', '', null, box), ask = el('p', 'g1-now', '', box), say = out(box, 'Decide first. Then look at the bars.'), row = el('div', 'g1-opts', null, box);
    [['is less than', -1], ['is the same as', 0], ['is greater than', 1]].forEach(function (x) {
      button(x[0], function () {
        if (Math.sign(+(val(a) - val(b)).toFixed(6)) !== x[1]) { G1.wrong(this); say.textContent = 'Look at the bars. Which one has more coloured?'; redraw(pic, 'frac:' + a + ',' + b); return; }
        redraw(pic, 'frac:' + a + ',' + b);
        streak++;
        say.textContent = '🎉 Yes! ' + a + ' ' + x[0] + ' ' + b + '. That is ' + streak + ' right.';
        again(fresh);
      }, row);
    });
    function val(f) { var p = f.split('/'); return p[0] / p[1]; }
    function fresh() { var p = shuffle(LIST); a = p[0]; b = Math.random() < .3 ? LIST.filter(function (x) { return x !== a && val(x) === val(a); })[0] || p[1] : p[1]; ask.textContent = a + '  ?  ' + b; pic.textContent = ''; }
    fresh();
  }];

  LAB.clock5 = ['🕐 Set the clock', function (box, arg) {
    var step = +arg || 5, h = 12, m = 0, goal, ask = el('p', 'g1-now', '', box), face = el('div', '', null, box), say = out(box), row = el('div', 'g1-opts', null, box);
    [['+ 1 hour', 60], ['+ ' + (step === 5 ? 15 : 5) + ' minutes', step === 5 ? 15 : 5], ['+ ' + step + (step === 1 ? ' minute' : ' minutes'), step], ['− ' + step + (step === 1 ? ' minute' : ' minutes'), -step]].forEach(function (b) {
      button(b[0], function () { var t = ((h % 12) * 60 + m + b[1] + 720) % 720; h = Math.floor(t / 60) || 12; m = t % 60; draw(); }, row);
    });
    button('✓ Check', function () {
      if (h === goal[0] && m === goal[1]) { fresh(); say.textContent = '🎉 Yes! Here is a new time.'; }
      else say.textContent = 'Not yet. Your clock says ' + show(h, m) + '.';
    }, row, 'g1-btn g1-go');
    function show(a, b) { return a + ':' + (b < 10 ? '0' : '') + b; }
    function draw() { redraw(face, 'clock:' + h + ',' + m); say.textContent = 'The long blue hand shows the minutes.'; }
    function fresh() { do goal = [rnd(1, 12), rnd(0, 60 / step - 1) * step]; while (goal[0] === h && goal[1] === m); ask.textContent = 'Make ' + show(goal[0], goal[1]); draw(); }
    fresh();
  }];

  LAB.area = ['🟩 Build a shape', function (box, arg) {
    var W = 8, H = 5, on = [], goal, mode = arg || 'area', ask = el('p', 'g1-now', '', box), grid = el('div', 'g1-tiles', null, box), say = out(box), cells = [];
    for (var i = 0; i < W * H; i++) (function (i) {
      var b = button('', function () { on[i] = !on[i]; b.classList.toggle('on', on[i]); b.setAttribute('aria-pressed', !!on[i]); look(); }, grid, 'g1-tile');
      b.setAttribute('aria-label', 'Row ' + (Math.floor(i / W) + 1) + ', square ' + (i % W + 1));
      cells.push(b);
    })(i);
    button('↻ Clear', function () { clear(); look(); }, box);
    function clear() { on = []; cells.forEach(function (c) { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); }); }
    function near(i) { var x = i % W; return [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W].filter(function (k) { return on[k]; }); }
    function look() {
      var area = 0, edge = 0, seen = {}, first = -1, joined = 0;
      for (var i = 0; i < W * H; i++) if (on[i]) { area++; edge += 4 - near(i).length; if (first < 0) first = i; }
      (function visit(i) { if (i < 0 || seen[i]) return; seen[i] = true; joined++; near(i).forEach(visit); })(first);
      say.textContent = 'Area: ' + area + ' squares. Perimeter: ' + edge + ' sides.' + (area && joined < area ? ' Join all your squares together.' : '');
      if (joined === area && area === goal[0] && (mode === 'area' || edge === goal[1])) { say.textContent = '🎉 Yes! Area ' + area + ', perimeter ' + edge + '. Can you find another shape that works?'; }
    }
    function fresh() { var a = rnd(2, 5), b = rnd(2, 4); goal = [a * b, 2 * (a + b)]; ask.textContent = 'Make a shape with an area of ' + goal[0] + ' squares' + (mode === 'area' ? '' : ' and a perimeter of ' + goal[1]); clear(); look(); }
    button('New shape', fresh, box);
    fresh();
  }];

  LAB.change = ['🪙 Give the change', function (box, arg) {
    var big = arg === 'dollars', price, paid, n, ask = el('p', 'g1-now', '', box), tray = el('div', 'g1-tray', null, box), say = out(box), row = el('div', 'g1-opts', null, box);
    (big ? [1, 2, 5, 10, 20] : [5, 10, 25]).forEach(function (c) {
      button(tag(c), function () {
        if (n >= paid - price) return;
        n += c; el('span', 'g1-coin', tag(c), tray);
        var left = paid - price - n;
        if (!left) { say.textContent = '🎉 Right! ' + tag(price) + ' and ' + tag(n) + ' change make ' + tag(paid) + '.'; again(fresh); } else say.textContent = left < 0 ? 'That is too much change. Start again.' : 'Count up from the price: ' + tag(price + n);
      }, row);
    });
    button('↻ Start again', clear, row);
    function tag(v) { return big ? '$' + v : v === 100 ? '$1' : v + '¢'; }
    function clear() { n = 0; tray.textContent = ''; say.textContent = 'Tap money to give the change.'; }
    function fresh() { paid = big ? [10, 20, 50, 100][rnd(0, 3)] : 100; price = big ? rnd(1, paid - 1) : rnd(3, 19) * 5; ask.textContent = ['🍿 Popcorn', '📗 Book', '🧢 Hat', '🪁 Kite'][rnd(0, 3)] + ': ' + tag(price) + '. The customer pays ' + tag(paid) + '.'; clear(); }
    fresh();
  }];

  LAB.towers = ['🏗️ Level the towers', function (box) {
    var t, hand, row = el('div', 'g1-towers', null, box), say = out(box);
    function draw() {
      row.textContent = '';
      t.forEach(function (n, i) {
        var b = button('', function () {
          if (hand === null) { if (!t[i]) return; t[i]--; hand = i; say.textContent = 'Now tap the tower to put the block on.'; } else { t[i]++; hand = null; say.textContent = 'Tap a tall tower to take one block.'; }
          draw();
          if (hand === null && t.every(function (x) { return x === t[0]; })) { say.textContent = '🎉 They are level! The mean is ' + t[0] + '.'; again(fresh); }
        }, row, 'g1-tower');
        b.setAttribute('aria-label', 'Tower with ' + n + ' blocks');
        for (var k = 0; k < n; k++) el('i', 'm' + i, null, b);
        el('b', '', String(n), b);
      });
    }
    function fresh() {
      var k = rnd(3, 4), mean = rnd(3, 5); t = []; hand = null;
      while (t.length < k) t.push(mean);
      for (var i = 0; i < 4; i++) { var a = rnd(0, k - 1), b = rnd(0, k - 1); if (t[a] > 1 && t[b] < 8) { t[a]--; t[b]++; } }
      if (t.every(function (x) { return x === mean; })) { t[0]++; t[1]--; }
      say.textContent = 'Move one block at a time until the towers are the same height.';
      draw();
    }
    fresh();
  }];

  LAB.repeat = ['🤖 Code with a loop', function (box) {
    var W = 6, H = 4, times = 2, code = [], me, goal, par, ask = el('p', 'g1-now', '', box), grid = el('div', 'g1-grid g1-wide', null, box), cells = [];
    for (var i = 0; i < W * H; i++) cells.push(el('div', '', '', grid));
    var line = el('p', 'g1-code', '', box), say = out(box), row = el('div', 'g1-opts', null, box);
    var STEP = { '⬆️': [0, -1, 'up'], '➡️': [1, 0, 'right'], '⬇️': [0, 1, 'down'] };
    Object.keys(STEP).forEach(function (a) { button(a, function () { if (code.length < 4) code.push(a); draw(); }, row, 'g1-btn g1-pad').setAttribute('aria-label', STEP[a][2]); });
    button('🔁 Repeat times', function () { times = times % 5 + 1; draw(); }, row);
    var go = button('▶ Run', function () {
      var steps = [];
      if (!code.length) { say.textContent = 'Put some arrows in the loop first.'; return; }
      for (var i = 0; i < times; i++) steps = steps.concat(code);
      go.disabled = true;
      (function next() {
        var a = steps.shift();
        if (a) { var x = me[0] + STEP[a][0], y = me[1] + STEP[a][1]; if (x >= 0 && x < W && y >= 0 && y < H) me = [x, y]; draw(); setTimeout(next, 350); return; }
        go.disabled = false;
        if (me[0] === goal[0] && me[1] === goal[1]) { fresh(); say.textContent = '🎉 Your loop worked! Here is a new star.'; }
        else { me = [0, H - 1]; draw(); say.textContent = 'Not there yet. Change the arrows or the number of repeats.'; }
      })();
    }, row, 'g1-btn g1-go');
    button('✖ Clear', function () { code = []; draw(); }, row);
    function draw() {
      cells.forEach(function (c, i) { var x = i % W, y = Math.floor(i / W); c.textContent = x === me[0] && y === me[1] ? '🤖' : x === goal[0] && y === goal[1] ? '⭐' : ''; });
      line.textContent = 'repeat ' + times + ' times: ' + (code.join(' ') || '…');
    }
    function fresh() { var k = [[2, 1, 1], [3, 1, 1], [2, 2, 1], [5, 1, 0], [2, 1, 0], [3, 1, 0], [4, 1, 0]][rnd(0, 6)]; me = [0, H - 1]; goal = [k[0] * k[1], H - 1 - k[0] * k[2]]; code = []; times = 2; ask.textContent = 'Reach the star with one loop'; draw(); say.textContent = 'What part of the path repeats?'; }
    fresh();
  }];

  LAB.surface = ['🛷 Push the sled', function (box) {
    var KIND = [['🧊 ice', 10], ['🪵 wood', 6], ['🟫 carpet', 3], ['🪨 gravel', 2]], at = 0, seen = {}, track = el('div', 'g1-track', null, box), sled = el('span', '', '🛷', track), say = out(box, 'Pick a surface and how hard to push. Guess how far it will slide.'), row = el('div', 'g1-opts', null, box);
    var picks = KIND.map(function (k, i) { return button(k[0], function () { at = i; sled.style.left = '0'; show(); }, row); });
    var push = G1.slider(box, 'How hard is the push?', 1, 3, 2, function () { sled.style.left = '0'; });
    button('Push!', function () {
      var far = Math.round(KIND[at][1] * push.value / 3 * 10) / 10;
      sled.style.left = far * 9 + '%';
      seen[KIND[at][0]] = far;
      say.textContent = 'It slid ' + far + ' m on ' + KIND[at][0].split(' ')[1] + '. ' + (Object.keys(seen).length > 1 ? 'So far: ' + Object.keys(seen).map(function (k) { return k + ' ' + seen[k] + ' m'; }).join(', ') + '.' : 'Now try another surface.');
    }, box, 'g1-btn g1-go');
    function show() { picks.forEach(function (b, i) { b.classList.toggle('on', i === at); }); }
    show();
  }];

  LAB.magnet = ['🧲 Test with a magnet', function (box) {
    var THINGS = [['📎 steel paper clip', 1], ['🪵 wooden block', 0], ['🔩 iron bolt', 1], ['🥤 plastic cup', 0], ['🗝️ steel key', 1], ['🧽 sponge', 0], ['🪙 gold ring', 0], ['🥫 steel can', 1]], n = 0, say = out(box, 'Guess first. Then tap to test it.'), row = el('div', 'g1-opts', null, box);
    THINGS.forEach(function (t) { button(t[0], function () { this.disabled = true; this.classList.add(t[1] ? 'on' : 'off'); n++; say.textContent = (t[1] ? 'Click! The magnet pulls it.' : 'Nothing happens. The magnet does not pull it.') + (n === THINGS.length ? ' What do the ones it pulls have in common? They have iron or steel.' : ''); }, row); });
  }];

  LAB.soil = ['💧 Pour water on soil', function (box) {
    var KIND = { sand: [80, 'Sand has big grains with big gaps, so water runs through fast.'], clay: [10, 'Clay has tiny grains packed tight, so water sits on top.'], loam: [45, 'Loam holds some water and lets the rest drain. Most plants love it.'] }, seen = {}, pic = el('div', 'g1-jars', null, box), say = out(box, 'Which soil will let the most water through? Guess, then pour.'), row = el('div', 'g1-opts', null, box);
    Object.keys(KIND).forEach(function (k) {
      var jar = el('div', 'g1-jar', null, pic), water = el('i', '', null, jar); el('b', '', k, jar);
      button('Pour on ' + k, function () { water.style.height = KIND[k][0] * .8 + '%'; seen[k] = 1; say.textContent = KIND[k][0] + ' mL out of 100 mL came through. ' + KIND[k][1]; }, row);
    });
  }];

  LAB.jump = ['🐸 Jump on the number line', function (box, arg) {
    var top = +arg || 1000, goal, at, last, ask = el('p', 'g1-now', '', box), pic = el('div', '', null, box), say = out(box), row = el('div', 'g1-opts', null, box);
    (top > 200 ? [100, 10, 1, -1, -10, -100] : [20, 10, 1, -1, -10]).forEach(function (s) { button((s > 0 ? '+ ' : '− ') + Math.abs(s), function () { if (at + s < 0 || at + s > top) return; last = at; at += s; jumps++; draw(); if (at === goal) { say.textContent = '🎉 You landed on ' + goal + ' in ' + jumps + (jumps === 1 ? ' jump.' : ' jumps.'); again(fresh); } }, row); });
    var jumps;
    function draw() { var lo = Math.max(0, Math.min(at, goal, last) - top / 20), a = Math.floor(lo / (top / 10)) * top / 10, b = Math.max(a + top / 5, Math.ceil((Math.max(at, goal, last) + top / 50) / (top / 10)) * top / 10); redraw(pic, 'line:' + a + ',' + b + ',' + top / 20 + ';' + goal + '=⭐;' + at + '=🐸' + (last === at ? '' : ';' + last + '>' + at)); say.textContent = 'You are on ' + at + '.'; }
    function fresh() { at = last = rnd(1, top / 2); goal = Math.min(top, at + rnd(top / 20, top / 2.5)); jumps = 0; ask.textContent = 'Jump from ' + at + ' to ' + goal; draw(); }
    fresh();
  }];

  LAB.gridmap = ['🗺️ Find it on the map', function (box) {
    var THINGS = ['🏫', '🏥', '🌳', '🏠', '⛪', '🕌', '🏪', '🚉'], W = 5, H = 4, goal, right = 0, ask = el('p', 'g1-now', '', box), pic = el('div', '', null, box), say = out(box), row = el('div', 'g1-opts', null, box);
    function fresh() {
      var spots = shuffle(Array.from({ length: W * H }, function (x, i) { return i; })).slice(0, 5), things = shuffle(THINGS).slice(0, 5);
      goal = things[0];
      redraw(pic, 'map:' + W + ',' + H + ';' + things.map(function (t, i) { return t + '=' + (spots[i] % W + 1) + ',' + (Math.floor(spots[i] / W) + 1); }).join(';'));
      ask.textContent = 'What is in square ' + 'ABCDE'[spots[0] % W] + (Math.floor(spots[0] / W) + 1) + '?';
      say.textContent = 'Go across to the letter. Then go up to the number.';
      row.textContent = '';
      shuffle(things).forEach(function (t) { button(t, function () { if (t !== goal) { G1.wrong(this); say.textContent = 'Not that one. Letter first, then number.'; return; } right++; say.textContent = '🎉 Yes! You have found ' + right + '.'; [].forEach.call(row.children, function (b) { b.disabled = true; }); again(fresh); }, row); });
    }
    fresh();
  }];

  LAB.spell = ['🐝 Hear it and spell it', function (box, arg) {
    var words = shuffle(arg.split(',')), at = 0, tries = 0, right = 0, say = out(box, 'Press the speaker. Then type the word you hear.'), row = el('div', 'kl-row', null, box);
    button('🔊 Say the word', hear, row, 'kl-btn-2');
    var input = el('input', 'kl-in', null, row);
    input.setAttribute('aria-label', 'Spell the word'); input.autocomplete = 'off'; input.autocapitalize = 'off'; input.spellcheck = false;
    input.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } };
    button('Check', check, row, 'g1-btn g1-go');
    function hear() { G1.say([words[at]]); input.focus(); }
    function check() {
      var v = input.value.trim().toLowerCase();
      if (!v) return;
      if (v !== words[at].toLowerCase()) { tries++; say.textContent = tries < 2 ? 'Not yet. Listen again and look at each letter.' : 'It is spelled ' + words[at].split('').join(' - ') + '. Type it to go on.'; return; }
      if (!tries) right++;
      at++; tries = 0; input.value = '';
      if (at < words.length) { say.textContent = '🎉 ' + words[at - 1] + ' is right! Word ' + (at + 1) + ' of ' + words.length + '.'; hear(); return; }
      say.textContent = '🎉 All done! ' + right + ' of ' + words.length + ' right the first time.'; at = 0; right = 0; words = shuffle(words);
    }
  }];

  /* A place to write, with a checklist. What the child writes stays on this device. */
  LAB.write = ['✍️ Your turn to write', function (box, arg) {
    var p = arg.split(';'), key = 'g1write_' + G1.subject + '-' + p[0], area;
    el('p', 'g1-say', p[1], box);
    area = el('textarea', 'g1-page', null, box);
    area.rows = 7; area.setAttribute('aria-label', p[1]);
    try { area.value = localStorage.getItem(key) || ''; } catch (e) { /* private mode: just don't save */ }
    var say = out(box, '');
    area.oninput = function () { try { localStorage.setItem(key, area.value); } catch (e) { /* the same */ } count(); };
    var ul = el('ul', 'g1-ticks', null, box);
    p.slice(2).forEach(function (t) { var l = el('label', '', null, el('li', '', null, ul)), c = el('input', '', null, l); c.type = 'checkbox'; l.append(' ' + t); });
    function count() { var n = (area.value.match(/[\p{L}\d'’-]+/gu) || []).length; say.textContent = n ? n + (n === 1 ? ' word' : ' words') + '. It is saved on this device.' : 'Your writing is saved on this device.'; }
    count();
  }];
})();
