// The word ladder: levels of 100 words, easiest and most useful first. data/words/make.py builds the files.
export const topLevel = 2329;
const perFile = 10;
const files = new Map();
const fileOf = (level) => Math.floor((level - 1) / perFile);
/* The 100 words of a level, if they have been fetched: [word, meaning, example, 0, ""]. */
export const isReady = (level) =>
  files
    .get(fileOf(level))
    ?.slice(((level - 1) % perFile) * 100, (((level - 1) % perFile) + 1) * 100);
export const parseWords = (text) =>
  text
    .trimEnd()
    .split("\n")
    .map((line) => {
      const [word, meaning = "", example = ""] = line.split("\t");
      return [word, meaning, example, 0, ""];
    });
export async function levelWords(level) {
  const n = fileOf(level);
  if (files.has(n)) return;
  const r = await fetch(new URL(`data/words/${n}.txt`, import.meta.url));
  // The site answers an unknown address with its home page.
  if (!r.ok || /html/.test(r.headers.get("content-type") || "")) throw Error("No words");
  files.set(n, parseWords(await r.text()));
}
const within = (level) => Math.min(topLevel, Math.max(1, level));
/* Where a child in each grade starts. The ladder soon finds their own place. */
export const newLadder = (grade) => ({
  level: [1, 1, 4, 8, 14, 20, 30, 40, 50][grade] || 1,
  jump: 1,
  recent: [],
});
/* Five right in a row moves up, by more each time. Three misses in the last five moves down a little. */
export function answer(state, ok) {
  state.recent = [...state.recent, +ok].slice(-5);
  const right = state.recent.reduce((a, b) => a + b, 0),
    from = state.level;
  if (state.recent.length === 5 && right === 5) {
    state.level = within(from + state.jump);
    state.jump = Math.min(16, state.jump * 2);
    state.recent = [];
  } else if (state.recent.length - right >= 3) {
    state.level = within(from - Math.max(1, Math.floor(state.jump / 2)));
    state.jump = 1;
    state.recent = [];
  }
  if (!ok) state.jump = 1;
  return state.level - from;
}
/* A word of the level the child has not spelled yet, or any of them once all are known. */
export function nextWord(list, bank, skip = [], random = Math.random) {
  const open = list.filter(([w]) => !skip.includes(w)),
    fresh = open.filter(([w]) => !bank[w]),
    from = fresh.length ? fresh : open.length ? open : list;
  return from[Math.floor(random() * from.length)];
}
