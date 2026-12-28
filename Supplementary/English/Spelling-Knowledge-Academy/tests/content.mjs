import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { order, plan, topics } from "../data/topics/make.mjs";
import { parseWords, topLevel } from "../ladder.mjs";
import lessons from "../data/lessons.mjs";
import phrases from "../voice/phrases.mjs";
let ids = new Set(),
  titles = new Set();
for (const l of lessons) {
  const strings = (a, n) =>
    assert(
      Array.isArray(a) &&
        a.length >= n &&
        a.every((x) => typeof x === "string" && x.trim()),
    );
  strings([l.id, l.subject, l.strand, l.unit, l.title, l.reference], 6);
  assert(!ids.has(l.id) && !titles.has(l.title));
  ids.add(l.id);
  titles.add(l.title);
  assert(Number.isInteger(l.grade) && l.grade >= 1 && l.grade <= 8);
  assert(
    new URL(l.reference).hostname === "www.dcp.edu.gov.on.ca" &&
      l.reference.includes("grade-" + l.grade + "/"),
  );
  strings(l.text, 3);
  strings(l.dictation, 10);
  strings(l.reflect, 2);
  let count = l.text.join(" ").split(/\s+/).length;
  assert(count >= [0, 300, 450, 600, 900, 1200, 1400, 1500, 1600][l.grade]);
  assert(l.words.length >= 5 && l.questions.length >= 10);
  for (let [w, d, e, n, p] of l.words) {
    strings([w, d, e, p], 4);
    assert(
      Number.isInteger(n) &&
        n > 0 &&
        new RegExp("\\b" + w + "\\b", "i").test(l.text.join(" ")),
    );
  }
  for (let q of l.questions) {
    strings(q, 5);
    assert(q.length === 5 && new Set(q.slice(1, 4)).size === 3);
  }
  console.log(
    l.id,
    count,
    l.words.length,
    l.questions.length,
    l.dictation.length,
  );
}
/* The larger library in data/topics. */
const planned = new Set(plan.map(([grade, subject, , title]) => [grade, subject, title].join()));
for (const t of topics) {
  const fail = (what) => `${t.id}: ${what}`,
    filled = (a, n) => a.length === n && a.every((x) => typeof x === "string" && x);
  assert(/^g[1-8]-[a-z0-9-]+$/.test(t.id) && !ids.has(t.id), fail("id"));
  ids.add(t.id);
  assert(planned.has([t.grade, t.subject, t.title].join()), fail("not in plan.txt"));
  assert(t.count >= (t.lang ? 100 : [0, 200, 240, 300, 320][t.grade] || 320), fail("too short"));
  assert(t.words.length >= 5 && t.dictation.length >= 10, fail("words or sentences"));
  for (const w of t.words) assert(w[1] && w[2], fail(`“${w[0]}” needs a meaning and must be in the passage`));
  assert(t.questions.length >= 9, fail("questions"));
  for (const q of t.questions)
    assert(filled(q, 5) && new Set(q.slice(1, 4)).size === 3, fail("question " + q[0]));
  assert(filled(t.reflect, 2), fail("talk about it"));
}
const index = JSON.parse(readFileSync(new URL("../data/topics/index.json", import.meta.url)));
assert.deepEqual(
  index.topics,
  order.map((t) => [t.id, t.grade, t.subject, t.strand, t.title, t.count, t.pack]),
  "Run node data/topics/make.mjs",
);
assert(plan.length > 2000 && index.planned === plan.length);
console.log(order.length, "topics on the site,", topics.length, "written,", plan.length, "planned");

/* The word ladder: whole levels, no word twice, and nothing that is not a plain word. */
const seen = new Set();
for (let n = 0; n * 10 < topLevel; n++) {
  const list = parseWords(readFileSync(new URL(`../data/words/${n}.txt`, import.meta.url), "utf8"));
  assert(list.length === Math.min(1000, topLevel * 100 - n * 1000), `words/${n}.txt`);
  for (const [w] of list) {
    assert(/^[a-z]{2,20}$/.test(w) && !seen.has(w), w);
    seen.add(w);
  }
}
console.log(seen.size, "ladder words");

// Words that are only in the passages are with the site's other recordings.
const shared = readFileSync(new URL("../../../../site/voice/index-en.txt", import.meta.url), "utf8")
  .split("\n").flatMap((row) => row.match(/.{6}/g) || []);
const nameOf = (text) => {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
  return (h % 36 ** 6).toString(36).padStart(6, "0");
};
const missing = [];
for (const { file, text } of phrases)
  if (shared.includes(nameOf(text))) continue;
  else if (!existsSync(new URL("../voice/" + file, import.meta.url))) missing.push(text);
  else for (const folder of ["", "man/"])
    assert(
      existsSync(new URL("../voice/" + folder + file, import.meta.url)),
      `No ${folder}recording of "${text}". Run voice/make.py.`,
    );
assert(!missing.length, `${missing.length} words have no recording: ${missing.slice(0, 20)}`);
assert.equal(new Set(phrases.map((x) => x.file)).size, phrases.length);
console.log(phrases.length, "recordings");
