/* Shared parts for the skill courses (see course.css for the look).
   Kit.pages  one address per view, so Back, reload and links all work
   Kit.hero, Kit.cards, Kit.crumb  the course home and the way back to it
   Kit.quiz   one quiz for every course: pick, type, tap words, or a custom question */
window.Kit = (() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = rand(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const load = (key, start) => { try { return { ...start, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch { return { ...start }; } };
  const save = (key, data) => { try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* storage can be blocked; the course still works */ } };

  let voiceTimer;
  const synth = window.speechSynthesis;
  const hush = () => { clearTimeout(voiceTimer); synth?.cancel(); };
  function say(text, rate = 0.85) {
    if (!synth) return;
    hush();
    voiceTimer = setTimeout(() => {
      const u = new SpeechSynthesisUtterance(text);
      const voices = synth.getVoices();
      u.lang = 'en-US'; u.rate = rate;
      u.voice = voices.find((v) => /^en/.test(v.lang) && /Samantha|Karen|Google|Natural/.test(v.name)) || voices.find((v) => /^en/.test(v.lang)) || null;
      synth.speak(u);
    }, 80);
  }

  function cheer() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'kl-cheer'; box.setAttribute('aria-hidden', 'true');
    const colors = ['#ffd24a', '#f2684f', '#2fa36b', '#2f7fe0', '#b978e0'];
    box.innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="left:${rand(2, 98)}%;background:${colors[i % 5]};animation-delay:${rand(0, 350)}ms;--turn:${rand(-500, 500)}deg"></i>`).join('');
    document.body.append(box);
    setTimeout(() => box.remove(), 2400);
  }

  /* ---- views ---- */
  let leaving = [];
  const onLeave = (fn) => leaving.push(fn);
  function pages(render) {
    const course = document.title;
    let first = true;
    const go = () => {
      leaving.forEach((fn) => fn()); leaving = []; hush();
      const slug = decodeURIComponent(location.hash.slice(1));
      render(slug);
      const h = [...document.querySelectorAll('main h1')].find((x) => x.offsetParent);
      document.title = slug && h ? `${h.textContent} · ${course}` : course;
      if (!first) { scrollTo(0, 0); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
      first = false;
    };
    addEventListener('hashchange', go);
    go();
    return go;
  }
  const hero = ({ title, text, href, button, stats = [], art = '' }) => `<section class="kl-hero"><h1>${title}</h1><p>${text}</p>
    <a class="kl-btn" href="#${href}">${button}</a>
    ${stats.length ? `<div class="kl-stats">${stats.map(([n, label]) => `<span><b>${n}</b> ${label}</span>`).join('')}</div>` : ''}${window.VILLAGE?.[art] || ''}</section>`;
  const cards = (list) => `<ol class="kl-cards">${list.map((c, i) => `<li><a class="kl-card${c.done ? ' done' : ''}" href="#${c.href}"><span class="kl-num" aria-hidden="true">${c.done ? '✓' : c.mark ?? i + 1}</span><span><strong>${c.title}</strong><small>${c.text}</small></span></a></li>`).join('')}</ol>`;
  const crumb = (name, right = '', href = '') => `<div class="kl-crumb"><a href="#${href}">‹ ${name}</a><span>${right}</span></div>`;

  /* ---- quiz ----
     o: { el, name, total | seconds, next(i), onAnswer(ok, q), end({right, asked, missed}), again() }
     q: { label, ask, show, why, right, hear } with one of
        opts + a          pick one
        words + set       tap every word that fits
        accept(text)      type the answer (num: number keypad)
        mount(el, done)   a custom question that calls done(ok)                 */
  function quiz(o) {
    const { el } = o;
    let i = 0, right = 0, run = 0, asked = 0, q, answered, left = o.seconds, clock, pause;
    const missed = [];
    onLeave(() => { clearInterval(clock); clearTimeout(pause); });
    const status = () => o.seconds ? `<b>${left}</b> seconds left` : `Question ${i + 1} of ${o.total}`;
    el.innerHTML = `<div class="kl-page kl-narrow">${crumb(o.name, '', o.back)}
      <div class="kl-status"><span id="q-count"></span><span id="q-score"></span></div>
      <div class="kl-prog"><i id="q-bar"></i></div><section class="kl-panel kl-center" id="q"></section><div class="kl-after" id="q-after" aria-live="polite"></div></div>${o.below || ''}`;
    const meter = () => {
      $('q-count').innerHTML = status();
      $('q-score').textContent = `${right} right${run > 2 ? `, ${run} in a row` : ''}`;
      $('q-bar').style.width = `${o.seconds ? (left / o.seconds) * 100 : ((i + (answered ? 1 : 0)) / o.total) * 100}%`;
    };
    function ask() {
      if (!o.seconds && i >= o.total) return finish();
      q = o.next(i); answered = false;
      const opt = (html, n) => `<button class="kl-opt" data-n="${n}">${html}</button>`;
      $('q').innerHTML = `${q.label ? `<p class="kl-soft">${q.label}</p>` : ''}<h1 class="kl-ask">${q.ask}</h1>${q.show || ''}
        ${q.hear ? '<button class="kl-btn-2 kl-hear" type="button">🔊 Hear it</button>' : ''}
        ${q.opts ? `<div class="kl-opts${q.one ? ' one' : ''}">${q.opts.map(opt).join('')}</div>` : ''}
        ${q.words ? `<div class="kl-words">${q.words.map((w, n) => `<button class="kl-opt" data-n="${n}" aria-pressed="false">${w}</button>`).join('')}</div><div class="kl-row"><button class="kl-btn" id="q-check" disabled>Check</button></div>` : ''}
        ${q.accept ? `<form class="kl-row" id="q-form"><input class="kl-in" id="q-in" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${q.num ? 'inputmode="numeric" maxlength="6"' : ''}><button class="kl-btn">Check</button></form>` : ''}
        ${q.hint ? `<details class="kl-more"><summary>Show a hint</summary><p>${q.hint}</p></details>` : ''}<div id="q-own"></div>`;
      $('q-after').innerHTML = '';
      $('q').querySelector('.kl-hear')?.addEventListener('click', () => say(q.hear));
      const choices = [...$('q').querySelectorAll('.kl-opt')];
      if (q.opts) choices.forEach((b, n) => { b.onclick = () => {
        if (answered) return;
        choices.forEach((c, k) => { c.disabled = true; if (k === q.a) c.classList.add('right'); });
        if (n !== q.a) b.classList.add('wrong');
        done(n === q.a);
      }; });
      if (q.words) {
        const on = new Set();
        choices.forEach((b, n) => { b.onclick = () => {
          on.has(n) ? on.delete(n) : on.add(n);
          b.classList.toggle('on', on.has(n)); b.setAttribute('aria-pressed', on.has(n)); $('q-check').disabled = !on.size;
        }; });
        $('q-check').onclick = () => {
          choices.forEach((b, n) => { b.disabled = true; b.classList.remove('on'); if (q.set.includes(n)) b.classList.add('right'); else if (on.has(n)) b.classList.add('wrong'); });
          $('q-check').parentNode.remove();
          done(on.size === q.set.length && q.set.every((n) => on.has(n)));
        };
      }
      if (q.accept) {
        const box = $('q-in');
        $('q-form').onsubmit = (e) => {
          e.preventDefault();
          if (answered || !box.value.trim()) return box.focus();
          const ok = q.accept(box.value);
          box.disabled = true; box.classList.add(ok ? 'right' : 'wrong'); $('q-form').querySelector('button').hidden = true;
          done(ok);
        };
        if (asked || matchMedia('(hover: hover)').matches) box.focus({ preventScroll: true });
      }
      q.mount?.($('q-own'), done);
      meter();
    }
    function done(ok) {
      if (answered) return;
      answered = true; asked++;
      if (ok) { right++; run++; } else { run = 0; missed.push(q); }
      o.onAnswer?.(ok, q, run); meter();
      if (o.seconds) {
        $('q-after').innerHTML = `<div class="kl-say ${ok ? 'ok' : 'no'}">${ok ? 'Right!' : q.why}</div>`;
        pause = setTimeout(() => left > 0 && ask(), ok ? 350 : 1600);
        return;
      }
      const praise = ['Yes, that’s right!', 'Well done!', 'You got it!', 'Great thinking!'];
      $('q-after').innerHTML = `<div class="kl-say ${ok ? 'ok' : 'no'}"><strong>${ok ? run > 2 ? `${run} in a row!` : praise[i % 4] : 'Not quite'}</strong>${q.why || ''}</div>
        <div class="kl-foot"><button class="kl-btn" id="q-next">${i + 1 < o.total ? 'Next question' : 'See how I did'}</button></div>`;
      if (ok && run > 0 && run % 5 === 0) cheer();
      $('q-next').onclick = () => { i++; ask(); scrollTo({ top: 0 }); };
      $('q-next').focus({ preventScroll: true });
      $('q-next').scrollIntoView({ block: 'nearest' });
    }
    function finish() {
      clearInterval(clock); clearTimeout(pause);
      const r = o.end({ right, asked, missed });
      const share = asked ? right / asked : 0;
      if (share >= .8) cheer();
      el.innerHTML = `<div class="kl-page kl-narrow">${crumb(o.name, '', o.back)}<section class="kl-panel tint kl-center"><h1 tabindex="-1">${r?.title || (share === 1 ? 'Perfect!' : share >= .8 ? 'Excellent work!' : share >= .5 ? 'Good work!' : 'Good try!')}</h1>
        <p class="kl-score"><b>${right}</b> ${o.seconds ? `right in ${o.seconds} seconds` : `out of ${o.total}`}</p>${r?.text ? `<p>${r.text}</p>` : ''}
        <div class="kl-row"><button class="kl-btn" id="q-again">Play again</button>${r?.next ? `<a class="kl-btn-2" href="#${r.next[0]}">${r.next[1]}</a>` : ''}<a class="kl-btn-2" href="#${o.back || ''}">Back to ${o.name}</a></div></section>
        ${missed.length ? `<section class="kl-part"><h2>Look at these again</h2><ul class="kl-list">${missed.map((m) => `<li>${m.review || m.why}</li>`).join('')}</ul></section>` : ''}</div>`;
      $('q-again').onclick = o.again;
      el.querySelector('h1').focus({ preventScroll: true });
      scrollTo(0, 0);
    }
    if (o.seconds) clock = setInterval(() => { left--; meter(); if (left <= 0) finish(); }, 1000);
    ask();
  }
  return { $, esc, rand, shuffle, load, save, say, hush, cheer, onLeave, pages, hero, cards, crumb, quiz };
})();
