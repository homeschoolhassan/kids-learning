import assert from "node:assert/strict";
import { existsSync } from "node:fs";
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
for (const { file, text } of phrases)
  for (const folder of ["", "man/"])
    assert(
      existsSync(new URL("../voice/" + folder + file, import.meta.url)),
      `No ${folder}recording of "${text}". Run voice/make.py.`,
    );
assert.equal(new Set(phrases.map((x) => x.file)).size, phrases.length);
console.log(phrases.length, "recordings");
