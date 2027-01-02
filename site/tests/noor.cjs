/* Plays Noor Path from the first letter to the last surah, the way a child would, and checks its Arabic.
   Start a server in the top folder (python3 -m http.server 8000), then:
     node site/tests/noor.cjs [address] [folder for screenshots] [step ids, such as j1,n3]
   Husary's recordings are on other sites, so they are switched off here and only the games are tested. */
const { chromium } = require('playwright');
const assert = require('assert');
const BASE = process.argv[2] || 'http://localhost:8000', SHOTS = process.argv[3] || '', ONLY = (process.argv[4] || '').split(',').filter(Boolean);
const URL_ = BASE + '/Islam/noor-path/index.html';
const SIZES = { ipad: [1180, 688], tall: [820, 1030], phone: [390, 660], small: [360, 560], desk: [1440, 800] };

(async () => {
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] }), errors = [], shot = new Set();
  async function open(size, save, hash = '') {
    const ctx = await browser.newContext({ viewport: { width: SIZES[size][0], height: SIZES[size][1] }, hasTouch: true, ignoreHTTPSErrors: true, permissions: ['microphone'] }), p = await ctx.newPage();
    p.size = size; p.on('pageerror', e => errors.push(`${size}: ${e.message}`));
    await ctx.route(u => !u.href.startsWith(BASE), r => r.abort());
    if (save) await p.addInitScript(s => location.protocol === 'about:' || localStorage.getItem('noorpath.v1') || localStorage.setItem('noorpath.v1', s), JSON.stringify(save));
    await p.goto(URL_ + hash); await p.waitForSelector('#view > *');
    return p;
  }
  const snap = async (p, name) => { if (SHOTS && !shot.has(p.size + name)) { shot.add(p.size + name); await p.waitForTimeout(700); await p.screenshot({ path: `${SHOTS}/${p.size}-${name}.png` }); } };
  const kindOf = p => p.evaluate(() => {
    const has = s => document.querySelector('.stage2 ' + s);
    return has('.end2') ? 'end' : has('canvas') ? 'trace' : has('.sky') ? 'bubbles' : has('.pairs') ? 'pairs' : has('.tray') ? 'build' + has('.build').dataset.level : has('.slide2') ? 'slide' : has('.ring') ? 'ring' : has('.baskets') ? 'sort' : has('.recb') ? 'echo'
      : has('.ayah2.line') ? 'order' : has('.left') ? 'spot' : has('.tapw') ? 'tapread' : has('.turtle') && has('.phrase') ? 'learn' : has('.turtle') ? 'follow' : has('.meet') ? 'meet' : has('.shapes2') ? 'shapes' : has('.w.tap') ? 'tapin' : has('.tile2.say') ? 'stop' : has('[data-ok]') ? 'pick' : has('.stack') ? 'alone' : has('.go') ? 'show' : '';
  });
  /* Everything a child needs must be inside the screen, and big enough to tap */
  async function fits(p, kind, step) {
    const bad = await p.evaluate(() => { const s = document.querySelector('.stage2'), out = [], W = innerWidth, H = innerHeight;
      if (s.scrollWidth > s.clientWidth + 1) out.push('too wide by ' + (s.scrollWidth - s.clientWidth));
      for (const b of s.querySelectorAll('button:not(.bubble2),.build,.ayah2,.w')) { const r = b.getBoundingClientRect(); if (!r.width || getComputedStyle(b).visibility === 'hidden') continue;
        if (r.left < -1 || r.right > W + 1) out.push(`${b.className} goes off the side`);
        if (b.tagName === 'BUTTON' && (r.width < 40 || r.height < 40)) out.push(`${b.className} is small: ${r.width | 0}x${r.height | 0}`); }
      for (const w of s.querySelectorAll('.w')) { const c = w.closest('.build,.tile2,.ayah2'), a = w.getBoundingClientRect(), r = c?.getBoundingClientRect(); if (r && r.width && (a.left < r.left - 1 || a.right > r.right + 1)) out.push(`${w.t || w.textContent} is wider than its card`); }
      const go = s.querySelector('.go'); if (go && !s.querySelector('.ayah2') && go.getBoundingClientRect().bottom > H + 1) out.push('Next is below the screen by ' + Math.round(go.getBoundingClientRect().bottom - H)); return [...new Set(out)]; });
    if (bad.length) problems.push(`${p.size} ${step} ${kind}: ${bad.join('; ')}`);
  }
  const problems = [], kinds = new Set();
  const press = (p, s) => p.evaluate(s => { const e = [...document.querySelectorAll('.stage2 ' + s)].find(e => e.offsetParent && getComputedStyle(e).visibility !== 'hidden' && !e.disabled); if (e) e.click(); return !!e; }, s);
  const slot = p => p.evaluate(() => document.querySelector('.dots')?.getAttribute('aria-valuenow'));
  /* Next must not work by a tap before a game is done, and the way back must be there */
  async function next(p) { await p.waitForSelector('.stage2 .go:not(.later)', { timeout: 20000 }).catch(() => {}); if (!await p.locator('.stage2 .go:not(.later)').count()) await hold(p); else await press(p, '.go'); }
  async function hold(p) { const r = await p.locator('.stage2 .go').boundingBox(); if (!r) return; await p.locator('.stage2 .go').scrollIntoViewIfNeeded(); const q = await p.locator('.stage2 .go').boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await p.mouse.down(); await p.waitForTimeout(1100); await p.mouse.up(); }
  async function solve(p, step) {
    for (let k = 0; k < 40; k++) {
      let kind = ''; for (let i = 0; i < 60 && !kind; i++) { kind = await kindOf(p); if (!kind) await p.waitForTimeout(50); }
      assert(kind, `${step}: nothing on the screen`); kinds.add(kind);
      await p.waitForTimeout(60); await snap(p, kind); await fits(p, kind, step).catch(() => {});
      if (kind === 'end') return;
      const at = await slot(p), t0 = Date.now(), stay = async () => await slot(p) === at && Date.now() - t0 < 40000;
      if (kind === 'trace') {
        await p.waitForSelector('canvas[data-ready]'); await p.waitForTimeout(400); await p.locator('canvas').scrollIntoViewIfNeeded(); const r = await p.locator('canvas').boundingBox();
        await p.mouse.move(r.x + r.width / 2, r.y + 8); await p.mouse.down();
        for (let y = 8; y < r.height && await stay(); y += r.height / 9) { await p.mouse.move(r.x + 8, r.y + y); await p.mouse.move(r.x + r.width - 8, r.y + y, { steps: 3 }); }
        await p.mouse.up();
      } else if (kind === 'bubbles') while (await stay()) { await p.evaluate(() => document.querySelector('.bubble2[data-ok]:not(.pop2)')?.dispatchEvent(new Event('pointerdown'))); await p.waitForTimeout(120); }
      else if (kind === 'pairs') { for (const c of await p.evaluate(() => [...new Set([...document.querySelectorAll('.pcard')].map(e => e.dataset.c))])) { await p.evaluate(c => document.querySelectorAll(`.pcard[data-c="${c}"]`).forEach(e => e.click()), c); await p.waitForTimeout(80); } }
      else if (kind.startsWith('build')) {
        const n = await p.locator('.lt').count();
        if (kind === 'build0') await p.waitForSelector('.foot:not(.wait) .go', { timeout: 30000 });
        else for (let i = 0; i < n; i++) { const b = p.locator(`.lt[data-i="${i}"]`); await p.waitForTimeout(60);
          if (i % 2) { const a = await b.boundingBox(), z = await p.locator('.build').boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(z.x + z.width / 2, z.y + z.height / 2, { steps: 5 }); await p.mouse.up(); } else await b.press('Enter'); }
        await p.waitForSelector('.foot:not(.wait) .go', { timeout: 9000 }).catch(() => { throw Error(`${step} ${kind}: the word was not finished`); });
        if (!shot.has(p.size + kind + '-done')) await snap(p, kind + '-done');
        await next(p);
      } else if (kind === 'slide') { const r = await p.locator('.slide2').boundingBox(), y = r.y + r.height / 2; await p.mouse.move(r.x + r.width - 12, y); await p.mouse.down(); await p.mouse.move(r.x + 6, y, { steps: 30 }); await p.mouse.up(); await p.waitForSelector('.foot:not(.wait) .go', { timeout: 5000 }); await next(p); }
      else if (kind === 'ring') { const r = await p.locator('.ring').boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.waitForSelector('.foot:not(.wait) .go', { timeout: 9000 }); await p.mouse.up(); await next(p); }
      else if (kind === 'echo') { await p.waitForTimeout(80); if (!solve.rec) { solve.rec = 1; await p.click('.recb'); await p.waitForTimeout(700); await press(p, '.recb'); await p.waitForSelector('.pillb:not([hidden]) >> text=Me'); } if (await p.locator('.go.later').count()) await hold(p); else await next(p); }
      else if (kind === 'tapread') { while (await press(p, '.tapw.hint')); await next(p); }
      else if (kind === 'order') { while (await stay()) { const n = await p.locator('.tile2[data-t]:not(:disabled)').count(); if (!n) break; for (let i = 0; i < n; i++) await p.evaluate(i => document.querySelectorAll('.tile2[data-t]:not(:disabled)')[i]?.click(), i); } }
      else if (kind === 'spot') { while (await press(p, '.w[data-ok]:not(.done)')); }
      else if (await p.locator('.stage2 [data-ok]').count()) await press(p, '[data-ok]');
      else await next(p);
      while (await stay()) { await p.waitForTimeout(60); if (kind === 'learn') await next(p); }
      assert.notStrictEqual(await slot(p), at, `${step} ${kind}: stuck`);
    }
    throw Error(step + ': never ended');
  }

  /* 1. The Arabic itself */
  {
    const p = await open('ipad');
    const r = await p.evaluate(async () => {
      const A = await import('./js/arabic.js'), P = await import('./js/path.js'), R = await fetch('data/rules.json').then(r => r.json()), G = await import('./js/games.js'), bad = [], text = {}, all = [];
      const get = async c => text[c] ||= await fetch(`data/s/${String(c).padStart(3, '0')}.json`).then(r => r.json());
      const get0 = f => fetch(f).then(r => r.json());
      for (const c of [1, ...Array.from({ length: 37 }, (_, i) => 78 + i)]) { const s = await get(c); all.push(' ' + s.v.map(v => v.w.map(w => w.t).join(' ')).join(' ') + ' '); s.v.forEach(v => v.w.forEach((w, i) => { if (A.analyse(w.t).map(u => u.s).join('') !== w.t) bad.push(`letters of ${c}:${v.n}:${i + 1} do not make the word`); })); }
      const flat = all.join(' ').replace(/[ۖ-ۜ]/g, '');
      for (const u of P.UNITS) if (['join', 'rule', 'sign', 'stop'].includes(u.kind) && u.ar && !/ـ/.test(u.ar) && u.id !== 's1' && !flat.includes(' ' + u.ar + ' ')) bad.push(`${u.id}: ${u.ar} is not in the text`);
      for (const u of P.UNITS.filter(u => u.kind === 'join')) for (const [c, v, w] of u.words) if (!(await get(c)).v[v - 1]?.w[w - 1]) bad.push(`${u.id}: no word ${c}:${v}:${w}`);
      for (const [id, list] of Object.entries(R)) for (const x of list) { const v = (await get(x[0])).v[x[1] - 1], n = k => A.analyse(v.w[k - 1].t).length; if (x[4] >= n(x[2]) || (x[5] && x[7] >= n(x[5]))) bad.push(`${id} ${x} is outside its word`); }
      for (const u of P.UNITS.filter(u => u.kind === 'rule')) for (const id of [...u.rules, ...(u.versus || [])]) if (!R[id]?.length) bad.push(`${u.id}: no examples of ${id}`);
      const L = await import('./js/lines.js'), src = (await Promise.all(['games', 'screens', 'play', 'rounds'].map(f => fetch(`js/${f}.js`).then(r => r.text())))).join('');
      for (const u of P.UNITS) if (u.say && !L.LINES[u.say]) bad.push('no line ' + u.say);
      for (const m of src.matchAll(/(?<![\w])(?:say|ask|speak|text)\((?:box, )?'([a-z_\d]+)'/g)) if (!L.LINES[m[1]]) bad.push('no line ' + m[1]);
      /* The path covers every ayah once, and long ayat are cut without losing a word */
      const { cut } = await import('./js/rounds.js'), seen = new Set(), idx = await get0('data/index.json');
      for (const u of P.UNITS.filter(u => u.c)) for (let v = u.from || 1; v <= (u.to || idx.surahs[u.c - 1].n); v++) { const k = u.c + ':' + v; if (seen.has(k)) bad.push('twice on the path: ' + k); seen.add(k); }
      if (seen.size !== 6236) bad.push(`the path has ${seen.size} ayat, not 6236`);
      for (let c = 1; c <= 114; c++) for (const v of (await get(c)).v) { let at = 0; for (const [a, b] of cut(v.w)) { if (a !== at + 1 || b < a || b - a > 13) bad.push(`${c}:${v.n} is cut wrongly at ${a}-${b}`); at = b; } if (at !== v.w.length) bad.push(`${c}:${v.n} loses words`); }
      for (const c of idx.timed) { const t = await get0(`data/t/${String(c).padStart(3, '0')}.json`), s = await get(c); for (const [n, row] of Object.entries(t)) { const v = s.v[n - 1], have = new Set(row.map((x, i) => x[3] || i + 1)); if (have.size !== v.w.length) bad.push(`times of ${c}:${n} miss words`); row.forEach((x, i) => { if (x[1] <= x[0] || (i && x[0] < row[i - 1][0])) bad.push(`times of ${c}:${n} are out of order`); }); } }
      return { bad, units: P.UNITS.length, n: Object.values(R).flat().length };
    });
    assert.deepStrictEqual(r.bad, []); console.log(`Arabic: every word splits into its letters and ${r.n} rule examples are in place, for ${r.units} steps`);
    await p.context().close();
  }
  const known = () => ({ v: 2, started: true, settings: { voiceOn: false, tajweed: true }, units: Object.fromEntries([...Array.from({ length: 15 }, (_, i) => 'l' + (i + 1)), 'j1', 'j2', 'j3', 'j4', 'j5', 's1', 's2', 's3', 's4', 's5', 's6', 's7'].map(i => [i, { days: [], tries: 1, right: 1, skipped: true }])) });
  /* 2. Children who used Noor Path before keep their stars */
  if (!ONLY.length) {
    const old = { v: 1, units: { u1: { days: ['2026-12-20', '2026-12-21'], tries: 20, right: 19 }, j1: { days: ['2026-12-22'], tries: 9, right: 9 } }, days: { '2026-12-22': { mins: 12, right: 9, wrong: 0 } } };
    const p = await open('ipad', old); const before = await p.evaluate(() => JSON.parse(localStorage['noorpath.v1']).units); assert.deepStrictEqual(before.j1.days, ['2026-12-22']);
    assert.strictEqual(await p.locator('.choices').count(), 0, 'a child with stars is not asked where to begin'); assert(await p.locator('.stop.on').count() > 14); await snap(p, 'carried'); await p.context().close();
  }
  /* 3. Starting, and starting further on */
  if (!ONLY.length) {
    for (const size of Object.keys(SIZES)) { const p = await open(size); await p.waitForSelector('.choices'); await snap(p, 'start'); await p.click('.choice2 >> nth=0'); await p.waitForSelector('.stop.now[data-id=l1]'); await snap(p, 'path'); await p.click('.today .cta'); await p.waitForSelector('.bigletter'); await p.click('.bar2 .mini'); await p.waitForSelector('.road'); await p.click('[data-tab=play]'); await p.waitForSelector('.gamecard'); await snap(p, 'play'); await p.click('[data-tab=parents]'); await p.waitForSelector('.at'); await snap(p, 'parents'); await p.context().close(); }
    const p = await open('ipad'); await p.click('.choice2 >> nth=2'); await solve(p, 'check'); await p.click('.cta'); await p.waitForFunction(() => location.hash === '#step/r1'); await p.context().close();
    console.log('starting: new, and further on, work');
  }
  /* 4. Next cannot be pressed by mistake */
  if (!ONLY.length || ONLY.includes('next')) {
    const p = await open('ipad', { v: 2, started: true, units: {}, settings: { voiceOn: false } }, '#step/l1'); await p.waitForSelector('.go.later');
    for (let i = 0; i < 5; i++) await press(p, '.go'); assert.strictEqual(await slot(p), '0', 'tapping Next early does nothing');
    await p.waitForSelector('.go:not(.later)'); await press(p, '.go'); await p.waitForSelector('canvas[data-ready]'); assert.strictEqual(await slot(p), '1');
    await p.waitForTimeout(1500); await p.click('.go'); assert.strictEqual(await slot(p), '1', 'a tap does not skip drawing'); await snap(p, 'later');
    await hold(p); await p.waitForTimeout(100); assert.strictEqual(await slot(p), '2', 'holding skips'); await p.click('.prev'); assert.strictEqual(await slot(p), '1', 'the back arrow goes back');
    console.log('Next: early taps do nothing, holding skips, and back works'); await p.context().close();
  }
  /* 5. The Quran section: the ayah stays in view, whatever is tapped */
  if (!ONLY.length || ONLY.includes('quran')) await Promise.all(Object.keys(SIZES).map(async size => {
    const p = await open(size, { ...known(), quran: { c: 1, v: 1 } }, '#quran');
    assert.strictEqual(await p.locator('.book').count(), 114); await p.fill('.qfind', 'mulk'); assert.strictEqual(await p.locator('.book').count(), 1); await snap(p, 'shelf'); await p.click('.book');
    const inView = async (sel, why) => { await p.waitForTimeout(700); const r = await p.evaluate(sel => { const e = document.querySelector(sel)?.getBoundingClientRect(), a = document.querySelector('.rbar').getBoundingClientRect().bottom, b = document.querySelector('.dock').getBoundingClientRect(); return e ? { top: e.top - a, bottom: b.top - e.bottom, dock: innerHeight - b.bottom, wide: document.documentElement.scrollWidth - innerWidth } : null; }, sel); assert(r && r.top > -2 && r.bottom > -2 && Math.abs(r.dock) < 2 && r.wide < 1, `${size}: ${why} ${JSON.stringify(r)}`); };
    await p.waitForSelector('.qa.here .wd'); await p.click('.qa.here .wd >> nth=3'); await inView('.wd.sel', 'the tapped word is hidden'); await p.click('.ltile >> nth=0'); await snap(p, 'letters');
    for (let i = 0; i < 5; i++) await p.click('.lkeys [aria-label="Next word"]'); await inView('.wd.sel', 'the last word is hidden');
    await p.click('.lkeys [aria-label="Close the letters"]'); for (let i = 0; i < 4; i++) await p.click('.keys [aria-label="Next ayah"]'); await inView('.qa.here .wd', 'the next ayah is hidden'); assert.match(await p.textContent('.where'), /ayah 5 of 30/);
    await p.click('.tick'); assert(await p.evaluate(() => JSON.parse(localStorage['noorpath.v1']).readDone['67:5'])); await p.click('.rbar [aria-label^="Hide"]'); await snap(p, 'hidden'); await p.click('.qa.here .wd >> nth=0'); assert.strictEqual(await p.locator('.wd.peek').count(), 1);
    await p.goto('about:blank'); await p.goto(URL_ + '#quran/2.255'); await p.waitForSelector('.qa.here .wd'); await inView('.qa.here .wd', 'a far ayah does not open in view'); assert.match(await p.textContent('.where'), /ayah 255 of 286/);
    await p.click('.bk'); await p.waitForSelector('.mline .wd'); assert.strictEqual(await p.inputValue('.pnum'), '42'); await p.click('.mline .wd.here >> nth=2'); await inView('.wd.sel', 'the word on the Mushaf page is hidden'); await snap(p, 'mushaf');
    await p.goto('about:blank'); await p.goto(URL_ + '#juz/29'); await p.waitForSelector('.stop.now'); await snap(p, 'juz'); await p.goto(URL_ + '#path'); await p.waitForSelector('.juz'); await p.locator('.juz').nth(2).scrollIntoViewIfNeeded(); await snap(p, 'juzgrid');
    console.log('Quran section works on', size); await p.context().close();
  }));
  /* 6. Every step, on screens of every size */
  const ids = await (async () => { const p = await open('ipad'); const l = await p.evaluate(async () => (await import('./js/path.js')).UNITS.map(u => u.id)); await p.context().close(); return l; })();
  const list = ONLY.length ? ids.filter(i => ONLY.includes(i)) : ids.filter(i => ['p67.1', 'p2.278', 'p36.1', 'p18.1'].includes(i) || !/^p|^r(7|8|9[0-3])|^r(9[5689]|1$|100|101)/.test(i)), names = Object.keys(SIZES);
  const done = { units: Object.fromEntries(ids.map(i => [i, { days: [], tries: 1, right: 1, skipped: true }])), started: true, v: 2, settings: { voiceOn: false } };
  const work = list.map((id, i) => [id, names[i % names.length]]).concat(ONLY.length ? list.flatMap(id => names.map(n => [id, n])) : [['j3', 'small'], ['s4', 'phone'], ['n6', 'small'], ['m2', 'phone'], ['r112', 'small'], ['l3', 'small']]);
  await Promise.all([0, 1, 2].map(async () => { for (let x; (x = work.shift());) { const p = await open(x[1], done, '#step/' + x[0]); try { await solve(p, x[0]); const u = await p.evaluate(() => JSON.parse(localStorage['noorpath.v1'])); if (/^p/.test(x[0])) assert(u.at[x[0]] > 0, x[0] + ' forgot its place'); else if (!/^r/.test(x[0])) assert(u.units[x[0]].goes >= 1 || u.units[x[0]].days.length, x[0] + ' was not saved'); console.log('ok', x.join(' ')); } catch (e) { problems.push(`${x.join(' ')}: ${e.message}`); if (SHOTS) await p.screenshot({ path: `${SHOTS}/fail-${x.join('-')}.png` }); } await p.context().close(); } }));
  await browser.close();
  console.log('games played:', [...kinds].sort().join(' '));
  assert.deepStrictEqual([...new Set(problems)], []); assert.deepStrictEqual([...new Set(errors)], []);
  console.log('Noor Path: all passed');
})().catch(e => { console.error(e); process.exit(1); });
