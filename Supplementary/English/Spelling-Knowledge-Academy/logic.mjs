export function day(offset = 0) {
  let d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function record(bank, word, ok, source, lesson) {
  word = word.toLowerCase();
  if (word in Object.prototype) return;
  const w = (bank[word] ??= {
    first: day(),
    right: 0,
    wrong: 0,
    level: 0,
    due: day(),
    grade: lesson.grade,
    subject: lesson.subject,
    sources: [],
  });
  if (!w.sources.includes(source)) w.sources.push(source);
  if (ok) {
    w.right++;
    if (w.due <= day() && w.last !== day()) {
      w.level = Math.min(7, w.level + 1);
      w.due = day([0, 1, 3, 7, 14, 30, 60, 90][w.level]);
    }
  } else {
    w.wrong++;
    w.level = 0;
    w.due = day();
  }
  w.last = day();
}
export const mastery = (w) =>
  ["Needs practice", "Learning", "Familiar", "Almost mastered", "Mastered"][
    Math.min(4, w.level)
  ];
const wordPattern =
  "\\p{N}+(?:[.,:]\\p{N}+)+|[\\p{L}\\p{M}\\p{N}]+(?:['’-][\\p{L}\\p{M}\\p{N}]+)*";
/* Splits text into [between, word, between, word, … between]. */
export const splitWords = (s) => s.split(new RegExp(`(${wordPattern})`, "u"));
/* The words of a sentence, each with the marks written before and after it. */
export function steps(s) {
  const bits = splitWords(s),
    list = [];
  let before = bits[0].trim();
  for (let i = 1; i < bits.length; i += 2) {
    const gap = bits[i + 1],
      last = i + 2 >= bits.length,
      // An opening quote or bracket touches the next word, so it belongs there.
      open = last ? "" : (/\s(\S+)$/.exec(gap)?.[1] ?? "");
    list.push({
      word: bits[i],
      before,
      after: gap.slice(0, gap.length - open.length).replace(/\s+/g, ""),
    });
    before = open;
  }
  return list;
}
const markNames = {
  ".": "Full stop",
  ",": "Comma",
  "?": "Question mark",
  "!": "Exclamation mark",
  ";": "Semicolon",
  ":": "Colon",
  "…": "Three dots",
  '"': "Speech marks",
  "“": "Speech marks",
  "”": "Speech marks",
  "(": "Bracket",
  ")": "Bracket",
  "-": "Dash",
  "–": "Dash",
  "—": "Dash",
};
/* [mark, name] for each mark in a run such as `?"`. Marks without a name are left out. */
export const marks = (run) =>
  [...run.replace(/\.{3,}/g, "…")]
    .filter((c) => markNames[c])
    .map((c) => [c, markNames[c]]);
export const isCapital = (word) => /^\p{Lu}/u.test(word);
export const capital = "Capital letter";
/* A word at the start of a sentence is said, and saved, without its capital. */
export const plainWord = (word, first) =>
  first && word !== "I" && !/^I'/.test(word) ? word.toLowerCase() : word;
export function scramble(word) {
  let a = [...word];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.join("") === word ? word.slice(1) + word[0] : a.join("");
}
/* iPads type a curly apostrophe, so both kinds count. */
export const correct = (value, entry) =>
  [entry[0], ...(entry[5] || [])].some(
    (x) => x.toLowerCase() === value.trim().toLowerCase().replaceAll("’", "'"),
  );
/* A line break always ends a sentence. "Mr." and other short forms do not. */
export const sentences = (part) =>
  part.split("\n").flatMap((line) => {
    const list = [];
    for (const s of line.match(/.+?(?:[.!?…]+["”’')\]]*(?:\s?»)?(?=\s|$)|$)/g) || []) {
      const text = s.trim();
      if (!text) continue;
      if (/(?:^|[\s("“])(?:Mr|Mrs|Ms|Dr|St)\.$/.test(list.at(-1) || ""))
        list[list.length - 1] += " " + text;
      else list.push(text);
    }
    return list;
  });
export const explain = ([word, meaning, example]) =>
  [word && word + ".", meaning && meaning + ".", example]
    .filter(Boolean)
    .join(" ");
export const voiceTest = "Can you hear the word garden?";
export const countWords = (l) => l.text.join(" ").split(/\s+/).length;
/* How many times a passage was finished. Progress saved before this was counted only says "passed". */
export const timesRead = (t) => t?.times ?? (t?.passed ? 1 : 0);
export const perCheck = 5;
/* Questions for the next check: ones the child has not been asked come first, then the oldest. */
export function pickQuestions(lesson, t) {
  const seen = t.asked || (timesRead(t) ? [0, 1, 2, 3, 4] : []);
  return lesson.questions
    .map((_, i) => i)
    .sort((a, b) => seen.indexOf(a) - seen.indexOf(b) || a - b)
    .slice(0, perCheck);
}
/* Sentences for one sitting: ones not written yet come first. */
export const pickSentences = (lesson, t) =>
  lesson.dictation
    .map((_, i) => i)
    .sort(
      (a, b) =>
        (t.wrote || []).indexOf(a) - (t.wrote || []).indexOf(b) || a - b,
    )
    .slice(0, 12)
    .sort((a, b) => a - b);
/* Reading aloud speeds, in words a minute, until the child's own pace is known. */
export const pace = (p) =>
  p.wpm
    ? Math.min(220, Math.max(30, p.wpm))
    : [60, 60, 90, 110, 125, 140, 150, 150, 150][p.grade];
