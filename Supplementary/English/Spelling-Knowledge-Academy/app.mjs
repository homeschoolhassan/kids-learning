import { validateProfile } from "./backup.mjs";
import library from "./data/lessons.mjs";
import {
  isPassage,
  limits,
  makeLesson,
  suggestWords,
  tidy,
} from "./own.mjs";
import {
  day,
  record,
  mastery,
  scramble,
  correct,
  sentences,
  explain,
  voiceTest,
  splitWords,
  steps,
  marks,
  isCapital,
  capital,
  plainWord,
  countWords,
  timesRead,
  pickQuestions,
  pickSentences,
  pace,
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
  "Choose a passage",
  "Add your own passage",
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
  "library",
  "add",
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
  profiles: [child(window.KL?.child?.name || "Explorer")],
  active: 0,
  pin: "",
};
db.own ??= [];
/* Every lesson: the library, then the passages a parent added on this device. */
let lessons;
const gather = () => (lessons = [...library, ...db.own.map(makeLesson)]);
gather();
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
  new URL(
    (window.Voice?.speaker() === "man" ? "voice/man/" : "voice/") + clip(text, slow),
    import.meta.url,
  ).href;
/* Plays the recording. The device's own voice is used only if a parent chose it or the recording can't load. */
function speak(text, done, slow = false) {
  stop();
  if (p.device || l?.own) return speakDevice(text, done, slow);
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
    list = voices(),
    // Used for a parent's own passages, so take the most natural voice the device has.
    natural = list.filter((v) =>
      /natural|neural|premium|enhanced|siri/i.test(v.name),
    );
  u.lang = "en-CA";
  u.voice =
    list.find((v) => v.name === p.device) ||
    natural.find((v) => /^en[-_]CA/i.test(v.lang)) ||
    natural[0] ||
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
/* Says each text in turn. */
function speakAll([first, ...rest], done, slow) {
  speak(first, rest.length ? () => speakAll(rest, done, slow) : done, slow);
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
const isNew = (x) => !timesRead(p.topics[x.id]);
const topicOf = (id) =>
  (p.topics[id] ??= { para: 0, read: false, passed: false, seconds: 0 });
const minutesFor = (x) => Math.max(1, Math.round(countWords(x) / pace(p)));
/* What this child can read now: the chosen grade and subject, and a parent's own passages. */
const shelf = () =>
  lessons.filter(
    (x) =>
      x.own ||
      (x.grade === p.grade && (p.subject === "All" || x.subject === p.subject)),
  );
/* The next new passage: one already begun, then a parent's own, then the library in order. */
function nextNew(skip = "") {
  const pool = shelf().filter((x) => isNew(x) && x.id !== skip);
  return (
    pool.find((x) => p.topics[x.id]?.para || p.topics[x.id]?.read) ||
    pool.find((x) => x.own) ||
    pool[0]
  );
}
const oldest = () =>
  shelf().sort((a, b) =>
    (p.topics[a.id].completedOn || "") < (p.topics[b.id].completedOn || "")
      ? -1
      : 1,
  )[0];
const startedWriting = (x) => {
  const r = p.topics[x.id]?.dict;
  return r && (r.index > 0 || r.heard || r.review);
};
const readingTime = () => (d.time[0] || 0) + (d.time[5] || 0);
/* `d.lesson` is the topic for the day. `d.extra` is a further passage, read when there is time left. */
function choose() {
  p = db.profiles[db.active];
  d = p.days[day()] ??= { done: [], time: {}, lesson: "" };
  const pool = shelf(),
    find = (id) => pool.find((x) => x.id === id);
  l = find(p.assigned) || find(d.lesson) || nextNew() || (pool.length ? oldest() : null);
  d.lesson = l?.id || "";
  if (d.read && (readingTime() >= p.goal * 60 || !nextNew()) && !d.done.includes(0))
    d.done.push(0);
  if (mode === 0 || mode === 5) l = find(d.extra) || l;
  // Writing that was left unfinished on another day comes first.
  else if (mode === 1 && l && !d.chosen && !startedWriting(l))
    l = pool.find(startedWriting) || l;
  t = l ? topicOf(l.id) : null;
  if ((mode === 0 || mode === 5) && t?.completedOn && t.completedOn !== day())
    readAgain(t);
}
/* What "Read" opens: the passage in hand or, once that is finished today, the next new one. */
function toRead() {
  const now = shelf().find((x) => x.id === d.extra) || lessons.find((x) => x.id === d.lesson);
  return (p.topics[now.id]?.completedOn === day() && nextNew()) || now;
}
function readAgain(t) {
  t.para = 0;
  t.read = false;
  t.seconds = 0;
  t.times = timesRead(t);
  t.again = true;
  delete t.quiz;
  delete t.completedOn;
}
/* A child or parent picked this passage: it becomes the topic for reading, writing and games. */
function pickTopic(id) {
  if (p.topics[id]?.completedOn) readAgain(p.topics[id]);
  d.lesson = id;
  d.chosen = true;
  p.assigned = "";
  delete d.extra;
}
function finish(i, score, total, more) {
  // Reading is done for the day when its minutes are used, which choose() decides.
  if (i && !d.done.includes(i)) d.done.push(i);
  p.results.push({ day: day(), lesson: l.id, mode: i, score, total, ...more });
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
  if ((i === 9 || i === 11) && mode !== 9 && mode !== 11 && !allowed()) i = -1;
  stop();
  tell("");
  const moved = mode !== i,
    from = mode;
  mode = i;
  actions = [];
  choose();
  lastTime = Date.now();
  if (moved) openMore = false;
  if (i === 0 && from === -1 && l && toRead() !== l) {
    d.extra = toRead().id;
    choose();
  }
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
          : i === 11
            ? addPassage()
            : !l
              ? panel(
                "<h2>No passages here yet</h2><p>Passages are ready for Grade 1 and Grade 2. Choose one of those grades in Parent settings, or add your own passage.</p>" +
                  row(go(9, "Open parent settings", main1), go(11)),
              )
              : i === 10
                ? chooser()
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
const passed = () => lessons.filter((x) => !isNew(x)).length;
const often = (n) => (n === 1 ? "once" : n === 2 ? "twice" : n + " times");
const about0 = (x) => `about ${minutesFor(x)} ${minutesFor(x) === 1 ? "minute" : "minutes"}`;
const mastered = () => bank().filter(([, w]) => w.level >= 4).length;
function home() {
  // Words missed or learned on an earlier day come back by themselves.
  const back = due().some(([, w]) => w.last < day()) || d.done.includes(6);
  const plan = [...new Set([...p.plan, ...(back ? [6] : [])])]
      .filter((i) => i !== 6 || due().length || d.done.includes(i))
      .sort((a, b) => a - b),
    left = plan.filter((i) => !d.done.includes(i)),
    begun = l && (t.para > 0 || d.done.length || t.dict || d.read),
    fresh = shelf().filter(isNew).length,
    now = l && toRead(),
    spent = Math.floor(readingTime() / 60);
  const again = now && timesRead(p.topics[now.id]) && p.topics[now.id].completedOn !== day();
  const notes = {
    0: !l
      ? ""
      : d.done.includes(0)
        ? `${d.read || 1} ${(d.read || 1) === 1 ? "passage" : "passages"} read today`
        : `${esc(now.title)} · ${again ? "you have read this before · " : ""}${spent ? `${Math.min(spent, p.goal)} of ${p.goal} minutes done` : `${p.goal} minutes of reading`}`,
    1: `${about[1]} · about ${p.minutes} minutes`,
    6: `${due().length} ${due().length === 1 ? "word" : "words"} to try again`,
  };
  const games = [2, 3, 4].filter((i) => !plan.includes(i));
  return `<section class="kl-hero"><h1>${esc(p.name === "Explorer" ? "Spelling and Knowledge Academy" : "Hello, " + p.name + "!")}</h1>
<p>${l ? (left.length ? `Today’s topic is “${esc(l.title)}”.` : "You finished today’s plan. Well done!") : "Choose a grade that has lessons to begin."}</p>
${l ? go(left[0] ?? 2, left.length ? begun ? "Carry on" : "Start today’s plan" : "Play the Spelling Bee", main1) : go(9, "Choose a grade", main1)}
${streak() || mastered() || passed() ? `<div class="kl-stats"><span><b>${streak()}</b>days in a row</span><span><b>${mastered()}</b>words mastered</span><span><b>${passed()}</b>${passed() === 1 ? "passage" : "passages"} read</span></div>` : ""}${window.VILLAGE?.english || ""}</section>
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
          `Play with the words from “${esc(l.title)}”.`,
        )
      : ""
  }
${part(
  "Passages",
  `<ul class="kl-cards">${l ? card(10, fresh || "✓", names[10], fresh ? `${fresh} new to read` : "You have read them all. Read one again, or add one.") : ""}${card(11, "+", names[11], "For grown-ups. The app reads it aloud, then your child spells and writes it.")}</ul>`,
)}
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
  let entry = l.words.find((a) => a[0].toLowerCase() === w);
  $("#gloss").innerHTML =
    `<strong>${esc(entry[0])}</strong>${esc(explain(["", entry[1], entry[2]]))}`;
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
  if (parts[i + 1] && !p.device && !l.own)
    fetch(recording(parts[i + 1])).catch(() => {}); // ready in time, so there is no gap
  setListening("on");
}
function reader() {
  let end = t.para === l.text.length - 1;
  let content = sentences(l.text[t.para])
    .map(
      (s) =>
        "<span>" +
        splitWords(s)
          .map((w, i) =>
            i % 2 &&
            l.words.some((a) => a[0].toLowerCase() === w.toLowerCase())
              ? button(esc(w), () => definition(w.toLowerCase()), "term")
              : esc(w),
          )
          .join("") +
        "</span>",
    )
    .join(" ");
  const n = timesRead(t),
    done = t.completedOn === day();
  return (
    `<h1>${esc(l.title)}</h1><p class="kl-soft">${n && !done ? `<span class="tag">You have read this ${often(n)}</span> ` : n ? "" : '<span class="tag new">New</span> '}Part ${t.para + 1} of ${l.text.length} · ${about0(l)}</p>${progress(t.para + 1, l.text.length)}` +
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
    `<article style="font-size:${p.size}px">${content}</article><div class="kl-say" id="gloss" aria-live="polite">${l.words.length ? "Tap an underlined word to find out about it." : "Listen, then read it yourself."}</div>` +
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
            if (!t.read || quizDone()) delete t.quiz;
            t.read = true;
            if (!l.questions.length) passedReading(0, 0);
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
/* What is being written: whole sentences, or only the spelling words. */
const justWords = (r) => r.kind === "words";
const items = (r) =>
  justWords(r)
    ? l.words.map((w) => w[0])
    : (r.order || l.dictation.map((_, i) => i)).map((i) => l.dictation[i]);
/* Parents choose whether marks and capitals are shown (usual), said as well, or left for the child to work out. */
const markWay = () => p.marks || "show";
function playDict(slow = false) {
  let r = t.dict,
    s = items(r)[r.index],
    a = steps(s),
    full = r.pos < 0 || r.pos === a.length,
    text = [s];
  if (!full) {
    const { word, before, after } = a[r.pos],
      aloud = markWay() === "say",
      names = (run) => (aloud ? marks(run).map((m) => m[1]) : []);
    text = [
      ...names(before),
      ...(aloud && isCapital(word) ? [capital] : []),
      plainWord(word, r.pos === 0),
      ...names(after),
    ];
  }
  speakAll(
    text,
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
    steps(items(r)[r.index]).length,
    Math.max(-1, r.pos + step),
  );
  show(1);
  playDict();
}
/* The marks to write with this word, as pictures. They are never read out unless a parent asks for that. */
function markHint({ word, before, after }, first) {
  if (markWay() === "hide")
    return "<p>Does it need a capital letter? Does a mark come next?</p>";
  const chip = (sign, name) =>
    `<span class="mark"><b aria-hidden="true">${esc(sign)}</b>${name}</span>`;
  const list = [
    ...marks(before).map(([c, n]) => chip(c, n + " first")),
    ...(isCapital(word)
      ? [chip("Aa", first ? "Start with a capital letter" : "Capital letter")]
      : []),
    ...marks(after).map(([c, n]) => chip(c, n + " after it")),
  ];
  return list.length ? `<div class="mark-row">${list.join("")}</div>` : "";
}
const newWriting = (kind) => ({
  index: 0,
  pos: -1,
  auto: false,
  marks: [],
  finished: false,
  ...(kind === "words" ? { kind } : { order: pickSentences(l, t) }),
});
const kinds = () =>
  l.words.length && l.dictation.length
    ? `<div class="kl-seg" role="group" aria-label="What to write">${[
        ["sentences", "Whole sentences"],
        ["words", "Just the words"],
      ]
        .map(([k, name]) =>
          button(
            name,
            () => {
              p.write = k;
              t.dict = newWriting(k);
              show(1);
            },
            justWords(t.dict) === (k === "words") ? "on" : "",
          ),
        )
        .join("")}</div>`
    : "";
/* A spelling list: hear a word, write it, go on. */
function wordDictation(r, list) {
  const entry = l.words[r.index],
    last = r.index === list.length - 1;
  const next = () => {
    if (last) {
      r.finished = r.review = true;
      r.count = list.length;
      show(1);
    } else {
      r.index++;
      show(1);
      speak(list[r.index]);
    }
  };
  return (
    `<h1>Write in your notebook</h1>${r.index ? "" : kinds()}<p class="kl-soft" id="goal">Word ${r.index + 1} of ${list.length}</p>${progress(r.index, list.length)}` +
    panel(
      `<h2>Listen, then write the word</h2>${isCapital(entry[0]) ? markHint({ word: entry[0], before: "", after: "" }) : ""}` +
        row(
          button("Hear the word", () => speak(entry[0]), main1),
          button("Say it slowly", () => speak(entry[0], null, true), plain),
          button("Hear it in a sentence", () => speak(explain(entry)), plain),
        ),
      "kl-center",
    ) +
    foot(
      r.index
        ? button(
            "Back a word",
            () => {
              r.index--;
              show(1);
              speak(list[r.index]);
            },
            plain,
          )
        : "",
      button(last ? "Finish and check my work" : "Next word", next, main1),
    )
  );
}
function dictation() {
  let r = (t.dict ??= newWriting(
    (p.write === "words" && l.words.length) || !l.dictation.length
      ? "words"
      : "",
  ));
  if (r.review) return review();
  const list = items(r);
  if (justWords(r)) return wordDictation(r, list);
  let s = list[r.index],
    a = steps(s);
  r.pos = Math.min(r.pos, a.length); // marks used to be steps of their own
  let word = r.pos >= 0 && r.pos < a.length,
    last = r.index === list.length - 1;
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
    ? ["Look at your sentence", "Does it have its capital letters and its marks?"]
    : r.pos < 0
      ? ["Listen to the whole sentence", "Don’t write yet. Just listen."]
      : word
        ? [`Write word ${r.pos + 1} of ${a.length}`, "Write it in your notebook, then tap Next word."]
        : ["Listen one more time", "Check that you wrote every word."];
  return (
    `<h1>Write in your notebook</h1>${r.index || r.heard || r.pos >= 0 ? "" : kinds()}<p class="kl-soft" id="goal">Sentence ${r.index + 1} of ${list.length}</p>${progress(r.index + (r.finished ? 1 : 0), list.length)}` +
    panel(
      `<h2>${title}</h2><p>${note}</p>${word ? markHint(a[r.pos], r.pos === 0) : ""}<div class="dots" aria-hidden="true">${a.map((_, i) => `<i class="${i < r.pos ? "past" : i === r.pos ? "at" : ""}"></i>`).join("")}</div>` +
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
  let body = items(r)
    .slice(0, r.count)
    .map(
      (s) =>
        '<p class="marks">' +
        steps(s)
          .map(({ word, before, after }, j) => {
            const i = all.push(plainWord(word, j === 0).toLowerCase()) - 1,
              m = r.marks[i] || 0;
            return (
              esc(before) +
              button(
                `${esc(word)}<span class="sr"> · ${labels[m]}</span>`,
                () => {
                  r.marks[i] = (m + 1) % 3;
                  save();
                  renderReview();
                },
                ["", "right", "wrong"][m],
              ) +
              (after ? `<span class="after">${esc(after)}</span>` : "")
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
    `<div class="kl-say" role="status">${right} right, ${bad.length} to practise, ${n - right - bad.length} not checked.${right + bad.length === n ? ` That is ${Math.round((100 * right) / n)}% right.` : ""}</div>` +
    foot(
      button(
        "Save",
        () => {
          all.forEach((w, i) => {
            if (r.marks[i]) record(p.bank, w, r.marks[i] === 1, 1, l);
          });
          if (r.order)
            t.wrote = [
              ...(t.wrote || []).filter((i) => !r.order.slice(0, r.count).includes(i)),
              ...r.order.slice(0, r.count),
            ];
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
const quizDone = () => t.quiz && t.quiz.index >= (t.quiz.ask?.length ?? 5);
function passedReading(score, total) {
  const n = timesRead(t) + 1;
  t.passed = true;
  t.times = n;
  t.completedOn = day();
  d.read = (d.read || 0) + 1;
  if (p.assigned === l.id) p.assigned = "";
  // What a parent needs to judge a second reading: which time it was, and how long it took.
  finish(0, score, total, { times: n, seconds: t.seconds });
  const rate = (countWords(l) * 60) / Math.max(1, t.seconds);
  if (t.seconds >= 60 && rate <= 250) p.wpm = Math.round(rate);
}
/* After a passage: a new one while there is reading time left, otherwise the rest of the plan. */
function afterReading() {
  const fresh = nextNew(l.id),
    left = p.goal - Math.floor(readingTime() / 60);
  const next = p.plan.find((i) => !d.done.includes(i) && i !== 0 && i !== 5);
  const on = go(next ?? 2, "Next: " + names[next ?? 2].toLowerCase(), left > 0 && fresh ? plain : main1);
  if (left <= 0 || !fresh) return { note: "", buttons: on };
  return {
    note: `<p>You have ${left} ${left === 1 ? "minute" : "minutes"} of reading left today. The next passage is new: “${esc(fresh.title)}”.</p>`,
    buttons:
      button(
        "Read the next one",
        () => {
          d.extra = fresh.id;
          show(0);
          window.scrollTo(0, 0);
        },
        main1,
      ) + on,
  };
}
function quiz() {
  let q = (t.quiz ??= { index: 0, score: 0, ask: pickQuestions(l, t) });
  q.ask ??= [0, 1, 2, 3, 4]; // begun before the questions changed each time
  const total = q.ask.length;
  if (q.index === total) {
    let pass = q.score * 100 >= total * p.threshold;
    const [title, note] = !t.read
      ? ["Read the story first", "Finish the reading, then this check will count."]
      : pass
        ? total
          ? ["You passed!", `You got ${q.score} of ${total} right.${t.again && l.questions.length > 5 ? " These were not the same questions as last time." : ""}`]
          : ["You finished it!", "Now learn to spell its words and write them."]
        : ["Good try", `You got ${q.score} of ${total} right. Read it again and have another go.`];
    const retry = () => {
      delete t.quiz;
      show(5);
    };
    const after = t.read && pass && afterReading();
    return (
      panel(
        `<h1>${title}</h1><p>${note}</p>${after ? after.note : ""}` +
          row(
            after ? after.buttons : go(0, "Read it again", main1),
            total ? button("Try other questions", retry, plain) : "",
          ),
        "kl-center",
      ) +
      panel(
        `<h2>Talk about it together</h2><p>${l.reflect[0]}</p><details class="kl-more"><summary>One possible answer</summary><p>${l.reflect[1]}</p></details>`,
        "tint",
      )
    );
  }
  let [prompt, answer, b, c, why] = l.questions[q.ask[q.index]];
  const id = l.id + q.ask[q.index],
    choices = (order[id] ??= shuffle([answer, b, c]));
  return (
    `<p class="kl-soft">Question ${q.index + 1} of ${total}</p>${progress(q.index, total)}<h1 class="ask">${esc(prompt)}</h1>
<div class="kl-opts one">${choices
      .map((x) =>
        button(
          esc(x),
          () => {
            q.reply = x;
            if (x === answer) q.score++;
            const i = q.ask[q.index];
            t.asked = [
              ...(t.asked || (timesRead(t) ? [0, 1, 2, 3, 4] : [])).filter((n) => n !== i),
              i,
            ];
            show(5);
          },
          "kl-opt" +
            (q.reply ? (x === answer ? " right" : x === q.reply ? " wrong" : "") : ""),
          !!q.reply,
        ),
      )
      .join("")}</div>` +
    (q.reply
      ? `<div class="kl-say ${q.reply === answer ? "ok" : "no"}" role="status"><strong>${q.reply === answer ? "That’s right!" : "Not quite."}</strong>${esc(why)}</div>`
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
                if (
                  t.read &&
                  t.completedOn !== day() &&
                  q.score * 100 >= q.index * p.threshold
                )
                  passedReading(q.score, q.index);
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
/* Meanings to choose from. A short list from a parent's passage is filled up from the library. */
function meanings(entry) {
  const list = l.words.map((a) => a[1]).filter(Boolean);
  for (const w of library.flatMap((x) => x.words))
    if (list.length < 3 && w[0] !== entry[0] && !list.includes(w[1])) list.push(w[1]);
  return list;
}
function game() {
  let pool = l.words.slice().sort((a, b) => a[0].length - b[0].length);
  if (mode === 6)
    pool = due().map(
      ([w]) => lessons.flatMap((x) => x.words).find((x) => x[0].toLowerCase() === w) || [w],
    );
  const known = (e) => p.bank[e[0].toLowerCase()];
  if (mode === 4) pool = [...pool.filter((e) => known(e)?.wrong), ...pool];
  if (mode === 3) pool = pool.filter((e) => e[1]);
  let k = l.id + mode,
    g = (p.games[k] ??= { index: 0 });
  if (!pool.length && !g.entry && mode !== 6)
    return panel(
      `<h1>Nothing to play yet</h1><p>${mode === 3 ? "This passage has no word meanings." : "This passage has no spelling words."} A grown-up can add them.</p>` +
        row(mode === 3 && l.words.length ? go(2, names[2], main1) : go(11, names[11], main1)),
      "kl-center",
    );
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
    // One word is not a practice: go on until five are tried or none is left.
    if (mode === 6) {
      d.tried = (d.tried || 0) + 1;
      if (d.tried < 5 && due().length) d.done = d.done.filter((i) => i !== 6);
    }
    show(mode);
  }
  const title = `<h1>${names[mode]}</h1>`;
  /* Learn a word before being tested on it: look, listen, then cover it. */
  if (mode === 2 && !known(entry) && !g.ready && !feedback)
    return (
      title +
      "<p>A new word. Look at each letter and say the word out loud.</p>" +
      panel(
        `<div class="word">${esc(word)}</div>` +
          (meaning || example
            ? `<p>${esc(explain(["", meaning, example]))}</p>`
            : "") +
          row(
            button("Hear the word", () => speak(word), plain),
            button("Say it slowly", () => speak(word, null, true), plain),
            button(
              "Cover it and spell",
              () => {
                g.ready = true;
                show(mode);
                speak(word);
              },
              main1,
            ),
          ),
        "kl-center tint",
      )
    );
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
    ? `<div class="kl-say ${g.reply ? "ok" : "no"}" role="status"><strong>${g.reply ? "Well done!" : mode === 3 ? "Not quite." : `It is spelled “${esc(word)}”.`}</strong>${mode === 3 || !meaning ? "" : `${esc(word)} means: ${esc(meaning)}. `}${esc(example || "")}</div>`
    : "";
  if (mode === 3) {
    const choices = (order[k] ??= shuffle(meanings(entry)));
    return (
      title +
      `<p>What does this word mean?</p>` +
      panel(`<div class="word">${esc(word)}</div>` + row(hear), "kl-center tint") +
      `<div class="kl-opts one">${choices
        .map((x) =>
          button(
            esc(x),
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
        const at = typed.indexOf(c.toLowerCase());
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
    (g.hint ? `<div class="kl-say" role="status">${esc(
          [
            meaning && meaning + ".",
            splitWords(example)
              .map((x) => (x.toLowerCase() === word.toLowerCase() ? "____" : x))
              .join(""),
            n > 1 && `It has ${n} beats.`,
          ]
            .filter(Boolean)
            .join(" "),
        )}</div>` : "") +
    foot(
      (meaning || example) && !g.hint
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
/* The last readings, newest first, with a note when one was too quick to be careful. */
function log() {
  const rows = p.results.filter((r) => r.mode === 0).slice(-12).reverse();
  if (!rows.length) return "";
  return `<ul class="log">${rows
    .map((r) => {
      const x = lessons.find((y) => y.id === r.lesson),
        quick = x && r.seconds !== undefined && r.seconds < (countWords(x) * 60) / 250;
      return `<li><span><b>${esc(x?.title || "A passage you deleted")}</b><small>${esc(r.day)}${r.times ? ` · ${r.times === 1 ? "first time" : `read ${often(r.times)}`}` : ""}${r.seconds !== undefined ? ` · ${r.seconds < 60 ? "under 1 minute" : Math.round(r.seconds / 60) + " min"}` : ""}${quick ? " · very quick, so talk about it together" : ""}</small></span>${r.total ? `<b>${r.score} of ${r.total}</b>` : ""}</li>`;
    })
    .join("")}</ul>`;
}
/* Every passage the child can read, new ones first. */
function chooser() {
  const list = (items, note) =>
    `<ul class="kl-cards">${items
      .map(
        (x, n) =>
          `<li>${button(
            `<span class="kl-num" aria-hidden="true">${isNew(x) ? (x.own ? "★" : n + 1) : "✓"}</span><span><strong>${esc(x.title)}</strong><small>${note(x)}</small></span>`,
            () => {
              pickTopic(x.id);
              show(0);
            },
            "kl-card" + (isNew(x) ? "" : " done"),
          )}</li>`,
      )
      .join("")}</ul>`;
  const fresh = shelf().filter(isNew).sort((a, b) => !!b.own - !!a.own),
    old = shelf().filter((x) => !isNew(x));
  return (
    "<h1>Choose a passage</h1>" +
    part(
      "New",
      fresh.length
        ? list(fresh, (x) => `${x.subject} · ${about0(x)}`)
        : `<p class="kl-soft">You have read every passage here. A grown-up can add one or choose another grade.</p>${row(go(11, names[11], main1), go(9, "Choose a grade"))}`,
    ) +
    (old.length
      ? part(
          "Read before",
          list(
            old,
            (x) =>
              `Read ${often(timesRead(p.topics[x.id]))}${p.topics[x.id].completedOn ? ", last on " + esc(p.topics[x.id].completedOn) : ""}`,
          ),
          "Reading one again helps you read smoothly. The questions will be different.",
        )
      : "")
  );
}
/* A parent's own passage: type it, choose the words, save. */
let draft = null;
function addPassage() {
  if (draft?.step === "words") return chooseWords();
  const x = (draft ??= { title: "", text: "", words: [] });
  const next = () => {
    x.title = tidy($("#own-title").value).replaceAll("\n", " ").slice(0, limits.title);
    x.text = tidy($("#own-text").value).slice(0, limits.text);
    const lines = sentences(x.text);
    if (countWords({ text: [x.text] }) < 3 || !lines.length || !/\p{L}/u.test(x.text))
      return tell("Type or paste a passage first. One sentence is enough.");
    x.title ||= lines[0].split(" ").slice(0, 6).join(" ").replace(/[.,!?;:]+$/, "");
    if (!x.words.length)
      x.words = suggestWords(x.text, (w) => p.bank[w]?.level >= 4).map((w) => [w, ""]);
    // A word that was edited out of the passage can't be a spelling word.
    const there = new Set(splitWords(x.text).map((w) => w.toLowerCase()));
    x.words = x.words.filter(([w]) => there.has(w.toLowerCase()));
    x.step = "words";
    show(11);
    window.scrollTo(0, 0);
  };
  queueMicrotask(() => {
    for (const id of ["title", "text"]) {
      const el = $("#own-" + id);
      if (el) el.oninput = () => (x[id] = el.value);
    }
  });
  return (
    `<h1>${x.id ? "Change this passage" : names[11]}</h1><p>Paste or type a story, a poem or sentences from school. The app reads it to your child, asks about it, teaches its spellings, and reads it out for writing.</p>` +
    panel(
      `<label class="kl-field">Title<input id="own-title" maxlength="${limits.title}" placeholder="You can leave this blank" value="${esc(x.title)}"></label>
<label class="kl-field">Passage<textarea id="own-text" rows="10" maxlength="${limits.text}" placeholder="Type or paste it here">${esc(x.text)}</textarea></label>` +
        row(
          button("Next: choose the spelling words", next, main1),
          x.id
            ? button(
                "Cancel",
                () => {
                  draft = null;
                  show(11);
                },
                plain,
              )
            : "",
        ),
    ) +
    `<p class="kl-soft note">Passages are saved in this browser only, and are included in your backup. They are read in this device’s own voice.</p>` +
    (db.own.length && !x.id
      ? part(
          "Your passages",
          `<ul class="log">${db.own
            .map(
              (o) =>
                `<li><span><b>${esc(o.title)}</b><small>${o.words.length} spelling ${o.words.length === 1 ? "word" : "words"} · ${timesRead(p.topics[o.id]) ? "read " + often(timesRead(p.topics[o.id])) : "not read yet"}</small></span>${row(
                  button("Read it today", () => useToday(o.id), plain),
                  button(
                    "Change",
                    () => {
                      draft = structuredClone(o);
                      show(11);
                      window.scrollTo(0, 0);
                    },
                    plain,
                  ),
                  ...siblings()
                    .filter((c) => !academyOf(c).own.some((x) => x.id === o.id))
                    .map((c) =>
                      button("Give to " + esc(c.name), () => giveTo(c, o), plain),
                    ),
                  button("Delete", () => removeOwn(o), plain),
                )}</li>`,
            )
            .join("")}</ul>`,
        )
      : "")
  );
}
/* Each child's account keeps its own copy, so a passage can be given to a brother or sister. */
const siblings = () =>
  (window.KL?.family?.()?.children || []).filter((c) => c.id !== KL.child?.id);
function academyOf(c) {
  const saved = JSON.parse(KL.storeOf(c).getItem(key) || "null") || {
    profiles: [child(c.name)],
    active: 0,
    pin: "",
  };
  saved.own ??= [];
  return saved;
}
function giveTo(c, { id, title, text, words }) {
  const theirs = academyOf(c);
  theirs.own.push({ id, title, text, words });
  // It is the next thing they read, even if they have opened another passage today.
  theirs.profiles[theirs.active].assigned = id;
  try {
    KL.storeOf(c).setItem(key, JSON.stringify(theirs));
  } catch {
    return tell("Storage full or unavailable. Nothing was copied.");
  }
  show(11);
  tell(`${c.name} now has “${title}” too.`);
}
function useToday(id) {
  pickTopic(id);
  show();
}
/* Work begun on the old wording no longer fits, but how often it was read is kept. */
function forget(id, all) {
  for (const c of db.profiles) {
    const old = c.topics[id];
    delete c.topics[id];
    if (old && !all && timesRead(old))
      c.topics[id] = { para: 0, read: false, passed: true, seconds: 0, times: timesRead(old), again: true, asked: [] };
    for (const k of Object.keys(c.games)) if (k.startsWith(id)) delete c.games[k];
    if (all && c.assigned === id) c.assigned = "";
  }
}
function removeOwn(o) {
  if (!confirm(`Delete “${o.title}”? This cannot be undone.`)) return;
  db.own = db.own.filter((x) => x !== o);
  forget(o.id, true);
  gather();
  show(11);
}
function chooseWords() {
  const x = draft,
    at = (w) => x.words.findIndex((a) => a[0].toLowerCase() === w.toLowerCase());
  const body = sentences(x.text)
    .map((s) =>
      splitWords(s)
        .map((w, i, all) => {
          if (!(i % 2) || !/\p{L}/u.test(w)) return esc(w);
          const on = at(w) >= 0,
            first = i === 1 && !/\S/.test(all[0]);
          return `<span class="pick">${button(
            esc(w),
            () => {
              if (on) x.words.splice(at(w), 1);
              else if (x.words.length >= limits.words)
                return tell(`${limits.words} words is the most for one passage.`);
              else x.words.push([plainWord(w, first), ""]);
              show(11);
            },
            on ? "on" : "",
          )}</span>`;
        })
        .join(""),
    )
    .join(" ");
  queueMicrotask(() =>
    document.querySelectorAll("[data-meaning]").forEach((el) => {
      el.oninput = () =>
        (x.words[el.dataset.meaning][1] = el.value.trim().slice(0, limits.meaning));
    }),
  );
  return (
    `<h1>Choose the spelling words</h1><p>Tap a word to add it or take it out. Some are chosen for you already.</p>` +
    panel(`<div class="picks">${body}</div>`) +
    panel(
      `<h2>${x.words.length} spelling ${x.words.length === 1 ? "word" : "words"}</h2>` +
        (x.words.length
          ? `<p>You can add a short meaning for the word games. You can also leave these blank.</p><div class="mean">${x.words
              .map(
                ([w, m], i) =>
                  `<label class="kl-field">${esc(w)}<input data-meaning="${i}" maxlength="${limits.meaning}" placeholder="What it means" value="${esc(m)}"></label>`,
              )
              .join("")}</div>`
          : "<p>Your child can still listen, read and write the sentences.</p>"),
    ) +
    foot(
      button(
        "Back to the passage",
        () => {
          delete x.step;
          show(11);
        },
        plain,
      ),
      button(
        "Save and read it today",
        () => {
          const { title, text, words } = x,
            id = x.id || "own-" + Date.now().toString(36);
          const made = { id, title, text, words };
          if (x.id) {
            forget(id, false);
            db.own = db.own.map((o) => (o.id === id ? made : o));
          } else db.own.push(made);
          draft = null;
          gather();
          useToday(id);
          window.scrollTo(0, 0);
        },
        main1,
      ),
    )
  );
}
function stats() {
  let sum = (i) =>
    Object.values(p.days).reduce((s, x) => s + (x.time[i] || 0), 0);
  const mins = (s) => Math.round(s / 60) + " min";
  const tiles = [
    [passed(), passed() === 1 ? "passage read" : "passages read"],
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
    part(
      "Reading log",
      log() || '<p class="kl-soft">Each passage is listed here when it is finished.</p>',
      "A second reading gets different questions. If the score stays high, your child understands the passage and is not only repeating it.",
    ) +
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
  d.lesson = "";
  delete d.extra;
  delete d.chosen;
  p.assigned = id;
  if (id) d.chosen = true;
  choose();
  // Activities count for today's plan only if they were done on this topic.
  d.done = [
    ...new Set(
      p.results
        .filter((r) => r.mode && r.day === day() && r.lesson === l?.id)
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
      next.own ??= [];
      if (!Array.isArray(next.own) || !next.own.every(isPassage)) throw Error();
      const known = [...library, ...next.own.map(makeLesson)];
      for (let c of next.profiles) {
        validateProfile(c, known);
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
  const list = shelf();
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
      `<h2>What to learn</h2><p>${l ? `Today’s topic is “${esc(l.title)}”.` : "No passages for this choice yet. Grades 1 and 2 have them, or you can add your own."}${p.suggestion ? ` The starter check suggests Grade ${p.suggestion}.` : ""}</p>` +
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
        ) +
        row(go(11)),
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
      "<h2>Writing in the notebook</h2><p>Capital letters and marks, such as a full stop, can be shown on screen, said out loud as well, or left for your child to work out.</p>" +
        row(
          select(
            "Capitals and marks",
            [
              ["show", "Show them, don’t say them"],
              ["say", "Show them and say them"],
              ["hide", "Hide them, as a challenge"],
            ],
            markWay(),
            (v) => {
              p.marks = v;
              show(9);
            },
          ),
        ),
    ) +
    panel(
      "<h2>Voice</h2><p>The app’s own passages use a recorded voice. Your own passages use this device’s voice.</p>" +
        row(
          select(
            "Voice",
            [
              ["", "Voice 1 (woman)"],
              ["man", "Voice 2 (man)"],
              ...voices().map((v) => [v.name, "This device: " + v.name]),
            ],
            p.device || (window.Voice?.speaker() === "man" ? "man" : ""),
            (v) => {
              const recorded = !v || v === "man";
              if (recorded) window.Voice?.choose(v || "woman"); // the same choice as in the menu
              p.device = recorded ? "" : v;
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
                      asked: t.asked,
                      wrote: t.wrote,
                      times: timesRead(t),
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
