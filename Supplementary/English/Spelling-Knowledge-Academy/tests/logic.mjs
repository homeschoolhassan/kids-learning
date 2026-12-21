import { test } from "node:test";
import assert from "node:assert/strict";
import {
  day,
  record,
  mastery,
  tokens,
  sayToken,
  scramble,
  correct,
} from "../logic.mjs";
import lessons from "../data/lessons.mjs";
import { validateProfile } from "../backup.mjs";
test("Canadian variants", () => {
  let entry = lessons[2].words[0];
  assert(
    correct(" Vapor ", entry) &&
      correct("VAPOUR", entry) &&
      !correct("vaper", entry),
  );
});
test("punctuation and capitals", () =>
  assert.deepEqual(tokens("Can we, Sam?").map(sayToken), [
    "Capital C, Can",
    "we",
    "Comma",
    "Capital S, Sam",
    "Question mark",
  ]));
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
