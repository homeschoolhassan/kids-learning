/* Recordings that are too many for this repository. They live in the Cloudflare R2 bucket
   "kids-learning-voices" and are read here from its public address, so no key is needed and pages
   see them at this site's own address: /voices/topics/<id>/woman.bin is the object topics/<id>/woman.bin.

   A file is kept for a year by browsers and by Cloudflare. To change a recording, upload it under a
   new name. An R2 binding named VOICES is used instead of the public address if one is ever set. */
const BUCKET = 'https://pub-701fee99b6e246f8b589ed3c07a79eb6.r2.dev/';
const TYPES = { bin: 'application/octet-stream', mp3: 'audio/mpeg', txt: 'text/plain; charset=utf-8', json: 'application/json' };
const no = (status) => new Response('', { status, headers: { 'cache-control': 'no-store' } });

export async function onRequestGet({ request, params, env, waitUntil }) {
  const key = [].concat(params.path || []).join('/');
  const type = TYPES[/^[a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)*\.([a-z0-9]+)$/i.exec(key)?.[1]];
  if (!type) return no(404);
  const cache = globalThis.caches?.default, address = new URL('/voices/' + key, request.url).href;
  const kept = await cache?.match(address);
  if (kept) return kept;
  let body;
  if (env.VOICES) body = (await env.VOICES.get(key))?.body;
  else {
    const r = await fetch(BUCKET + key);
    if (!r.ok && r.status !== 404) return no(502);
    body = r.ok && r.body;
  }
  if (!body) return no(404);
  const answer = new Response(body, {
    headers: { 'content-type': type, 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' },
  });
  if (cache) waitUntil(cache.put(address, answer.clone()));
  return answer;
}
