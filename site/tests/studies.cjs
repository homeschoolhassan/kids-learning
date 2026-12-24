/* Goes through every lesson, activity and question of Islamic Studies in a real browser.
   Start a server in the top folder (python3 -m http.server 8000), then:
     node site/tests/studies.cjs [address] [folder for screenshots]            */
const { chromium } = require('playwright');
const assert = require('assert');
const fs = require('fs'), path = require('path');
const BASE = process.argv[2] || 'http://localhost:8000', SHOTS = process.argv[3];
const SRC = fs.readFileSync(path.join(__dirname, '../../Islam/studies/lessons.js'), 'utf8');
const plain = s => { const [first, ...rest] = s.split(' '); return rest.length && !/[\p{L}\d]/u.test(first.replace(/[\d#*]\uFE0F?\u20E3/gu, '')) ? rest.join(' ') : s; };

(async () => {
  /* the text itself */
  const lessons = [], seen = new Set();
  let part;
  for (const l of SRC.split('\n')) {
    const r = l.slice(l.indexOf(' ') + 1).split('|').map(x => x.trim());
    if (/^# /.test(l)) part = r[0];
    else if (/^== /.test(l)) { const id = r[0]; assert(!seen.has(id), 'the same id twice: ' + id); seen.add(id); lessons.push({ id, part, cards: 0, plays: 0, asks: [], more: null }); }
    else if (l === '+') lessons[lessons.length - 1].more = { cards: 0, asks: [] };
    else if (/^[-vhd] /.test(l) && lessons.length) { const x = lessons[lessons.length - 1]; (x.more || x).cards++; }
    else if (/^! /.test(l)) lessons[lessons.length - 1].plays++;
    else if (/^[123] /.test(l)) { const x = lessons[lessons.length - 1]; (x.more || x).asks.push([+l[0], ...r]); }
  }
  for (const l of lessons) {
    assert(l.cards >= 4 && l.plays === 1, l.id + ' needs four cards and one activity');
    assert.equal(l.asks.map(a => a[0]).join(''), '11223', l.id + ' needs two easy, two medium and one hard question');
    assert(l.more?.cards >= 2 && l.more.asks.map(a => a[0]).join('') === '333', l.id + ' needs two deeper cards and three deeper questions');
    assert.equal(new Set([...l.asks, ...l.more.asks].map(a => a[1])).size, 8, 'the same question twice: ' + l.id);
    for (const a of [...l.asks, ...l.more.asks]) { assert.equal(a.length, 5, 'three answers: ' + a[1]); assert.equal(new Set(a.slice(2).map(plain)).size, 3, 'different answers: ' + a[1]); }
  }
  console.log(`ok  ${lessons.length} lessons and ${lessons.length * 8} questions are complete`);

  const browser = await chromium.launch(), errors = [];
  const open = async (size, more = {}) => {
    const ctx = await browser.newContext({ viewport: size, reducedMotion: 'reduce' });
    ctx.setDefaultTimeout(8000);
    await ctx.route(/fonts\.g|quranicaudio/, r => r.abort());
    /* The waiting time of the buttons is tested on its own page. */
    if (!more.real) await ctx.addInitScript(() => { const wait = window.setTimeout; window.setTimeout = (f, ms, ...x) => wait(f, Math.min(ms || 0, 3), ...x); });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`${page.url()}: ${e.message}`));
    return page;
  };
  const shot = async (p, name) => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/${name}.png` }); };
  const fits = async (p, what) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'too wide: ' + what);
  const url = h => `${BASE}/Islam/studies/#${h}`;
  const p = await open({ width: 360, height: 740 });
  await p.goto(url(''));
  await p.evaluate(() => { window.Voice.say = x => { window.said = x; }; });
  await fits(p, 'home');
  assert.equal(await p.locator('.kl-cards .kl-card').count(), new Set(lessons.map(l => l.part)).size + 3);

  /* Four children at the same time, each with their own quarter of the lessons at both levels. */
  const learn = async (p, mine) => {
  await p.goto(url(''));
  for (const older of [false, true]) {
  if (older) { await p.goto(url('')); await p.reload(); await p.click('[data-older="1"]'); }
  await p.evaluate(() => { window.Voice.say = x => { window.said = x; }; });
  for (const l of mine) {
    const asks = older ? [...l.asks.filter(a => a[0] > 1), ...l.more.asks] : l.asks;
    const right = Object.fromEntries(asks.map(a => [a[1], plain(a[2])]));
    await p.evaluate(h => { location.hash = h; }, `${l.part}/${l.id}`);
    await p.waitForSelector('#is-card');
    for (let i = 0; i < l.cards + (older ? l.more.cards : 0); i++) {
      await fits(p, `${l.id}, card ${i + 1}`);
      assert(!/undefined|pose:|NaN/.test(await p.innerText('main')), `${l.id}, card ${i + 1}`);
      await p.click('#is-on');
    }
    await p.waitForSelector('#is-box');
    await fits(p, l.id + ', play');
    /* Try everything until it is won: every activity can be finished, and a wrong tap never ends it. */
    await p.evaluate(async () => {
      const box = document.getElementById('is-box'), msg = document.getElementById('is-msg'), won = () => /You did it/.test(msg.textContent);
      for (let round = 0; round < 40 && !won(); round++) {
        const pairs = box.querySelectorAll('.is-pairs > div');
        if (pairs.length) for (const a of pairs[0].children) for (const b of pairs[1].children) { if (!a.disabled) { a.click(); b.click(); } }
        else for (const b of box.querySelectorAll('button')) if (!won() && !b.hidden && !b.disabled) b.click();
      }
      if (!won()) throw Error('This activity cannot be finished: ' + location.hash);
    });
    await p.click('#is-on');
    for (let i = 0; i < asks.length; i++) {
      const q = (await p.textContent('.kl-ask')).trim();
      await fits(p, `${l.id}: ${q}`);
      await p.locator('.is-qs .is-tile').filter({ has: p.locator(`xpath=./span[normalize-space(.)=${JSON.stringify(right[q])}]`) }).click();
      assert.match(await p.getAttribute('.kl-say', 'class'), /ok/, q);
      await p.click('#q-next');
    }
    assert.match(await p.textContent('.kl-panel h1'), /Perfect/);
  }
  }
  return p.evaluate(() => JSON.parse(localStorage['islamic-studies-v1']).lessons);
  };
  const got = await Promise.all([0, 1, 2, 3].map(async k => learn(await open({ width: 360, height: 740 }), lessons.filter((_, i) => i % 4 === k))));
  console.log('ok  a younger and an older child can finish every lesson on a small phone, and nothing is wider than the screen');
  await p.evaluate(all => { localStorage['islamic-studies-v1'] = JSON.stringify({ older: true, lessons: all }); }, Object.assign({}, ...got));
  await p.reload();

  const n = await p.evaluate(() => Object.values(JSON.parse(localStorage['islamic-studies-v1']).lessons).filter(x => x.stars === 3 && x.deep === 3).length);
  assert.equal(n, lessons.length);
  await p.goto(BASE + '/#/quran');
  assert.match(await p.innerText('.cards'), new RegExp(`${n} of ${n} lessons`));
  console.log('ok  the progress is saved and shows on the home page');

  for (const [id, level, count] of [['pillars', 1, 2], ['days', 3, 3], ['names', 3, 3], ['all', 2, 3]]) {
    await p.goto(url(`quiz/${id}/${level}`)); await p.reload();
    for (let i = 0; i < 10; i++) {
      assert.equal(await p.locator('.is-qs .is-tile').count(), count);
      await p.locator('.is-qs .is-tile').first().click(); await p.click('#q-next');
    }
    await p.waitForSelector('.kl-score');
  }
  console.log('ok  the quizzes work at every level');

  /* everything else there is to do */
  for (const w of ['pray', 'wudu']) {
    await p.goto(url('walk/' + w)); await p.reload();
    const n = +(await p.innerText('.kl-status')).match(/of (\d+)/)[1];
    for (let i = 0; i < n; i++) { await fits(p, `${w}, step ${i + 1}`); await p.click('#is-on'); }
    assert.match(await p.innerText('.is-card'), /ready to pray|May Allah accept/);
  }
  await p.goto(url('heart')); await p.reload(); await fits(p, 'by heart');
  const texts = await p.$$eval('.kl-cards a', x => x.map(a => a.getAttribute('href')));
  assert(texts.length > 40);
  for (const t of texts) {
    await p.evaluate(h => { location.hash = h; }, t);
    await p.click('#is-on');
    await p.evaluate(async () => {
      const sleep = () => new Promise(r => setTimeout(r, 3)), msg = () => document.getElementById('is-msg')?.textContent || '';
      for (let i = 0; i < 400 && !/without looking/.test(msg()); i++) {
        await sleep();
        for (const b of document.querySelectorAll('.is-words .is-tile')) if (!b.disabled) b.click();
        document.getElementById('is-on')?.click();
      }
      if (!/without looking/.test(msg())) throw Error('Cannot be finished: ' + location.hash);
    });
    await fits(p, t);
  }
  for (const id of new Set(lessons.map(l => l.part))) {
    await p.evaluate(h => { location.hash = h; }, 'pairs/' + id);
    await p.waitForSelector('.is-flip'); await fits(p, 'pairs, ' + id);
    await p.evaluate(async () => {
      const sleep = () => new Promise(r => setTimeout(r, 6)), t = [...document.querySelectorAll('.is-flip')];
      if (t.length < 10) throw Error('Too few pairs: ' + location.hash);
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) { if (t[i].disabled) break; if (t[j].disabled) continue; t[i].click(); t[j].click(); await sleep(); }
      if (t.some(b => !b.disabled)) throw Error('Pairs cannot be finished: ' + location.hash);
    });
    await p.evaluate(h => { location.hash = h; }, 'certificate/' + id);
    await p.waitForSelector('.is-cert'); await fits(p, 'certificate, ' + id);
  }
  await p.goto(url('review')); await p.reload();
  for (let i = 0; i < 8; i++) { await p.locator('.is-qs .is-tile').first().click(); await p.click('#q-next'); }
  assert.match(await p.textContent('.kl-panel h1'), /review is done/);
  console.log('ok  praying step by step, learning by heart, the pairs game, the certificates and the review work');

  const slow = await open({ width: 390, height: 800 }, { real: true });
  await slow.goto(url('start/made'));
  const text = () => slow.innerText('.is-text'), first = await text();
  await slow.waitForTimeout(1600);
  await slow.locator('#is-on').click({ clickCount: 3, delay: 30 });
  const second = await text();
  assert.notEqual(second, first);
  assert(second.startsWith('Allah made the trees'), 'three quick taps move only one card');
  await slow.click('#is-back'); assert.equal(await text(), first);
  console.log('ok  quick taps on Next never skip a card');

  const pc = await open({ width: 1280, height: 800 });
  for (const [h, name] of [['', 'home'], ['pillars', 'part'], ['start/one', 'card'], ['fiqh/pray', 'pray'], ['fiqh/wudu/play', 'play'], ['faith/angels/check', 'check'], ['walk/pray', 'walk'], ['heart/smile', 'heart'], ['pairs/names', 'pairs'], ['certificate/pillars', 'certificate']]) {
    await pc.goto(url(h)); await pc.reload(); await pc.waitForTimeout(500); await shot(pc, name + '-computer');
    await p.goto(url(h)); await p.reload(); await p.waitForTimeout(500); await shot(p, name + '-phone');
  }
  assert.deepEqual(errors, []);
  console.log('ok  no script errors');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
