/* Plays every lesson and every test of the Tajweed tab in Noor Path, and checks its examples against the mushaf.
     node site/tests/tajweed.cjs [address] [folder for screenshots] [lesson ids, such as d1,f3]
   Husary's recordings are on another site, so they are switched off here. */
const { chromium } = require('playwright');
const assert = require('assert'), fs = require('fs'), path = require('path');
const BASE = process.argv[2] || 'http://localhost:8000', SHOTS = process.argv[3] || '', ONLY = (process.argv[4] || '').split(',').filter(Boolean);
const HERE = path.join(__dirname, '../../Islam/noor-path/'), U = BASE + '/Islam/noor-path/index.html', SIZES = [[390, 740], [1180, 688], [360, 600], [820, 1030]];

(async () => {
  const { COURSE, LESSONS } = await import(HERE + 'js/tajweed.js'), { analyse } = await import(HERE + 'js/arabic.js'), D = JSON.parse(fs.readFileSync(HERE + 'data/tajweed.json'));
  // ---------- what is written ----------
  const S = c => JSON.parse(fs.readFileSync(`${HERE}data/s/${String(c).padStart(3, '0')}.json`)), book = {};
  for (const [k, l] of [...Object.entries(D.rules), ...Object.entries(D.letters)]) for (const x of l) { const w = (book[x[0]] ||= S(x[0])).v[x[1] - 1].w; assert(analyse(w[x[2] - 1].t)[x[4]] && x[3] <= x[4], `${k} ${x}`); if (x[5]) assert.equal(x[5], x[2] + 1, `${k} ${x}`); }
  assert.equal(new Set(LESSONS.map(l => l.id)).size, LESSONS.length);
  for (const l of LESSONS) {
    for (const k of [...l.rules, ...(l.versus || [])]) assert(D.rules[k]?.length, `${l.id} has no examples of ${k}`);
    assert(l.cards.length > 2 && l.quiz.length > 1, l.id); if (l.versus) assert.equal(l.sides.length, 2, l.id);
    for (const q of l.quiz) { assert(new Set([q.right, ...q.wrong]).size === q.wrong.length + 1 && q.wrong.length && q.why, `${l.id}: ${q.ask}`); assert(!/\bnot\b|n't|\bnever\b/i.test(q.ask), `A question with a "not": ${q.ask}`); }
    for (const t of [...l.cards.map(c => c[0]), ...l.quiz.flatMap(q => [q.ask, q.right, ...q.wrong, q.why])]) assert(!/—|[\u0600-\u06ff]/.test(t), `Hilal can not say: ${t}`);
  }
  // ---------- played like a child ----------
  const browser = await chromium.launch(), errors = [], problems = [], kinds = {};
  async function open(i) {
    const ctx = await browser.newContext({ viewport: { width: SIZES[i % 4][0], height: SIZES[i % 4][1] }, ignoreHTTPSErrors: true }), p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && !/Failed to load|ERR_/.test(m.text()) && errors.push(m.text()));
    await ctx.route(u => !u.href.startsWith(BASE), r => r.abort());
    await p.addInitScript(() => { localStorage.getItem('noorpath.v1') || localStorage.setItem('noorpath.v1', JSON.stringify({ v: 2, started: true, units: Object.fromEntries([...Array(15).keys()].map(i => 'l' + (i + 1)).concat(['j1', 'j2', 'j3', 'j4', 'j5']).map(k => [k, { days: [], tries: 0, right: 0, skipped: true }])), settings: { voiceOn: false } })); });
    await p.goto(U + '#tajweed'); await p.waitForSelector('.unit2'); return p;
  }
  const kind = p => p.evaluate(() => { const has = s => document.querySelector('.stage2 ' + s); return has('.end2') ? 'end' : has('.answers') ? 'answer' : has('.baskets') ? 'sort' : has('.ring') ? 'ring' : has('.recb,.echo') ? 'echo' : has('.left') ? 'spot' : has('.tile2') ? 'pick' : has('.taj-title') ? 'title' : has('.count2') ? 'teach' : ''; });
  async function fits(p, k, id) {
    const bad = await p.evaluate(() => { const s = document.querySelector('.stage2'), out = []; if (!s) return out; if (s.scrollWidth > s.clientWidth + 1) out.push('too wide by ' + (s.scrollWidth - s.clientWidth));
      for (const w of s.querySelectorAll('.w')) { const c = w.closest('.build,.tile2,.ayah2'), a = w.getBoundingClientRect(), r = c?.getBoundingClientRect(); if (r?.width && (a.left < r.left - 1 || a.right > r.right + 1)) out.push(w.textContent + ' is wider than its card'); }
      for (const b of s.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.width && getComputedStyle(b).visibility !== 'hidden' && (r.width < 40 || r.height < 40 || r.right > innerWidth + 1)) out.push(`${b.className} ${r.width | 0}x${r.height | 0}`); }
      const o = s.querySelector('.circle'); if (o && !o.offsetWidth) out.push('no ring'); return [...new Set(out)]; });
    if (bad.length) problems.push(`${p.viewportSize().width} ${id} ${k}: ${bad.join('; ')}`);
  }
  async function run(p, id, right = true) {
    for (let n = 0; n < 60; n++) {
      let k = ''; for (let i = 0; i < 100 && !k; i++) { k = await kind(p); if (!k) await p.waitForTimeout(50); }
      assert(k, `${id}: nothing on the screen`); kinds[k] = (kinds[k] || 0) + 1; await p.waitForTimeout(500); await fits(p, k, id);
      if (SHOTS) await p.screenshot({ path: `${SHOTS}/${id}-${n}-${k}.png` });
      if (k === 'end') return;
      const at = await p.getAttribute('.dots', 'aria-valuenow'), stay = async () => await p.getAttribute('.dots', 'aria-valuenow') === at;
      for (let t = 0; t < 60 && await stay(); t++) {
        await p.evaluate(({ k, right, t }) => { const s = document.querySelector('.stage2'), q = x => s.querySelector(x);
          if (k === 'answer') { if (!q('.answer.yes')) q(right ? '.answer[data-ok]' : '.answer:not([data-ok])')?.click(); }
          if (k === 'sort') q('.basket[data-ok]')?.click(); if (k === 'pick') q('.tile2[data-ok]')?.click();
          if (k === 'spot') { if (!right && !t) q('.tapw:not([data-ok])')?.click(); q('.tapw[data-ok]:not(.done)')?.click(); }
          if (k === 'ring' && t % 14 === 0) { const r = q('.ring'); r.dispatchEvent(new PointerEvent('pointerdown', { cancelable: true })); }
          const g = q('.go:not(.later)'); if (g && getComputedStyle(g).visibility !== 'hidden' && !g.closest('.wait')) g.click(); else if (k === 'echo' && t === 3) q('.go')?.dispatchEvent(new PointerEvent('pointerdown', { cancelable: true })); }, { k, right, t });
        await p.waitForTimeout(350);
      }
      assert(!await stay(), `${id}: ${k} does not go on`);
    }
  }
  const go = async (p, h) => { await p.evaluate(h => { location.hash = '#tajweed'; setTimeout(() => { location.hash = h; }, 30); }, h); await p.waitForFunction(h => location.hash === h && !document.querySelector('.end2') && document.querySelector('.dots'), h); };
  const list = LESSONS.filter(l => !ONLY.length || ONLY.includes(l.id)), queue = [...list], done = [];
  await Promise.all(Array.from({ length: 5 }, async (_, i) => { const p = await open(i); for (let l; (l = queue.shift());) {
    await go(p, '#tajweed/learn.' + l.id); await run(p, l.id);
    await p.evaluate(() => [...document.querySelectorAll('.endrow .cta')].at(-1).parentElement.inert = false); await p.click('.endrow .cta'); await p.waitForFunction(id => location.hash === '#tajweed/test.' + id && !document.querySelector('.end2') && document.querySelector('.dots'), l.id); await run(p, 'test-' + l.id);
    const r = await p.evaluate(id => JSON.parse(localStorage.getItem('noorpath.v1')).tajweed[id], l.id); assert(r.passed && r.best === 1, `${l.id}: ${JSON.stringify(r)}`); done.push(l.id);
  } await p.context().close(); }));
  console.log(done.length, 'lessons and their tests');
  const p = await open(0);
  if (!ONLY.length) {
    await go(p, '#tajweed/test.d3'); await run(p, 'wrong', false); let st = await p.evaluate(() => JSON.parse(localStorage.getItem('noorpath.v1')).tajweed); assert(!st.d3.passed && st.d3.miss.length, JSON.stringify(st)); assert(await p.locator('.again3 .pillb').count());
    assert.equal(await p.evaluate(() => { location.hash = '#path'; return new Promise(r => setTimeout(() => r(document.querySelector('.today-l .now button').dataset.step), 600)); }), 'review'); await go(p, '#tajweed/test.mix'); await run(p, 'mix'); st = await p.evaluate(() => JSON.parse(localStorage.getItem('noorpath.v1')).tajweed); console.log('A missed question comes back in the review');
    for (const u of COURSE) { await go(p, '#tajweed/test.' + u.id); await run(p, 'unit-' + u.id); } await go(p, '#tajweed/test.all'); await run(p, 'all');
    st = await p.evaluate(() => JSON.parse(localStorage.getItem('noorpath.v1')).tajweed); assert(COURSE.every(u => st[u.id].passed) && st.all.passed); console.log('Unit tests and the big test');
    await p.goto(U + '#tajweed/book'); await p.waitForSelector('.book'); await p.evaluate(() => document.querySelectorAll('.book').forEach(d => { d.open = true; })); await p.waitForTimeout(2500);
    assert(await p.locator('.book-x button').count() > 200); assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'The rule book is too wide'); console.log('Rule book');
  }
  await browser.close(); console.log(kinds); [...new Set(problems)].forEach(x => console.log('PROBLEM', x)); [...new Set(errors)].forEach(x => console.log('ERROR', x));
  if (problems.length || errors.length) process.exit(1); console.log('All good');
})().catch(e => { console.error(e); process.exit(1); });
