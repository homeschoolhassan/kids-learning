/* Goes through every lesson of the Grade 2 and up courses in a real browser: pictures, activity, questions and tools.
   Start a server in the top folder (python3 -m http.server 8000), then:
     node site/tests/lessons.cjs [address] [folder for screenshots] [course id, such as g3-math]           */
const { chromium } = require('playwright');
const assert = require('assert');
const BASE = process.argv[2] || 'http://localhost:8000', SHOTS = process.argv[3], ONLY = process.argv[4];

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
  await context.route(u => !u.href.startsWith(BASE), r => r.abort());
  const page = await context.newPage(), errors = [], bad = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(BASE + '/index.html');
  const courses = (await page.evaluate(() => KL.all.filter(c => /^g[2-8]-/.test(c.id)).map(c => ({ id: c.id, url: c.url })))).filter(c => !ONLY || c.id === ONLY);
  assert(courses.length, 'no such course');
  for (const c of courses) {
    await page.goto(c.url);
    await page.waitForSelector('html[data-g1view=home]', { timeout: 15000 }).catch(() => { throw Error(c.id + ' did not start: ' + errors.join('; ')); });
    /* the questions */
    const r = await page.evaluate(() => {
      const bad = [], NEED = [0, 6, 8, 10]; let n = 0;
      const same = (a, b) => a.trim() === b.trim();
      for (const id in G1.data) {
        const d = G1.data[id], say = m => bad.push(`${id}: ${m}`);
        if (!d.idea || !d.kind || d.learn.length < 3 || d.check.length !== 3 || !d.together || !d.tip) say('something is missing');
        if (d.kind === 'match' && (new Set(d.pairs.map(p => p[0])).size < d.pairs.length || new Set(d.pairs.map(p => p[1])).size < d.pairs.length || d.pairs.some(p => p.length !== 2 || !p[1]))) say('match pairs');
        for (const l of [1, 2, 3]) {
          const qs = G1.questions(id, l), pool = new Set(qs.map(q => q.q + '|' + q.a + (q.pic || '')));
          if (pool.size < NEED[l]) say(`only ${pool.size} questions at level ${l}`);
          for (const q of qs) {
            n++;
            if (!q.a || /undefined|NaN/.test(q.q + q.a + (q.o || []) + (q.pic || ''))) say('broken: ' + q.q);
            if (q.o && (q.o.length < 2 || q.o.filter(o => same(o, q.a)).length !== 1 || new Set(q.o).size < q.o.length)) say('choices: ' + q.q + ' => ' + q.o.join(' / '));
            if (q.pic) { const h = document.createElement('div'); G1.pic(q.pic, h); if (/NaN|undefined/.test(h.innerHTML)) say('picture: ' + q.pic); }
          }
        }
      }
      return { bad, n, ids: Object.keys(G1.data) };
    });
    bad.push(...r.bad.map(b => c.id + ' ' + b));
    /* each lesson, as a child would do it */
    for (const id of r.ids) {
      await page.evaluate(id => { location.hash = 'lesson=' + id; }, id);
      await page.waitForFunction(id => G1.topic === id && document.documentElement.dataset.g1view === 'lesson', id);
      const m = await page.evaluate(async id => {
        const out = [], card = document.querySelector(`[data-key="${G1.subject}-${id}"]`), d = G1.data[id], shown = e => e.offsetParent, wide = s => { if (document.documentElement.scrollWidth > innerWidth) out.push('too wide: ' + s); };
        const steps = card.querySelectorAll('.g1-steps button');
        let b; while ((b = [...card.querySelectorAll('.g1-example .kl-btn-2')][0])) b.click();
        if (/NaN|undefined/.test(card.innerHTML)) out.push('broken text or picture');
        if ([...card.querySelectorAll('.g1-learn,.g1-idea,.g1-try,.g1-text')].some(e => e.textContent.includes('**'))) out.push('stray stars');
        wide('learn');
        steps[1].click(); wide('play');
        const act = card.querySelector('.g1-act'), find = t => [...act.querySelectorAll('button:not(:disabled)')].filter(x => x.textContent === t && !x.closest('.g1-tools'));
        for (let i = 0; i < 80 && !act.querySelector('.g1-again'); i++) {
          if (d.kind === 'sort') { const t = act.querySelector('.g1-now').textContent; find(d.bins.find(x => x[1].includes(t))[0])[0].click(); }
          if (d.kind === 'order') find(d.items[act.querySelectorAll('.g1-seq li').length])[0].click();
          if (d.kind === 'fill') { const t = act.querySelector('.g1-now').textContent; find(d.gaps.find(g => g[0] + '____' + g[2] === t)[1])[0].click(); }
          if (d.kind === 'match') { const p = d.pairs.find(p => find(p[0]).length); find(p[0])[0].click(); find(p[1])[0].click(); }
          if (d.kind === 'tap') for (const w of d.text.match(/\*[^*]+\*/g)) find(w.slice(1, -1)).forEach(x => x.click());
        }
        if (!act.querySelector('.g1-again')) out.push('the activity never finished');
        for (const x of [...card.querySelectorAll('.g1-lab button:not(:disabled)')].slice(0, 14)) if (x.isConnected && !/Say the word|Start|Go!/.test(x.textContent)) x.click();
        for (const x of card.querySelectorAll('.g1-lab input[type=range]')) { x.value = x.max; x.oninput(); }
        wide('tool');
        steps[2].click(); wide('check');
        card.querySelectorAll('.g1-part-check [data-ok]').forEach(x => x.click());
        if (!localStorage.getItem('g1check_' + card.dataset.key)) out.push('the check was not saved');
        steps[3].click();
        for (let l = 0; l < 3; l++) {
          card.querySelectorAll('.g1-level')[l].click(); wide('practise');
          [...card.querySelectorAll('.g1-part-practise .g1-quiet')].find(x => x.textContent === 'Stop').click();
        }
        return out;
      }, id);
      bad.push(...m.map(x => `${c.id} ${id}: ${x}`));
      if (SHOTS) for (const [n, s] of ['learn', 'play', 'check'].entries()) { await page.evaluate(([id, n]) => document.querySelectorAll(`[data-key="${G1.subject}-${id}"] .g1-steps button`)[n].click(), [id, n]); await page.screenshot({ path: `${SHOTS}/${c.id}-${id}-${s}.png`, fullPage: true }); }
    }
    /* the whole quiz, played to the end */
    await page.evaluate(() => { location.hash = 'quiz'; });
    await page.waitForSelector('.g1-quiz .g1-level');
    const stars = await page.evaluate(() => {
      document.querySelectorAll('.g1-quiz .g1-level')[1].click();
      const box = document.querySelector('.g1-quiz'), answers = {};
      for (const q of G1.pool('', 2)) answers[q.q.replace(/\n/g, '')] = (answers[q.q.replace(/\n/g, '')] || []).concat(q.a);
      for (let i = 0; i < 60 && !box.querySelector('.g1-bigstars'); i++) {
        const a = answers[box.querySelector('.g1-pq').textContent] || [], input = box.querySelector('.kl-in'), next = box.querySelector('.kl-foot .kl-btn');
        if (next) next.click();
        else if (input) { input.value = a[0].split('|')[0]; box.querySelector('.kl-row .kl-btn').click(); }
        else { const b = [...box.querySelectorAll('.kl-opt:not(:disabled)')]; (b.find(x => a.includes(x.textContent)) || b[0]).click(); }
      }
      return !!box.querySelector('.g1-bigstars');
    });
    if (!stars) bad.push(c.id + ': the quiz never finished');
    await page.evaluate(() => { location.hash = ''; });
    await page.waitForSelector('html[data-g1view=home]');
    const done = await page.evaluate(() => document.querySelector('.kl-stats b').textContent);
    if (+done !== r.ids.length) bad.push(`${c.id}: home shows ${done} lessons done, not ${r.ids.length}`);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${c.id}-home.png`, fullPage: true });
    console.log(`${bad.length || errors.length ? '--' : 'ok'}  ${c.id}: ${r.ids.length} lessons, ${r.n} questions`);
  }
  await browser.close();
  [...new Set([...errors.map(e => 'page error: ' + e), ...bad])].forEach(b => console.log('BAD', b));
  assert(!errors.length && !bad.length, 'see above');
})();
