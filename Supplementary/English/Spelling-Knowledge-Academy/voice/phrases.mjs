// Lists every phrase the academy can say. `node phrases.mjs` prints it for make.py.
import { fileURLToPath } from "node:url";
import lessons from "../data/lessons.mjs";
import {
  steps,
  marks,
  plainWord,
  capital,
  sentences,
  explain,
  voiceTest,
} from "../logic.mjs";
import { clip } from "../voice.mjs";

const all = new Map();
const add = (text, word = false) => {
  text = text.trim();
  for (const slow of word ? [false, true] : [false])
    all.set(clip(text, slow), { file: clip(text, slow), text, word, slow });
};
add(voiceTest);
// Said only if a parent turns on spoken punctuation.
for (const name of [capital, ...marks(".,?!").map((m) => m[1])]) add(name);
for (const l of lessons) {
  l.text.flatMap(sentences).forEach((s) => add(s));
  for (const entry of l.words) {
    add(entry[0], true);
    add(explain(entry));
  }
  for (const s of l.dictation) {
    add(s);
    steps(s).forEach(({ word }, i) => {
      add(plainWord(word, i === 0), true);
      // A word marked "try again" comes back in lower case.
      add(word.toLowerCase(), true);
    });
  }
}
export default [...all.values()];
if (process.argv[1] === fileURLToPath(import.meta.url))
  console.log(JSON.stringify([...all.values()]));
