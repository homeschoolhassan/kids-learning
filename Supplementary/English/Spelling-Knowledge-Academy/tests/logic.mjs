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
  pickSentences,
  scramble,
  correct,
} from "../logic.mjs";
import lessons from "../data/lessons.mjs";
import { isPassage, makeLesson, suggestWords, tidy } from "../own.mjs";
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
test("a second reading asks questions the child has not seen", () => {
  for (const l of lessons) {
    const t = {},
      first = pickQuestions(l, t);
    t.asked = first;
    const second = pickQuestions(l, t);
    assert.equal(new Set([...first, ...second]).size, 10);
    // Passed before questions were remembered: those were the first five.
    assert(pickQuestions(l, { passed: true }).every((i) => i > 4));
    assert.equal(pickSentences(l, {}).length, 12);
  }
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
