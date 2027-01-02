/* Goes through every picture walk in School and every page of Speak Up! in a real browser, for a girl and for a boy.
     node site/tests/walks.cjs [address]                                                                       */
const { chromium } = require('playwright'), assert = require('assert'), fs = require('fs'), path = require('path');
const BASE = process.argv[2] || 'http://localhost:8000', DIR = path.join(__dirname, '../../Ontario-curriculum/Elementary');
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 800 } }), bad = [];
  await c.addInitScript(() => { localStorage['kl-family-v1'] ||= JSON.stringify({ children: [{ id: 'a', name: 'Testname', main: true, made: 1 }] }); });
  const p = await c.newPage(); p.on('pageerror', e => bad.push(e.message));
  for (const g of fs.readdirSync(DIR).filter(x => /^Grade/.test(x))) for (const f of fs.readdirSync(path.join(DIR, g)).filter(x => /html$/.test(x) && /walk\/walk\.js/.test(fs.readFileSync(path.join(DIR, g, x), 'utf8')))) {
    await p.goto(`${BASE}/Ontario-curriculum/Elementary/${g}/${encodeURIComponent(f)}`); await p.waitForFunction(() => document.documentElement.dataset.g1view);
    const ids = await p.evaluate(() => Object.keys(G1.walkData)); let n = 0;
    for (const id of ids) {
      await p.evaluate(i => { location.hash = 'lesson=' + i; }, id);
      await p.waitForSelector('.g1-walk:visible', { timeout: 5000 }).catch(() => bad.push(`${g} ${id}: no such lesson`));
      const pages = await p.evaluate(i => G1.walkData[i], id);
      for (let i = 0; i < pages.length; i++, n++) {
        const w = p.locator('.g1-walk:visible'), x = pages[i];
        if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) bad.push(`${id} page ${i + 1} is too wide`);
        if (!x.text.length || /NaN|undefined/.test(await w.innerHTML())) bad.push(`${id} page ${i + 1} is broken`);
        if (x.ask) { if (/\b(not|isn’t|doesn’t|don’t)\b/i.test(x.ask[0])) bad.push('A "not" question: ' + x.ask[0]); await w.locator('.kl-opt', { hasText: new RegExp('^' + x.ask[1].replace(/[.*+?()]/g, '\\$&') + '$') }).click(); assert(/Yes/.test(await w.locator('.g1-msg').textContent())); }
        if (i < pages.length - 1) await w.locator('button', { hasText: 'Next' }).click();
      }
    }
    console.log(`${g} ${f}: ${ids.length} walks, ${n} pictures`);
  }
  await p.goto(BASE + '/Library/speak-up.html');
  for (const who of ['girl', 'boy']) {
    await p.evaluate(w => { localStorage['speak-up-v1'] = JSON.stringify({ who: w, done: {} }); location.hash = ''; }, who); await p.reload();
    for (const s of await p.evaluate(() => STORIES.map(x => x.id))) {
      await p.evaluate(x => { location.hash = x + '/1'; }, s); await p.waitForSelector('#su-next');
      let named = 0;
      while (await p.evaluate(() => location.hash.length > 1)) {
        const t = await p.locator('#app').innerText(); if (/[{}|]|undefined/.test(t)) bad.push(`${s} (${who}): ${t}`); if (/Testname/.test(t)) named++;
        if (who === 'boy' && /\b(she|her)\b/i.test(t) && !/Tess|Zara|Maya|Mama|Nana|girl/.test(t)) bad.push(`${s}: she or her in a boy’s story: ${t.slice(0, 200)}`);
        if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) bad.push(s + ' is too wide');
        while (await p.locator('#su-next:disabled').count()) await p.locator('.kl-opt:not(:disabled)').first().click();
        const at = await p.evaluate(() => location.hash); await p.click('#su-next'); await p.waitForFunction(x => location.hash !== x, at);
      }
      assert(named > 1, 'the child’s name is in the story'); console.log(`${s}: read through as a ${who}`);
    }
  }
  assert.deepStrictEqual(bad, []); console.log('Walks and stories: all good'); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
