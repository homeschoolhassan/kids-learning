/* Checks that two devices stay in step, against the real function and a local database.
     npx wrangler pages dev . --d1 DB --port 8788
     node site/tests/sync.cjs [address] [folder for screenshots]              */
const { chromium } = require('playwright');
const assert = require('assert');
const BASE = process.argv[2] || 'http://localhost:8788', SHOTS = process.argv[3];

(async () => {
  const browser = await chromium.launch(), errors = [], sent = [];
  const device = async (viewport = { width: 1100, height: 800 }) => {
    const ctx = await browser.newContext({ viewport, timezoneId: 'America/Toronto' }); ctx.setDefaultTimeout(10000);
    const p = await ctx.newPage();
    p.on('pageerror', e => { if (!/Transition was/.test(e.message)) errors.push(`${p.url()}: ${e.message}`); });
    p.on('request', r => { if (r.url().endsWith('/api/family')) sent.push(r.postData() || ''); });
    return p;
  };
  const step = async (name, fn) => { await fn(); console.log('ok  ' + name); };
  const shot = (p, name) => SHOTS && p.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true });
  const sync = p => p.evaluate(async () => { await Sync.now(); await Sync.now(); return Sync.load(); });
  const kid = (p, name) => p.evaluate(n => { const c = KL.family().children.find(x => x.name === n); return c && Object.fromEntries(KL.storeOf(c).keys().map(k => [k, KL.storeOf(c).getItem(k)])); }, name);
  const put = (p, name, o) => p.evaluate(([n, o]) => { const s = KL.storeOf(KL.family().children.find(x => x.name === n)); for (const k in o) o[k] === null ? s.removeItem(k) : s.setItem(k, o[k]); }, [name, o]);
  const add = async (p, name) => { await p.goto(BASE + '/#/parents/children/new'); await p.fill('#name', name); await p.click('form .btn'); await p.waitForSelector(`.kids li:has-text("${name}")`); };
  const today = () => { const d = new Date(); return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto' }).format(d); };
  const tablet = await device(), phone = await device({ width: 390, height: 844 }); let code;

  await step('syncing turns on, and nothing readable is sent', async () => {
    await tablet.goto(BASE + '/');
    await tablet.evaluate(() => localStorage.setItem('g1check_math-lesson-B-1', '3'));
    await tablet.goto(BASE + '/#/parents'); await tablet.fill('#name', 'Zebedee'); await tablet.click('text=Create the account'); await tablet.waitForSelector('.week');
    await add(tablet, 'Yolanda'); await put(tablet, 'Yolanda', { 'cb-stars': '{"problems":2}' });
    await tablet.goto(BASE + '/#/parents/settings'); await tablet.click('#on'); await tablet.waitForSelector('.qr');
    code = (await tablet.textContent('p.code')).trim(); assert.match(code, /^([0-9A-Z]{5}-){3}[0-9A-Z]{5}$/);
    await sync(tablet); await shot(tablet, 'sync-on');
    assert.ok(sent.length); for (const s of sent) assert.ok(!/Zebedee|Yolanda|Arabic|g1check/.test(s) && !s.includes(code.replaceAll('-', '')));
  });
  await step('a wrong code is refused', async () => {
    await phone.goto(BASE + '/#/join'); await phone.fill('#code', '11111-22222-33333-44444'); await phone.click('form .btn');
    await phone.waitForFunction(() => /doesn’t match/.test(document.querySelector('.err')?.textContent)); await shot(phone, 'join-wrong');
  });
  await step('a grown-up’s phone joins and sees both children', async () => {
    await phone.goto('about:blank'); await phone.goto(`${BASE}/#/join/${code.replaceAll('-', '')}`);
    await phone.waitForSelector('text=Found Zebedee and Yolanda'); assert.ok(!phone.url().includes(code.slice(0, 5))); await shot(phone, 'join');
    await phone.click('form .btn'); await phone.waitForSelector('.chart');
    assert.match(await phone.textContent('.courses'), /1 of 34 lessons/);
    assert.equal((await kid(phone, 'Yolanda'))['cb-stars'], '{"problems":2}');
    assert.equal(await phone.evaluate(() => KL.child), null);
    await phone.goto(BASE + '/'); await phone.waitForSelector('.kids-today'); await shot(phone, 'phone-home');
  });
  await step('learning time and stars from the tablet reach the phone', async () => {
    await tablet.evaluate(d => { const c = KL.family().children[0]; const l = Family.ownLog(c); l.days[d] = { t: { iqra: 1500 }, c: {} }; KL.storeOf(c).setItem('kl-log-v1', JSON.stringify(l)); }, today());
    await put(tablet, 'Zebedee', { 'g1check_math-lesson-B-2': '2' });
    await sync(tablet); await sync(phone);
    await phone.goto(BASE + '/#/parents/progress'); await phone.waitForSelector('.courses');
    assert.match(await phone.textContent('.big'), /25 min/); assert.match(await phone.textContent('.courses'), /2 of 34 lessons/);
    await sync(phone); await sync(tablet); await sync(phone);
    assert.equal(await phone.evaluate(d => Family.readLog(KL.family().children[0]).days[d].t.iqra, today()), 1500);
  });
  await step('changes made on both at once are all kept', async () => {
    await phone.goto(BASE + '/#/parents/timetable/new'); await phone.selectOption('#course', 'spelling'); await phone.fill('#start', '08:00'); await phone.click('form > .btn'); await phone.waitForSelector('.week a:has-text("Spelling")');
    await add(tablet, 'Xavier');
    await put(tablet, 'Zebedee', { a: '1', both: '3', gone: 'x' }); await put(phone, 'Zebedee', { b: '1', both: '5' });
    await Promise.all([sync(tablet), sync(phone)]); await sync(tablet); await sync(phone); await sync(tablet);
    for (const p of [tablet, phone]) {
      const f = await p.evaluate(() => KL.family()), z = await kid(p, 'Zebedee');
      assert.deepEqual(f.children.map(c => c.name).sort(), ['Xavier', 'Yolanda', 'Zebedee']); assert.equal(f.classes.length, 2);
      assert.deepEqual([z.a, z.b, z.both, z.gone], ['1', '1', '5', 'x']);
    }
    await put(phone, 'Zebedee', { gone: null }); await sync(phone); await sync(tablet); assert.equal((await kid(tablet, 'Zebedee')).gone, undefined);
    assert.equal(await tablet.evaluate(() => KL.family().children.find(c => c.name === 'Zebedee').main), true);
    assert.equal(await phone.evaluate(() => KL.family().children.some(c => c.main)), false);
  });
  await step('a course that is open keeps its own progress, and catches up on the home page', async () => {
    await tablet.goto(BASE + '/Supplementary/grammar-quest.html'); await tablet.waitForFunction(() => window.Sync && KL.child);
    const name = await tablet.evaluate(() => KL.child.name);
    await put(phone, name, { fromPhone: '1' }); await sync(phone); await sync(tablet);
    assert.equal((await kid(tablet, name)).fromPhone, undefined);
    await put(tablet, name, { inCourse: '1' }); await sync(tablet); await tablet.goto(BASE + '/'); await sync(tablet); await sync(phone);
    for (const p of [tablet, phone]) { const z = await kid(p, name); assert.deepEqual([z.fromPhone, z.inCourse], ['1', '1']); }
  });
  await step('a child removed on one device goes from the others, and only that child', async () => {
    await phone.goto(BASE + '/#/parents/children'); await phone.click('li:has-text("Yolanda") a'); await phone.click('.danger summary'); await phone.click('#remove');
    await phone.waitForFunction(() => !document.querySelector('.kids')?.textContent.includes('Yolanda') && document.querySelector('.kids'));
    await sync(phone); await sync(tablet);
    assert.equal(await kid(tablet, 'Yolanda'), undefined);
    assert.equal(await tablet.evaluate(() => Object.keys(KL.raw).some(k => KL.raw.getItem(k) === '{"problems":2}')), false);
    assert.equal((await kid(tablet, 'Zebedee')).both, '5');
  });
  await step('a third device brings its own progress and accounts', async () => {
    const a = await device(); await a.goto(BASE + '/'); await a.evaluate(() => { localStorage.setItem('g1check_math-lesson-B-3', '1'); localStorage.setItem('both', '9'); });
    await a.goto(BASE + '/#/join'); await a.fill('#code', code.toLowerCase().replaceAll('-', ' ')); await a.click('form .btn'); await a.waitForSelector('#whose');
    await a.selectOption('#whose', { label: 'Zebedee' }); await a.click('form .btn'); await a.waitForSelector('.who');
    await sync(a); await sync(tablet); const z = await kid(tablet, 'Zebedee'); assert.deepEqual([z.both, z['g1check_math-lesson-B-1'], z['g1check_math-lesson-B-3']], ['9', '3', '1']);
    const b = await device(); await b.goto(BASE + '/#/parents'); await b.fill('#name', 'xavier'); await b.click('text=Create the account'); await b.waitForSelector('.week'); await add(b, 'Wendy');
    await put(b, 'xavier', { mine: '1' }); await b.goto(BASE + '/#/join'); await b.fill('#code', code); await b.click('form .btn'); await b.waitForSelector('text=on this device will be added'); await b.click('form .btn'); await b.waitForSelector('.who');
    await sync(b); await sync(tablet);
    assert.deepEqual(await tablet.evaluate(() => KL.family().children.map(c => c.name).sort()), ['Wendy', 'Xavier', 'Zebedee']);
    assert.equal((await kid(tablet, 'Xavier')).mine, '1');
    await a.context().close(); await b.context().close();
  });
  await step('without a connection nothing is lost', async () => {
    await phone.context().setOffline(true); await put(phone, 'Zebedee', { off: '1' }); assert.equal((await sync(phone)).trouble, 'offline');
    await phone.context().setOffline(false); assert.equal((await sync(phone)).trouble, undefined); await sync(tablet); assert.equal((await kid(tablet, 'Zebedee')).off, '1');
  });
  await step('the online copy can be deleted, and turned on again with the same time', async () => {
    const time = p => p.evaluate(d => Family.readLog(KL.family().children.find(c => c.name === 'Zebedee')).days[d].t.iqra, today());
    await phone.goto(BASE + '/#/parents/settings'); await phone.reload(); await phone.waitForSelector('#sync .danger summary'); await phone.click('#sync .danger summary'); await phone.click('#wipe'); await phone.click('#wipe'); await phone.waitForSelector('#on');
    assert.equal((await sync(tablet)).trouble, 'unknown-code'); assert.ok((await kid(tablet, 'Zebedee')).both);
    await phone.click('#on'); await phone.waitForSelector('.qr'); const next = (await phone.textContent('p.code')).trim(); assert.notEqual(next, code);
    await tablet.goto(`${BASE}/#/join/${next}`); await tablet.waitForSelector('text=Found'); await tablet.click('form .btn'); await tablet.waitForSelector('.who');
    await sync(tablet); await sync(phone); assert.equal(await time(phone), 1500); assert.equal(await time(tablet), 1500);
  });
  await step('the server refuses what it shouldn’t take', async () => {
    const post = body => tablet.evaluate(async b => (await fetch('/api/family', { method: 'POST', body: b })).status, typeof body === 'string' ? body : JSON.stringify(body)), id = 'a'.repeat(64);
    assert.equal(await post('nope'), 400); assert.equal(await post({ id: 'x' }), 400); assert.equal(await post({ id }), 404);
    assert.equal(await post({ id, put: [{ item: 'x', base: 0, data: 'a' }] }), 400); assert.equal(await post({ id, put: [{ item: 'family', base: 0, data: 'a' }] }), 404);
  });
  await phone.evaluate(() => Sync.wipe()); /* leave nothing in the database */
  await browser.close(); assert.deepEqual(errors, []); console.log('All checks passed.');
})().catch(e => { console.error(e); process.exit(1); });
