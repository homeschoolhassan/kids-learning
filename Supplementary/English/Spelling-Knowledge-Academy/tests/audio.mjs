import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { tokens, sayToken } from "../logic.mjs";
import clips from "../clips.mjs";
import lessons from "../data/lessons.mjs";
import extended from "../data/extended.mjs";
import timing from "../data/timing.mjs";
import { fileURLToPath } from "node:url";
function duration(path) {
  return Number(
    execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "csv=p=0",
        fileURLToPath(new URL("../" + path, import.meta.url)),
      ],
      { encoding: "utf8" },
    ),
  );
}
test("Every dictation step has a playable file", () => {
  const prompts = new Set(
    lessons.flatMap((l) =>
      l.dictation.flatMap((s) => [s, ...tokens(s).map(sayToken)]),
    ),
  );
  const files = new Set(readdirSync(new URL("../voice/", import.meta.url)));
  for (const prompt of prompts) {
    assert(files.has(clips[prompt]), prompt);
    const seconds = duration("voice/" + clips[prompt]);
    assert(seconds > 0.35 && seconds < 12, prompt);
  }
  console.log(prompts.size, "distinct prompts");
});
for (const l of lessons)
  test(l.id + " full recording and sentence cues", () => {
    const text = l.text.concat(extended[l.id]);
    const times = timing[l.id];
    assert.equal(times.length, text.length);
    let previous = -1;
    for (const [i, p] of text.entries()) {
      assert.equal(times[i].length, p.match(/[^.!?]+[.!?]+/g).length);
      for (const n of times[i]) {
        assert(n > previous);
        previous = n;
      }
    }
    const seconds = duration("audio/" + l.id + ".mp3");
    console.log(l.id, text.join(" ").split(/\s+/).length, seconds);
    assert(Math.abs(seconds - 900) < 2 && previous < seconds && previous > 875);
  });
