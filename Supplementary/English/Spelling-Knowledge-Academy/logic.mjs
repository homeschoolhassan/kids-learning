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
export function tokens(s) {
  return s.match(/[A-Za-z]+(?:'[A-Za-z]+)?|[.,?!]/g);
}
export function sayToken(t) {
  return (
    {
      ".": "Full stop",
      ",": "Comma",
      "?": "Question mark",
      "!": "Exclamation mark",
    }[t] || (/^[A-Z]/.test(t) ? "Capital " + t[0] + ", " : "") + t
  );
}
export function scramble(word) {
  let a = [...word];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.join("") === word ? word.slice(1) + word[0] : a.join("");
}
export const correct = (value, entry) =>
  [entry[0], ...(entry[5] || [])].includes(value.trim().toLowerCase());
export const sentences = (part) => part.match(/[^.!?]+[.!?]+/g);
export const explain = ([word, meaning, example]) =>
  word + ". " + meaning + ". " + example;
export const voiceTest = "Can you hear the word garden?";
