/* Writes every Yoruba line of the course, and of Ìjàpá's Yoruba, for record.py:  node lines.cjs > lines.json
   [{ file, text, who }], where who is the kind of speaker: man, woman or child. */
const fs = require('fs'), path = require('path'), vm = require('vm'), here = path.join(__dirname, '..');
global.window = global;
for (const f of ['lines', 'levels-1-2', 'levels-3-4', 'levels-5-6', 'more-1-2', 'more-3-4', 'more-5-6', 'words', 'gym', 'home', 'culture']) vm.runInThisContext(fs.readFileSync(path.join(here, f + '.js'), 'utf8'), f);
const C = global.YoCourse, game = fs.readFileSync(path.join(here, '../Ijapa-Yoruba.html'), 'utf8');
const from = game.indexOf('window.YO = {'), to = game.indexOf('(function () {\n\'use strict\''); vm.runInThisContext(game.slice(from, to), 'ijapa');
const WHO = { M: 'woman', G: 'woman', I: 'woman', O: 'woman', K: 'woman', T: 'child', D: 'child' }, out = [], seen = new Set();
const key = s => s.normalize('NFC').toLowerCase().replace(/[.,!?“”"’‘'…:;()]/g, '').replace(/\s+/g, ' ').trim();
const add = (file, text, who = 'man') => { const k = key(text); if (k && !seen.has(k)) { seen.add(k); out.push({ file, text, who }); } };
for (const [yo] of [...C.PRAISE, ...C.SAY_AGAIN]) add('praise', yo, 'child');
for (const u of C.units) {
  /* A reply is said by a child, unless the line is taught somewhere in the unit already. */
  for (const x of [...u.words, ...u.lines]) add(u.id, x.yo);
  for (const t of u.talk.turns) t.me ? (add(u.id, t.yo, 'child'), add(u.id, t.wrong.yo, 'child')) : add(u.id, t.yo, WHO[t.who]);
  for (const x of C.said(u)) add(u.id, x.yo, u.id === 'mystory' ? 'child' : 'man');
}
for (const t of C.home) for (const l of t.lines) add('home', l.yo, l.child ? 'child' : 'man');
for (const g of global.YK.allItems(global.YO)) for (const i of g.items) add('game-' + g.id, i.yo);
process.stdout.write(JSON.stringify(out));
