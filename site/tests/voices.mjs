// node site/tests/voices.mjs   checks functions/voices without a network
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const code = readFileSync(new URL('../../functions/voices/[[path]].js', import.meta.url));
const { onRequestGet } = await import('data:text/javascript;base64,' + code.toString('base64'));
const asked = [], kept = new Map();
globalThis.fetch = async (u) => { asked.push(u); return u.endsWith('/a/woman.bin') ? new Response('sound') : new Response('', { status: u.endsWith('/busy.bin') ? 429 : 404 }); };
globalThis.caches = { default: { match: async (u) => kept.get(u)?.clone(), put: async (u, r) => void kept.set(u, r) } };
const get = async (path, env = {}) => {
  const jobs = [];
  const r = await onRequestGet({ request: { url: 'https://site.test/voices/' + path + '?x=1' }, params: { path: path.split('/') }, env, waitUntil: (p) => jobs.push(p) });
  const text = await r.text();
  await Promise.all(jobs);
  return [r.status, text, r.headers.get('cache-control')];
};
const good = [200, 'sound', 'public, max-age=31536000, immutable'];
assert.deepEqual(await get('topics/a/woman.bin'), good);
assert.deepEqual(await get('topics/a/woman.bin'), good);
assert.equal(asked.length, 1, 'the second time comes from the cache');
assert.deepEqual(await get('topics/none/woman.bin'), [404, '', 'no-store']);
assert.deepEqual(await get('busy.bin'), [502, '', 'no-store']);
const before = asked.length;
for (const bad of ['../secret.bin', 'a/../b.bin', 'page.html', 'topics', '.env', 'a//b.bin']) assert.equal((await get(bad))[0], 404, bad);
assert.equal(asked.length, before, 'odd names are never looked up');
assert.deepEqual(await get('topics/b/man.bin', { VOICES: { get: async (k) => ({ body: 'bound ' + k }) } }), [200, 'bound topics/b/man.bin', good[2]]);
console.log('voices function ok');
