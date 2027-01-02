// node site/tests/voice-topics.cjs   checks that site/voice.js uses a topic's own recordings, without a network
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');
const SITE = path.join(__dirname, '..');
const name = (text) => {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
  return (h % 36 ** 6).toString(36).padStart(6, '0');
};
/* The same file that `record.py topics` makes. */
const file = (clips) => {
  const head = Buffer.alloc(4 + 4 * clips.length);
  head.writeUInt32LE(clips.length);
  clips.forEach(([, sound], i) => head.writeUInt32LE(sound.length, 4 + 4 * i));
  return Buffer.concat([head, Buffer.from(clips.map(([text]) => name(text)).join('')), ...clips.map(([, sound]) => Buffer.from(sound))]);
};
const files = {
  '/voices/topics/moon/v1/woman.bin': file([['One.', 'woman 1'], ['Two is longer.', 'woman two']]),
  '/voices/topics/moon/v1/man.bin': file([['One.', 'man 1']]),
  '/voices/topics/moon/v1/french.bin': file([['Un.', 'french 1']]),
  '/voices/topics/sun/v2/woman.bin': file([['One.', 'sun 1']]),
};
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage(), asked = [];
  page.on('pageerror', (e) => console.error(String(e)));
  await page.route('**/*', (route) => {
    const at = new URL(route.request().url()).pathname;
    asked.push(at);
    if (at === '/') return route.fulfill({ contentType: 'text/html', body: '<meta charset="utf-8"><script src="/site/voice.js"></script>' });
    if (at === '/site/voice.js') return route.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(path.join(SITE, 'voice.js')) });
    if (at === '/site/voice/topics.txt') return route.fulfill({ contentType: 'text/plain', body: 'moon v1 french man woman\nsun v2 woman\ngone v3 woman\n' });
    if (files[at]) return route.fulfill({ contentType: 'application/octet-stream', body: files[at] });
    return route.fulfill({ status: 404, body: '' });
  });
  await page.goto('http://site.test/');
  /* What is heard for one line: the recording's bytes, or "device: ..." */
  const heard = (topic, who, text, lang) => page.evaluate(([topic, who, text, lang]) => new Promise((done) => {
    let blob;
    const silence = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=#clip'; /* made-up bytes would not play */
    URL.createObjectURL = (b) => { blob = b; return silence; };
    HTMLMediaElement.prototype.play = async function () { if (this.src === silence) { done(await blob.text()); Voice.stop(); } };
    speechSynthesis.speak = (u) => { done('device: ' + u.text); };
    Voice.choose(who);
    Voice.topic(topic);
    Voice.say({ text, lang });
  }), [topic, who, text, lang || 'en-CA']);
  assert.equal(await heard('moon', 'woman', 'Two is longer.'), 'woman two');
  assert.equal(await heard('moon', 'man', 'One.'), 'man 1');
  assert.equal(await heard('moon', 'woman', 'Un.', 'fr-CA'), 'french 1');
  assert.equal(await heard('sun', 'woman', 'One.'), 'sun 1');
  assert.equal(await heard('sun', 'man', 'One.'), 'sun 1', 'the first voice when a topic has no second one');
  assert.equal(await heard('moon', 'woman', 'Three.'), 'device: Three.');
  assert.equal(await heard('gone', 'woman', 'One.'), 'device: One.');
  assert.equal(await heard(null, 'woman', 'One.'), 'device: One.');
  const before = asked.length;
  assert.equal(await heard('old', 'woman', 'One.'), 'device: One.');
  assert.ok(!asked.slice(before).some((at) => at.startsWith('/voices/')), 'a topic that is not listed asks for nothing');
  assert.ok(!asked.includes('/voices/topics/sun/v2/man.bin'), 'a voice that is not listed is not asked for');
  assert.equal(asked.filter((at) => at.endsWith('/moon/v1/woman.bin')).length, 1, 'each file is loaded once');
  await browser.close();
  console.log('topic voices ok');
})().catch((e) => { console.error(e); process.exit(1); });
