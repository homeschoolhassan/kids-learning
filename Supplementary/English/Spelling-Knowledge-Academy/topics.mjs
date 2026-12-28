// Topics live in data/topics/*.txt, several to a file, and open one file at a time.
// data/topics/make.mjs lists them in index.json, which is all the app reads when it starts.
import { countWords, enoughToWrite, sentences, withPassage } from "./logic.mjs";
import { has, parts, pieces, questions, size } from "./own.mjs";

const spread = (list, most) =>
  list.length <= most
    ? list
    : Array.from({ length: most }, (_, i) => list[Math.floor((i * list.length) / most)]);
/* The format is described in data/topics/README.md. */
export function parseTopics(text) {
  return text
    .split(/^== /m)
    .slice(1)
    .map((block) => {
      const [head, ...lines] = block.trim().split("\n"),
        [id, grade, subject, strand, title] = head.split("|").map((x) => x.trim()),
        body = [],
        words = [],
        asked = [];
      let reflect = [];
      for (const line of lines.map((x) => x.trim()).filter(Boolean)) {
        const row = line.slice(2).split("|").map((x) => x.trim());
        if (line.startsWith("* ")) words.push(line.slice(2).split(" = ").map((x) => x.trim()));
        else if (line.startsWith("? ")) asked.push(row);
        else if (line.startsWith("& ")) reflect = row;
        else body.push(line);
      }
      const all = body.flatMap(sentences);
      const lesson = {
        id,
        grade: +grade,
        subject,
        strand,
        title,
        ...(subject === "French" ? { lang: "fr" } : {}),
        text: body.flatMap(parts),
        words: words.map(([w, meaning]) => [
          w,
          meaning,
          all.filter((s) => has(s, w)).sort((a, b) => a.length - b.length)[0] || "",
          0,
          "",
        ]),
        dictation: enoughToWrite(
          spread([...new Set(all.flatMap(pieces).filter((s) => size(s) > 2 && size(s) < 15))], 16),
          body,
        ),
        // The written questions come first. A second reading is asked for missing words as well.
        questions: [...asked, ...questions(all, words.map((w) => w[0])).slice(0, 5)],
        reflect,
      };
      lesson.dictation = withPassage(lesson.dictation, lesson.text);
      lesson.count = countWords(lesson);
      return lesson;
    });
}
export async function listTopics() {
  try {
    const { planned, topics } = JSON.parse(await get("index.json"));
    return {
      planned,
      topics: topics.map(([id, grade, subject, strand, title, count, pack]) => ({
        id,
        grade,
        subject,
        strand,
        title,
        count,
        pack,
        ...(subject === "French" ? { lang: "fr" } : {}),
      })),
    };
  } catch {
    return { planned: 0, topics: [] }; // the first lessons still work
  }
}
/* A device may still hold an old copy of a file, or of the list, so a file that fails is asked for once more,
   straight from the site. */
export async function fetchText(url) {
  const read = async (address, options) => {
    const r = await fetch(address, options);
    // The site answers an unknown address with its home page.
    if (!r.ok || /html/.test(r.headers.get("content-type") || "")) throw Error("No " + url.pathname);
    return r.text();
  };
  try {
    return await read(url);
  } catch {
    const again = new URL(url);
    again.searchParams.set("again", Date.now());
    return read(again, { cache: "reload" });
  }
}
const get = (file) => fetchText(new URL("data/topics/" + file, import.meta.url));
const find = async (topic, pack) => parseTopics(await get(pack + ".txt")).find((x) => x.id === topic.id);
/* Fills in a title from the list with its text, words and questions. */
export async function loadTopic(topic) {
  let found = await find(topic, topic.pack).catch(() => null);
  if (!found) {
    // Topics sometimes move to another file. The newest list says where this one is now.
    const url = new URL("data/topics/index.json", import.meta.url);
    url.searchParams.set("again", Date.now());
    const pack = JSON.parse(await fetchText(url)).topics.find(([id]) => id === topic.id)?.[6];
    if (pack) found = await find(topic, pack);
  }
  if (!found) throw Error("No topic " + topic.id);
  Object.assign(topic, found);
}
