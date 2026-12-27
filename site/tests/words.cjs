/* The word panel of Noor Path: the pieces, the English letters and the sounds of words from all over the Quran.
     node site/tests/words.cjs [address]                                                                  */
const { chromium } = require('playwright'), assert = require('assert'), fs = require('fs'), path = require('path');
const BASE = process.argv[2] || 'http://localhost:8000', DIR = path.join(__dirname, '../../Islam/noor-path/data');
(async () => {
  const bad = [], read = f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 780 } });
  p.on('pageerror', e => bad.push(e.message));
  await p.addInitScript(() => { localStorage['noorpath.v1'] ||= JSON.stringify({ v: 2, started: true, units: {}, settings: { voiceOn: false, tajweed: true } }); });
  await p.goto(BASE + '/Islam/noor-path/index.html#quran/1.5');
  /* what words should be, checked by hand */
  const want = [['نَسۡتَعِينُ', true, 'nas·ta·ᶜeen'], ['ٱللَّهِ', false, 'al·laa·hi'], ['ٱلرَّحۡمَٰنِ', false, 'ar·raḥ·maa·ni'], ['إِيَّاكَ', false, 'iy·yaa·ka'], ['رَبِّ', false, 'rab·bi'], ['ٱهۡدِنَا', false, 'ih·di·naa'], ['ٱلضَّآلِّينَ', true, 'aḍ·ḍaal·leen'], ['ٱتَّقُواْ', false, 'it·ta·qoo'], ['ٱدۡعُواْ', false, 'ud·ᶜoo'], ['الٓمٓ', true, 'alif·laam·meem'], ['شَيۡـٔٗا', false, 'shay·’an'], ['بِهِۦ', false, 'bi·hee'], ['ٱلۡفَلَقِ', true, 'al·fa·laq'], ['أَفۡوَاجٗا', true, 'af·waa·jaa'], ['ٱلصَّلَوٰةَ', false, 'aṣ·ṣa·laa·ta'], ['لِيَسُـُٔواْ', false, 'li·ya·soo·’oo'], ['وَٱلۡفَتۡحُ', true, 'wal·fatḥ']];
  const got = await p.evaluate(async l => { const m = await import('./js/say.js'); return l.map(([w, stop]) => m.pieces(m.sounds(w, { start: true, stop })).map(x => x.en).join('·')); }, want);
  want.forEach((w, i) => { if (got[i] !== w[2]) bad.push(`${w[0]}: ${got[i]}, not ${w[2]}`); });
  /* every word of the Quran: something to say, a meaning, and cuts that go forward */
  const r = await p.evaluate(async () => {
    const m = await import('./js/say.js'), bad = []; let n = 0, cut = 0;
    for (let c = 1; c <= 114; c++) { const id = String(c).padStart(3, '0'), s = await (await fetch(`data/s/${id}.json`)).json(), w = await (await fetch(`data/w/${id}.json`)).json();
      for (const v of s.v) v.w.forEach((x, k) => { n++; const stop = k === v.w.length - 1, it = m.sounds(x.t, { start: true, stop }), en = m.pieces(it).map(y => y.en), [means, i] = w.v[v.n][k], say = `${c}:${v.n}:${k + 1} ${x.t}`;
        if (!means) bad.push(say + ' has no meaning'); if (!en.length || en.some(e => !e || /undefined/.test(e))) bad.push(`${say}: ${en}`);
        if (i >= 0) { cut++; const z = w.cuts[i], at = z.slice(5); if (at.length !== it.length || !!z[3] !== stop) bad.push(say + ': the cuts do not fit'); else at.forEach((t, j) => { if (j && t < at[j - 1]) bad.push(say + ': cuts go back'); }); } }); }
    return { bad, n, cut };
  });
  bad.push(...r.bad.slice(0, 20));
  /* tapping */
  await p.waitForSelector('.qa.here .wd[data-en]'); assert.match(await p.evaluate(() => [...document.querySelectorAll('.qa.here .wd')].map(x => x.dataset.en).join(' ')), /^iyyaaka naᶜbudu wa’iyyaaka nastaᶜeen$/);
  await p.click('.qa.here .wd >> nth=3'); await p.waitForSelector('.piece'); assert.strictEqual(await p.locator('.piece').count(), 3);
  await p.click('.ltile >> nth=1'); assert.match(await p.innerText('.lnote'), /“na” and “s” make “nas”/); await p.click('.piece-b >> nth=2'); await p.click('.sout'); await p.waitForTimeout(300);
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'too wide');
  await p.click('.rbar [aria-label="Size and colours"]'); await p.click('.looks label:has-text("English letters") input'); assert(await p.evaluate(() => getComputedStyle(document.querySelector('.qa.here .wd'), '::after').content === 'none'), 'the English letters can be turned off');
  assert.deepStrictEqual(bad, []); console.log(`Words: ${r.n} words can be said, ${r.cut} of them from a slow recording. All good`); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
