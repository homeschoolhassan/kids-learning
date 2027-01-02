/* Walks through the Yoruba speaking course like a child: every step of some units, or of all with "all" (split the ids over a few runs to go faster).
     node site/tests/yoruba.cjs [address] [all | unit ids with commas] [folder for screenshots]          */
const { chromium } = require('playwright'), assert = require('assert');
const BASE = process.argv[2] || 'http://localhost:8000', WHICH = process.argv[3] || 'greet,colour,tale1,mystory', SHOTS = process.argv[4];
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] }), bad = [];
  const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, permissions: ['microphone'], reducedMotion: 'reduce' }), p = await ctx.newPage();
  p.setDefaultTimeout(8000);
  p.on('pageerror', e => bad.push(e.message));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) bad.push(m.text()); });
  const shot = async n => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/${n}.png` }); };
  /* Sound takes no time in this test. */
  await p.addInitScript(() => { if (sessionStorage.slow) return; const t = window.setTimeout; window.setTimeout = (f, ms, ...a) => t(f, Math.min(ms || 0, 15), ...a); });
  const URL_ = BASE + '/Yoruba/speak/index.html';
  await p.goto(URL_); await p.waitForSelector('.road'); await shot('home');
  const units = await p.evaluate(() => YoCourse.units.map(u => ({ id: u.id, steps: ['words', 'say', 'swap', 'gym', ...(u.story ? ['story'] : []), 'talk', ...(u.basket.length ? ['basket'] : []), ...(u.culture ? ['culture'] : []), 'turn'], right: [...(u.culture ? [u.culture.ask.right] : []), ...(u.story ? u.story.asks.map(a => a.right) : [])] })));
  assert.strictEqual(units.reduce((n, u) => n + u.steps.length, 0), 963, 'change the total in site/family.js');
  /* every line has a voice, when there is an index */
  const voice = await p.evaluate(() => ({ n: YoVoice.count(), none: YoVoice.count() ? [...new Set(YoCourse.units.flatMap(u => YoCourse.said(u)).concat([...YoCourse.PRAISE].map(x => ({ yo: x[0] })), YoCourse.home.flatMap(t => t.lines)).map(x => x.yo).filter(x => !YoVoice.has(x)))] : [] }));
  if (voice.none.length) bad.push(`${voice.none.length} lines have no voice: ${voice.none.slice(0, 5)}`);
  if (voice.n) { const sizes = await p.evaluate(async () => { const out = []; for (const u of YoCourse.units) { const x = YoCourse.said(u).at(-1); const f = await YoVoice.blob(x.yo); out.push(f?.size || 0); } return out; }); if (sizes.some(s => s < 800)) bad.push('a clip is empty'); }
  await p.evaluate(() => { YoVoice.play = YoVoice.drum = YoVoice.playBlob = async () => true; });
  const wide = async where => { if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) bad.push(`too wide: ${where}`); };
  const list = WHICH === 'all' ? units : units.filter(u => WHICH.split(',').includes(u.id)); let steps = 0;
  for (const u of list) for (const s of u.steps) {
    await p.evaluate(h => { location.hash = h; }, `u/${u.id}/${s}`);
    let taken = false;
    for (let i = 0; i < 700; i++) {
      const state = await p.evaluate(right => {
        const q = x => document.querySelector(x), on = x => [...document.querySelectorAll(x)].find(e => !e.disabled && e.offsetParent && !e.closest('.line'));
        if (q('.done .stars')) return 'done';
        if (q('.mic.live')) { q('.mic.live').click(); return 'mic'; }
        const line = q('.line'); if (line && q('.tiles .tile')) { const x = q('h2').textContent, all = YoCourse.units.flatMap(u => [...u.lines, ...u.swaps.flatMap(s => s.all), ...u.gym]); const t = all.filter(l => l.en === x).map(l => l.yo.replace(/[.!?]$/, '').split(' ')).find(w => [...line.children].every((c, i) => c.textContent === w[i]) && w.slice(line.children.length).every(x => [...document.querySelectorAll('.tiles .tile')].some(e => e.textContent === x)) && (document.querySelector('.kl-crumb').textContent.includes('gym') || w.length === line.children.length + document.querySelectorAll('.tiles .tile').length)); const n = t?.[line.children.length], b = [...document.querySelectorAll('.tiles .tile')].find(e => e.textContent === n); (b || on('.tiles .tile'))?.click(); return 'tile'; }
        const chip = [...document.querySelectorAll('.chips button, .who button')].find(e => !e.dataset.seen); if (chip) { chip.dataset.seen = 1; chip.click(); return 'chip'; }
        const opt = [...document.querySelectorAll('.kl-opt')].filter(e => !e.disabled); if (opt.length) { (opt.find(e => right.includes(e.textContent)) || opt[0]).click(); return 'opt'; }
        const e = on('.balloon') || on('[data-ok="1"]') || on('.mine [data-ok]') || on('[data-n], [data-go], [data-show]') || on('.mic:not(.again), [data-said]'); if (e) { e.click(); return 'go'; }
        return 'wait';
      }, u.right);
      if (state === 'done') break;
      if (!taken && i === 6) { taken = true; await shot(`${u.id}-${s}`); await wide(`${u.id}.${s}`); }
      if (i === 699) bad.push(`${u.id}.${s} never ends`);
      await p.waitForTimeout(state === 'mic' ? 60 : 25);
    }
    steps++;
  }
  const saved = await p.evaluate(() => JSON.parse(localStorage['yoruba-speak-v1'])); for (const u of list) for (const s of u.steps) if (!saved.done[`${u.id}.${s}`]) bad.push(`${u.id}.${s} not saved`); assert(saved.shells > 0);
  /* tomorrow's practice, the passport and the grown-ups' recordings */
  await p.evaluate(() => { const s = JSON.parse(localStorage['yoruba-speak-v1']); for (const k in s.box) s.box[k][1] = 0; localStorage['yoruba-speak-v1'] = JSON.stringify(s); }); await p.evaluate(() => history.replaceState(0, '', location.pathname)); await p.reload(); await p.waitForSelector('.road'); await wide('home'); await shot('home-later');
  await p.evaluate(() => { location.hash = 'practice'; }); await p.waitForSelector('#stage > *'); await p.evaluate(() => { location.hash = 'home'; }); await p.waitForSelector('.saycard'); await wide('home plan'); await p.evaluate(() => { location.hash = 'passport'; }); await p.waitForSelector('.stamps'); await shot('passport'); await wide('passport');
  await p.evaluate(() => { sessionStorage.slow = 1; history.replaceState(0, '', '#voices/greet'); }); await p.reload(); await p.waitForSelector('.rows .rec'); await p.click('.rows .rec >> nth=0'); await p.waitForSelector('.rec.live'); await p.waitForTimeout(500); await p.click('.rec.live'); await p.waitForSelector('.rows .ok'); await shot('voices'); await wide('voices');
  assert(await p.evaluate(() => YoVoice.isOwn(YoCourse.units[0].words[0].yo)));
  await p.click('.rows [data-del]'); await p.waitForFunction(() => !document.querySelector('.rows .ok'));
  assert.deepStrictEqual(bad, []); console.log(`Yoruba: ${steps} steps done, ${voice.n || 'no'} recorded lines. All good`); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
