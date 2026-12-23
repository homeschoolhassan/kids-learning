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
  sentences,
  explain,
  voiceTest,
} from "./logic.mjs";
import { clip } from "./voice.mjs";
const $ = (s) => document.querySelector(s),
  main = $("main"),
  audio = window.speechSynthesis,
  /* One player for every recording: iPads only let a tapped player carry on by itself. */
  player = new Audio();
/* Activities are saved by number, so keep this order. `slug` is the address. */
const names = [
  "Read",
  "Write in your notebook",
  "Spelling Bee",
  "Word meanings",
  "Word scramble",
  "Lesson check",
  "Practise missed words",
  "Starter check",
  "My progress",
  "Parent settings",
];
const slugs = [
  "read",
  "write",
  "spelling-bee",
  "meanings",
  "scramble",
  "check",
  "practise",
  "starter",
  "progress",
  "parents",
];
const about = [
  "Listen or read by yourself",
  "Hear a sentence and write it on paper",
  "Hear a word and spell it",
  "Choose what a word means",
  "Put the letters in order",
  "Five questions about the reading",
  "Words to try again",
  "Six questions to find the right grade",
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
    voice: "", // no longer used; backups made before the recordings must still restore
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
  listening = "",
  order = {},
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
  return `<label class="kl-field">${label}<select aria-label="${esc(label)}" data-change="${actions.push(fn) - 1}">${items.map(([v, n]) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
}
document.onclick = (e) => {
  const b = e.target.closest("[data-action]");
  if (b) actions[b.dataset.action]();
};
document.onchange = (e) => {
  if (e.target.dataset.change) actions[e.target.dataset.change](e.target.value);
};
const row = (...a) => '<div class="kl-row">' + a.join("") + "</div>";
const foot = (...a) => '<div class="kl-foot">' + a.join("") + "</div>";
const panel = (s, cls = "") => `<section class="kl-panel ${cls}">${s}</section>`;
const part = (title, s, note = "") =>
  `<section class="kl-part"><h2>${title}</h2>${note ? `<p>${note}</p>` : ""}${s}</section>`;
const progress = (n, of) =>
  `<div class="kl-prog"><i style="width:${(100 * n) / (of || 1)}%"></i></div>`;
const more = (title, s) =>
  `<details class="kl-more" ${openMore ? "open" : ""}><summary>${title}</summary>${s}</details>`;
const main1 = "kl-btn",
  plain = "kl-btn-2";
let openMore = false;
const go = (i, label = names[i], cls = plain) =>
  button(label, () => show(i), cls);
const card = (i, num, title, note, done) =>
  `<li>${button(`<span class="kl-num" aria-hidden="true">${done ? "✓" : num}</span><span><strong>${title}</strong><small>${note}</small></span>`, () => show(i), "kl-card" + (done ? " done" : ""))}</li>`;
const opts = (a) => a.map((v) => [v, v]);
const voices = () =>
  audio?.getVoices().filter((v) => /^en/i.test(v.lang)) || [];
let playing = false;
function stop() {
  speechId++;
  clearTimeout(autoTimer);
  playing = false;
  player.pause();
  audio?.cancel();
  audio?.resume();
  paused = false;
  listening = "";
}
const recording = (text, slow) =>
  new URL("voice/" + clip(text, slow), import.meta.url).href;
/* Plays the recording. The device's own voice is used only if a parent chose it or the recording can't load. */
function speak(text, done, slow = false) {
  stop();
  if (p.device) return speakDevice(text, done, slow);
  const id = speechId;
  const fail = (e) => {
    if (id !== speechId || !playing || e?.name === "AbortError") return;
    playing = false;
    speakDevice(text, done, slow);
  };
  playing = true;
  player.onended = () => {
    if (id !== speechId) return;
    playing = false;
    done?.();
  };
  player.onerror = fail;
  player.src = recording(text, slow);
  player.volume = p.volume;
  player.defaultPlaybackRate = player.playbackRate = p.rate;
  player.play().catch(fail);
}
function speakDevice(text, done, slow) {
  if (!audio || !window.SpeechSynthesisUtterance)
    return tell("Could not play the sound. Check the internet and try again.");
  let id = speechId,
    u = new SpeechSynthesisUtterance(text),
    list = voices();
  u.lang = "en-CA";
  u.voice =
    list.find((v) => v.name === p.device) ||
    list.find((v) => /^en[-_]CA/i.test(v.lang)) ||
    list[0] ||
    null;
  u.rate = p.rate * (slow ? 0.6 : 1);
  u.volume = p.volume;
  u.onend = () => {
    if (id === speechId) done?.();
  };
  u.onerror = () => {
    if (id === speechId)
      tell("Could not play the sound. Check the internet and try again.");
  };
  audio.speak(u);
}
function pause() {
  paused = true;
  player.pause();
  audio?.pause();
  clearTimeout(autoTimer);
}
function resume() {
  paused = false;
  if (playing) player.play().catch(() => {});
  audio?.resume();
  if (
    mode === 1 &&
    !playing &&
    !audio?.speaking &&
    t.dict?.auto &&
    !t.dict.finished
  )
    playDict();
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
    if (
      t.completedOn &&
      t.completedOn !== day() &&
      t.quiz?.index === l.questions.length
    ) {
      t.para = 0;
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
  if (mode === 0) t.seconds += elapsed;
  save();
}, 500);
/* Each activity has its own address, so the browser's Back button works. */
const modeNow = () => slugs.indexOf(location.hash.slice(1));
addEventListener("popstate", () => {
  if (modeNow() !== mode) show(modeNow());
});
function show(i = -1) {
  if (i === 9 && mode !== 9 && !allowed()) i = -1;
  stop();
  tell("");
  const moved = mode !== i;
  mode = i;
  actions = [];
  choose();
  lastTime = Date.now();
  if (moved) openMore = false;
  if (modeNow() !== i)
    history.pushState(null, "", i < 0 ? location.pathname : "#" + slugs[i]);
  main.className = i < 0 ? "" : "kl-page kl-narrow";
  let body =
    i < 0
      ? home()
      : i === 9
        ? parent()
        : i === 8
          ? stats()
          : !l
            ? panel(
                "<h2>No lessons here yet</h2><p>Lessons are ready for Grade 1 and Grade 2 Science. Choose one in Parent settings.</p>" +
                  row(go(9, "Open parent settings", main1)),
              )
            : [reader, dictation, game, game, game, quiz, game, assessment][
                i
              ]();
  main.innerHTML =
    (i < 0
      ? ""
      : `<div class="kl-crumb">${button("‹ Today’s plan", () => show(), "")}<span>${p.name === "Explorer" ? "" : esc(p.name)}</span></div>`) +
    body;
  save();
  if (moved) window.scrollTo(0, 0);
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
  const plan = p.plan
      .filter((i) => i !== 6 || due().length || d.done.includes(i))
      .sort((a, b) => a - b),
    left = plan.filter((i) => !d.done.includes(i)),
    begun = l && (t.para > 0 || d.done.length || t.dict);
  const notes = {
    0: l && `${l.title} · about ${p.goal} minutes`,
    1: `${about[1]} · about ${p.minutes} minutes`,
    6: `${due().length} words to try again`,
  };
  const games = [2, 3, 4].filter((i) => !plan.includes(i));
  return `<section class="kl-hero"><h1>${esc(p.name === "Explorer" ? "Spelling and Knowledge Academy" : "Hello, " + p.name + "!")}</h1>
<p>${l ? (left.length ? `Today’s topic is “${l.title}”.` : "You finished today’s plan. Well done!") : "Choose a grade that has lessons to begin."}</p>
${l ? go(left[0] ?? 2, left.length ? begun ? "Carry on" : "Start today’s plan" : "Play the Spelling Bee", main1) : go(9, "Choose a grade", main1)}
${streak() || mastered() || passed() ? `<div class="kl-stats"><span><b>${streak()}</b>days in a row</span><span><b>${mastered()}</b>words mastered</span><span><b>${passed()}</b>of ${lessons.length} topics passed</span></div>` : ""}${window.VILLAGE?.english || ""}</section>
<div class="kl-page">${
    l
      ? part(
          "Today’s plan",
          `<ul class="kl-cards">${plan.map((i, n) => card(i, n + 1, names[i], notes[i] || about[i], d.done.includes(i))).join("")}</ul>`,
          "Do these in order. A tick shows what you have finished.",
        ) +
        part(
          "Word games",
          `<ul class="kl-cards">${games.map((i) => card(i, { 2: "abc", 3: "?", 4: "↔" }[i], names[i], about[i])).join("")}${plan.includes(6) || !due().length ? "" : card(6, due().length, names[6], about[6])}</ul>`,
          `Play with the words from “${l.title}”.`,
        )
      : ""
  }
${more(
  "For grown-ups",
  row(
    db.profiles.length > 1
      ? select(
          "Who is learning?",
          db.profiles.map((c, i) => [i, c.name]),
          db.active,
          (v) => {
            db.active = +v;
            show();
          },
        )
      : "",
    go(8, "See progress"),
    go(9),
    go(7, "Find the right grade"),
  ),
)}</div>`;
}
function definition(w) {
  let entry = l.words.find((a) => a[0] === w);
  $("#gloss").innerHTML =
    `<strong>${entry[0]}</strong>${entry[1]}. ${entry[2]}`;
  setListening("");
  speak(explain(entry));
}
function setListening(state) {
  listening = state;
  if ($("#listen"))
    $("#listen").textContent =
      state === "on" ? "Pause" : state === "off" ? "Keep reading" : "Read to me";
}
function read(i = 0) {
  let parts = sentences(l.text[t.para]);
  document
    .querySelectorAll("article span")
    .forEach((el, j) => el.classList.toggle("now", j === i));
  if (i >= parts.length) return setListening("");
  speak(parts[i], () => read(i + 1));
  if (parts[i + 1] && !p.device)
    fetch(recording(parts[i + 1])).catch(() => {}); // ready in time, so there is no gap
  setListening("on");
}
function reader() {
  let end = t.para === l.text.length - 1;
  let content = sentences(l.text[t.para])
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
  return (
    `<h1>${l.title}</h1><p class="kl-soft">Part ${t.para + 1} of ${l.text.length}</p>${progress(t.para + 1, l.text.length)}` +
    row(
      button(
        "Read to me",
        () => {
          if (listening === "on") {
            pause();
            setListening("off");
          } else if (listening === "off") {
            resume();
            setListening("on");
          } else read();
        },
        main1,
        false,
        "listen",
      ),
    ) +
    `<article style="font-size:${p.size}px">${content}</article><div class="kl-say" id="gloss" aria-live="polite">Tap an underlined word to find out what it means.</div>` +
    foot(
      t.para
        ? button(
            "Back",
            () => {
              t.para--;
              show(0);
              window.scrollTo(0, 0);
            },
            plain,
          )
        : "",
      button(
        end ? "Finish reading" : "Next part",
        () => {
          if (end) {
            if (!t.read || t.quiz?.index === l.questions.length) delete t.quiz;
            t.read = true;
            save();
            show(5);
          } else {
            t.para++;
            show(0);
            window.scrollTo(0, 0);
          }
        },
        main1,
      ),
    ) +
    more(
      "Text size and reading speed",
      row(
        setting("Text size", "size", [18, 21, 23, 26, 30, 36]),
        setting("Reading speed", "rate", [0.6, 0.8, 1, 1.2, 1.5]),
        button("Start again from part 1", () => {
          t.para = 0;
          show(0);
        }, plain),
        button(
          "Full screen",
          () =>
            document.fullscreenElement
              ? document.exitFullscreen()
              : main.requestFullscreen?.(),
          plain,
        ),
      ),
    )
  );
}
function playDict(slow = false) {
  let r = t.dict,
    s = l.dictation[r.index],
    a = tokens(s),
    full = r.pos < 0 || r.pos === a.length;
  speak(
    full ? s : sayToken(a[r.pos]),
    () => {
      if (r.pos === -1) {
        r.heard = true;
        save();
        if ($("#advance")) $("#advance").disabled = false;
      }
      if (r.pos === a.length) {
        r.finished = true;
        show(1);
      } else if (r.auto && !paused)
        autoTimer = setTimeout(() => move(1), p.delay * 1000);
    },
    slow && !full,
  );
}
function move(step) {
  let r = t.dict;
  r.finished = false;
  r.pos = Math.min(
    tokens(l.dictation[r.index]).length,
    Math.max(-1, r.pos + step),
  );
  show(1);
  playDict();
}
function dictation() {
  let r = (t.dict ??= {
    index: 0,
    pos: -1,
    auto: false,
    marks: [],
    finished: false,
  });
  if (r.review) return review();
  let s = l.dictation[r.index],
    a = tokens(s),
    word = r.pos >= 0 && r.pos < a.length,
    last = r.index === l.dictation.length - 1;
  const again = () => {
    r.pos = -1;
    r.heard = false;
    r.finished = false;
    show(1);
    playDict();
  };
  const toReview = () => {
    r.review = true;
    r.count = r.index + Number(r.finished);
    show(1);
  };
  const [title, note] = r.finished
    ? ["Look at your sentence", "Does it have a capital letter and a full stop?"]
    : r.pos < 0
      ? ["Listen to the whole sentence", "Don’t write yet. Just listen."]
      : word
        ? [`Write word ${r.pos + 1} of ${a.length}`, "Write it in your notebook, then tap Next word."]
        : ["Listen one more time", "Check that you wrote every word."];
  return (
    `<h1>Write in your notebook</h1><p class="kl-soft" id="goal">Sentence ${r.index + 1} of ${l.dictation.length}</p>${progress(r.index + (r.finished ? 1 : 0), l.dictation.length)}` +
    panel(
      `<h2>${title}</h2><p>${note}</p><div class="dots" aria-hidden="true">${a.map((_, i) => `<i class="${i < r.pos ? "past" : i === r.pos ? "at" : ""}"></i>`).join("")}</div>` +
        row(
          r.pos < 0
            ? button(r.heard ? "Hear it again" : "Play the sentence", again, r.heard ? plain : main1)
            : word
              ? button("Hear the word", () => playDict(), plain) +
                button("Say it slowly", () => playDict(true), plain)
              : button("Hear the sentence", () => speak(s), plain),
          word || (r.pos < 0 && !r.finished)
            ? button(
                r.pos < 0 ? "Start writing" : "Next word",
                () => move(1),
                main1,
                r.pos < 0 && !r.heard,
                "advance",
              )
            : "",
        ),
      "kl-center",
    ) +
    foot(
      r.pos > 0 && word ? button("Back a word", () => move(-1), plain) : "",
      r.index || r.finished
        ? button("Finish and check my work", toReview, r.finished && last ? main1 : plain)
        : "",
      r.finished && !last
        ? button(
            "Next sentence",
            () => {
              r.index++;
              again();
            },
            main1,
          )
        : "",
    ) +
    more(
      "Move on by itself",
      `<p class="kl-soft">The next word can play after a pause, with no tapping.</p>` +
        row(
          button(
            r.auto ? "Turn off" : "Turn on",
            () => {
              r.auto = !r.auto;
              show(1);
              if (r.auto) playDict();
            },
            plain,
          ),
          setting("Seconds between words", "delay", [1, 2, 3, 5, 8, 10]),
          r.auto ? button("Pause", pause, plain) + button("Carry on", resume, plain) : "",
        ),
    )
  );
}
function review() {
  if (db.pin && p.lock)
    return panel(
      "<h1>Ask a grown-up to check</h1><p>They will need the parent PIN.</p>" +
        row(
          button(
            "Check the writing",
            () => {
              if (allowed()) renderReview();
            },
            main1,
          ),
        ),
    );
  return reviewBody();
}

function renderReview() {
  actions = [];
  main.innerHTML =
    `<div class="kl-crumb">${button("‹ Today’s plan", () => show(), "")}</div>` +
    reviewBody();
}
function reviewBody() {
  const r = t.dict,
    all = [],
    labels = ["not checked", "right", "try again"];
  let body = l.dictation
    .slice(0, r.count)
    .map(
      (s) =>
        '<p class="marks">' +
        tokens(s)
          .map((w) => {
            if (!/[a-z]/i.test(w)) return `<span>${w}</span>`;
            let i = all.push(w.toLowerCase()) - 1,
              m = r.marks[i] || 0;
            return button(
              `${w}<span class="sr"> · ${labels[m]}</span>`,
              () => {
                r.marks[i] = (m + 1) % 3;
                save();
                renderReview();
              },
              ["", "right", "wrong"][m],
            );
          })
          .join("") +
        "</p>",
    )
    .join("");
  let n = all.length,
    right = r.marks.filter((x) => x === 1).length,
    bad = all.filter((w, i) => r.marks[i] === 2);
  return (
    "<h1>Check your writing</h1><p>Look at your notebook. Tap a word once if it is right, and twice if it needs practice.</p>" +
    panel(
      body +
        row(
          button(
            "All of it is right",
            () => {
              r.marks = all.map(() => 1);
              save();
              renderReview();
            },
            plain,
          ),
        ),
    ) +
    `<div class="kl-say" role="status">${right} right, ${bad.length} to practise, ${n - right - bad.length} not checked.</div>` +
    foot(
      button(
        "Save",
        () => {
          all.forEach((w, i) => {
            if (r.marks[i]) record(p.bank, w, r.marks[i] === 1, 1, l);
          });
          delete t.dict;
          finish(1, right, n);
          show();
        },
        main1,
        !right && !bad.length,
      ),
    )
  );
}
function quiz() {
  let q = (t.quiz ??= { index: 0, score: 0 });
  const total = l.questions.length;
  if (q.index === total) {
    let pass = q.score * 100 >= total * p.threshold;
    const [title, note] = !t.read
      ? ["Read the story first", "Finish the reading, then this check will count."]
      : pass
        ? ["You passed!", `You got ${q.score} of ${total} right.`]
        : ["Good try", `You got ${q.score} of ${total} right. Read it again and have another go.`];
    const retry = () => {
      delete t.quiz;
      show(5);
    };
    const next = p.plan.find((i) => !d.done.includes(i) && i !== 0 && i !== 5);
    return (
      panel(
        `<h1>${title}</h1><p>${note}</p>` +
          row(
            t.read && pass
              ? go(next ?? 2, "Next: " + names[next ?? 2].toLowerCase(), main1)
              : go(0, "Read it again", main1),
            button("Try the questions again", retry, plain),
          ),
        "kl-center",
      ) +
      panel(
        `<h2>Talk about it together</h2><p>${l.reflect[0]}</p><details class="kl-more"><summary>One possible answer</summary><p>${l.reflect[1]}</p></details>`,
        "tint",
      )
    );
  }
  let [prompt, answer, b, c, why] = l.questions[q.index];
  const id = l.id + q.index,
    choices = (order[id] ??= shuffle([answer, b, c]));
  return (
    `<p class="kl-soft">Question ${q.index + 1} of ${total}</p>${progress(q.index, total)}<h1 class="ask">${prompt}</h1>
<div class="kl-opts one">${choices
      .map((x) =>
        button(
          x,
          () => {
            q.reply = x;
            if (x === answer) q.score++;
            show(5);
          },
          "kl-opt" +
            (q.reply ? (x === answer ? " right" : x === q.reply ? " wrong" : "") : ""),
          !!q.reply,
        ),
      )
      .join("")}</div>` +
    (q.reply
      ? `<div class="kl-say ${q.reply === answer ? "ok" : "no"}" role="status"><strong>${q.reply === answer ? "That’s right!" : "Not quite."}</strong>${why}</div>`
      : "") +
    foot(
      go(0, "Look back at the story"),
      q.reply
        ? button(
            "Continue",
            () => {
              delete order[id];
              q.index++;
              delete q.reply;
              if (q.index === total) {
                finish(5, q.score, q.index);
                if (t.read && q.score * 100 >= q.index * p.threshold) {
                  t.passed = true;
                  t.completedOn = day();
                  finish(0, q.score, q.index);
                  if (t.seconds >= 60)
                    p.wpm = Math.round(
                      (l.text.join(" ").split(/\s+/).length * 60) / t.seconds,
                    );
                }
              }
              show(5);
            },
            main1,
          )
        : "",
    )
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
      "<h1>All caught up</h1><p>Words you miss will come back here on the day to try them again.</p>" +
        row(go(2, "Play the Spelling Bee", main1)),
      "kl-center",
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
  const title = `<h1>${names[mode]}</h1>`;
  const next = button(
    "Next word",
    () => {
      p.games[k] = { index: g.index + 1 };
      delete order[k];
      show(mode);
    },
    main1,
  );
  const hear = button(
    "Hear the word",
    () => speak(word),
    feedback || mode === 3 ? plain : main1,
  );
  const result = feedback
    ? `<div class="kl-say ${g.reply ? "ok" : "no"}" role="status"><strong>${g.reply ? "Well done!" : mode === 3 ? "Not quite." : `It is spelled “${word}”.`}</strong>${mode === 3 || !meaning ? "" : `${word} means: ${meaning}. `}${example || ""}</div>`
    : "";
  if (mode === 3) {
    const choices = (order[k] ??= shuffle(l.words.map((a) => a[1])));
    return (
      title +
      `<p>What does this word mean?</p>` +
      panel(`<div class="word">${word}</div>` + row(hear), "kl-center tint") +
      `<div class="kl-opts one">${choices
        .map((x) =>
          button(
            x,
            () => {
              g.said = x;
              submit(x);
            },
            "kl-opt" +
              (feedback
                ? x === meaning
                  ? " right"
                  : x === g.said
                    ? " wrong"
                    : ""
                : ""),
            feedback,
          ),
        )
        .join("")}</div>` +
      result +
      (feedback ? foot(next) : "")
    );
  }
  if (feedback) return title + result + foot(hear, next);
  let letters = "";
  if (mode === 4) {
    g.mix ??= scramble(word);
    const typed = [...(g.input || "").toLowerCase()];
    letters = `<div class="tiles">${[...g.mix]
      .map((c) => {
        const at = typed.indexOf(c);
        if (at >= 0) typed.splice(at, 1);
        return button(
          c,
          () => {
            g.input = $("#answer").value + c;
            show(mode);
          },
          "",
          at >= 0,
        );
      })
      .join("")}</div>`;
  }
  function draft() {
    g.input = $("#answer").value;
    save();
  }
  queueMicrotask(() => {
    let input = $("#answer");
    if (!input) return;
    input.oninput = draft;
    input.onkeydown = (e) => {
      if (e.key === "Enter") submit(input.value);
    };
  });
  return (
    title +
    `<p>${mode === 4 ? "Tap the letters in the right order." : mode === 6 ? "You missed this word before. Listen, then spell it." : "Listen to the word, then spell it."}</p>` +
    panel(
      row(hear, button("Say it slowly", () => speak(word, null, true), plain)) +
        letters +
        `<div class="spell"><input class="kl-in" aria-label="Your spelling" id="answer" placeholder="${mode === 4 ? "" : "Type it here"}" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="off" value="${esc(g.input || "")}">${
          mode === 4
            ? button(
                "Clear",
                () => {
                  g.input = "";
                  show(mode);
                },
                plain,
              )
            : ""
        }</div>`,
      "kl-center",
    ) +
    (g.hint ? `<div class="kl-say" role="status">${meaning}. ${example.replace(new RegExp(word, "gi"), "____")}</div>` : "") +
    foot(
      meaning && !g.hint
        ? button(
            "Give me a hint",
            () => {
              draft();
              g.hint = true;
              show(mode);
            },
            plain,
          )
        : "",
      button("Check", () => submit($("#answer").value), main1),
    )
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
      `<h1>Try Grade ${p.suggestion}</h1><p>${a.score} of 6 were right. This short check only looks at Grades 1 and 2, so use it as a hint, not a school grade.</p>` +
        row(
          go(9, "Set the grade", main1),
          button(
            "Do the check again",
            () => {
              delete p.check;
              show(7);
            },
            plain,
          ),
        ),
      "kl-center",
    );
  let [prompt, ...choices] = questions[a.index],
    answer = choices[0];
  return (
    `<p class="kl-soft">Question ${a.index + 1} of 6</p>${progress(a.index, 6)}<h1 class="ask">${prompt}</h1>` +
    `<div class="kl-opts one">${shuffle(choices)
      .map((x) =>
        button(
          x,
          () => {
            if (x === answer) a.score++;
            if (++a.index === 6) {
              p.suggestion = a.score * 100 >= 6 * p.threshold ? 2 : 1;
              finish(7, a.score, 6);
            }
            show(7);
          },
          "kl-opt",
        ),
      )
      .join("")}</div>`
  );
}
function stats() {
  let sum = (i) =>
    Object.values(p.days).reduce((s, x) => s + (x.time[i] || 0), 0);
  const mins = (s) => Math.round(s / 60) + " min";
  const tiles = [
    [passed() + " of " + lessons.length, "topics passed"],
    [mastered(), "words mastered"],
    [streak(), "days in a row"],
    [mins(sum(0)), "reading"],
    [mins(sum(1)), "writing"],
    ...(p.wpm ? [[p.wpm, "words read a minute"]] : []),
  ];
  const scores = [5, 1, 2, 3, 4, 6]
    .map((i) => {
      let rows = p.results.filter((r) => r.mode === i),
        total = rows.reduce((s, r) => s + r.total, 0);
      if (!total) return "";
      const pct = Math.round(
        (rows.reduce((s, r) => s + r.score, 0) * 100) / total,
      );
      return `<div class="score"><span>${names[i]}</span><b>${pct}%</b>${progress(pct, 100)}</div>`;
    })
    .join("");
  return (
    `<h1>${esc(p.name)}’s progress</h1><div class="facts">${tiles.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join("")}</div>` +
    part("Right answers", scores || '<p class="kl-soft">Scores appear here after the first activity.</p>') +
    part(
      "My words",
      bank().length
        ? `<ul class="words">${bank()
            .map(([w, r]) => `<li><b>${esc(w)}</b><span>${mastery(r)}</span></li>`)
            .join("")}</ul>`
        : '<p class="kl-soft">Words you practise are collected here.</p>',
      bank().length ? "A word is mastered after four good days." : "",
    ) +
    foot(due().length ? go(6, `Practise ${due().length} words`, main1) : "")
  );
}
function setting(label, key, values) {
  return select(label, opts(values), p[key], (v) => {
    p[key] = +v;
    openMore = true;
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
    "<h1>Parent settings</h1>" +
    panel(
      "<h2>Children</h2>" +
        row(
          select(
            "Who is learning?",
            db.profiles.map((c, i) => [i, c.name]),
            db.active,
            (v) => {
              db.active = +v;
              show(9);
            },
          ),
          button(
            "Add a child",
            () => {
              let n = prompt("Nickname")?.trim();
              if (n) {
                db.active = db.profiles.push(child(n.slice(0, 32))) - 1;
                show(9);
              }
            },
            plain,
          ),
          button(
            "Rename",
            () => {
              let n = prompt("Nickname", p.name)?.trim();
              if (n) {
                p.name = n.slice(0, 32);
                show(9);
              }
            },
            plain,
          ),
        ),
    ) +
    panel(
      `<h2>What to learn</h2><p>${l ? `Today’s topic is “${l.title}”.` : "No lessons for this choice yet. Grades 1 and 2 have lessons."}${p.suggestion ? ` The starter check suggests Grade ${p.suggestion}.` : ""}</p>` +
        row(
          select("Grade", opts(grades), p.grade, (v) => assign(+v, "All")),
          select(
            "Subject",
            opts(["All", "Science", "Mathematics"]),
            p.subject,
            (v) => assign(p.grade, v),
          ),
          select(
            "Topic",
            [["", "Next one in order"], ...list.map((x) => [x.id, x.title])],
            p.assigned,
            (v) => assign(p.grade, p.subject, v),
          ),
        ) +
        row(
          setting("Reading minutes", "goal", [5, 10, 15, 20, 30]),
          setting("Writing minutes", "minutes", [5, 10, 15, 20, 30]),
          setting("Pass mark %", "threshold", [60, 70, 80, 90, 100]),
        ),
    ) +
    panel(
      "<h2>Daily plan</h2><p>Tap to choose what is in today’s plan.</p>" +
        '<div class="kl-opts">' +
        names
          .slice(0, 7)
          .map((n, i) =>
            button(
              (p.plan.includes(i) ? "✓ " : "") + n,
              () => {
                if (p.plan.includes(i)) {
                  if (p.plan.length > 1) p.plan = p.plan.filter((x) => x !== i);
                } else p.plan.push(i);
                show(9);
              },
              "kl-opt" + (p.plan.includes(i) ? " on" : ""),
            ),
          )
          .join("") +
        "</div>",
    ) +
    panel(
      "<h2>Voice</h2>" +
        row(
          select(
            "Voice",
            [
              ["", "Natural voice (recorded)"],
              ...voices().map((v) => [v.name, "This device: " + v.name]),
            ],
            p.device || "",
            (v) => {
              p.device = v;
              show(9);
            },
          ),
          setting("Speed", "rate", [0.6, 0.8, 1, 1.2, 1.5]),
          setting("Volume", "volume", [0.25, 0.5, 0.75, 1]),
          button(
            "Test the voice",
            () => speak(voiceTest),
            plain,
          ),
        ),
    ) +
    panel(
      "<h2>PIN and backup</h2><p>Everything is saved in this browser only. A backup keeps it safe. The PIN is not in the backup, and it only keeps children out by accident.</p>" +
        row(
          button(
            db.pin ? "Change or remove PIN" : "Set a PIN",
            () => {
              let pin = prompt(
                "Enter 4 digits or leave blank to remove. This local guard is not secure.",
              );
              if (pin !== null && /^(\d{4})?$/.test(pin)) {
                db.pin = pin;
                show(9);
              }
            },
            plain,
          ),
          db.pin
            ? button(
                p.lock
                  ? "Let children check their own writing"
                  : "Ask for the PIN to check writing",
                () => {
                  p.lock = !p.lock;
                  show(9);
                },
                plain,
              )
            : "",
          button("Download a backup", backup, plain),
          button("Bring back a backup", () => $("#file").click(), plain),
          t
            ? button(
                "Start this topic again",
                () => {
                  if (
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
                },
                plain,
              )
            : "",
        ) +
        '<input hidden id="file" type="file" accept=".json">',
    )
  );
}
document.addEventListener("change", (e) => {
  if (e.target.id === "file") restore(e.target.files[0]);
});
audio?.addEventListener("voiceschanged", () => {
  if (mode === 9) show(9);
});
show(modeNow());
