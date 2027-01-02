/* Every word and sentence of the built-in dictations, and every shared recording that a topic uses, is fetched,
   decoded and heard to have sound in it, in both voices. Topics' own files are on the server, so check those on a
   preview: node tests/voices.cjs https://…   */
const { chromium } = require('playwright'), assert = require('assert/strict');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), U = process.argv[2] || 'http://127.0.0.1:8031';
  await p.goto(U + '/Supplementary/English/Spelling-Knowledge-Academy/');
  for (const who of ['woman', 'man']) {
    const r = await p.evaluate(async (who) => {
      localStorage.setItem('kl-voice', who);
      const L = (await import('./data/lessons.mjs')).default, T = await import('./topics.mjs'), g = await import('./logic.mjs'), { clip } = await import('./voice.mjs');
      const need = new Map(), add = (t, lang, sure) => need.set(lang + t, { t, lang, sure: sure || need.get(lang + t)?.sure });
      const lesson = (l, sure) => { for (const i of g.pickParagraph(l)) { add(l.dictation[i], l.lang || 'en', sure); g.steps(l.dictation[i]).forEach((x, k) => { add(g.plainWord(x.word, !k), l.lang || 'en', sure); for (const m of g.marks(x.before + x.after)) add(m[1], 'en', true); }); } };
      add('Capital letter', 'en', true); L.forEach((l) => lesson(l, true));
      for (const x of (await T.listTopics()).topics) { const y = (await T.loadTopic(x)) || x; lesson(y.text ? y : x, false); }
      const c = new OfflineAudioContext(1, 1, 16000), bad = []; let heard = 0, elsewhere = 0; const list = [...need.values()];
      Voice.topic(null);
      await Promise.all(Array.from({ length: 6 }, async () => { while (list.length) {
        const { t, lang, sure } = list.pop(); let blob = await Voice.find({ text: t, lang });
        if (!blob) { const f = await fetch((who === 'man' ? 'voice/man/' : 'voice/') + clip(t)); if (f.ok && /^audio/.test(f.headers.get('content-type'))) blob = await f.blob(); }
        if (!blob) { if (sure) bad.push(t); else elsewhere++; continue; }
        try { const a = await c.decodeAudioData(await blob.arrayBuffer()), d = a.getChannelData(0); let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); if (a.duration < 0.15 || top < 0.05) bad.push(`${t} (silent)`); else heard++; } catch { bad.push(`${t} (broken)`); }
      } }));
      return { heard, elsewhere, bad };
    }, who);
    console.log(who, r.heard, 'played', r.elsewhere, 'in topic files', r.bad.length, 'bad', r.bad.slice(0, 20)); assert.equal(r.bad.length, 0);
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
