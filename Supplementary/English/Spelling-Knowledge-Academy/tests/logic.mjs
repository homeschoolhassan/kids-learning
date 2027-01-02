import { topics } from "../data/topics/make.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  day,
  record,
  mastery,
  steps,
  marks,
  isCapital,
  plainWord,
  sentences,
  pickQuestions,
  pickParagraph,
  pickSentences,
  written,
  scramble,
  correct,
} from "../logic.mjs";
import lessons from "../data/lessons.mjs";
import { isPassage, makeLesson, suggestWords, tidy } from "../own.mjs";
import { answer, newLadder, nextWord, topLevel } from "../ladder.mjs";
import { validateProfile } from "../backup.mjs";
test("Canadian variants", () => {
  let entry = lessons[2].words[0];
  assert(
    correct(" Vapor ", entry) &&
      correct("VAPOUR", entry) &&
      !correct("vaper", entry),
  );
});
test("marks and capitals go with their word and are not words themselves", () => {
  const list = steps('"Can we, Sam?" I said.');
  assert.deepEqual(
    list.map((x) => x.word),
    ["Can", "we", "Sam", "I", "said"],
  );
  assert.deepEqual(list.map((x) => x.after), ["", ",", '?"', "", "."]);
  assert.equal(list[0].before, '"');
  assert.deepEqual(marks('?"').map((m) => m[1]), ["Question mark", "Speech marks"]);
  assert(isCapital("Sam") && !isCapital("we"));
  assert.equal(plainWord("Can", true), "can");
  assert.equal(plainWord("Sam", false), "Sam");
  assert.equal(plainWord("I", true), "I");
});
test("sentences survive short forms, decimals, quotes and missing full stops", () =>
  assert.deepEqual(sentences('Mr. Bello has 3.5 cups. "Stop!" he said\nThe end'), [
    "Mr. Bello has 3.5 cups.",
    '"Stop!"',
    "he said",
    "The end",
  ]));
