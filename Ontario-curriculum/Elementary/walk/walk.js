/* The picture walk: the teaching at the top of a lesson's Learn step, one picture and a few sentences at a time.
   What the lesson had before stays under it, as the part to remember. Loads after site/scenes.js and before Grade1/compact.js.

     G1.walks(String.raw`…`)

     # b3                    a lesson, by the id it has in its course (a card's data-key without the subject)
     @ meadow; leaf …        a new page and its picture: see site/scenes.js. Or  @ pic blocks:347  for one from lessons/pics.js
     Some sentences.         what the page says. **bold** works
     ? Question | right | wrong | wrong      a small question under the page. The answers are mixed up                       */
(function () {
  'use strict';
  var G1 = window.G1 = window.G1 || {}, all = {};
  G1.walks = function (source) {
    var pages, page;
    source.split('\n').forEach(function (row) {
      row = row.trim();
      if (!row) return;
      var mark = row[0], s = row.slice(2).trim();
      if (mark === '#') { if (all[s]) throw new Error('Two walks for ' + s); pages = all[s] = []; }
      else if (mark === '@') pages.push(page = { pic: s, text: [] });
      else if (mark === '?') page.ask = tidy(s).split('|').map(function (x) { return x.trim(); });
      else page.text.push(tidy(row));
    });
  };
  function tidy(s) { return s.replace(/"([^"]*)"/g, '“$1”').replace(/'/g, '’'); }
  G1.walkData = all;

  G1.walk = function (part, id) {
    var pages = all[id], el = G1.el, at = 0, seen = 0;
    if (!pages) return;
    var box = el('section', 'g1-walk'), pic, text, ask, foot, dots;
    box.setAttribute('aria-label', 'Picture walk');
    pic = el('div', 'g1-walk-pic', null, box);
    text = el('div', 'g1-walk-text', null, box);
    text.setAttribute('aria-live', 'polite');
    ask = el('div', 'g1-walk-ask', null, box);
    foot = el('div', 'g1-walk-foot', null, box);
    part.insertBefore(box, part.firstChild);
    var h = el('h2', 'g1-walk-end', '🧠 Remember');
    box.after(h);

    function read() { G1.say([].slice.call(text.querySelectorAll('.g1-walk-line'))); }
    function show(n, moved) {
      var p = pages[at = n];
      seen = Math.max(seen, n);
      pic.textContent = '';
      if (/^pic /.test(p.pic)) p.pic.slice(4).split(' + ').forEach(function (x) { G1.pic(x, pic); });
      else pic.innerHTML = Scene.draw(p.pic, p.text.join(' ').replace(/\*\*/g, ''));
      text.textContent = '';
      p.text.forEach(function (para) {
        var e = el('p', '', null, text);
        para.split(/(?<=[.!?][”’)]*) +(?=[“‘(*]*[A-Z\d])/).forEach(function (s, i) {
          if (i) e.append(' ');
          var line = el('span', 'g1-walk-line', null, e);
          s.split(/(\*\*.*?\*\*)/).forEach(function (x) { if (/^\*\*/.test(x)) el('strong', '', x.slice(2, -2), line); else line.append(x); });
        });
      });
      ask.textContent = '';
      if (p.ask) {
        el('p', 'g1-walk-q', p.ask[0], ask);
        var opts = el('div', 'kl-opts', null, ask), msg = el('p', 'g1-msg', '', ask);
        msg.setAttribute('aria-live', 'polite');
        G1.shuffle(p.ask.slice(1)).forEach(function (o) {
          var b = G1.button(o, function () {
            var ok = o === p.ask[1];
            b.classList.add(ok ? 'right' : 'wrong');
            if (ok) [].forEach.call(opts.children, function (x) { x.disabled = true; }); else b.disabled = true;
            msg.textContent = ok ? '⭐ Yes!' : 'Look at the picture again, then try once more.';
          }, opts, 'kl-opt');
        });
      }
      foot.textContent = '';
      var back = G1.button('←', function () { show(at - 1, true); }, foot, 'kl-btn-2');
      back.setAttribute('aria-label', 'Picture before');
      back.disabled = !n;
      dots = el('span', 'g1-walk-dots', null, foot);
      dots.setAttribute('role', 'img');
      dots.setAttribute('aria-label', 'Picture ' + (n + 1) + ' of ' + pages.length);
      pages.forEach(function (x, i) { el('i', i === n ? 'now' : i <= seen ? 'seen' : '', null, dots); });
      G1.button('🔊 Read to me', read, foot, 'kl-btn-2');
      if (n < pages.length - 1) G1.button('Next →', function () { show(at + 1, true); }, foot, 'kl-btn');
      else G1.button('Remember ↓', function () { h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, foot, 'kl-btn');
      if (!moved) return;
      G1.hush();
      if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
      if (G1.reading()) read();
    }
    show(0, false);
  };
})();
