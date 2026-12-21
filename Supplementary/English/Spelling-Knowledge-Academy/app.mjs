import extended from "./data/extended.mjs";
import timing from "./data/timing.mjs";
import clips from "./clips.mjs";
import { validateProfile } from "./backup.mjs";
import lessons from "./data/lessons.mjs";
import {
  day,
  record,
  mastery,
  tokens,
  sayToken,
  scramble,
  correct,
} from "./logic.mjs";
const $ = (s) => document.querySelector(s),
  main = $("main"),
  audio = window.speechSynthesis;
const names = [
  "Daily Knowledge Reading",
  "Daily Dictation",
  "Spelling Bee",
  "Vocabulary Builder",
  "Word Scramble",
  "Reading Comprehension",
  "Word Revision",
  "Grade Assessment",
  "My Progress",
  "Parent Dashboard",
];
const descriptions = [
  "Listen to a 15-minute lesson or read on your own",
  "Write one sentence at a time",
  "Spell by ear",
  "Discover meanings",
  "Put letters in order",
  "Check your understanding",
  "Practise due words",
  "Try a starter check",
  "See your milestones",
  "Profiles, settings & backups",
];
const grades = [1, 2, 3, 4, 5, 6, 7, 8],
  key = "academy-v1";
function child(name) {
  return {
    name,
    grade: 1,
    subject: "All",
    goal: 15,
    minutes: 15,
    threshold: 80,
    size: 23,
    rate: 1,
    volume: 1,
    delay: 3,
    voice: "",
    plan: [0, 1],
    days: {},
    bank: {},
    topics: {},
    results: [],
    games: {},
    assigned: "",
  };
}
let db = JSON.parse(localStorage.getItem(key) || "null") || {
  profiles: [child("Explorer")],
  active: 0,
  pin: "",
};
let p,
  l,
  t,
  d,
  mode = -1,
  actions = [],
  speechId = 0,
  autoTimer,
  paused = false,
  lastTime = Date.now();
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const tell = (s) => ($("aside").textContent = s);
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch {
    tell("Storage full or unavailable. Export a backup before leaving.");
  }
}
function button(label, fn, cls = "", disabled = false, id = "") {
  return `<button ${id ? `id="${id}"` : ""} type="button" class="${cls}" data-action="${actions.push(fn) - 1}" ${disabled ? "disabled" : ""}>${label}</button>`;
}
function select(label, items, value, fn) {
  return `<label>${label} <select data-change="${actions.push(fn) - 1}">${items.map(([v, n]) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
}
document.onclick = (e) => {
  const b = e.target.closest("[data-action]");
  if (b) actions[b.dataset.action]();
};
document.onchange = (e) => {
  if (e.target.dataset.change) actions[e.target.dataset.change](e.target.value);
};
const bar = (...a) => '<div class="bar">' + a.join("") + "</div>";
const panel = (s) => '<section class="panel">' + s + "</section>";
const go = (i, label = names[i], cls = "") => button(label, () => show(i), cls);
const opts = (a) => a.map((v) => [v, v]);
const voices = () =>
  audio?.getVoices().filter((v) => /^en/i.test(v.lang)) || [];
// Reuse the media element so a tap can unlock subsequent automatic playback.
const teacher = new Audio();
let playingClip = false;
let localRecording;
function stop() {
  playingClip = false;
  teacher.pause();
  if (localRecording) {
    URL.revokeObjectURL(localRecording);
    localRecording = null;
  }
  teacher.onloadedmetadata =
    teacher.ontimeupdate =
    teacher.onerror =
    teacher.onended =
      null;
  speechId++;
  clearTimeout(autoTimer);
  audio?.cancel();
  audio?.resume();
  paused = false;
}
function speak(text, done, rate = 1) {
  stop();
  if (!audio || !window.SpeechSynthesisUtterance)
    return tell(
      "Speech unavailable. Try a device with English speech installed.",
    );
  let id = speechId,
    u = new SpeechSynthesisUtterance(text),
    list = voices();
  u.lang = "en-CA";
  u.voice =
    list.find((v) => v.name === p.voice) ||
    list.find((v) => /^en[-_]CA/i.test(v.lang)) ||
    list[0] ||
    null;
  u.rate = p.rate * rate;
  u.volume = p.volume;
  u.onend = () => {
    if (id === speechId) done?.();
  };
  u.onerror = () => {
    if (id === speechId)
      tell(
        "Could not play audio. Check English voices in device settings and retry.",
      );
  };
  audio.speak(u);
}
function dictate(text, done, speed = 1) {
  const file = clips[text];
  if (p.deviceDictation || !file) return speak(text, done, speed);
  stop();
  const id = speechId;
  playingClip = true;
  teacher.src = new URL("./voice/" + file, import.meta.url).href;
  teacher.volume = p.volume;
  teacher.playbackRate = Math.max(0.65, p.rate * speed);
  teacher.preservesPitch = true;
  teacher.onended = () => {
    if (id !== speechId) return;
    playingClip = false;
    done?.();
  };
  function fallback() {
    if (id !== speechId || paused) return;
    tell("Teacher audio unavailable. Using your device voice.");
    speak(text, done, speed);
  }
  teacher.onerror = fallback;
  teacher.play().catch(fallback);
}
function pause() {
  if (playingClip) teacher.pause();
  paused = true;
  audio?.pause();
  clearTimeout(autoTimer);
}
function resume() {
  paused = false;
  if (playingClip) {
    const id = speechId;
    teacher.play().catch(() => {
      if (id === speechId) tell("Choose Read aloud or Repeat to start again.");
    });
    return;
  }
  audio?.resume();
  if (mode === 1 && !audio?.speaking && t.dict?.auto && !t.dict.review) {
    if (t.dict.heard || t.dict.pos < 0) move(1);
    else playDict();
  }
}
function allowed() {
  return !db.pin || prompt("Parent PIN") === db.pin;
}
function choose() {
  p = db.profiles[db.active];
  d = p.days[day()] ??= { done: [], time: {}, lesson: "" };
  let pool = lessons.filter(
    (x) =>
      x.grade === p.grade && (p.subject === "All" || x.subject === p.subject),
  );
  l =
    pool.find((x) => x.id === p.assigned) ||
    pool.find((x) => x.id === d.lesson) ||
    pool.find((x) => p.topics[x.id]?.dict) ||
    pool.find((x) => !p.topics[x.id]?.passed) ||
    pool[0];
  if (l) {
    d.lesson = l.id;
    t = p.topics[l.id] ??= { para: 0, read: false, passed: false, seconds: 0 };
    // Keep old notebook marks paired with the sentence the learner actually wrote.
    if (l.id === "seed" && t.dict && !t.dict.version) {
      const r = t.dict;
      if (r.index > 0 || r.review || r.finished) r.oldOpening = true;
      else {
        r.pos = -1;
        r.heard = false;
      }
      r.version = 2;
    }
    if (
      t.completedOn &&
      t.completedOn !== day() &&
      t.quiz?.index === l.questions.length
    ) {
      t.para = 0;
      t.long = false;
      t.read = false;
      t.seconds = 0;
      delete t.quiz;
      delete t.completedOn;
    }
  } else t = null;
}
function finish(i, score, total) {
  if (!d.done.includes(i)) d.done.push(i);
  p.results.push({ day: day(), lesson: l.id, mode: i, score, total });
  save();
}
const clock = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
setInterval(() => {
  let now = Date.now(),
    elapsed = Math.min(2, Math.floor((now - lastTime) / 1000));
  if (!elapsed) return;
  lastTime = now;
  if (document.hidden || paused || !t || mode < 0 || mode > 7) return;
  if (d !== p.days[day()]) {
    show(-1);
    return;
  }
  d.time[mode] = (d.time[mode] || 0) + elapsed;
  if (mode === 0 && !t.long) t.seconds += elapsed;
  if ($("#time")) $("#time").textContent = clock(d.time[mode]);
  if (mode === 0 && d.time[0] >= p.goal * 60 && $("#readingGoal"))
    $("#readingGoal").textContent =
      "Time goal met. Finish your reading and lesson check.";
  if (mode === 1 && d.time[1] >= p.minutes * 60 && $("#goal"))
    $("#goal").textContent = "Goal reached! Finish at your own pace.";
  save();
}, 500);
function show(i = -1, keepPlaying = false) {
  if (i === 9 && mode !== 9 && !allowed()) return;
  if (!keepPlaying) stop();
  tell("");
  mode = i;
  actions = [];
  if (!keepPlaying) {
    choose();
    lastTime = Date.now();
  }
  $("#profile").textContent = p.name + " · Grade " + p.grade;
  main.className = i === 0 && p.dark ? "dark" : "";
  let body =
    i < 0
      ? home()
      : i === 9
        ? parent()
        : i === 8
          ? stats()
          : !l
            ? panel(
                "No starter lessons for this selection yet. Choose Grade 1 or Grade 2 Science in Parent Dashboard." +
                  bar(go(9)),
              )
            : [reader, dictation, game, game, game, quiz, game, assessment][
                i
              ]();
  main.innerHTML =
    (i < 0
      ? ""
      : bar(
          go(-1, "‹ Home"),
          "<b>" + names[i] + "</b>",
          i < 8 ? '<span id="time">' + clock(d.time[i] || 0) + "</span>" : "",
        )) + body;
  save();
  window.scrollTo(0, 0);
}
function streak() {
  let n = 0,
    start = p.days[day()]?.done.length ? 0 : 1;
  while (p.days[day(-start - n)]?.done.length) n++;
  return n;
}
const bank = () => Object.entries(p.bank),
  due = () => bank().filter(([, w]) => w.due <= day());
const passed = () => lessons.filter((x) => p.topics[x.id]?.passed).length;
const mastered = () => bank().filter(([, w]) => w.level >= 4).length;
function home() {
  let plan = p.plan.filter(
      (i) => i !== 6 || due().length || d.done.includes(i),
    ),
    left = plan.filter((i) => !d.done.includes(i)),
    done = plan.length - left.length;
  return (
    bar(
      select(
        "Learner",
        db.profiles.map((c, i) => [i, c.name]),
        db.active,
        (v) => {
          db.active = +v;
          show();
        },
      ),
      go(9, "⚙ Parent Dashboard"),
    ) +
    `<section class="hero"><div><b>TODAY’S PLAN · GRADE ${p.grade}</b><h1>Hello, ${esc(p.name)}!</h1>
${l ? `<p>${l.subject} · ${l.title}</p>${plan.map((i) => (d.done.includes(i) ? "✓ " : "○ ") + (["Read " + p.goal + " min", "Write " + p.minutes + " min"][i] || names[i])).join(" · ")}` : "No lessons here yet. Try Grade 1 or 2."}
<br>${l ? go(left[0] ?? 8, left.length ? "Continue today’s learning →" : "View my progress →") : go(9, "Choose a grade")}</div>
<div class="ring" style="--done:${(100 * done) / (plan.length || 1)}%"><b>${done} / ${plan.length}<br>activities</b></div></section>
${bar("🔥 " + streak() + " day streak", "⭐ " + mastered() + " words mastered", "📖 " + passed() + " / " + lessons.length + " starter topics", "↻ " + due().length + " words due")}
<h2>Learning activities</h2><div class="grid">${names.map((n, i) => button(`<i aria-hidden="true">${["📖", "✍️", "🐝", "💡", "🔤", "🔎", "🗂️", "🧭", "🏅", "⚙️"][i]}</i><span>${n} ${d.done.includes(i) ? "✓" : ""}</span><small>${descriptions[i]}</small>`, () => show(i), "tile")).join("")}</div>`
  );
}
function definition(w) {
  let entry = l.words.find((a) => a[0] === w);
  $("#gloss").textContent = entry.slice(0, 3).join(" · ");
  speak(w + ". " + entry[1] + ". " + entry[2]);
}
const passage = () => (t.long ? l.text.concat(extended[l.id] || []) : l.text);
const sentences = () => passage()[t.para].match(/[^.!?]+[.!?]+/g);
function highlight(i) {
  const spans = document.querySelectorAll("article span");
  spans.forEach((el, j) => el.classList.toggle("current", j === i));
  const active = spans[i];
  if (active) {
    const box = active.getBoundingClientRect();
    if (box.bottom > innerHeight || box.top < 0)
      active.scrollIntoView({ block: "center" });
  }
}
// On devices where media cannot load, continue through every paragraph using the selected system voice.
function readDevice(i = 0) {
  let parts = sentences();
  if (i >= parts.length) {
    if (t.para === passage().length - 1) {
      readingFinished();
      return;
    }
    t.para++;
    show(0);
    readDevice();
    return;
  }
  highlight(i);
  speak(parts[i].trim(), () => readDevice(i + 1));
}
function readingFinished() {
  highlight(-1);
  tell("You reached the end! Choose Finish reading to try the questions.");
  $("#finishReading")?.scrollIntoView({ block: "center" });
}
function read() {
  t.long = Boolean(extended[l.id]);
  show(0);
  const sections = timing[l.id];
  if (!sections || p.deviceReading) return readDevice();
  const id = speechId;
  playingClip = true;
  teacher.src = new URL("./audio/" + l.id + ".mp3", import.meta.url).href;
  teacher.volume = p.volume;
  teacher.playbackRate = p.rate;
  teacher.preservesPitch = true;
  let last = -1;
  const start = sections[t.para][0];
  let seeking = true;
  teacher.onloadedmetadata = async () => {
    if (id !== speechId) return;
    // Some static hosts ignore Range requests. A blob gives those browsers
    // a seekable recording instead of silently restarting at zero.
    if (
      !localRecording &&
      (!teacher.seekable.length || !teacher.seekable.end(0))
    ) {
      teacher.pause();
      try {
        const response = await fetch(teacher.src, { cache: "no-store" });
        if (!response.ok) throw Error();
        const blob = await response.blob();
        if (id !== speechId) return;
        localRecording = URL.createObjectURL(blob);
        teacher.src = localRecording;
        teacher.playbackRate = p.rate;
        if (!paused) teacher.play().catch(failed);
      } catch {
        failed();
      }
      return;
    }
    teacher.currentTime = start;
    seeking = false;
  };
  teacher.ontimeupdate = () => {
    if (id !== speechId || seeking || teacher.seeking) return;
    const now = teacher.currentTime;
    const section = sections.findLastIndex((a) => a[0] <= now + 0.01);
    if (section < 0) return;
    if (section !== t.para) {
      t.para = section;
      last = -1;
      show(0, true);
    }
    const i = sections[section].findLastIndex((n) => n <= now + 0.01);
    if (last !== i) {
      highlight(i);
      last = i;
    }
    if ($("#elapsed"))
      $("#elapsed").textContent =
        clock(Math.floor(now / p.rate)) +
        " / " +
        clock(Math.round(900 / p.rate));
  };
  teacher.onended = () => {
    if (id !== speechId) return;
    playingClip = false;
    readingFinished();
  };
  function failed() {
    if (id !== speechId || paused) return;
    if (teacher.error?.code === 1) return;
    tell("Recording unavailable. Trying your device voice.");
    readDevice();
  }
  teacher.onerror = failed;
  teacher.play().catch((e) => {
    if (e.name !== "AbortError") failed();
  });
}
function reader() {
  const text = passage();
  let end = t.para === text.length - 1;
  let content = sentences()
    .map(
      (s) =>
        "<span>" +
        s.replace(/[A-Za-z]+/g, (w) =>
          l.words.some((a) => a[0] === w.toLowerCase())
            ? button(w, () => definition(w.toLowerCase()), "term")
            : w,
        ) +
        "</span>",
    )
    .join("");
  return panel(
    `<b>${l.subject} · ${l.unit}</b><h1>${l.title}</h1>
<div id="readingGoal">Today’s reading goal · ${p.goal} minutes</div>
Section ${t.para + 1} of ${text.length} · ${t.long ? "Full lesson" : "Short independent reading"}
<progress value="${t.para + 1}" max="${text.length}"></progress>
<div id="elapsed">${p.deviceReading ? "Device voice · time varies" : timing[l.id] ? "Full recording · " + clock(Math.round(900 / p.rate)) + " at this speed" : "Device voice"}</div>` +
      bar(
        button("▶ Read aloud", read, "primary"),
        button("Pause", pause),
        button("Resume", resume),
        button("Read independently", () => {
          if (t.para >= l.text.length) t.para = 0;
          t.long = false;
          show(0);
        }),
        button("Restart", () => {
          t.para = 0;
          if (t.long) read();
          else show(0);
        }),
      ) +
      `<article style="font-size:${p.size}px">${content}</article><div id="gloss" aria-live="polite">Tap an underlined word to explore it.</div>` +
      bar(
        button(
          "‹ Previous",
          () => {
            t.para--;
            show(0);
          },
          "",
          !t.para,
        ),
        button(
          end ? "Finish reading →" : "Next paragraph →",
          () => {
            if (end) {
              if (!t.read || t.quiz?.index === l.questions.length)
                delete t.quiz;
              t.read = true;
              save();
              show(5);
            } else {
              t.para++;
              show(0);
            }
          },
          "primary",
          false,
          "finishReading",
        ),
      ) +
      bar(
        setting("Font", "size", [18, 21, 23, 26, 30, 36]),
        select("Speed", opts([0.6, 0.8, 1, 1.2, 1.5]), p.rate, (v) => {
          p.rate = +v;
          if (playingClip) {
            teacher.playbackRate = p.rate;
            save();
          } else show(0);
        }),
        button("Contrast", () => {
          p.dark = !p.dark;
          show(0);
        }),
        button("Full screen", () =>
          document.fullscreenElement
            ? document.exitFullscreen()
            : main.requestFullscreen?.(),
        ),
      ) +
      go(3, "Review vocabulary"),
  );
}
function playDict(rate = 1) {
  const r = t.dict;
  const words = tokens(l.dictation[r.index]);
  const last = r.pos === words.length - 1;
  dictate(
    sayToken(words[r.pos]),
    () => {
      r.heard = true;
      r.finished = last;
      r.completed = Math.max(r.completed, r.index + Number(last));
      save();
      $("#advance").disabled = last && r.index === l.dictation.length - 1;
      $("#finish").disabled = !r.completed;
      if (last && r.index === l.dictation.length - 1) {
        $("main h2").textContent = "You did it! Check your notebook.";
      } else if (r.auto && !paused) {
        // Reserve about a second for each remaining recording.
        const remaining =
          words.length -
          1 -
          r.pos +
          l.dictation
            .slice(r.index + 1)
            .reduce((sum, line) => sum + tokens(line).length, 0);
        const delay =
          p.wordDelay ||
          Math.max(2, (p.minutes * 60 - (d.time[1] || 0)) / remaining - 1);
        autoTimer = setTimeout(() => move(1), delay * 1000);
      }
    },
    rate,
  );
}
function move(step) {
  const r = t.dict;
  if (step < 0 && r.pos === 0) {
    if (!r.index) return;
    r.index--;
    r.pos = tokens(l.dictation[r.index]).length - 1;
  } else if (step > 0 && r.pos === tokens(l.dictation[r.index]).length - 1) {
    if (r.index === l.dictation.length - 1) return;
    r.index++;
    r.pos = 0;
  } else r.pos += step;
  r.heard = r.finished = false;
  if (!r.index) r.oldOpening = false;
  show(1);
  playDict();
}
function dictation() {
  const r = (t.dict ??= {
    index: 0,
    pos: -1,
    auto: false,
    marks: [],
    version: 2,
    finished: false,
  });
  if (r.review) return review();
  const words = tokens(l.dictation[r.index]);
  r.completed ??= r.index + Number(r.finished);
  // Older sessions used an extra step for replaying the sentence.
  r.pos = Math.min(r.pos, words.length - 1);
  const started = r.pos >= 0;
  const end = r.index === l.dictation.length - 1 && r.pos === words.length - 1;
  return panel(
    `<h1>Notebook time</h1><p>Start each sentence with a capital letter. Write what you hear, then tap Next word.</p>
 <p id="goal">Goal · ${p.minutes} minutes. Finish at your own pace.</p>
 Sentence ${r.index + 1} of ${l.dictation.length}<progress value="${r.completed}" max="${l.dictation.length}"></progress>
 <h2>${started ? "Step " + (r.pos + 1) + " of " + words.length : "Ready to write?"}</h2>` +
      bar(
        button("Previous word", () => move(-1), "", !r.index && r.pos <= 0),
        button(
          started ? "Next word" : "Play word",
          () => move(1),
          "primary",
          started && (!r.heard || end),
          "advance",
        ),
        button("Repeat word", () => playDict(), "", !started),
        button("Say word slowly", () => playDict(0.78), "", !started),
      ) +
      bar(
        button("Pause", pause),
        button("Resume", resume),
        button("Automatic · " + (r.auto ? "on" : "off"), () => {
          r.auto = !r.auto;
          show(1);
          if (r.auto) {
            if (started) playDict();
            else move(1);
          }
        }),
        select(
          "Writing time",
          [
            [0, "Match " + p.minutes + " min goal"],
            ...[2, 3, 5, 8, 10, 15].map((n) => [n, n + " seconds"]),
          ],
          p.wordDelay || 0,
          (v) => {
            p.wordDelay = +v;
            show(1);
            if (r.auto && started) playDict();
          },
        ),
      ) +
      bar(
        button(
          "Finish session",
          () => {
            r.review = true;
            r.count = r.completed;
            show(1);
          },
          "",
          !r.completed,
          "finish",
        ),
      ),
  );
}
function review() {
  if (db.pin && p.lock) {
    return panel(
      button("Parent review", () => {
        if (allowed()) {
          renderReview();
        }
      }),
    );
  }
  return reviewBody();
}

function renderReview() {
  actions = [];
  main.innerHTML = bar(go(-1, "‹ Home"), names[1]) + reviewBody();
}
function reviewBody() {
  const r = t.dict,
    all = [],
    labels = ["Skipped", "Correct", "Incorrect"];
  let body = l.dictation
    .slice(0, r.count)
    .map((s, i) =>
      i === 0 && r.oldOpening && l.id === "seed" ? "A bean is a seed." : s,
    )
    .map(
      (s) =>
        "<p>" +
        tokens(s)
          .map((w) => {
            if (!/[a-z]/i.test(w)) return w;
            let i = all.push(w.toLowerCase()) - 1;
            return button(w + " · " + labels[r.marks[i] || 0], () => {
              r.marks[i] = ((r.marks[i] || 0) + 1) % 3;
              save();
              renderReview();
            });
          })
          .join(" ") +
        "</p>",
    )
    .join("");
  let n = all.length,
    right = r.marks.filter((x) => x === 1).length,
    bad = all.filter((w, i) => r.marks[i] === 2);
  return panel(
    "<h1>Notebook review</h1>Compare by hand. Tap each word to cycle through skipped, correct and incorrect." +
      body +
      `<p>${n} words · ${right} correct · ${bad.length} incorrect · ${n - right - bad.length} skipped · ${Math.round((100 * right) / n)}%</p>Practise: ${bad.join(", ") || "—"}` +
      bar(
        button(
          "Save review",
          () => {
            all.forEach((w, i) => {
              if (r.marks[i]) record(p.bank, w, r.marks[i] === 1, 1, l);
            });
            delete t.dict;
            finish(1, right, n);
            show(8);
          },
          "primary",
          !right && !bad.length,
        ),
      ),
  );
}
function quiz() {
  let q = (t.quiz ??= { index: 0, score: 0 });
  if (q.index === l.questions.length) {
    let pass = q.score * 100 >= l.questions.length * p.threshold;
    return panel(
      `<h1>${q.score} / ${l.questions.length}</h1>${!t.read ? "Finish reading before taking the lesson check for credit." : pass ? "Lesson passed!" : "Read again and retry."}
<h2>Discuss with a grown-up</h2>${l.reflect[0]}<details><summary>Sample answer</summary>${l.reflect[1]}</details>${t.long && l.listenPrompt ? `<p>${l.listenPrompt[0]}</p><details><summary>Think it through</summary>${l.listenPrompt[1]}</details>` : ""}` +
        bar(
          button("Try again", () => {
            delete t.quiz;
            show(5);
          }),
          go(0),
          go(3),
          go(1),
        ),
    );
  }
  let [prompt, answer, b, c, why] = l.questions[q.index];
  return panel(
    `<b>${l.title} · ${q.index + 1} / ${l.questions.length}</b><h2>${prompt}</h2>` +
      (q.reply
        ? "<p>" +
          (q.reply === answer ? "Correct! " : "Answer: " + answer + ". ") +
          why +
          "</p>" +
          button(
            "Continue",
            () => {
              q.index++;
              delete q.reply;
              if (q.index === l.questions.length) {
                finish(5, q.score, q.index);
                if (t.read && q.score * 100 >= q.index * p.threshold) {
                  t.passed = true;
                  t.completedOn = day();
                  finish(0, q.score, q.index);
                  if (!t.long && t.seconds >= 60)
                    p.wpm = Math.round(
                      (l.text.join(" ").split(/\s+/).length * 60) / t.seconds,
                    );
                }
              }
              show(5);
            },
            "primary",
          )
        : bar(
            ...shuffle([answer, b, c]).map((x) =>
              button(x, () => {
                q.reply = x;
                if (x === answer) q.score++;
                show(5);
              }),
            ),
          )) +
      bar(go(0, "Return to reading")),
  );
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function game() {
  let pool = l.words.slice().sort((a, b) => a[0].length - b[0].length);
  if (mode === 6)
    pool = due().map(
      ([w]) => lessons.flatMap((x) => x.words).find((x) => x[0] === w) || [w],
    );
  if (mode === 4) pool = [...pool.filter((e) => p.bank[e[0]]?.wrong), ...pool];
  let k = l.id + mode,
    g = (p.games[k] ??= { index: 0 });
  if (!pool.length && !g.entry)
    return panel(
      "All caught up! Missed words will appear here when due." + bar(go(2)),
    );
  let entry = (g.entry ??= pool[g.index % pool.length]),
    [word, meaning, example, n, pos] = entry;
  let feedback = g.reply !== undefined;
  function submit(value) {
    if (!value.trim() || feedback) return;
    let ok = mode === 3 ? value === meaning : correct(value, entry);
    g.reply = ok;
    record(p.bank, word, ok, mode, l);
    finish(mode, +ok, 1);
    show(mode);
  }
  let card =
    word + " · " + pos + " · " + n + " syllable" + (n === 1 ? "" : "s");
  if (feedback)
    return panel(
      `<h1>${g.reply ? "Well done!" : "Keep practising"} </h1><h2>${meaning ? card : word}</h2>${entry[5] ? "Preferred Canadian spelling · " + word : ""}<p>${meaning || ""}</p>${example || ""}` +
        bar(
          button("Listen", () => speak(word + ". " + (meaning || ""))),
          button(
            "Next →",
            () => {
              p.games[k] = { index: g.index + 1 };
              show(mode);
            },
            "primary",
          ),
        ),
    );
  if (mode === 3)
    return panel(
      "<h1>" +
        card +
        "</h1>Choose the meaning." +
        bar(button("Listen", () => speak(word))) +
        l.words
          .map((a) => a[1])
          .sort()
          .map((x) => bar(button(x, () => submit(x))))
          .join(""),
    );
  let letters = "";
  if (mode === 4) {
    g.mix ??= scramble(word);
    letters = bar(
      ...[...g.mix].map((c) =>
        button(c.toUpperCase(), () => {
          $("#answer").value += c;
          draft();
        }),
      ),
      button("Clear", () => {
        $("#answer").value = "";
        draft();
      }),
    );
  }
  function draft() {
    g.input = $("#answer").value;
    save();
  }
  queueMicrotask(() => {
    let input = $("#answer");
    input.oninput = draft;
    input.onkeydown = (e) => {
      if (e.key === "Enter") submit(input.value);
    };
  });
  return panel(
    "<h2>" +
      (mode === 4
        ? "Unscramble the letters"
        : mode === 6
          ? "Review a word"
          : "Listen and spell") +
      "</h2>" +
      letters +
      bar(
        button("▶ Hear word", () => speak(word), "primary"),
        button("Slowly", () => speak(word, null, 0.6)),
        ...(meaning
          ? [
              button("Definition", () =>
                tell(meaning + " · " + pos + " · " + n + " syllable(s)"),
              ),
              button("Example", () => speak(example)),
            ]
          : []),
      ) +
      bar(
        `<input aria-label="Spelling" id="answer" placeholder="Your spelling" autocomplete="off" spellcheck="false" autocapitalize="off" value="${esc(g.input || "")}">`,
        button("Check", () => submit($("#answer").value), "primary"),
      ),
  );
}
function assessment() {
  let questions = [
    [
      "Which is a complete sentence?",
      "A bean grows.",
      "A little bean",
      "In the soil",
    ],
    ["Choose the spelling.", "seed", "sead", "sede"],
    ["What does damp mean?", "A little wet", "Very hot", "Tall"],
    [
      "The soil is dry. The plant droops. What could help?",
      "Water",
      "More heat",
      "A smaller window",
    ],
    ["Which verb fits? Two plants ___ here.", "grow", "grows", "growing"],
    ["Which is a gas?", "Water vapour", "Ice", "Rain"],
  ];
  let a = (p.check ??= { index: 0, score: 0 });
  if (a.index === questions.length)
    return panel(
      `<h2>Starter score · ${a.score} / 6</h2>Try Grade ${p.suggestion} with a parent. This short check only samples Grades 1–2. It cannot certify a grade.` +
        bar(
          go(9),
          button("Try again", () => {
            delete p.check;
            show(7);
          }),
        ),
    );
  let [prompt, ...choices] = questions[a.index],
    answer = choices[0];
  return panel(
    `Starter check · ${a.index + 1} / 6<h2>${prompt}</h2>` +
      bar(
        ...shuffle(choices).map((x) =>
          button(x, () => {
            if (x === answer) a.score++;
            if (++a.index === 6) {
              p.suggestion = a.score * 100 >= 6 * p.threshold ? 2 : 1;
              finish(7, a.score, 6);
            }
            show(7);
          }),
        ),
      ),
  );
}
function stats() {
  let week = Array.from({ length: 7 }, (_, i) => day(-i));
  let sum = (i) =>
    Object.values(p.days).reduce((s, x) => s + (x.time[i] || 0), 0);
  return panel(
    `<h2>${esc(p.name)} · Grade ${p.grade}</h2>
${passed()} of ${lessons.length} starter topics passed · ${lessons.length - passed()} remaining. No full grades available.
<progress value="${passed()}" max="${lessons.length}"></progress>
<p>Reading ${clock(sum(0))} · ${p.wpm || "—"} estimated words/min · Dictation ${clock(sum(1))}</p>
<p>${streak()} day streak · ${week.filter((k) => p.days[k]?.done.length).length} active days this week</p>
${passed() ? "🏅 First lesson passed" : ""} ${mastered() ? "⭐ Word keeper" : ""}
<h3>Scores</h3>` +
      [5, 1, 2, 3, 4, 6, 7]
        .map((i) => {
          let rows = p.results.filter((r) => r.mode === i),
            total = rows.reduce((s, r) => s + r.total, 0);
          return total
            ? "<p>" +
                names[i] +
                " · " +
                Math.round(
                  (rows.reduce((s, r) => s + r.score, 0) * 100) / total,
                ) +
                "% (" +
                total +
                " answers)</p>"
            : "";
        })
        .join("") +
      `<h3>Word bank · ${mastered()} / ${bank().length} mastered</h3>` +
      bank()
        .map(
          ([w, r]) =>
            `<p>${esc(w)} · ${mastery(r)} · ${r.right} right / ${r.wrong} missed · Due ${esc(r.due)}</p>`,
        )
        .join("") +
      bar(go(6), go(9)),
  );
}
function setting(label, key, values) {
  return select(label, opts(values), p[key], (v) => {
    p[key] = +v;
    show(mode);
  });
}
function assign(grade, subject, id = "") {
  p.grade = grade;
  p.subject = subject;
  p.assigned = id;
  d.lesson = "";
  choose();
  d.done = [
    ...new Set(
      p.results
        .filter((r) => r.day === day() && r.lesson === l?.id)
        .map((r) => r.mode),
    ),
  ];
  show(9);
}
function backup() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ ...db, pin: "" })], {
      type: "application/json",
    }),
  );
  a.download = "academy-" + day() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function restore(file) {
  if (!file) return;
  file
    .text()
    .then((raw) => {
      let next = JSON.parse(raw);
      if (
        !Array.isArray(next.profiles) ||
        !Number.isInteger(next.active) ||
        !next.profiles[next.active]
      )
        throw Error();
      for (let c of next.profiles) {
        validateProfile(c);
        if (
          !grades.includes(c.grade) ||
          Object.keys(child("")).some(
            (k) => typeof c[k] !== typeof child("")[k],
          ) ||
          !Array.isArray(c.results) ||
          !Array.isArray(c.plan) ||
          !c.plan.every((i) => Number.isInteger(i) && i >= 0 && i <= 6)
        )
          throw Error();
      }
      if (confirm("Replace all profiles with this trusted backup?")) {
        next.pin = db.pin;
        localStorage.setItem(key, JSON.stringify(next));
        location.reload();
      }
    })
    .catch(() =>
      tell("Could not load this backup. Check the file and available space."),
    );
}
function parent() {
  const list = lessons.filter(
    (x) =>
      x.grade === p.grade && (p.subject === "All" || x.subject === p.subject),
  );
  return (
    panel(
      "<h2>Family settings</h2>" +
        bar(
          select(
            "Learner",
            db.profiles.map((c, i) => [i, c.name]),
            db.active,
            (v) => {
              db.active = +v;
              show(9);
            },
          ),
          button("Add child", () => {
            let n = prompt("Nickname")?.trim();
            if (n) {
              db.active = db.profiles.push(child(n.slice(0, 32))) - 1;
              show(9);
            }
          }),
          button("Rename", () => {
            let n = prompt("Nickname", p.name)?.trim();
            if (n) {
              p.name = n.slice(0, 32);
              show(9);
            }
          }),
          button("Set or clear PIN", () => {
            let pin = prompt(
              "Enter 4 digits or leave blank to remove. This local guard is not secure.",
            );
            if (pin !== null && /^(\d{4})?$/.test(pin)) {
              db.pin = pin;
              show(9);
            }
          }),
          button("Review PIN · " + (db.pin && p.lock ? "on" : "off"), () => {
            if (!db.pin) return tell("Set a PIN first.");
            p.lock = !p.lock;
            show(9);
          }),
        ) +
        "<h3>Learning plan</h3>Recommended grade: " +
        (p.suggestion || "Take the starter check") +
        bar(
          select("Practice grade", opts(grades), p.grade, (v) =>
            assign(+v, "All"),
          ),
          select(
            "Subject",
            opts(["All", "Science", "Mathematics"]),
            p.subject,
            (v) => assign(p.grade, v),
          ),
          select(
            "Topic",
            [["", "Next in sequence"], ...list.map((x) => [x.id, x.title])],
            p.assigned,
            (v) => assign(p.grade, p.subject, v),
          ),
        ) +
        (l
          ? "Today · " + l.title
          : "No lessons for this selection yet. Grades 1 and 2 have starter content.") +
        bar(
          setting("Reading min", "goal", [5, 10, 15, 20, 30]),
          setting("Dictation min", "minutes", [5, 10, 15, 20, 30]),
          setting("Pass %", "threshold", [60, 70, 80, 90, 100]),
        ) +
        "Include in daily plan" +
        bar(
          ...names.slice(0, 7).map((n, i) =>
            button((p.plan.includes(i) ? "✓ " : "○ ") + n, () => {
              if (p.plan.includes(i)) {
                if (p.plan.length > 1) p.plan = p.plan.filter((x) => x !== i);
              } else p.plan.push(i);
              show(9);
            }),
          ),
        ) +
        "<h3>Teacher audio</h3>" +
        bar(
          select(
            "Dictation",
            [
              ["teacher", "Warm teacher · US English (AI)"],
              ["device", "Device voice"],
            ],
            p.deviceDictation ? "device" : "teacher",
            (v) => {
              p.deviceDictation = v === "device";
              show(9);
            },
          ),
          select(
            "Reading",
            [
              ["teacher", "Warm teacher · US English (AI)"],
              ["device", "Device voice"],
            ],
            p.deviceReading ? "device" : "teacher",
            (v) => {
              p.deviceReading = v === "device";
              show(9);
            },
          ),
          button("Preview dictation", () => dictate("We plant a tiny seed.")),
        ) +
        "<h3>Device voice for reading, spelling and fallback</h3>" +
        bar(
          select(
            "Voice",
            [
              ["", "Automatic · prefer Canadian"],
              ...voices().map((v) => [v.name, v.name + " " + v.lang]),
            ],
            p.voice,
            (v) => {
              p.voice = v;
              show(9);
            },
          ),
          setting("Speed", "rate", [0.6, 0.8, 1, 1.2, 1.5]),
          setting("Volume", "volume", [0.25, 0.5, 0.75, 1]),
          button("Test voice", () => speak("Can you hear the word garden?")),
        ) +
        "<h3>Backups</h3>Saved only in this browser. Clearing site data removes profiles. Keep backups private. The PIN is excluded." +
        bar(
          button("Export all profiles", backup),
          button("Restore backup", () => $("#file").click()),
          button("Reset current reading", () => {
            if (
              t &&
              confirm(
                "Clear this topic’s reading and quiz progress? History stays.",
              )
            ) {
              p.topics[l.id] = {
                para: 0,
                read: false,
                passed: false,
                seconds: 0,
                dict: t.dict,
              };
              d.done = d.done.filter((i) => i !== 0 && i !== 5);
              show(9);
            }
          }),
        ) +
        '<input hidden id="file" type="file" accept=".json">',
    ) + stats()
  );
}
document.addEventListener("change", (e) => {
  if (e.target.id === "file") restore(e.target.files[0]);
});
audio?.addEventListener("voiceschanged", () => {
  if (mode === 9 && !playingClip) show(9);
});
show();
