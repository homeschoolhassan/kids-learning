import extended from "./data/extended.mjs";
import lessons from "./data/lessons.mjs";
import { tokens } from "./logic.mjs";

// Treat restored files as data only. Reject incompatible activity state before replacing local progress.
export function validateProfile(c) {
  function check(value) {
    if (!value) throw Error("Invalid profile");
  }
  function number(n, max = Number.MAX_SAFE_INTEGER) {
    check(Number.isSafeInteger(n) && n >= 0 && n <= max);
  }
  function entries(o) {
    check(o && Object.getPrototypeOf(o) === Object.prototype);
    return Object.entries(o);
  }
  function question(q, n) {
    if (!q) return;
    number(q.index, n);
    number(q.score, n);
  }
  if (c.suggestion !== undefined) number(c.suggestion, 8);
  if (c.wpm !== undefined) number(c.wpm);
  question(c.check, 6);
  for (const [key, d] of entries(c.days)) {
    check(/^\d{4}-\d\d-\d\d$/.test(key) && Array.isArray(d.done));
    for (const [, n] of entries(d.time)) number(n);
  }
  for (const [w, item] of entries(c.bank)) {
    check(/^[a-z']+$/.test(w) && !Object.hasOwn(Object.prototype, w));
    number(item.level, 7);
    number(item.right);
    number(item.wrong);
    check(Array.isArray(item.sources));
  }
  for (const [id, t] of entries(c.topics)) {
    const lesson = lessons.find((x) => x.id === id);
    check(lesson);
    number(
      t.para,
      lesson.text.length + (t.long ? extended[id]?.length || 0 : 0) - 1,
    );
    number(t.seconds);
    question(t.quiz, lesson.questions.length);
    if (t.dict) {
      let r = t.dict;
      number(r.index, lesson.dictation.length - 1);
      number(r.pos + 1, tokens(lesson.dictation[r.index]).length + 1);
      check(Array.isArray(r.marks));
      if (r.review) number(r.count, lesson.dictation.length);
    }
  }
  for (const [, g] of entries(c.games)) {
    number(g.index);
    if (g.entry)
      check(
        lessons.some((x) =>
          x.words.some((a) => JSON.stringify(a) === JSON.stringify(g.entry)),
        ) ||
          (Array.isArray(g.entry) &&
            g.entry.length === 1 &&
            typeof g.entry[0] === "string" &&
            Object.hasOwn(c.bank, g.entry[0])),
      );
    if (g.mix !== undefined)
      check(typeof g.mix === "string" && /^[a-z]+$/.test(g.mix));
  }
  for (const r of c.results) {
    number(r.score);
    number(r.total);
    number(r.mode, 7);
  }
}
