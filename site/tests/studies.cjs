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
    else if (/^== /.test(l)) { const id = r[0]; assert(!seen.has(id), 'the same id twice: ' + id); seen.add(id); lessons.push({ id, part, cards: 0, plays: 0, asks: [] }); }
    else if (/^[-vhd] /.test(l) && lessons.length) lessons[lessons.length - 1].cards++;
    else if (/^! /.test(l)) lessons[lessons.length - 1].plays++;
    else if (/^[123] /.test(l)) lessons[lessons.length - 1].asks.push([+l[0], ...r]);
  }
  for (const l of lessons) {
    assert(l.cards >= 4 && l.plays === 1, l.id + ' needs four cards and one activity');
    assert.equal(l.asks.map(a => a[0]).join(''), '11223', l.id + ' needs two easy, two medium and one hard question');
    for (const a of l.asks) { assert.equal(a.length, 5, 'three answers: ' + a[1]); assert.equal(new Set(a.slice(2).map(plain)).size, 3, 'different answers: ' + a[1]); }
  }
  console.log(`ok  ${lessons.length} lessons and ${lessons.length * 5} questions are complete`);

  const browser = await chromium.launch(), errors = [];
  const open = async (size, more = {}) => {
    const ctx = await browser.newContext({ viewport: size, reducedMotion: 'reduce', ...more });
    ctx.setDefaultTimeout(8000);
    await ctx.route(/fonts\.g|quranicaudio/, r => r.abort());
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
  assert.equal(await p.locator('.kl-cards .kl-card').count(), new Set(lessons.map(l => l.part)).size);

  for (const l of lessons) {
    const right = Object.fromEntries(l.asks.map(a => [a[1], plain(a[2])]));
    await p.evaluate(h => { location.hash = h; }, `${l.part}/${l.id}`);
    await p.waitForSelector('#is-card');
    for (let i = 0; i < l.cards; i++) {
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
    for (let i = 0; i < 5; i++) {
      const q = (await p.textContent('.kl-ask')).trim();
      await fits(p, `${l.id}: ${q}`);
      await p.locator('.is-qs .is-tile').filter({ has: p.locator(`xpath=./span[normalize-space(.)=${JSON.stringify(right[q])}]`) }).click();
      assert.match(await p.getAttribute('.kl-say', 'class'), /ok/, q);
      await p.click('#q-next');
    }
    assert.match(await p.textContent('.kl-panel h1'), /Perfect/);
  }
  console.log('ok  every lesson can be finished on a small phone, and nothing is wider than the screen');

  const n = await p.evaluate(() => Object.values(JSON.parse(localStorage['islamic-studies-v1']).lessons).filter(x => x.stars === 3).length);
  assert.equal(n, lessons.length);
  await p.goto(BASE + '/#/quran');
  assert.match(await p.innerText('.cards'), new RegExp(`${n} of ${n} lessons`));
  console.log('ok  the progress is saved and shows on the home page');

  for (const [id, level, count] of [['pillars', 1, 2], ['days', 3, 3], ['all', 2, 3]]) {
    await p.goto(url(`quiz/${id}/${level}`)); await p.reload();
    for (let i = 0; i < 10; i++) {
      assert.equal(await p.locator('.is-qs .is-tile').count(), count);
      await p.locator('.is-qs .is-tile').first().click(); await p.click('#q-next');
    }
    await p.waitForSelector('.kl-score');
  }
  console.log('ok  the quizzes work at every level');

  const pc = await open({ width: 1280, height: 800 });
  for (const [h, name] of [['', 'home'], ['pillars', 'part'], ['start/one', 'card'], ['fiqh/pray', 'pray'], ['fiqh/wudu/play', 'play'], ['faith/angels/check', 'check']]) {
    await pc.goto(url(h)); await pc.reload(); await pc.waitForTimeout(500); await shot(pc, name + '-computer');
    await p.goto(url(h)); await p.reload(); await p.waitForTimeout(500); await shot(p, name + '-phone');
  }
  assert.deepEqual(errors, []);
  console.log('ok  no script errors');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
