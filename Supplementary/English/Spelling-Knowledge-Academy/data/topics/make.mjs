// Lists the topics in index.json. Run after changing any topic: node make.mjs
// `node make.mjs lines` prints every line that can be said aloud instead: language, text and the ids of
// its topics, with tabs between them.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { explain, sentences, steps, plainWord } from "../../logic.mjs";
import { parseTopics } from "../../topics.mjs";

const here = new URL("./", import.meta.url),
  read = (f) => readFileSync(new URL(f, here), "utf8");
/* The plan: [grade, subject, strand, title]. */
export const plan = [];
let place = [];
for (const line of read("plan.txt").split("\n")) {
  if (line.startsWith("# ")) place = line.slice(2).split("|").map((x) => x.trim());
  else
    for (const title of line.split(";").map((x) => x.trim()).filter(Boolean))
      plan.push([+place[0], place[1], place[2], title]);
}
export const topics = readdirSync(here)
  .filter((f) => f.endsWith(".txt") && f !== "plan.txt")
  .sort()
  .flatMap((f) => parseTopics(read(f)).map((t) => ({ ...t, pack: f.slice(0, -4) })));
/* Take subjects in turn, so a child reading in order meets all of them. */
const queues = Map.groupBy(topics, (t) => `${t.grade} ${t.subject}`);
export const order = [];
while (order.length < topics.length)
  for (const q of queues.values()) if (q.length) order.push(q.shift());

if (process.argv[1]?.endsWith("make.mjs")) {
  if (process.argv[2] === "lines") {
    const lines = new Map();
    for (const t of topics) {
      const add = (text) => {
        const line = `${t.lang || "en"}\t${text}`;
        lines.set(line, (lines.get(line) || new Set()).add(t.id));
      };
      t.text.flatMap(sentences).forEach(add);
      for (const w of t.words) {
        add(w[0]);
        (t.lang ? [w[0] + ".", w[2]] : sentences(explain(w))).forEach(add);
      }
      for (const s of t.dictation) {
        add(s);
        steps(s).forEach(({ word }, i) => add(plainWord(word, i === 0)));
      }
    }
    console.log([...lines].map(([line, ids]) => `${line}\t${[...ids].join(" ")}`).join("\n"));
  } else {
    const row = (t) => JSON.stringify([t.id, t.grade, t.subject, t.strand, t.title, t.count, t.pack]);
    writeFileSync(
      new URL("index.json", here),
      `{"planned":${plan.length},"topics":[\n${order.map(row).join(",\n")}\n]}\n`,
    );
    console.log(topics.length, "topics ready of", plan.length, "planned");
  }
}