test("clock times stay whole and French quotes stay with their sentence", () => {
  assert.deepEqual(steps("We left at 9:40.").map((x) => x.word), ["We", "left", "at", "9:40"]);
  assert.deepEqual(sentences("Karim dit : « Bonjour, Léa ! » Je dis : « Ça va ? » Merci."), [
    "Karim dit : « Bonjour, Léa ! »",
    "Je dis : « Ça va ? »",
    "Merci.",
  ]);
});
test("a second reading asks questions the child has not seen", () => {
  for (const l of lessons) {
    const t = {},
      first = pickQuestions(l, t);
    t.asked = first;
    const second = pickQuestions(l, t);
    assert.equal(new Set([...first, ...second]).size, 10);
    // Passed before questions were remembered: those were the first five.
    assert(pickQuestions(l, { passed: true }).every((i) => i > 4));
  }
});
test("a sitting is 90 to 100 words, and new sentences come first", () => {
  for (const l of [...lessons, ...topics])
    for (const before of [0, written(l.words.map((w) => w[0]))]) {
      const t = {};
      for (let n = 0; n < 3; n++) {
        const pick = pickSentences(l, t, before),
          total = before + written(pick.map((i) => l.dictation[i]));
        assert(total >= 90 && total <= 100, `${l.id}: ${total}`);
        assert.equal(new Set(pick).size, pick.length);
        t.wrote = [...(t.wrote || []).filter((i) => !pick.includes(i)), ...pick];
      }
    }
  // A short passage gives all it has.
  assert.deepEqual(pickSentences({ dictation: ["One two three.", "Four five."] }), [0, 1]);
});
test("a parent's passage becomes a whole lesson", () => {
  const text = tidy(
    "The elephant drank cold water from the river. A monkey stole a yellow banana. The parrot screamed loudly at them. Bọ́lá’s dog ran home <b>",
  );
  const words = suggestWords(text);
  assert(words.includes("elephant") && !words.includes("them"));
  const l = makeLesson({ id: "own-1", title: "Animals", text, words: words.map((w) => [w, ""]) });
  assert.equal(l.dictation.length, 4);
  assert(l.words.every((w) => w[2].toLowerCase().includes(w[0].toLowerCase())));
  assert(l.questions.length >= 3);
  for (const [prompt, answer, b, c, why] of l.questions) {
    assert(prompt.includes("____") && why.toLowerCase().includes(answer.toLowerCase()));
    assert.equal(new Set([answer, b, c]).size, 3);
    assert(!why.toLowerCase().includes(" " + b + " "));
  }
  assert(makeLesson({ id: "own-2", title: "x", text: "Hi there", words: [] }).text.length === 1);
  assert(isPassage({ id: "own-1", title: "a", text, words: [["elephant", ""]] }));
  assert(!isPassage({ id: "own-1", title: "a", text, words: [["<img>", ""]] }));
});
test("long passages are cut into short parts and lose no sentence", () => {
  const text = "One two three four five six seven eight nine ten. ".repeat(40).trim(),
    l = makeLesson({ id: "own-3", title: "x", text, words: [] });
  assert(l.text.every((x) => x.split(/\s+/).length <= 60));
  assert.equal(l.text.flatMap(sentences).length, 40);
});
test("every scramble changes order and keeps all letters", () => {
  for (let l of lessons)
    for (let [w] of l.words) {
      let m = scramble(w);
      assert.notEqual(m, w);
      assert.deepEqual([...m].sort(), [...w].sort());
    }
});
test("only distinct due days promote mastery and a miss resets it", () => {
  let bank = {},
    practice = (ok) => record(bank, "seed", ok, 2, lessons[0]);
  practice(true);
  practice(true);
  assert.equal(bank.seed.level, 1);
  assert.equal(bank.seed.due, day(1));
  for (let delay of [3, 7, 14, 30, 60, 90]) {
    bank.seed.last = day(-1);
    bank.seed.due = day();
    practice(true);
    assert.equal(bank.seed.due, day(delay));
  }
  assert.equal(mastery(bank.seed), "Mastered");
  practice(false);
  assert.equal(bank.seed.due, day());
  assert.equal(bank.seed.level, 0);
});
test("the ladder climbs faster while every word is right, and eases after misses", () => {
  const s = newLadder(1);
  assert.equal(s.level, 1);
  const go = (ok, n) => { for (let i = 0; i < n; i++) answer(s, ok); };
  go(true, 5);
  assert.equal(s.level, 2);
  go(true, 10);
  assert.equal(s.level, 8);
  go(false, 3);
  assert.equal(s.level, 7);
  go(false, 60);
  assert.equal(s.level, 1);
  s.level = topLevel;
  go(true, 5);
  assert.equal(s.level, topLevel);
});
test("the ladder prefers words the child has not spelled", () => {
  const list = [["cat"], ["dog"], ["sun"]];
  assert.equal(nextWord(list, { cat: {}, sun: {} })[0], "dog");
  assert(nextWord(list, { cat: {}, sun: {}, dog: {} }, ["cat"])[0] !== "cat");
});
test("a restored ladder is checked", () => {
  const c = (ladder) => ({ days: {}, bank: {}, topics: {}, games: {}, results: [], ladder });
  validateProfile(c({ level: 5, jump: 1, recent: [1], entry: ["cat", "", "", 0, ""] }));
  assert.throws(() => validateProfile(c({ level: 0, jump: 1, recent: [] })));
  assert.throws(() => validateProfile(c({ level: 5, jump: 1, recent: [], entry: ["<b>"] })));
});
test("reject incompatible restore", () =>
  assert.throws(() =>
    validateProfile({
      days: {},
      bank: {},
      topics: { seed: { para: 500, seconds: 0 } },
      games: {},
      results: [],
    }),
  ));

test("a writing lesson is one paragraph of the passage, and the next time a different part", () => {
  for (const l of lessons) {
    const all = l.text.flatMap(sentences),
      first = pickParagraph(l),
      lines = first.map((i) => l.dictation[i]),
      at = all.findIndex((s, i) => lines.every((x, k) => all[i + k] === x));
    assert(at >= 0, l.id);
    const n = written(lines);
    assert(n >= 90 && n <= 100, `${l.id}: ${n}`);
    const again = pickParagraph(l, { wrote: first });
    assert(again.filter((i) => first.includes(i)).length < first.length, l.id);
  }
});
