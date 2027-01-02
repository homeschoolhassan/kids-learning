/* The dictation, as a child does it on an iPad: every word is said twice in the right order, the writing can be
   seen in the light and the dark theme, a place is kept, and no sound is asked for outside a tap before one worked.
   NODE_PATH=$(npm root -g) node tests/dictation.cjs   (needs a server at the repository's root on port 8031) */
const { chromium } = require('playwright'), assert = require('assert/strict');
const U = 'http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/';
const names = { '.': 'Full stop', ',': 'Comma', '?': 'Question mark', '!': 'Exclamation mark', '“': 'Speech marks', '”': 'Speech marks', '"': 'Speech marks' };
const profile = (id, extra = {}) => ({ profiles: [{ name: 'Sam', grade: 1, subject: 'All', goal: 15, minutes: 15, threshold: 80, size: 23, rate: 1, volume: 1, delay: 3, voice: '', plan: [0, 1], days: {}, bank: {}, topics: {}, results: [], games: {}, assigned: id, ...extra }], active: 0, pin: '' });
(async () => {
  const b = await chromium.launch();
  async function open(theme, id, extra, size = [1180, 820]) {
    const c = await b.newContext({ viewport: { width: size[0], height: size[1] }, colorScheme: theme, hasTouch: true }), p = await c.newPage();
    p.on('pageerror', (e) => { throw e; });
    await p.addInitScript((db) => {
      window.said = []; window.device = [];
      HTMLMediaElement.prototype.play = function () {
        if (window.block) return Promise.reject(Object.assign(Error('blocked'), { name: 'NotAllowedError' }));
        said.push([this.title, this.src.startsWith('blob:')]);
        setTimeout(() => this.onended?.(), 1);
        return Promise.resolve();
      };
      const real = setTimeout; window.setTimeout = (f, ms, ...a) => real(f, ms === 650 ? 1 : ms, ...a);
      speechSynthesis.speak = (u) => { device.push(u.text); real(() => u.onend?.(), 1); };
      localStorage['academy-v1'] ||= db;
    }, JSON.stringify(profile(id, extra)));
    await p.goto(U); await p.waitForSelector('.start');
    return p;
  }
  const has = (p, t) => p.locator(`main button:text-is("${t}")`).count();
  const tap = (p, t) => p.tap(`main button:text-is("${t}")`);
  const settle = async (p, n) => { await p.waitForFunction((n) => said.length + device.length >= n && !document.querySelector('#say.on'), n, { timeout: 8000 }); };
  /* How far apart the ink and the paper are, as WCAG measures it. */
  const contrast = (p, sel) => p.evaluate((sel) => {
    const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number), lum = (c) => c.map((v) => (v /= 255) <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    const el = document.querySelector(sel); let back = el; while (/rgba\(.*, 0\)|transparent/.test(getComputedStyle(back).backgroundColor)) back = back.parentElement;
    const [x, y] = [lum(rgb(getComputedStyle(el).color)), lum(rgb(getComputedStyle(back).backgroundColor))].sort((a, b) => b - a);
    return (x + 0.05) / (y + 0.05);
  }, sel);
  for (const theme of ['light', 'dark']) for (const [id, size] of [['senses', [1180, 820]], ['seed', [390, 780]]]) {
    const p = await open(theme, id, {}, size);
    const lines = await p.evaluate(async (id) => {
      const L = (await import('./data/lessons.mjs')).default.find((x) => x.id === id), g = await import('./logic.mjs');
      return g.pickParagraph(L).map((i) => ({ s: L.dictation[i], a: g.steps(L.dictation[i]).map((x, i) => ({ ...x, say: g.plainWord(x.word, i === 0), cap: g.isCapital(x.word) })) }));
    }, id);
    await p.waitForTimeout(1200);
    await tap(p, 'Start dictation');
    let fixed = '';
    for (const [n, { s, a }] of lines.entries()) {
      await settle(p, 1);
      assert.deepEqual((await p.evaluate('said.splice(0)')).map((x) => x[0]), [s]);
      assert(!(await p.innerText('main')).includes(s), 'the sentence is not shown before it is written');
      await tap(p, 'Start writing');
      for (const [k, x] of a.entries()) {
        const want = [...[...x.before].filter((c) => names[c]).map((c) => names[c]), ...(x.cap ? ['Capital letter'] : []), x.say, x.say, ...[...x.after].filter((c) => names[c]).map((c) => names[c])];
        await settle(p, want.length);
        const got = await p.evaluate('said.splice(0)');
        assert.deepEqual(got.map((x) => x[0]), want, `${s} word ${k + 1}`);
        assert(got.every((x) => x[1]), 'every sound was ready before the tap');
        if (n === 1 && k === 1) { await p.tap('#say'); await settle(p, 2); await p.evaluate('said.splice(0)'); }
        await tap(p, k === a.length - 1 ? 'Check my sentence' : 'Next word');
      }
      await settle(p, 1); await p.evaluate('said.splice(0)');
      assert((await p.textContent('.paper')).replace(/, to fix/g, '').replace(/\s+/g, ' ').includes(s), s);
      if (!n) {
        assert(await contrast(p, '.paper button') > 12, theme);
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const word = p.locator('.paper button').nth(1); fixed = a[1].say; await word.tap();
        assert(await contrast(p, '.paper .wrong') > 4.5);
        for (const sel of ['.dictating h1', '.dictating .where', '.dictating .note', '.next .kl-btn', '.kl-crumb button']) assert(await contrast(p, sel) > 4.5, `${theme} ${sel}`);
      }
      if (!n) assert(!(await p.innerText('main')).includes('Previous sentence'), 'nothing comes before the first sentence');
      if (n === 1) { // back to the first sentence: its mark is kept, it can be written again, and the way forward is the same
        const before = lines[0];
        await tap(p, '‹ Previous sentence'); await settle(p, 1);
        assert.deepEqual((await p.evaluate('said.splice(0)')).map((x) => x[0]), [before.s]);
        assert((await p.innerText('.where')).startsWith('Sentence 1 of')); assert.equal(await p.locator('.paper .wrong').count(), 1);
        await tap(p, 'Write it again'); await settle(p, 1); await p.evaluate('said.splice(0)');
        await tap(p, 'Start writing');
        for (let k = 0; k < before.a.length; k++) await tap(p, k === before.a.length - 1 ? 'Check my sentence' : 'Next word');
        assert.equal(await p.locator('.paper .wrong').count(), 1);
        await settle(p, 1); await tap(p, 'Next sentence'); await settle(p, 1);
        assert((await p.innerText('.where')).startsWith('Sentence 2 of'));
        await tap(p, '‹ Previous sentence'); assert(await contrast(p, '.next .kl-btn-2') > 4.5);
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await tap(p, 'Next sentence'); await tap(p, 'Start writing');
        assert(await contrast(p, '.before button') > 4.5);
        if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}/${theme}-${id}-word.png` });
        for (let k = 0; k < a.length; k++) await tap(p, k === a.length - 1 ? 'Check my sentence' : 'Next word');
        assert(!(await p.innerText('main')).includes('Write it again'));
        if (process.env.SHOT) { await tap(p, '‹ Previous sentence'); await p.screenshot({ path: `${process.env.SHOT}/${theme}-${id}-back.png` }); await tap(p, 'Next sentence'); await tap(p, 'Start writing'); for (let k = 0; k < a.length; k++) await tap(p, k === a.length - 1 ? 'Check my sentence' : 'Next word'); }
        await p.waitForTimeout(50); await settle(p, 1); await p.evaluate('said.splice(0)');
      }
      if (n === 2) { // stop, close the page, and carry on
        await tap(p, 'Next sentence'); await settle(p, 1); await tap(p, '‹ Stop for now');
        assert((await p.innerText('.start')).includes('You are on sentence 4'));
        await p.reload(); await p.waitForSelector('.start'); await p.waitForTimeout(800);
        await p.evaluate('said.splice(0)'); await tap(p, 'Carry on');
      } else await tap(p, n === lines.length - 1 ? 'Finish' : 'Next sentence');
    }
    await settle(p, 2);
    assert.deepEqual((await p.evaluate('said.splice(0)')).map((x) => x[0]).slice(-2), [fixed, fixed]);
    await tap(p, 'Show me the word'); assert(await contrast(p, '.paper') > 12);
    await tap(p, 'Not yet'); await tap(p, 'Show me the word'); await tap(p, 'Yes, it is');
    const text = await p.innerText('main'); assert(text.includes('Well done'), text);
    assert.deepEqual(await p.evaluate('device'), []);
    await tap(p, 'See what I have written'); assert((await p.innerText('main')).includes('words right'));
    console.log(theme, id, size.join('x'), lines.length, 'sentences, every word said twice');
    await p.context().close();
  }
  // A sound that is blocked asks for a tap, and no internet keeps the place.
  const p = await open('dark', 'senses');
  await p.waitForTimeout(1200); await p.evaluate('window.block=true'); await tap(p, 'Start dictation');
  await p.waitForSelector('#say.tap'); await p.evaluate('window.block=false'); await p.tap('#say'); await settle(p, 1);
  await p.context().setOffline(true); await p.evaluate(() => { localStorage['kl-voice'] = 'man'; });
  await tap(p, 'Start writing'); await p.waitForSelector('text="The sound did not load"');
  await p.context().setOffline(false); await tap(p, 'Try again'); await p.waitForSelector('text="Write word 1"');
  // Writing begun in the older notebook, and a finished one waiting for the quiz.
  for (const dict of [{ index: 0, pos: -1, auto: false, marks: [], finished: false, order: [0, 1], full: true, whole: true, learned: true }, { index: 1, pos: 2, marks: [1, 1, 2], finished: true, order: [0, 1], full: true, whole: true, step: 'ask', asked: 1 }, { index: 3, pos: 0, marks: [], kind: 'words', order: [0] }]) {
    const q = await open('light', 'senses', { topics: { senses: { para: 0, read: false, passed: false, seconds: 0, dict } } });
    await q.waitForTimeout(500); await q.goto(U + '#write'); await q.waitForSelector('.dictating h1');
    assert(/Listen|Check|Write/.test(await q.innerText('.dictating h1')));
    await q.context().close();
  }
  console.log('blocked sound, no internet, and older saved work');
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
