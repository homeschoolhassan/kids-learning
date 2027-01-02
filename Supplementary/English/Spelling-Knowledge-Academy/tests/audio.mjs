/* The 15-minute lessons: every sentence has a start time, in order, inside a recording of the right length.
     node --test tests/audio.mjs   (needs ffprobe) */
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import lessons from "../data/lessons.mjs";
import extended from "../data/extended.mjs";
import timing from "../data/timing.mjs";
import { sentences } from "../logic.mjs";
const duration = (path) =>
  Number(
    execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", fileURLToPath(new URL("../" + path, import.meta.url))],
      { encoding: "utf8" },
    ),
  );
test("the same lessons have text and times", () => assert.deepEqual(Object.keys(timing).sort(), Object.keys(extended).sort()));
for (const id of Object.keys(extended))
  test(id + " full recording and sentence times", () => {
    const text = lessons.find((l) => l.id === id).text.concat(extended[id]),
      times = timing[id];
    assert.equal(times.length, text.length);
    let previous = -1;
    for (const [i, part] of text.entries()) {
      assert.equal(times[i].length, sentences(part).length, `part ${i + 1}`);
      for (const n of times[i]) {
        assert(n > previous);
        previous = n;
      }
    }
    const seconds = duration("audio/" + id + ".mp3");
    assert(Math.abs(seconds - 900) < 2 && previous < seconds && previous > 875);
  });
