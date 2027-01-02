import extended from "./data/extended.mjs";
import library from "./data/lessons.mjs";
import { topLevel } from "./ladder.mjs";
import { steps } from "./logic.mjs";

// Treat restored files as data only. Reject incompatible activity state before replacing local progress.
export function validateProfile(c, lessons = library) {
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
    if (q.ask) places(q.ask, n);
  }
  /* A list of positions in a lesson's questions or sentences. */
  function places(a, n) {
    check(Array.isArray(a));
    for (const i of a) number(i, n - 1);
  }
  /* A spelling word as the games keep it: [word, meaning, example, beats, kind, other spellings]. */
  function entry(e) {
    check(Array.isArray(e) && /^[\p{L}\p{M}\p{N}'.,-]+$/u.test(e[0]));
    check([e[1], e[2], e[4]].every((x) => x === undefined || typeof x === "string"));
    if (e[3] !== undefined) number(e[3]);
    check(e[5] === undefined || (Array.isArray(e[5]) && e[5].every((x) => typeof x === "string")));
  }
  for (const s of [c.ladder, c.contest]) {
    if (!s) continue;
    if (s.entry) entry(s.entry);
    if (s.level !== undefined) number(s.level - 1, topLevel - 1);
    if (s.best !== undefined) number(s.best);
  }
  if (c.ladder) check(Array.isArray(c.ladder.recent) && c.ladder.level > 0 && c.ladder.jump > 0);
  if (c.contest?.level)
    check([c.contest.used, c.contest.missed].every((a) => Array.isArray(a) && a.every((w) => typeof w === "string")));
  if (c.marks !== undefined) check(["show", "say", "hide"].includes(c.marks));
  if (c.suggestion !== undefined) number(c.suggestion, 8);
  if (c.wpm !== undefined) number(c.wpm);
  question(c.check, 6);
  for (const [key, d] of entries(c.days)) {
    check(/^\d{4}-\d\d-\d\d$/.test(key) && Array.isArray(d.done));
    for (const [, n] of entries(d.time)) number(n);
  }
  for (const [w, item] of entries(c.bank)) {
    check(/^[\p{L}\p{M}\p{N}'.,-]+$/u.test(w) && !Object.hasOwn(Object.prototype, w));
    number(item.level, 7);
    if (item.from !== undefined) check(typeof item.from === "string");
    number(item.right);
    number(item.wrong);
    check(Array.isArray(item.sources));
  }
  for (const [id, t] of entries(c.topics)) {
    const lesson = lessons.find((x) => x.id === id);
    // A passage can be deleted while its history stays.
    if (!lesson && /^own-/.test(id)) {
      delete c.topics[id];
      continue;
    }
    check(lesson);
    number(t.para, lesson.text.length + (t.long ? extended[id]?.length || 0 : 0) - 1);
    number(t.seconds);
    if (t.times !== undefined) number(t.times);
    if (t.completedOn !== undefined)
      check(/^\d{4}-\d\d-\d\d$/.test(t.completedOn));
    if (t.asked) places(t.asked, lesson.questions.length);
    if (t.wrote) places(t.wrote, lesson.dictation.length);
    question(t.quiz, lesson.questions.length);
    if (t.dict) {
      let r = t.dict;
      if (r.order) places(r.order, lesson.dictation.length);
      const list =
        r.kind === "words"
          ? lesson.words.map((w) => w[0])
          : (r.order || lesson.dictation.map((_, i) => i)).map(
              (i) => lesson.dictation[i],
            );
      number(r.index, list.length - 1);
      // One more than the words, for backups made when marks were steps of their own.
      number(r.pos + 1, steps(list[r.index]).length + 4);
      check(Array.isArray(r.marks));
      if (r.review) number(r.count, list.length);
      for (const words of [r.fix, r.twice])
        if (words !== undefined) check(Array.isArray(words) && words.length && words.every((w) => typeof w === "string"));
      if (r.step !== undefined) check(["", "neat", "ask"].includes(r.step));
      if (r.asked !== undefined) number(r.asked, 3);
      if (r.knew !== undefined) number(r.knew, 3);
    }
  }
  for (const [, g] of entries(c.games)) {
    number(g.index);
    if (g.entry)
      entry(g.entry);
    if (g.mix !== undefined)
      check(typeof g.mix === "string" && /^[\p{L}\p{M}\p{N}'-]+$/u.test(g.mix));
  }
  for (const r of c.results) {
    number(r.score);
    number(r.total);
    number(r.mode, 13);
    if (r.of !== undefined) number(r.knew, r.of);
  }
}
