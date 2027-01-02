/* Keeps a family's devices in step. A Cloudflare Pages Function, with a D1 database bound as DB.
   Everything a device sends is already locked with the family's code (see site/sync.js), so this
   only stores and hands back boxes it can't open. It never sees the code itself.

   POST { id, create?, wipe?, have: { item: version }, put: [{ item, base, data }] }
     id      64 hex digits worked out from the family's code
     have    what this device already holds; only newer items come back
     put     stored only if `base` is still the live version, otherwise listed in `late`.
             data null removes the item.
   Answers { items: [{ item, ver, data }], gone: [item], saved: { item: version }, late: [item] } */
const TABLES = [
  'CREATE TABLE IF NOT EXISTS families (id TEXT PRIMARY KEY, made INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS items (family TEXT NOT NULL, item TEXT NOT NULL, ver INTEGER NOT NULL, data TEXT NOT NULL, PRIMARY KEY (family, item))',
];
/* This is one household's site, so these only stop strangers from filling the free database. */
const MAX_FAMILIES = 20, MAX_DATA = 1500000, MAX_FAMILY = 20000000, MAX_ITEMS = 120, MAX_PUT = 12;

const answer = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const no = (error, status) => answer({ error }, status);
const isItem = s => typeof s === 'string' && /^(family|child:[a-z0-9]{1,24}|log:[a-z0-9]{1,24}:[a-z0-9]{1,24})$/.test(s);
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

export async function onRequestPost({ request, env }) {
  if (!env.DB) return no('not-set-up', 503);
  if (+request.headers.get('content-length') > MAX_PUT * MAX_DATA) return no('too-big', 413);
  let b; try { b = await request.json(); } catch (e) { return no('bad-request', 400); }
  const puts = b?.put || [], have = b?.have || {};
  if (!/^[0-9a-f]{64}$/.test(b?.id) || typeof have !== 'object' || !Array.isArray(puts) || puts.length > MAX_PUT
    || !puts.every(p => p && isItem(p.item) && Number.isInteger(p.base) && p.base >= 0 && (p.data === null || (typeof p.data === 'string' && p.data.length <= MAX_DATA)))) return no('bad-request', 400);
  /* Stored hashed once more, so a copy of the database can't be used to sign in. */
  const family = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(b.id)));
  try { return await handle(env.DB, family, b, puts, have); } catch (e) {
    if (!/no such table/i.test(String(e?.message))) { console.error(e); return no('try-again', 500); }
    await env.DB.batch(TABLES.map(t => env.DB.prepare(t)));
    return handle(env.DB, family, b, puts, have);
  }
}

async function handle(db, family, b, puts, have) {
  const known = await db.prepare('SELECT id FROM families WHERE id = ?').bind(family).first();
  if (b.wipe) {
    await db.batch([db.prepare('DELETE FROM items WHERE family = ?').bind(family), db.prepare('DELETE FROM families WHERE id = ?').bind(family)]);
    return answer({ wiped: true });
  }
  if (!known) {
    if (!b.create) return no('unknown-code', 404);
    const made = await db.prepare('INSERT INTO families (id, made) SELECT ?, ? WHERE (SELECT COUNT(*) FROM families) < ?').bind(family, Date.now(), MAX_FAMILIES).run();
    if (!made.meta.changes) return no('full', 507);
  }
  const saved = {}, late = [];
  if (puts.length) {
    const size = await db.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(LENGTH(data)), 0) AS size FROM items WHERE family = ?').bind(family).first();
    if (size.n + puts.length > MAX_ITEMS || size.size + puts.reduce((a, p) => a + (p.data?.length || 0), 0) > MAX_FAMILY) return no('too-big', 413);
    const done = await db.batch(puts.map(p => p.data === null ? db.prepare('DELETE FROM items WHERE family = ? AND item = ?').bind(family, p.item)
      : p.base ? db.prepare('UPDATE items SET data = ?, ver = ver + 1 WHERE family = ? AND item = ? AND ver = ?').bind(p.data, family, p.item, p.base)
        : db.prepare('INSERT INTO items (family, item, ver, data) VALUES (?, ?, 1, ?) ON CONFLICT DO NOTHING').bind(family, p.item, p.data)));
    puts.forEach((p, i) => { if (p.data === null) saved[p.item] = 0; else if (done[i].meta.changes) saved[p.item] = p.base + 1; else late.push(p.item); });
  }
  const list = (await db.prepare('SELECT item, ver FROM items WHERE family = ? ORDER BY item <> \'family\', item').bind(family).all()).results;
  const newer = list.filter(x => x.ver !== (saved[x.item] || have[x.item] || 0)).map(x => x.item);
  /* The family comes first, so a device knows a child before that child's progress.
     A dozen at a time keeps an answer small; `more` asks the device to come back for the rest. */
  const now = newer.slice(0, 12), items = [];
  if (now.length) items.push(...(await db.prepare(`SELECT item, ver, data FROM items WHERE family = ? AND item IN (${now.map(() => '?').join()})`).bind(family, ...now).all()).results);
  const live = new Set(list.map(x => x.item));
  return answer({ items, more: newer.length > now.length, gone: Object.keys(have).filter(x => !live.has(x)), saved, late });
}
