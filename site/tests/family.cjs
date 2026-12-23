/* Checks child accounts, the timetable and progress in a real browser.
   Start a server in the top folder (python3 -m http.server 8000), then:
     node site/tests/family.cjs [address] [folder for screenshots]            */
const { chromium } = require('playwright');
const assert = require('assert');
const BASE = process.argv[2] || 'http://localhost:8000', SHOTS = process.argv[3];

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const open = async (time, state, size = { width: 1280, height: 800 }) => {
    const ctx = await browser.newContext({ viewport: size, timezoneId: 'America/Toronto', storageState: state });
    ctx.setDefaultTimeout(10000);
    const page = await ctx.newPage();
    page.on('pageerror', e => /Transition was/.test(e.message) || errors.push(`${page.url()}: ${e.message}`));
    await page.clock.install({ time: new Date(time) });
    return page;
  };
  const step = async (name, fn) => { await fn(); console.log('ok  ' + name); };
  const shot = async (p, name) => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/${name}.png` }); };
  const saved = (p, k) => p.evaluate(k => JSON.parse(KL.raw.getItem(k)), k);
  const wait = async (p, s) => { for (let i = 0; i < s; i += 5) { await p.mouse.move(200 + i % 9, 300); await p.keyboard.press('Shift'); await p.clock.runFor(5000); } };
  const iqra = '/Islam/Arabic/Quran%20Reader/Iqra%20Path.html';

  /* Tuesday 6 January 2026, 4 PM in Toronto */
  let p = await open('2026-01-06T16:00:00-05:00'), state;

  await step('the home page works without an account and offers one', async () => {
    await p.goto(BASE + '/');
    await p.evaluate(() => { localStorage.setItem('g1check_math-lesson-B-1', '3'); localStorage.setItem('cb-stars', '{"problems":4}'); });
    await p.reload();
    assert.match(await p.textContent('.invite'), /daily timetable/);
    assert.equal(await p.locator('.today:visible').count(), 0);
  });
  await step('the first child gets an account, Arabic at 5:30 PM, and the progress already saved', async () => {
    await p.click('.invite a');
    await p.clock.runFor(1000); await p.waitForTimeout(400);
    await shot(p, 'setup');
    await p.click('text=Create the account');
    assert.match(await p.textContent('.err'), /name/);
    await p.fill('#name', 'Test One'); await p.fill('#pin', '1234'); await p.click('text=Create the account');
    await p.waitForSelector('.week');
    assert.equal(await p.locator('.week a').count(), 7);
    assert.match(await p.textContent('.week a'), /Arabic\s*5:30 PM\s*1 hour/);
    await p.goto(BASE + '/#/parents/progress');
    assert.match(await p.textContent('.courses'), /1 of 34 lessons/);
  });
  await step('the second child starts empty, and neither sees the other’s progress', async () => {
    await p.goto(BASE + '/#/parents/children/new');
    await p.fill('#name', 'Test Two'); await p.fill('#pin', '4321'); await p.click('text=Add this child');
    await p.waitForSelector('.kids li:nth-child(2)');
    await p.goto(BASE + '/#/who');
    await p.click('.who button:has-text("Test Two")'); await p.fill('#kid-pin', '1111');
    assert.match(await p.textContent('.who .err'), /isn’t right/);
    await p.fill('#kid-pin', '4321');
    await p.waitForFunction(() => window.KL?.child?.name === 'Test Two' && document.querySelector('.village'));
    assert.equal(await p.evaluate(() => localStorage.getItem('cb-stars')), null);
    assert.equal(await p.evaluate(() => { localStorage.setItem('cb-stars', '{"problems":9}'); localStorage.setItem('g1sci_v3_text_x', 'hi'); return Object.keys(localStorage).sort().join() + localStorage.length; }), 'cb-stars,g1sci_v3_text_x2');
    assert.deepEqual(await saved(p, 'cb-stars'), { problems: 4 });
    await p.goto(BASE + iqra);
    assert.match(await p.textContent('body'), /Test Two/);
    await p.waitForSelector('text=Alif to Thaa');
  });
  await step('a new class is checked, then saved', async () => {
    await p.goto(BASE + '/#/parents/timetable/new');
    await p.selectOption('#course', 'spelling');
    assert.equal(await p.inputValue('#title'), 'Spelling and Knowledge Academy');
    await p.fill('#title', 'Spelling'); await p.fill('#start', '17:00'); await p.selectOption('#mins', '45');
    await p.click('.pills label:has-text("Test One")').catch(() => {});
    await p.evaluate(() => { document.querySelectorAll('[name=kid]').forEach(x => { x.checked = x.parentNode.textContent.includes('One'); }); });
    await shot(p, 'class-form');
    await p.click('text=Add to the timetable');
    assert.match(await p.textContent('.err'), /already has Arabic/);
    await p.selectOption('#mins', '30'); await p.fill('#note', 'Week 1 words'); await p.click('text=Add to the timetable');
    await p.waitForSelector('.week a:has-text("Spelling")');
    await p.goto(BASE + '/#/parents/timetable/new');
    await p.selectOption('#course', ''); await p.fill('#title', 'Piano'); await p.fill('#start', '19:00');
    await p.evaluate(() => { document.querySelectorAll('[name=kid]').forEach(x => { x.checked = x.parentNode.textContent.includes('One'); }); });
    await p.click('text=Add to the timetable');
    await p.waitForSelector('.week a:has-text("Piano")');
    await shot(p, 'timetable');
    await p.goto(BASE + '/#/who'); await p.click('.who button:has-text("Test One")');
    await p.waitForFunction(() => window.KL?.child?.name === 'Test One' && document.querySelector('.today ol'));
    assert.equal(await p.locator('.today li').count(), 3);
    await shot(p, 'home-before');
    state = await p.context().storageState();
  });

  await step('at 5:35 PM the home page takes the child to Arabic by itself', async () => {
    p = await open('2026-01-06T17:35:00-05:00', state);
    /* one child has been here just now, so nobody is asked who is learning */
    await p.addInitScript(() => { if (!sessionStorage.seen) { sessionStorage.seen = 1; localStorage.setItem('kl-seen-v1', Date.now()); } });
    await p.goto(BASE + '/');
    await p.waitForSelector('kl-note h2');
    assert.match(await p.textContent('kl-note h2'), /It’s time for Arabic/);
    await shot(p, 'its-time');
    assert.equal(await p.evaluate(() => scrollY), 0);
    await p.clock.runFor(11000);
    await p.waitForURL(/Iqra/);
    await p.waitForSelector('kl-bar .class');
    assert.match(await p.textContent('kl-bar .class'), /5\d min left/);
  });
  await step('time in class counts, and the end of class is announced', async () => {
    await wait(p, 120);
    await shot(p, 'in-class');
    await p.clock.fastForward(53 * 60000); await p.clock.runFor(6000);
    await p.waitForSelector('kl-note h2');
    assert.match(await p.textContent('kl-note .box'), /Arabic is finished.*Next is Piano at 7:00 PM/s);
    await shot(p, 'class-over');
    const day = (await saved(p, 'kl-log-v1')).days['2026-01-06'], arabic = Object.values(day.c)[0].sec;
    assert.ok(arabic >= 110 && arabic <= 180, `counted ${arabic} seconds`);
  });
  await step('time away from the page is not counted', async () => {
    const before = (await saved(p, 'kl-log-v1')).days['2026-01-06'].t.iqra;
    await p.clock.runFor(6 * 60000);
    const middle = (await saved(p, 'kl-log-v1')).days['2026-01-06'].t.iqra;
    await p.clock.runFor(20 * 60000);
    const after = (await saved(p, 'kl-log-v1')).days['2026-01-06'].t.iqra;
    assert.ok(middle - before <= 330 && after === middle, `${before} ${middle} ${after}`);
  });
  await step('a child in another course is asked to come, and can have 5 more minutes', async () => {
    const q = await open('2026-01-07T17:29:50-05:00', state);
    await q.goto(BASE + '/Supplementary/grammar-quest.html');
    await q.clock.runFor(16000);
    assert.match(await q.textContent('kl-note .box'), /It’s time for Arabic/);
    await shot(q, 'other-course');
    await q.click('kl-note button');
    await q.clock.runFor(60000); assert.equal(await q.locator('kl-note').count(), 0);
    await q.clock.runFor(5 * 60000); assert.match(await q.textContent('kl-note button'), /Not now/);
    await q.clock.runFor(61000); await q.waitForURL(/Iqra/);
    await q.context().close();
  });
  await step('a class away from the screen can be started and finished', async () => {
    const q = await open('2026-01-06T19:05:00-05:00', state);
    await q.addInitScript(() => { if (!sessionStorage.seen) { sessionStorage.seen = 1; localStorage.setItem('kl-seen-v1', Date.now()); } });
    await q.goto(BASE + '/'); await q.waitForSelector('kl-note h2'); await q.click('kl-note a');
    await q.click('#begin'); await q.clock.runFor(20 * 60000); await q.click('#end');
    assert.match(await q.textContent('.own'), /Well done/);
    await shot(q, 'own-class');
    await q.click('text=See my day'); await q.waitForSelector('.today .done');
    await q.context().close();
  });
  await step('with two children, the app asks who is learning after a break', async () => {
    const q = await open('2026-01-08T17:40:00-05:00', state);
    await q.goto(BASE + '/');
    await q.waitForSelector('.who'); await q.clock.runFor(12000);
    assert.equal(await q.locator('kl-note').count(), 0);
    await shot(q, 'who');
    await q.context().close();
  });
  await step('parents’ pages need the PIN, and past days keep their classes', async () => {
    state = await p.context().storageState();
    const q = await open('2026-01-08T09:00:00-05:00', state);
    await q.goto(BASE + '/#/parents');
    assert.equal(await q.locator('.chart').count(), 0);
    await q.fill('#pin', '0000'); assert.match(await q.textContent('.err'), /isn’t the PIN/);
    await q.fill('#pin', '1234'); await q.waitForSelector('.chart');
    const log = await q.textContent('.log');
    assert.match(log, /Wednesday/); assert.match(log, /Tuesday/); assert.match(log, /Missed/);
    await q.goto(BASE + '/#/parents/timetable'); await q.click('.week a:has-text("Arabic")');
    await q.click('#remove'); await q.click('#remove'); await q.waitForSelector('.week');
    assert.equal(await q.locator('.week a:has-text("Arabic")').count(), 0);
    await q.goto(BASE + '/#/parents/progress');
    assert.match(await q.textContent('.log'), /Arabic/);
    await q.context().close();
  });
  await step('a backup holds every child and comes back whole', async () => {
    const q = await open('2026-01-08T09:00:00-05:00', state);
    await q.goto(BASE + '/#/parents/settings'); await q.fill('#pin', '1234'); await q.waitForSelector('#save');
    const [file] = await Promise.all([q.waitForEvent('download'), q.click('#save')]), path = await file.path();
    const fresh = await open('2026-01-08T09:00:00-05:00');
    await fresh.goto(BASE + '/#/parents/settings');
    await fresh.setInputFiles('#file', path); await fresh.click('text=Replace with this backup');
    await fresh.waitForSelector('text=Everything in the backup is back'); await fresh.clock.runFor(2000);
    await fresh.waitForSelector('#pin');
    assert.equal(await fresh.evaluate(() => KL.family().children.length), 2);
    assert.equal(await fresh.evaluate(() => JSON.parse(KL.storeOf(KL.family().children[1]).getItem('cb-stars')).problems), 9);
    await q.context().close(); await fresh.context().close();
  });
  await step('every course opens for the second child without an error', async () => {
    const q = await open('2026-01-08T09:00:00-05:00', state);
    await q.goto(BASE + '/'); await q.evaluate(() => { KL.raw.setItem('kl-active-v1', KL.family().children[1].id); });
    await q.reload();
    for (const u of await q.evaluate(() => KL.all.map(c => c.url))) { await q.goto(u, { waitUntil: 'domcontentloaded' }); await q.waitForSelector('kl-bar .kid'); }
    await q.context().close();
  });
  await step('nothing is wider than a small phone', async () => {
    const q = await open('2026-01-06T17:40:00-05:00', state, { width: 320, height: 640 });
    await q.goto(BASE + '/#/parents'); await q.fill('#pin', '1234'); await q.waitForSelector('.chart');
    for (const r of ['parents/progress', 'parents/timetable', 'parents/timetable/new', 'parents/children', 'parents/children/new', 'parents/settings', 'who', '']) {
      await q.goto(BASE + '/#/' + r); await q.clock.runFor(1000);
      const w = await q.evaluate(() => [document.documentElement.scrollWidth, KL.barRoot.querySelector('nav').scrollWidth]);
      assert.ok(Math.max(...w) <= 320, `${r || 'home'} is ${w}`);
      await shot(q, 'phone-' + (r.replaceAll('/', '-') || 'home'));
    }
    await q.context().close();
  });
  await browser.close();
  assert.deepEqual(errors, []);
  console.log('All checks passed.');
})().catch(e => { console.error(e); process.exit(1); });
