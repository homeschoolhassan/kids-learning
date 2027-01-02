// Turns a passage a parent typed into a lesson with the same shape as data/lessons.mjs.
import { sentences, splitWords, steps, plainWord, withPassage } from "./logic.mjs";

const common = new Set(
  "about after again also always around away back because been before being came come could does done down each every from gave give goes going good have having here into just know like little look made make many more most much must never next once only other over said same says some such sure take than that their them then there these they thing things this those through time today told took upon very want wanted well went were what when where which while will with would your yours".split(
    " ",
  ),
);
export const limits = { title: 80, text: 20000, words: 20, meaning: 160 };
/* One kind of quote and space, so spelling and voices treat every device's typing alike. */
export const tidy = (text) =>
  text
    .normalize("NFC")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n\s*/g, "\n")
    .trim();
/* Each different word once, in order. A name keeps its capital. */
export function wordList(text) {
  const all = new Map();
  for (const s of sentences(text))
    steps(s).forEach(({ word }, i) => {
      if (!/\p{L}/u.test(word)) return;
      const k = word.toLowerCase(),
        w = plainWord(word, i === 0);
      if (!all.has(k) || w === k) all.set(k, w);
    });
  return [...all.values()];
}
const isName = (w) => w !== w.toLowerCase();
/* Longer words are usually the ones worth learning. `known` are words already mastered. */
export function suggestWords(text, known = () => false) {
  // A word only ever seen with a capital may be a name, so it is left for the parent to pick.
  const small = new Set(splitWords(text));
  const list = wordList(text).filter(
    (w) => w.length > 3 && small.has(w) && !isName(w) && !common.has(w) && !known(w),
  );
  const best = new Set(
    [...list].sort((a, b) => b.length - a.length).slice(0, 8),
  );
  return list.filter((w) => best.has(w));
}
export const size = (s) => s.split(" ").length;
/* Short screens: a new part starts after about 50 words, at the end of a sentence. */
export function parts(text) {
  const list = [];
  let now = [];
  for (const s of sentences(text)) {
    if (now.length && size([...now, s].join(" ")) > 60) {
      list.push(now.join("\n"));
      now = [];
    }
    now.push(s);
  }
  if (now.length) list.push(now.join("\n"));
  return list;
}
/* A long sentence is written in pieces that end at a comma. */
export function pieces(sentence) {
  const words = sentence.split(" "),
    list = [];
  if (words.length <= 14) return [sentence];
  let now = [];
  words.forEach((w, i) => {
    now.push(w);
    if (/[,;:]$/.test(w) && now.length > 4 && words.length - i > 4) {
      list.push(now.join(" "));
      now = [];
    }
  });
  return [...list, now.join(" ")];
}
export const has = (sentence, word) =>
  splitWords(sentence).some(
    (w, i) => i % 2 && w.toLowerCase() === word.toLowerCase(),
  );
export function questions(all, words) {
  const pool = [
      ...new Set([
        ...words,
        ...all.flatMap((s) =>
          wordList(s).filter((w) => w.length > 3 && !common.has(w)),
        ),
      ]),
    ],
    list = [];
  for (const s of all) {
    if (size(s) < 4 || size(s) > 25) continue;
    const word =
      words.find((w) => has(s, w)) || pool.find((w) => !isName(w) && has(s, w));
    if (!word) continue;
    const start = pool.indexOf(word),
      others = [];
    // Wrong choices come from elsewhere in the passage, so the child has to remember this sentence.
    for (let i = 1; i < pool.length && others.length < 2; i++) {
      const other = pool[(start + i * 3) % pool.length];
      if (
        !has(s, other) &&
        isName(other) === isName(word) &&
        !others.includes(other)
      )
        others.push(other);
    }
    if (others.length < 2) continue;
    const gap = splitWords(s)
      .map((w, i) =>
        i % 2 && w.toLowerCase() === word.toLowerCase() ? "____" : w,
      )
      .join("");
    list.push([
      `Which word is missing? ${gap}`,
      word,
      ...others,
      s,
    ]);
  }
  // Spread them over the passage: no more than ten.
  const step = Math.max(1, list.length / 10);
  return list.filter((_, i) => Math.floor(i / step) !== Math.floor((i - 1) / step));
}
export function makeLesson({ id, title, text, words }) {
  const all = sentences(text);
  return {
    id,
    own: true,
    grade: 0,
    subject: "Your own",
    title,
    text: parts(text),
    words: words.map(([w, meaning]) => [
      w,
      meaning,
      all.filter((s) => has(s, w)).sort((a, b) => a.length - b.length)[0] || "",
      0,
      "",
    ]),
    // Long enough for a paragraph of 90 words: its whole sentences can be written in order.
    dictation: withPassage(all.flatMap(pieces).filter((s) => size(s) > 1), size(text) < 90 ? [] : [text]),
    questions: questions(
      all,
      words.map((w) => w[0]),
    ),
    reflect: [
      "What was the passage about? Tell a grown-up in your own words.",
      "A good answer says who or what it was about, and the most important thing that happened or that you learned.",
    ],
  };
}
/* A passage from a backup is checked before it is used. */
export const isPassage = (x) =>
  /^own-[a-z0-9]+$/.test(x?.id) &&
  typeof x.title === "string" &&
  typeof x.text === "string" &&
  x.text.length <= limits.text &&
  sentences(x.text).length > 0 &&
  Array.isArray(x.words) &&
  x.words.every(
    (w) =>
      Array.isArray(w) &&
      w.length === 2 &&
      typeof w[1] === "string" &&
      typeof w[0] === "string" &&
      /^[\p{L}\p{M}\p{N}'-]+$/u.test(w[0]),
  );
