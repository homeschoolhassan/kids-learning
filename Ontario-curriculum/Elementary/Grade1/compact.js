/* Shared by all Grade 1 pages: the 3-question check, "Read to me", and a fair pick of quiz questions. */
(function () {
  'use strict';

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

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

  var speaking = null;
  function stopReading() {
    if (speaking) speaking.textContent = '🔊 Read to me';
    speaking = null;
    window.speechSynthesis.cancel();
  }
  function readCard(card, button) {
    var was = speaking;
    stopReading();
    if (was === button) return;
    var text = [].map.call(card.querySelectorAll('.g1-idea,.g1-learn li,.g1-try'), function (e) { return e.textContent; }).join(' ');
    var u = new SpeechSynthesisUtterance(text.replace(/→/g, ', then ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ''));
    u.lang = 'en-CA';
    u.rate = 0.9;
    u.onend = function () { if (speaking === button) stopReading(); };
    speaking = button;
    button.textContent = '⏹ Stop';
    window.speechSynthesis.speak(u);
  }

  document.addEventListener('DOMContentLoaded', function () {
    [].forEach.call(document.querySelectorAll('.g1'), function (card) {
      startCheck(card);
      var button = card.querySelector('.g1-read');
      if (!button) return;
      if (!window.speechSynthesis) { button.hidden = true; return; }
      button.onclick = function () { readCard(card, button); };
    });
    if (window.speechSynthesis) window.addEventListener('pagehide', stopReading);
  });
})();
