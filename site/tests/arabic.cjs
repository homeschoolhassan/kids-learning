/* Plays one step of every kind in the simple version of Iqra Path, the way a child would.
   Start a server in the top folder (python3 -m http.server 8000), then:
     node site/tests/arabic.cjs [address] [folder for screenshots]            */
const { chromium } = require('playwright');
const assert = require('assert');
const BASE = process.argv[2] || 'http://localhost:8000', SHOTS = process.argv[3];

(async () => {
  const browser = await chromium.launch(), errors = [];
  async function open(size, lessons = {}) {
    const ctx = await browser.newContext({ viewport: size, hasTouch: true, ignoreHTTPSErrors: true }), p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message));
    await p.addInitScript(lessons => localStorage.getItem('iqra-path-v1') || localStorage.setItem('iqra-path-v1', JSON.stringify({ kids: [{ id: 'k1', name: 'Test', created: Date.now(), lessons, items: {}, days: {}, stars: 0, readLog: [] }], active: 'k1', settings: {}, updatedAt: 1 })), lessons);
    await p.goto(BASE + '/Islam/Arabic/Quran%20Reader/Iqra%20Path.html');
    await p.waitForSelector('.khero');
    return p;
  }
  const round = p => p.evaluate(() => activeRun ? activeRun.at : -1);
  const seen = new Set();
  async function play(p, id, size) {
    if (id) await p.evaluate(id => playStep(STEPS.find(s => s.id === id)), id); else await p.click('.khero');
    for (let k = 0; k < 20 && !await p.locator('.kend').count(); k++) {
      const at = await round(p);
      const kind = await p.evaluate(() => ['.ktrace', '.ksky', '.kpairs', '.knext.wait', '.knext'].find(s => document.querySelector(s)) || '.ktile');
      if (SHOTS && !seen.has(size + kind)) { seen.add(size + kind); await p.waitForTimeout(kind === '.ksky' ? 3500 : 400); await p.screenshot({ path: `${SHOTS}/${size}${kind.replace(/\./g, '-')}.png` }); }
      const wide = await p.evaluate(() => view().scrollWidth - view().clientWidth); assert.ok(wide <= 1, `${kind} is ${wide} too wide`);
      if (kind === '.ktrace') {
        await p.waitForSelector('.ktrace[data-ready]'); const r = await p.locator('.ktrace').boundingBox();
        await p.mouse.move(r.x + r.width / 2, r.y + 10); await p.mouse.down();
        for (let y = 10; y < r.height; y += 24) { await p.mouse.move(r.x + 8, r.y + y); await p.mouse.move(r.x + r.width - 8, r.y + y, { steps: 3 }); }
        await p.mouse.up();
      } else if (kind === '.knext') await p.click('.knext');
      else if (kind === '.knext.wait') { while (await p.locator('.ktile.hint').count()) await p.click('.ktile.hint', { force: true }); await p.waitForSelector('.knext:not(.wait)', { timeout: 15000 }); await p.click('.knext'); }
      else if (kind === '.ksky') while (await round(p) === at) { await p.evaluate(() => { const want = document.querySelector('.kask p')?.textContent.slice(4); [...document.querySelectorAll('.kbubble:not(.pop)')].find(b => b.getAttribute('aria-label') === want)?.dispatchEvent(new Event('pointerdown')); }); await p.waitForTimeout(250); }
      else if (kind === '.kpairs') {
        /* turns every card over with every other one until all are matched */
        for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
          const free = async n => await round(p) === at && !/up/.test(await p.locator('.kcard').nth(n).getAttribute('class').catch(() => 'up'));
          if (await free(i) && await free(j)) { await p.locator('.kcard').nth(i).click(); await p.locator('.kcard').nth(j).click(); await p.waitForTimeout(1400); }
        }
      } else for (let n = 0; n < 5 && await round(p) === at && !await p.locator('.ktile.yes').count(); n++) { const t = p.locator('.ktile').nth(n); if (await t.count() && await t.isEnabled()) await t.click({ force: true }); }
      await p.waitForFunction(at => !activeRun || activeRun.at !== at, at, { timeout: 15000 }).catch(async e => { throw Error(`Stuck in ${id || 'the first step'}, round ${at} (${kind}): ${await p.locator('.kplay').innerHTML()}`); });
    }
    await p.waitForSelector('.kend');
  }
  const child = p => p.evaluate(() => JSON.parse(localStorage.getItem('iqra-path-v1')).kids[0]);
  const step = async (name, fn) => { await fn(); console.log('ok  ' + name); };
  const plays = (ids, size, label) => async () => { const p = await open(size); if (SHOTS) await p.screenshot({ path: `${SHOTS}/${label}-home.png` }); for (const id of ids) await play(p, id, label); return p; };
  const tablet = { width: 820, height: 1180 };

  await Promise.all([
    step('two steps finish the first four letters and lesson 1.1 of the full course', async () => {
      const p = await plays([null, 'L2'], tablet, 'tablet')(), k = await child(p);
      assert.deepEqual(Object.keys(k.little), ['L1', 'L2']); assert.ok(k.lessons['1.1'].passed); assert.ok(k.stars >= 2);
      await p.click('.kendbtns .kbig'); assert.equal(await p.evaluate(() => activeRun.step.id), 'L3');
      await p.goBack(); await p.waitForSelector('.khero');
    }),
    step('review, sounds and all three vowels', plays(['R3', 'V1', 'V7'], { width: 390, height: 700 }, 'phone')),
    step('shapes, words, long sounds and Hamza', plays(['S3', 'W2', 'M1', 'L15'], { width: 1366, height: 768 }, 'computer')),
    step('earlier progress is kept, and a parent can switch to the full course and back', async () => {
      const p = await open(tablet, { 1.1: { best: 1, passed: true, tries: 1 } });
      assert.equal(await p.locator('.kstone.done').count(), 2);
      await p.evaluate(() => { parentOpen = true; go('parents'); });
      await p.click('text=Full course'); await p.click('[data-tab=home]'); await p.waitForSelector('text=Jeem');
      assert.equal(await p.locator('#tabs button:visible').count(), 5);
      await p.evaluate(() => { parentOpen = true; go('parents'); }); await p.click('text=Little learner'); await p.click('[data-tab=home]'); await p.waitForSelector('.khero');
      await p.click('[data-tab=letters]'); assert.equal(await p.locator('.kcell').count(), 29);
      await p.click('[data-tab=listen]'); await p.click('.ksurah >> nth=1'); assert.equal(await p.locator('.kayah').count(), 4);
      assert.equal((await p.locator('.kayah').first().textContent()).replace(/\s*[٠-٩]+\s*$/, ''), await p.evaluate(() => QDATA.surahs[111].a[0]));
    }),
  ]);
  await step('every Arabic letter, sound and picture word in the lessons has a recording', async () => {
    const p = await open(tablet);
    const missing = await p.evaluate(async () => {
      await clipList;
      const parts = STEPS.filter(s => s.kind === 'words').flatMap(s => s.items).flatMap(w => { const t = []; QR.clusters(w).forEach(x => !x.marks.length && t.length ? t[t.length - 1] += x.base : t.push(x.base + x.marks.join(''))); return t; });
      const all = [...ALPHABET, ...ALPHABET.map(c => PICTURES[c][1]), ...STEPS.filter(s => /sounds|mix/.test(s.kind)).flatMap(s => s.items), ...parts];
      const bad = all.filter(t => !clips.has(t));
      for (const n of clips.values()) if (!/audio/.test((await fetch(`../voice/${n}.mp3`)).headers.get('content-type'))) bad.push(n);
      return bad;
    });
    assert.deepEqual(missing, []);
  });
  await browser.close();
  assert.deepEqual(errors, []);
})().catch(e => { console.error(e); process.exit(1); });
