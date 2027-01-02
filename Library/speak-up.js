/* Speak Up! Read the story, choose, learn the power words, act it out, then a mission. The stories are in speak-up-stories.js. */
(() => {
  const app = document.getElementById('app'), KEY = 'speak-up-v1', { esc } = KL;
  const saved = Kit.load(KEY, { who: '', done: {} }), save = () => Kit.save(KEY, saved);
  const name = () => KL.child?.name || 'Hero', boy = () => saved.who === 'boy';
  const pick = s => s.replace(/\{([^{}|]+)\/([^{}|]+)\}/g, (all, girl, his) => boy() ? his : girl);
  /* What the page shows, and what the recorded voice reads. */
  const shown = s => pick(s.replace(/\{N(’s)?(\|[^}]*)?\}/g, (all, of) => name() + (of || '')));
  const spoken = s => pick(s.replace(/, \{N\}([.!?,])/g, '$1').replace(/\{N(?:’s)?\|([^}]*)\}/g, (all, x) => x.includes('/') ? `{${x}}` : x));
  const cut = s => s.split(/(?<=[.!?][”’]*) +(?=[“‘{]*[A-Z{])/);
  const pic = spec => `<div class="su-pic">${Scene.draw(spec.replace(/\bhero\b/g, boy() ? 'boy' : 'girl'))}</div>`;
  const line = s => cut(s).map(x => `<span class="su-line" data-say="${esc(spoken(x))}">${esc(shown(x))}</span>`).join(' ');
  function read(done) {
    const all = [...app.querySelectorAll('.su-line')];
    all.forEach(x => x.classList.remove('on'));
    window.Voice?.say(all.map(x => ({ text: x.dataset.say, onstart: () => x.classList.add('on'), onend: () => x.classList.remove('on') })), { onend: done });
  }

  /* Every part of a chapter, in order. Each gives its HTML, and may add what its buttons do. */
  function parts(st) {
    const page = p => ({ html: pic(p[0]) + `<div class="su-text">${p.slice(1).map(x => `<p>${line(x)}</p>`).join('')}</div>` });
    return [
      ...st.pages.map(page),
      { html: `${pic(st.choose.pic)}<div class="su-text"><span class="su-tag">Stop and choose</span><p>${line(st.choose.ask)}</p></div><div class="kl-opts"></div><p class="kl-soft" aria-live="polite" id="su-msg"></p>`, hold: true,
        run: next => Kit.shuffle(st.choose.options).forEach(([t, ok, why]) => {
          const b = document.createElement('button'); b.className = 'kl-opt'; b.textContent = shown(t);
          b.onclick = () => { b.classList.add(ok ? 'right' : 'wrong'); b.disabled = true; document.getElementById('su-msg').textContent = why; window.Voice?.say(why); if (ok) { app.querySelectorAll('.kl-opt').forEach(x => { x.disabled = true; }); next(); } };
          app.querySelector('.kl-opts').append(b);
        }) },
      ...st.after.map(page),
      ...st.ways.map(([icon, how]) => ({ html: `<span class="su-tag">Your power words</span><div class="su-power">${st.power.map(line).join('<br>')}</div><div class="su-text kl-center" style="text-align:center"><p style="font-size:80px;line-height:1">${icon}</p><p>${line(how)}</p></div>`, next: 'I said it!' })),
      ...st.act.map(([they, you, tip], i) => ({ html: `<span class="su-tag">Act it out, ${i + 1} of ${st.act.length}</span>${pic(st.actPic || 'class; hero 190,250 200 calm out; owen 460,250 200 cross point')}
          <div class="su-says"><div class="su-bub"><b>They say</b>${line('“' + they + '”')}</div><div class="su-bub you"><b>Stand up. Now you say</b>“${esc(shown(you))}”</div><p class="kl-soft">${esc(tip)}</p></div>`, next: 'I said it!', act: true })),
      { html: `<span class="su-tag">${esc(st.truth[0])}</span>${pic(st.truthPic || 'room; hero 230,240 220 calm heart; mama 430,215 270 calm out')}<div class="su-text"><p>${line(st.truth[1])}</p></div>` },
      { html: `<span class="su-tag">Your mission this week</span>${pic('room; hero 320,215 270 happy up; ⭐ 160,110 80 ~float; ⭐ 490,240 60 ~float')}<div class="su-text"><p>${line(st.mission)}</p></div>`, next: 'I’ll do it!' },
    ];
  }

  let auto = false;
  function chapter(st, n) {
    const list = parts(st), p = list[n] || list[0];
    app.innerHTML = `<div class="kl-page kl-narrow">${Kit.crumb('Speak Up!', esc(st.title))}<h1 class="kl-sr" style="position:absolute;clip-path:inset(50%)">${esc(st.title)}</h1><div class="su-steps" role="img" aria-label="Page ${n + 1} of ${list.length}">${list.map((x, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>${p.html}
      <div class="su-foot"><button class="kl-btn-2" id="su-back" ${n ? '' : 'disabled'}>← Back</button><button class="kl-btn-2" id="su-read">🔊 Read to me</button><button class="kl-btn" id="su-next">${p.next || 'Next →'}</button></div></div>`;
    const next = document.getElementById('su-next'), go = i => { location.hash = `${st.id}/${i + 1}`; };
    next.disabled = !!p.hold;
    next.onclick = () => { if (n + 1 < list.length) return go(n + 1); saved.done[st.id] = Date.now(); save(); Kit.cheer(); location.hash = ''; };
    document.getElementById('su-back').onclick = () => go(n - 1);
    document.getElementById('su-read').onclick = () => { auto = true; read(); };
    p.run?.(() => { next.disabled = false; });
    if (auto) read();
  }
  function who(then) {
    app.innerHTML = `<div class="kl-page kl-narrow kl-center" style="text-align:center"><h1>Salaam, ${esc(name())}!</h1><p class="su-text" style="min-height:0">You are the hero of these stories. Which one is you?</p>
      <div class="su-who">${['girl', 'boy'].map(w => `<button data-who="${w}">${Scene.draw(`plain; ${w} 320,195 280 happy up`)}${w === 'girl' ? 'A girl' : 'A boy'}</button>`).join('')}</div></div>`;
    app.querySelectorAll('[data-who]').forEach(b => { b.onclick = () => { saved.who = b.dataset.who; save(); then(); }; });
  }
  function home() {
    app.innerHTML = `<div class="kl-page kl-narrow"><h1>Speak Up, ${esc(name())}!</h1><p class="su-text" style="min-height:0">You are the hero. Read, choose, and practise your power words.</p>${pic((STORIES.find(s => !saved.done[s.id]) || STORIES[0]).cover)}
      <ul class="su-list">${STORIES.map((s, i) => `<li><a class="kl-card${saved.done[s.id] ? ' done' : ''}" href="#${s.id}/1"><span class="kl-num">${saved.done[s.id] ? '✓' : i + 1}</span><span><strong>${esc(s.title)}</strong><small>${esc(s.about)}</small></span></a></li>`).join('')}</ul>
      <p style="margin-top:22px"><button class="kl-btn-2" id="su-change">Change the hero’s picture</button></p></div>`;
    document.getElementById('su-change').onclick = () => who(home);
  }
  Kit.pages(slug => {
    const draw = () => { const [id, n] = slug.split('/'), st = STORIES.find(s => s.id === id); if (st) chapter(st, Math.max(0, (+n || 1) - 1)); else { auto = false; home(); } };
    if (saved.who) draw(); else who(draw);
  });
  /* For recording: every line a voice reads, for a girl and for a boy. */
  window.SPOKEN = () => { const was = saved.who, out = new Set(); for (const w of ['girl', 'boy']) { saved.who = w; for (const st of STORIES) { for (const p of parts(st)) { const d = document.createElement('div'); d.innerHTML = p.html; d.querySelectorAll('.su-line').forEach(x => out.add(x.dataset.say)); } st.choose.options.forEach(o => cut(o[2]).forEach(x => out.add(x))); } } saved.who = was; return [...out]; };
})();
