/* Which topic comes next, and how to get to it: node tests/next.cjs [address]   (Playwright) */
const { chromium } = require('playwright'), A = require('assert/strict');
(async () => {
  const b = await chromium.launch(), U = (process.argv[2] || 'http://127.0.0.1:8031') + '/Supplementary/English/Spelling-Knowledge-Academy/';
  const day = (n) => { const d = new Date(Date.now() - n * 864e5); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  async function open(more, hash = '') {
    const p = await (await b.newContext({ viewport: { width: 820, height: 1000 } })).newPage(); p.on('pageerror', (e) => { throw e; });
    await p.addInitScript((s) => { localStorage['academy-v1'] ||= s; }, JSON.stringify({ profiles: [{ name: 'T', grade: 1, subject: 'All', goal: 15, minutes: 15, threshold: 80, size: 23, rate: 1, volume: 1, delay: 3, voice: '', plan: [0, 1], days: {}, bank: {}, topics: {}, results: [], games: {}, assigned: '', ...more }], active: 0, pin: '' }));
    await p.goto(U + hash); await p.waitForTimeout(900); return p;
  }
  const text = (p) => p.innerText('main'), hero = (p) => p.innerText('.start');
  const seed = { para: 0, read: false, passed: false, seconds: 0, wrote: [0, 1] };
  let p = await open({});
  A.match(await hero(p), /Today’s dictation\s+A garden in a cup/);
  A.equal(await p.locator('.start button').count(), 1, 'one thing to do');
  // Written on an earlier day: a new topic. Read, but not written: still to write.
  p = await open({ topics: { seed }, results: [{ day: day(1), lesson: 'seed', mode: 1, score: 90, total: 92 }] });
  A.doesNotMatch(await hero(p), /garden/);
  p = await open({ topics: { seed: { ...seed, passed: true, times: 1, completedOn: day(1) } }, results: [{ day: day(1), lesson: 'seed', mode: 0, score: 5, total: 5 }] });
  A.match(await hero(p), /garden/);
  // Written today: go on at once.
  p = await open({ topics: { seed }, days: { [day(0)]: { done: [1], time: {}, lesson: 'seed' } }, results: [{ day: day(0), lesson: 'seed', mode: 1, score: 90, total: 92 }] });
  A.match(await hero(p), /Well done! You finished\s+A garden in a cup\s+Next topic: How long is our bridge/);
  await p.click('.start button'); await p.waitForTimeout(400);
  A.match(await text(p), /Sentence 1 of/); await p.click('.kl-crumb button');
  A.match(await hero(p), /How long is our bridge/);
  // A topic picked from the list is a dictation. One picked under More is for reading.
  await p.click('text="Choose a topic"'); await p.click('main strong:text-is("Science and Technology")'); await p.click('main .kl-card:has-text("The quiet walk")'); await p.waitForTimeout(400);
  A.match(await text(p), /Listen to the sentence/); await p.click('.kl-crumb button'); A.match(await hero(p), /The quiet walk/);
  await p.click('text="More"'); await p.click('text="Choose what to read"'); await p.click('main strong:text-is("Science and Technology")'); await p.click('main .kl-card:has-text("A garden in a cup")'); await p.waitForTimeout(400);
  A.match(await text(p), /Read to me/); await p.click('.kl-crumb button'); A.match(await hero(p), /The quiet walk/);
  console.log('the next topic'); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
