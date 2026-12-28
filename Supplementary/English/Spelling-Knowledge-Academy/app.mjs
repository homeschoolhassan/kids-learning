import { validateProfile } from "./backup.mjs";
import first from "./data/lessons.mjs";
import { listTopics, loadTopic } from "./topics.mjs";
import { answer, isReady, levelWords, newLadder, nextWord, topLevel } from "./ladder.mjs";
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
  ideas,
  pickParagraph,
  written,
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
  "Word ladder",
  "Spelling bee contest",
  "Topics I have written",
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
  "ladder",
  "contest",
  "written",
];
const about = [
  "Listen or read by yourself",
  "Learn something new, write it, and check it",
  "Hear a word and spell it",
  "Choose what a word means",
  "Put the letters in order",
  "Five questions about the reading",
  "Words to try again",
  "Six questions to find the right grade",
];
about[12] = "New words at just the right level for you";
about[14] = "See each topic, the day, and the sentences";
about[13] = "Harder and harder words, until three are missed";
/* What parents can choose from. The value is saved, so it stays as it is. */
const subjects = [
  ["All", "All subjects"],
  ["Language", "Language"],
  ["Mathematics", "Mathematics"],
  ["Science", "Science and Technology"],
  ["Social Studies", "Social Studies"],
  ["Health", "Health and Physical Education"],
  ["Arts", "The Arts"],
  ["French", "French"],
];
const subjectName = (v) => subjects.find(([x]) => x === v)?.[1] || v;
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
/* Every lesson: the library, then the passages a parent added on this device.
   Most of the library is only a title until it is opened (topics.mjs), so it can grow without slowing the start. */
const { topics, planned } = await listTopics();
const library = [...first, ...topics];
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
let playing = false,
  shared = false; // the shared player is reading
function stop() {
  speechId++;
  if (shared) window.Voice.stop();
  shared = false;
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
/* The lesson a word being practised again came from, if it is a topic. */
const source = () =>
  mode === 6 && lessons.find((x) => x.id === p.bank[p.games[(l?.id || "") + 6]?.entry?.[0].toLowerCase()]?.from);
const tongue = () => ((mode === 6 ? source() : mode < 6 && l)?.lang === "fr" ? "fr-CA" : "en-CA");
/* True for words and passages that have no recording in this folder. */
const notAcademys = () =>
  mode >= 12 ||
  (mode === 6
    ? !!p.bank[p.games[(l?.id || "") + 6]?.entry?.[0].toLowerCase()]?.from
    : mode >= 0 && mode < 6 && !!l?.pack);
/* Tells the shared player which topic is open, so it can fetch that topic's recordings. */
function openTopic() {
  const topic = mode === 6 ? source() : mode >= 0 && mode < 6 && l;
  window.Voice?.topic(topic?.pack ? topic.id : null);
}
/* Plays the recording. The device's own voice is used only if a parent chose it or the recording can't load. */
function speak(text, done, slow = false) {
  stop();
  if (p.device || (l?.own && mode < 12)) return speakDevice(text, done, slow);
  const id = speechId;
  // Topics and ladder words: the shared player has a recording, or reads them with the device's voice.
  if (window.Voice && notAcademys()) {
    shared = true;
    openTopic();
    return Voice.say(
      {
        text,
        lang: tongue(),
        onend: () => {
          if (id !== speechId) return;
          shared = false;
          done?.();
        },
      },
      { rate: p.rate * (slow ? 0.7 : 1), volume: p.volume },
    );
  }
  const fail = (e) => {
    if (id !== speechId || !playing || e?.name === "AbortError") return;
    playing = false;
    // Words that are not in this folder are with the site's other recordings.
    if (window.Voice && !/\s/.test(text.trim())) {
      shared = true;
      Voice.topic(null);
      return Voice.say(
        { text, lang: tongue(), onend: () => { if (id === speechId) { shared = false; done?.(); } } },
        { rate: p.rate * (slow ? 0.7 : 1), volume: p.volume },
      );
    }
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
  u.lang = tongue();
  if (u.lang.startsWith("fr"))
    u.voice = audio.getVoices().find((v) => /^fr/i.test(v.lang)) || null;
  else u.voice =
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
  if (shared) return Voice.pause();
  player.pause();
  audio?.pause();
  clearTimeout(autoTimer);
}
function resume() {
  paused = false;
  if (shared) return Voice.resume();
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
/* A topic is behind the child when it was read and checked, or when it was written or spelled and they went on. */
const isNew = (x) => !timesRead(p.topics[x.id]) && !p.topics[x.id]?.moved;
const worked = (x, modes = [1, 2, 3, 4, 5]) => p.results.some((r) => r.lesson === x.id && modes.includes(r.mode));
/* Topics written on an earlier day don't come back by themselves. "" means the child chose to do it again. */
function leaveWritten() {
  for (const { mode, lesson, day: on } of p.results) {
    const x = mode === 1 && on < day() && p.topics[lesson];
    if (!x || timesRead(x) || x.moved !== undefined || x.dict) continue;
    x.moved = on;
    if (p.assigned === lesson) p.assigned = "";
  }
}
/* The next topic, from the plan, the notebook or the Spelling Bee. `to` is the activity to go on with. */
function goOn(to = -1) {
  const next = nextNew(l.id);
  if (!next) return show(10);
  t.moved = day();
  delete t.dict;
  delete p.games[l.id + 2];
  if (p.assigned === l.id) p.assigned = "";
  d.moved = true;
  d.done = d.done.filter((i) => i > 5);
  pickTopic(next.id);
  show(to);
  window.scrollTo(0, 0);
}
const nextTopic = (to, cls = main1) => {
  const next = nextNew(l.id);
  return button(next ? `Next topic: ${esc(next.title)}` : "Choose another topic", () => goOn(to), cls);
};
const topicOf = (id) =>
  (p.topics[id] ??= { para: 0, read: false, passed: false, seconds: 0 });
const minutesFor = (x) => Math.max(1, Math.round((x.count ?? countWords(x)) / pace(p)));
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
  return r && (r.whole || r.review || r.kind) && (r.index > 0 || r.heard || r.review || r.learned);
};
const readingTime = () => (d.time[0] || 0) + (d.time[5] || 0);
/* `d.lesson` is the topic for the day. `d.extra` is a further passage, read when there is time left. */
function choose() {
  p = db.profiles[db.active];
  d = p.days[day()] ??= { done: [], time: {}, lesson: "" };
  if (!d.lesson) leaveWritten();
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
  if (p.topics[id]) p.topics[id].moved = "";
  d.lesson = id;
  d.chosen = true;
  p.assigned = "";
  delete d.extra;
}
function finish(i, score, total, more) {
  // Reading is done for the day when its minutes are used, which choose() decides.
  if (i && !d.done.includes(i)) d.done.push(i);
  p.results.push({ day: day(), lesson: i < 12 && l ? l.id : "", mode: i, score, total, ...more });
  save();
}
setInterval(() => {
  let now = Date.now(),
    elapsed = Math.min(2, Math.floor((now - lastTime) / 1000));
  if (!elapsed) return;
  lastTime = now;
  if (document.hidden || paused || mode < 0 || (mode > 7 && mode < 12) || mode === 14 || (!t && mode < 12)) return;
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
/* What has to be fetched before this page can be shown, or nothing. */
function needs(i) {
  if (i >= 0 && i <= 5 && l && !l.text) return loadTopic(l);
  if (i === 6 && due().length) {
    const from = lessons.find((x) => x.id === due()[0][1].from);
    if (from && !from.text) return loadTopic(from);
    const level = +/^level-(\d+)$/.exec(due()[0][1].from)?.[1];
    if (level && !isReady(level)) return levelWords(level);
  }
  if (i === 14 && looking) {
    const x = lessons.find((y) => y.id === looking);
    if (x && !x.text) return loadTopic(x);
  }
  if (i === 12 && !isReady(ladder().level)) return levelWords(ladder().level);
  if (i === 13 && p.contest && !isReady(p.contest.level)) return levelWords(p.contest.level);
}
const crumb = () =>
  `<div class="kl-crumb">${button("‹ Today’s plan", () => show(), "")}<span>${p.name === "Explorer" ? "" : esc(p.name)}</span></div>`;
/* Asks the site for this page again instead of using the device's saved copy. */
async function refresh() {
  const files = ["./", ...["app", "topics", "ladder", "logic", "own"].map((f) => f + ".mjs"), "data/topics/index.json"];
  await Promise.allSettled(files.map((f) => fetch(new URL(f, import.meta.url), { cache: "reload" })));
  location.reload();
}
function opening(i, wait) {
  main.className = "kl-page kl-narrow";
  main.innerHTML = crumb() + panel("<p role=\"status\">Opening…</p>", "kl-center");
  wait.then(
    () => mode === i && show(i),
    () => {
      if (mode !== i) return;
      actions = [];
      main.innerHTML = crumb() + panel(
        `<h1>This page could not open</h1><p>${navigator.onLine === false ? "This device is not on the internet. Connect it, then try again." : "Refresh the page to get the newest copy. Your work is saved."}</p>` +
          row(button("Refresh the page", refresh, main1), button("Try again", () => show(i), plain), button("Today’s plan", () => show(), plain)),
        "kl-center",
      );
    },
  );
  if (modeNow() !== i) history.pushState(null, "", "#" + slugs[i]);
}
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
  if (moved && i === 14) looking = "";
  // Opened from another page, the passages start at the list of subjects.
  if (moved && i === 10 && !opened) only = "";
  opened = false;
  // Coming back to the ladder starts a new word, not the last answer.
  if (moved && i === 12 && ladder().reply !== undefined) dropWord();
  if (i === 0 && from === -1 && l && toRead() !== l) {
    d.extra = toRead().id;
    choose();
  }
  openTopic();
  const wait = needs(i);
  if (wait) return opening(i, wait);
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
            : i === 12
              ? climb()
              : i === 13
                ? contest()
              : i === 14
                ? writtenPage()
            : i === 10 && topicsBySubject().length
              ? chooser()
            : !l
              ? panel(
                "<h2>No passages here yet</h2><p>Passages for this choice are still being written. Choose another grade or subject in Parent settings, or add your own passage. The word ladder works for every grade.</p>" +
                  row(go(9, "Open parent settings", main1), go(11), go(12)),
              )
            : [reader, dictation, game, game, game, quiz, game, assessment][
                i
              ]();
  main.innerHTML =
    (i < 0
      ? ""
      : crumb()) +
    body;
  save();
  if (moved) window.scrollTo(0, 0);
}
function streak() {
  let n = 0,
    busy = (x) => x?.done.length || x?.moved,
    start = busy(p.days[day()]) ? 0 : 1;
  while (busy(p.days[day(-start - n)])) n++;
  return n;
}
const bank = () => Object.entries(p.bank),
  due = () => bank().filter(([, w]) => w.due <= day());
const passed = () => lessons.filter((x) => timesRead(p.topics[x.id])).length;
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
  notes[12] = `Level ${ladder().level.toLocaleString("en-CA")} · ${about[12].toLowerCase()}`;
  notes[13] = p.contest?.best ? `Your best: ${p.contest.best} ${p.contest.best === 1 ? "word" : "words"} right` : about[13];
  const games = [2, 3, 4].filter((i) => !plan.includes(i));
  const can = spelled();
  const grow = part(
    "Grow your words",
    `<ul class="kl-cards">${card(12, "↑", names[12], notes[12], d.done.includes(12))}${card(13, "★", names[13], notes[13])}</ul>`,
    can ? `You can spell ${can.toLocaleString("en-CA")} ${can === 1 ? "word" : "words"} so far.` : "Start with easy words and climb. The words get harder as you do.",
  );
  return `<section class="kl-hero"><h1>${esc(p.name === "Explorer" ? "Spelling and Knowledge Academy" : "Hello, " + p.name + "!")}</h1>
<p>${l ? (left.length ? `Today’s topic is “${esc(l.title)}”.` : "You finished today’s plan. Well done!") : "Choose a grade that has lessons to begin."}</p>
${l ? go(left[0] ?? 2, left.length ? begun ? "Carry on" : "Start today’s plan" : "Play the Spelling Bee", main1) + (worked(l) || !left.length ? " " + nextTopic(-1, plain) : "") : go(9, "Choose a grade", main1)}
${streak() || mastered() || passed() ? `<div class="kl-stats"><span><b>${streak()}</b>days in a row</span><span><b>${mastered()}</b>words mastered</span><span><b>${passed()}</b>${passed() === 1 ? "passage" : "passages"} read</span></div>` : ""}${window.VILLAGE?.english || ""}</section>
<div class="kl-page">${
    l
      ? part(
          "Today’s plan",
          `<ul class="kl-cards">${plan.map((i, n) => card(i, n + 1, names[i], notes[i] || about[i], d.done.includes(i))).join("")}</ul>`,
          "Do these in order. A tick shows what you have finished.",
        ) +
        grow +
        part(
          "Word games",
          `<ul class="kl-cards">${games.map((i) => card(i, { 2: "abc", 3: "?", 4: "↔" }[i], names[i], about[i])).join("")}${plan.includes(6) || !due().length ? "" : card(6, due().length, names[6], about[6])}</ul>`,
          `Play with the words from “${esc(l.title)}”.`,
        )
      : grow
  }
${part(
  "Passages",
  `<ul class="kl-cards">${l ? card(10, fresh || "✓", names[10], fresh ? `${fresh} new to read` : "You have read them all. Read one again, or add one.") : ""}${card(14, writtenTopics().length || "–", names[14], writtenTopics().length ? about[14] : "They are listed here when the writing is finished")}${card(11, "+", names[11], "For grown-ups. The app reads it aloud, then your child spells and writes it.")}</ul>`,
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
    go(8, "See progress and topics done"),
    go(14),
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
  speak(said(entry));
}
/* A French word's meaning is in English, so only the French is said. */
const said = (entry) => (l.lang ? [entry[0] + ".", entry[2]].join(" ") : explain(entry));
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
  if (parts[i + 1] && !p.device && !l.own && !l.pack)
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
/* What is being written: sentences, or the spelling words and then sentences. Both come to 90 to 100 words. */
const justWords = (r) => r.kind === "words";
const spellings = (r) => (justWords(r) ? l.words.map((w) => w[0]) : []);
const items = (r) => [
  ...spellings(r),
  ...(r.order || (justWords(r) ? [] : l.dictation.map((_, i) => i))).map((i) => l.dictation[i]),
];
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
  // The way on never waits for a sound, in case the device can't play it.
  r.finished = r.pos === steps(items(r)[r.index]).length;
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
  ...(kind === "words" ? { kind } : {}),
  order: pickParagraph(l, t, written(spellings({ kind }))),
  full: true,
  whole: true,
});
const kinds = () =>
  l.words.length && l.dictation.length
    ? `<div class="kl-seg" role="group" aria-label="What to write">${[
        ["sentences", "Whole sentences"],
        ["words", "Spelling words first"],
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
/* How much there is to write, said at the start. */
const amount = (r, list) => (r.index ? "" : ` · ${written(list)} words to write in all`);
/* The spelling words: hear a word, write it, go on. The sentences come after them. */
function wordDictation(r, list) {
  const entry = l.words[r.index],
    count = l.words.length,
    last = r.index === list.length - 1;
  const next = () => {
    if (last) {
      r.finished = r.review = true;
      r.count = list.length;
      show(1);
    } else if (r.index === count - 1) {
      r.index++;
      r.pos = -1;
      r.heard = r.finished = false;
      show(1);
      playDict();
    } else {
      r.index++;
      show(1);
      speak(list[r.index]);
    }
  };
  return (
    `<h1>Write in your notebook</h1><p class="kl-soft" id="goal">Word ${r.index + 1} of ${count}${amount(r, list)}</p>${progress(r.index, list.length)}` +
    panel(
      `<h2>Listen, then write the word</h2>${isCapital(entry[0]) ? markHint({ word: entry[0], before: "", after: "" }) : ""}` +
        row(
          button("Hear the word", () => speak(entry[0]), main1),
          button("Say it slowly", () => speak(entry[0], null, true), plain),
          button("Hear it in a sentence", () => speak(said(entry)), plain),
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
      button(last ? "Finish and check my work" : r.index === count - 1 ? "Now the sentences" : "Next word", next, main1),
    )
  );
}
/* One writing lesson: learn the idea, write it from dictation, check each sentence, write one line neatly,
   then answer questions about it. */
const paragraph = (r) => (r.order || []).map((i) => l.dictation[i]);
const bold = (text, words) =>
  words.reduce(
    (html, w) => html.replace(new RegExp(`(^|[^\\p{L}<&])(${esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![\\p{L}>;])`, "iu"), "$1<b>$2</b>"),
    esc(text),
  );
function learnFirst(r) {
  const lines = paragraph(r),
    inside = lines.join(" ").toLowerCase(),
    all = l.words.filter((w) => w[1]),
    words = [...all.filter((w) => inside.includes(w[0].toLowerCase())), ...all].filter((w, i, a) => a.indexOf(w) === i).slice(0, 5);
  const over = worked(l, [1]) ? panel(`<p>You have written this topic before. Write it again, or go on.</p>${row(nextTopic(1, plain))}`, "kl-center gone-on") : "";
  return (
    `<p class="kl-soft">Write in your notebook</p><h1>${esc(l.title)}</h1>${over}<ol class="way"><li class="at">Learn it</li><li>Write it</li><li>Write neatly</li><li>What did you learn?</li></ol>` +
    panel(
      `<h2>Learn this first</h2><p class="learn">${bold(lines.join(" "), words.map((w) => w[0]))}</p>` +
        row(button("Read it to me", () => speakAll(lines), plain)),
    ) +
    (words.length
      ? part(
          "Words to know",
          `<ul class="know">${words.map((w) => `<li>${button(`<strong>${esc(w[0])}</strong>`, () => speak(w[0]), plain)}<span>${esc(w[1])}</span></li>`).join("")}</ul>`,
        )
      : "") +
    `<p class="kl-soft" id="goal" style="margin-top:22px">Next you will hear this a little at a time and write it in your notebook. ${written(items(r))} words in all.</p>${kinds()}` +
    foot(
      go(0, "Read the whole passage"),
      button(
        "I am ready to write",
        () => {
          r.learned = true;
          show(1);
          window.scrollTo(0, 0);
          if (justWords(r)) speak(items(r)[r.index]);
          else playDict();
        },
        main1,
      ),
    )
  );
}
/* One thing to look after in the handwriting, a new one each day. */
const neat = [
  ["Sit on the line", "Every letter sits on the dark line."],
  ["Tall letters", "Tall letters like b, d, h, k and l reach the top line."],
  ["Small letters", "Small letters like a, e, n and o stop at the dotted line."],
  ["Letter tails", "The tails of g, j, p, q and y hang below the dark line."],
  ["Finger spaces", "Leave one finger space between words."],
];
const neatToday = () => neat[Math.floor(Date.parse(day()) / 864e5) % neat.length];
const ruled = (text) => `<p class="ruled"><span>${esc(text)}</span></p>`;
/* Where the marks of this sentence start in r.marks. */
const markStart = (r) => written(items(r).slice(0, r.index));
function checkSentence(r, s) {
  const from = markStart(r);
  return (
    ruled(s) +
    `<p>Look at each word in your notebook. Tap a word here if yours is different, then fix it.</p><p class="marks">${steps(s)
      .map(({ word }, i) =>
        button(
          `${esc(word)}<span class="sr"> · ${r.marks[from + i] === 2 ? "to fix" : "right"}</span>`,
          () => {
            r.marks[from + i] = r.marks[from + i] === 2 ? 0 : 2;
            show(1);
          },
          r.marks[from + i] === 2 ? "wrong" : "",
        ),
      )
      .join("")}</p>`
  );
}
const sentenceChecked = (r, s) => {
  const from = markStart(r);
  steps(s).forEach((_, i) => (r.marks[from + i] ||= 1));
};
/* The line for best handwriting: from the paragraph, long enough to be worth it and short enough to finish. */
const neatLine = (r) =>
  paragraph(r).filter((s) => steps(s).length > 3).sort((a, b) => Math.abs(steps(a).length - 7) - Math.abs(steps(b).length - 7))[0] || items(r)[0];
function neatCopy(r) {
  const [name, note] = neatToday();
  return (
    `<h1>Your best handwriting</h1><p>Copy this line slowly. Make every letter easy to read.</p>` +
    panel(ruled(neatLine(r)) + `<h2>Today: ${name}</h2><p>${note}</p>` + row(button("Hear the line", () => speak(neatLine(r)), plain))) +
    foot(
      button(
        "I wrote it neatly",
        () => {
          r.step = learnedQuestions(r).length ? "ask" : "";
          if (!r.step) r.review = true;
          show(1);
          window.scrollTo(0, 0);
        },
        main1,
      ),
    )
  );
}
/* Up to three questions that the paragraph answers. */
function learnedQuestions(r) {
  const inside = ideas(paragraph(r).join(" "));
  return l.questions
    .map(([prompt, answer], i) => {
      const own = [...ideas(answer)],
        about = [...ideas(prompt)],
        share = (list) => (list.length ? list.filter((w) => inside.has(w)).length / list.length : 0);
      return { i, fit: own.length ? share(own) + share(about) / 2 : 0, written: i < 5 };
    })
    .filter((q) => q.fit >= 1)
    .sort((a, b) => b.written - a.written || b.fit - a.fit || a.i - b.i)
    .slice(0, 3)
    .map((q) => q.i)
    .sort((a, b) => a - b);
}
function askLearned(r) {
  const list = learnedQuestions(r),
    at = (r.asked ??= 0),
    q = list[at] === undefined ? null : l.questions[list[at]];
  const toReview = () => {
    r.step = "";
    r.review = true;
    show(1);
    window.scrollTo(0, 0);
  };
  if (!q)
    return (
      panel(
        `<h1>${(r.knew || 0) === list.length ? "You learned it!" : "Good work!"}</h1><p>You got ${r.knew || 0} of ${list.length} right.</p><h2>Now say it in your own words</h2><p>Tell a grown-up two things you learned from “${esc(l.title)}”.</p><details class="kl-more"><summary>Look at it again</summary><p class="learn">${esc(paragraph(r).join(" "))}</p></details>`,
        "kl-center",
      ) +
      foot(button("Check my writing", toReview, main1))
    );
  const [prompt, answer, b, c, why] = q,
    id = "learned" + l.id + list[at],
    choices = (order[id] ??= shuffle([answer, b, c]));
  return (
    `<p class="kl-soft">What did you learn? Question ${at + 1} of ${list.length}</p>${progress(at, list.length)}<h1 class="ask">${esc(prompt)}</h1><div class="kl-opts one">${choices
      .map((x) =>
        button(
          esc(x),
          () => {
            r.reply = x;
            if (x === answer) r.knew = (r.knew || 0) + 1;
            show(1);
          },
          "kl-opt" + (r.reply ? (x === answer ? " right" : x === r.reply ? " wrong" : "") : ""),
          !!r.reply,
        ),
      )
      .join("")}</div>` +
    (r.reply
      ? `<div class="kl-say ${r.reply === answer ? "ok" : "no"}" role="status"><strong>${r.reply === answer ? "That’s right!" : "Not quite."}</strong>${esc(why || `The answer is “${answer}”.`)}</div>` +
        foot(
          button(
            "Continue",
            () => {
              delete order[id];
              delete r.reply;
              r.asked = at + 1;
              show(1);
            },
            main1,
          ),
        )
      : "")
  );
}
function dictation() {
  const kind = (p.write === "words" && l.words.length) || !l.dictation.length ? "words" : "";
  // Writing saved before each one had 90 to 100 words starts again if it was not begun, or had no sentences.
  if (t.dict && !t.dict.full && !t.dict.review && (!t.dict.order || (!t.dict.index && t.dict.pos < 0 && !t.dict.heard))) delete t.dict;
  // Writing begun before the sentences made one paragraph starts again with the paragraph.
  if (t.dict && !t.dict.whole && !t.dict.review && !justWords(t.dict)) delete t.dict;
  let r = (t.dict ??= newWriting(kind));
  if (r.review) return review();
  if (r.step === "neat") return neatCopy(r);
  if (r.step === "ask") return askLearned(r);
  if (!r.learned && r.order?.length && !r.index && r.pos < 0 && !r.heard) return learnFirst(r);
  const list = items(r),
    before = spellings(r).length;
  if (r.index < before) return wordDictation(r, list);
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
  const toNeat = () => {
    sentenceChecked(r, s);
    r.step = "neat";
    r.count = list.length;
    show(1);
    window.scrollTo(0, 0);
  };
  const [title, note] = r.finished
    ? ["Check your sentence", `Handwriting today: ${neatToday()[1]}`]
    : r.pos < 0
      ? ["Listen to the whole sentence", "Don’t write yet. Just listen."]
      : word
        ? [`Write word ${r.pos + 1} of ${a.length}`, "Write it in your notebook, then tap Next word."]
        : ["Listen one more time", "Check that you wrote every word."];
  return (
    `<h1>Write in your notebook</h1><p class="kl-soft" id="goal">Sentence ${r.index - before + 1} of ${list.length - before}${amount(r, list)}</p>${progress(r.index + (r.finished ? 1 : 0), list.length)}` +
    panel(
      `<h2>${title}</h2><p>${note}</p>${word ? markHint(a[r.pos], r.pos === 0) : ""}${r.finished ? checkSentence(r, s) : `<div class="dots" aria-hidden="true">${a.map((_, i) => `<i class="${i < r.pos ? "past" : i === r.pos ? "at" : ""}"></i>`).join("")}</div>`}` +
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
                false,
                "advance",
              )
            : "",
        ),
      "kl-center",
    ) +
    foot(
      r.pos > 0 && word ? button("Back a word", () => move(-1), plain) : "",
      r.finished && last ? button("Done, all of it is written", toNeat, main1) : "",
      r.finished && !last
        ? button(
            "Next sentence",
            () => {
              sentenceChecked(r, s);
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

/* The writing is saved: go on to a new topic, or to the rest of the plan. */
function written1() {
  show();
  mode = 1;
  actions = [];
  main.className = "kl-page kl-narrow";
  main.innerHTML = crumb() + panel(
    `<h1>Well done!</h1><p>You finished writing “${esc(l.title)}”.</p>` +
      row(nextTopic(1), go(2, "Spell its words"), go(14, "See all I have written"), button("Today’s plan", () => show(), plain)),
    "kl-center",
  );
  window.scrollTo(0, 0);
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
          if (r.order) {
            const done = r.order.slice(0, Math.max(0, r.count - spellings(r).length));
            t.wrote = [...(t.wrote || []).filter((i) => !done.includes(i)), ...done];
          }
          delete t.dict;
          finish(1, right, n, r.asked ? { knew: r.knew || 0, of: r.asked } : undefined);
          written1();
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
  for (const w of library.filter((x) => !!x.lang === !!l.lang).flatMap((x) => x.words || []))
    if (list.length < 3 && w[0] !== entry[0] && !list.includes(w[1])) list.push(w[1]);
  return list;
}
/* Where a word is spelled: a box to type in and, for a scramble, letters to tap. `g` keeps what was typed. */
function speller(g, word, mixed, submit) {
  const page = mode;
  function draft() {
    g.input = $("#answer").value;
    save();
  }
  queueMicrotask(() => {
    const input = $("#answer");
    if (!input) return;
    input.oninput = draft;
    input.onkeydown = (e) => {
      if (e.key === "Enter") submit(input.value);
    };
  });
  let tiles = "";
  if (mixed) {
    g.mix ??= scramble(word);
    const typed = [...(g.input || "").toLowerCase()];
    tiles = `<div class="tiles">${[...g.mix]
      .map((c) => {
        const at = typed.indexOf(c.toLowerCase());
        if (at >= 0) typed.splice(at, 1);
        return button(
          c,
          () => {
            g.input = $("#answer").value + c;
            show(page);
          },
          "",
          at >= 0,
        );
      })
      .join("")}</div>`;
  }
  const clear = () => {
    g.input = "";
    show(page);
  };
  const box = `<div class="spell"><input class="kl-in" aria-label="Your spelling" id="answer" placeholder="${mixed ? "" : "Type it here"}" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="off" value="${esc(g.input || "")}">${mixed ? button("Clear", clear, plain) : ""}</div>`;
  return { tiles, box, draft };
}
/* A sentence with the word left out. */
const gap = (sentence, word) =>
  splitWords(sentence)
    .map((x) => (x.toLowerCase() === word.toLowerCase() ? "____" : x))
    .join("");
const spelled = () => bank().filter(([, w]) => w.level > 0).length;
/* A level that was saved wrongly would open no words, so it starts again from the grade. */
const ladder = () => (p.ladder?.level >= 1 && p.ladder.jump >= 1 ? p.ladder : (p.ladder = newLadder(p.grade)));
const clue = ([word, meaning, example]) =>
  meaning || example
    ? `<div class="kl-say">${esc([meaning && meaning[0].toUpperCase() + meaning.slice(1) + ".", example && `“${gap(example, word)}”`].filter(Boolean).join(" "))}</div>`
    : "";
const verdict = ([word, meaning, example], ok) =>
  `<div class="kl-say ${ok ? "ok" : "no"}" role="status"><strong>${ok ? "Well done!" : `It is spelled “${esc(word)}”.`}</strong>${esc(explain(["", meaning, example]))}</div>`;
const hearing = (word, cls) =>
  row(
    button("Hear the word", () => speak(word), cls),
    button("Say it slowly", () => speak(word, null, true), plain),
  );
/* A word from the ladder is remembered with its level, so it can come back with its meaning. */
function keep(word, ok, level) {
  record(p.bank, word, ok, mode, { grade: p.grade, subject: "Words" });
  p.bank[word].from ??= "level-" + level;
}
function dropWord() {
  for (const k of ["entry", "reply", "moved", "input", "mix"]) delete p.ladder[k];
}
/* The word ladder: ten words a day at the child's own level, heard or scrambled. */
function climb() {
  const s = ladder(),
    list = isReady(s.level);
  const e = (s.entry ??= nextWord(list, p.bank));
  const [word] = e,
    of = 10,
    n = (d.climbed || 0) + (s.reply === undefined ? 1 : 0);
  function submit(value) {
    if (!value.trim() || s.reply !== undefined) return;
    s.reply = correct(value, e);
    keep(word, s.reply, s.level);
    s.moved = answer(s, s.reply);
    d.climbed = (d.climbed || 0) + 1;
    finish(12, +s.reply, 1);
    if (d.climbed < of) d.done = d.done.filter((i) => i !== 12);
    show(12);
  }
  const next = () => {
    dropWord();
    show(12);
    if (ladder().entry && !s.mixed) speak(s.entry[0]);
  };
  const head = `<h1>${names[12]}</h1><p class="kl-soft">Level ${s.level.toLocaleString("en-CA")} · ${n <= of ? `word ${n} of ${of} today` : `${n} words today`}</p>${progress(Math.min(of, d.climbed || 0), of)}`;
  if (s.reply !== undefined)
    return (
      head +
      verdict(e, s.reply) +
      (s.moved > 0
        ? `<p><strong>You climbed to level ${s.level.toLocaleString("en-CA")}!</strong></p>`
        : s.moved < 0
          ? "<p>The next words will be a little easier.</p>"
          : "") +
      (d.climbed === of
        ? `<p>That is ${of} words today. You can stop here or keep climbing.</p>`
        : "") +
      foot(
        button("Hear the word", () => speak(word), plain),
        d.climbed >= of ? button("Today’s plan", () => show(), plain) : "",
        button("Next word", next, main1),
      )
    );
  const { tiles, box } = speller(s, word, s.mixed, submit);
  const way = (label, mixed) =>
    button(
      label,
      () => {
        s.mixed = mixed;
        delete s.input;
        show(12);
      },
      !!s.mixed === mixed ? "on" : "",
    );
  return (
    head +
    `<div class="kl-seg" role="group" aria-label="How to play">${way("Listen and spell", false)}${way("Unscramble", true)}</div>` +
    panel(hearing(word, main1) + tiles + box, "kl-center") +
    clue(e) +
    foot(button("Check", () => submit($("#answer").value), main1))
  );
}
/* Like a real bee: one try for each word, each word harder, and out after three misses. */
function contest() {
  const c = (p.contest ??= { best: 0 });
  const begin = () => {
    p.contest = {
      best: c.best,
      level: Math.max(1, ladder().level - 3),
      right: 0,
      missed: [],
      used: [],
    };
    show(13);
    if (p.contest.entry) speak(p.contest.entry[0]);
  };
  if (!c.level)
    return panel(
      `<h1>${names[13]}</h1><p>Listen to each word and spell it. You get one try. The words get harder every time, and the contest ends after three misses.</p>${c.best ? `<p>Your best so far is <strong>${c.best} ${c.best === 1 ? "word" : "words"}</strong>.</p>` : ""}` +
        row(button("Start the contest", begin, main1), go(12, "Practise on the ladder")),
      "kl-center",
    );
  if (c.missed.length === 3 && c.reply === undefined)
    return panel(
      `<h1>${c.right && c.right === c.best && c.newBest ? "A new best!" : "The contest is over"}</h1><p>You spelled <strong>${c.right} ${c.right === 1 ? "word" : "words"}</strong> right. Your best is ${c.best}.</p><p>Learn these for next time: ${c.missed.map((w) => `<strong>${esc(w)}</strong>`).join(", ")}</p>` +
        row(button("Play again", begin, main1), go(6, "Practise missed words")),
      "kl-center",
    );
  const e = (c.entry ??= nextWord(isReady(c.level), p.bank, c.used)),
    [word] = e;
  function submit(value) {
    if (!value.trim() || c.reply !== undefined) return;
    c.reply = correct(value, e);
    keep(word, c.reply, c.level);
    c.used.push(word);
    if (c.reply) c.right++;
    else c.missed.push(word);
    if (c.right > c.best) {
      c.best = c.right;
      c.newBest = true;
    }
    finish(13, +c.reply, 1);
    show(13);
  }
  const next = () => {
    // Steps grow as the contest goes on, as they do in a real bee.
    if (c.reply) c.level = Math.min(topLevel, c.level + 1 + Math.floor(c.right / 5));
    for (const k of ["entry", "reply", "input"]) delete c[k];
    show(13);
    if (c.entry) speak(c.entry[0]);
  };
  const head = `<h1>${names[13]}</h1><p class="kl-soft">Round ${c.used.length + (c.reply === undefined ? 1 : 0)} · ${c.right} right · ${3 - c.missed.length} ${c.missed.length === 2 ? "chance" : "chances"} left</p>`;
  if (c.reply !== undefined)
    return head + verdict(e, c.reply) + foot(button(c.missed.length === 3 ? "See how you did" : "Next word", next, main1));
  const { box } = speller(c, word, false, submit);
  return (
    head +
    panel(hearing(word, main1) + box, "kl-center") +
    clue(e) +
    foot(button("Check", () => submit($("#answer").value), main1))
  );
}
function game() {
  let pool = l.words.slice().sort((a, b) => a[0].length - b[0].length);
  if (mode === 6)
    pool = due().map(
      ([w, { from }]) =>
        lessons.flatMap((x) => x.words || []).find((x) => x[0].toLowerCase() === w) ||
        isReady(+/^level-(\d+)$/.exec(from)?.[1])?.find((x) => x[0] === w) || [w],
    );
  const known = (e) => p.bank[e[0].toLowerCase()];
  if (mode === 4) pool = [...pool.filter((e) => known(e)?.wrong), ...pool];
  if (mode === 3) pool = pool.filter((e) => e[1]);
  let k = (l?.id || "") + mode,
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
    if (mode !== 6 && l.pack) p.bank[word.toLowerCase()].from = l.id;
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
  if (feedback && mode === 2 && l.words.every((w) => known(w)?.sources.includes(2)))
    return (
      title + result +
      panel(`<h2>You have spelled every word in “${esc(l.title)}”!</h2>${row(nextTopic(2), button("Practise these again", () => { p.games[k] = { index: g.index + 1 }; show(mode); }, plain))}`, "kl-center") +
      foot(hear)
    );
  if (feedback) return title + result + foot(hear, next);
  const { tiles, box, draft } = speller(g, word, mode === 4, submit);
  return (
    title +
    `<p>${mode === 4 ? "Tap the letters in the right order." : mode === 6 ? "You missed this word before. Listen, then spell it." : "Listen to the word, then spell it."}</p>` +
    panel(
      row(hear, button("Say it slowly", () => speak(word, null, true), plain)) +
        tiles +
        box,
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
        quick = x && r.seconds !== undefined && r.seconds < ((x.count ?? countWords(x)) * 60) / 250;
      return `<li><span><b>${esc(x?.title || "A passage you deleted")}</b><small>${esc(r.day)}${r.times ? ` · ${r.times === 1 ? "first time" : `read ${often(r.times)}`}` : ""}${r.seconds !== undefined ? ` · ${r.seconds < 60 ? "under 1 minute" : Math.round(r.seconds / 60) + " min"}` : ""}${quick ? " · very quick, so talk about it together" : ""}</small></span>${r.total ? `<b>${r.score} of ${r.total}</b>` : ""}</li>`;
    })
    .join("")}</ul>`;
}
/* Every passage the child can read, one subject at a time. `only` is the subject that is open ("" shows the list of
   subjects), and `finished` says whether it shows what is done or what is still to do. */
let only = "",
  finished = false;
const kindName = (v) => (v === "Your own" ? "Your own passages" : subjectName(v));
/* A passage stays under "Done" when the child moves to another grade. */
const topicsBySubject = () => {
  const here = new Set(shelf()),
    all = lessons.filter((x) => here.has(x) || !isNew(x));
  return ["Your own", ...subjects.slice(1).map(([v]) => v)]
    .map((v) => {
      const list = all.filter((x) => x.subject === v);
      return { v, list, done: list.filter((x) => !isNew(x)) };
    })
    .filter((x) => x.list.length);
};
let opened = false;
function openSubject(v, done) {
  opened = true;
  only = v;
  finished = done;
  show(10);
  window.scrollTo(0, 0);
}
const subjectCards = (done) =>
  `<ul class="kl-cards subjects">${topicsBySubject()
    .map(
      (x) =>
        `<li>${button(
          `<span class="kl-num" aria-hidden="true">${x.done.length || "–"}</span><span><strong>${kindName(x.v)}</strong><small>${x.done.length} of ${x.list.length} done</small>${progress(x.done.length, x.list.length)}</span>`,
          () => openSubject(x.v, done && x.done.length > 0),
          "kl-card",
        )}</li>`,
    )
    .join("")}</ul>`;
const niceDay = (s) =>
  new Date(s + "T12:00").toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" });
/* Every topic the child has written, newest first. Each finished writing was always saved with its day and score. */
let looking = "";
function writtenTopics() {
  const all = new Map();
  for (const r of p.results) if (r.mode === 1 && r.lesson) all.set(r.lesson, [...(all.get(r.lesson) || []), r]);
  return [...all].map(([id, times]) => ({ id, times, x: lessons.find((y) => y.id === id) })).sort((a, b) => b.times.at(-1).day.localeCompare(a.times.at(-1).day));
}
const scoreOf = (r) => (r.total ? `${r.score} of ${r.total} words right` : "") + (r.of ? ` · ${r.knew} of ${r.of} questions right` : "");
function writtenPage() {
  const all = writtenTopics(),
    one = looking && all.find((w) => w.id === looking);
  if (one?.x) {
    const x = one.x,
      r = p.topics[x.id] || {},
      list = (r.wrote || []).map((i) => x.dictation[i]).filter(Boolean),
      tried = x.words.map(([w]) => [w, p.bank[w.toLowerCase()]]).filter(([, b]) => b);
    return (
      row(button("‹ All topics written", () => { looking = ""; show(14); }, plain)) +
      `<h1>${esc(x.title)}</h1><ul class="log">${[...one.times].reverse().map((t) => `<li><span><b>${esc(niceDay(t.day))}</b><small>${scoreOf(t)}</small></span></li>`).join("")}</ul>` +
      (list.length ? part("The sentences", `<ol class="wrote">${list.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>`) : "") +
      (tried.length ? part("Its spelling words", `<ul class="log">${tried.map(([w, b]) => `<li><span><b>${esc(w)}</b><small>${b.right} right, ${b.wrong} missed</small></span></li>`).join("")}</ul>`) : "") +
      foot(button("Write it again", () => { pickTopic(x.id); show(1); }, main1))
    );
  }
  const begun = lessons.filter(startedWriting);
  const waiting = begun.length
    ? part(
        "Started, not saved yet",
        `<ul class="kl-cards">${begun.map((x) => `<li>${button(`<span class="kl-num" aria-hidden="true">…</span><span><strong>${esc(x.title)}</strong><small>${p.topics[x.id].dict.review ? "All written. Check it and tap Save." : `Sentence ${p.topics[x.id].dict.index + 1}. Tap to carry on.`}</small></span>`, () => { pickTopic(x.id); show(1); }, "kl-card")}</li>`).join("")}</ul>`,
      )
    : "";
  return (
    `<h1>${names[14]}</h1>` +
    (all.length
      ? `<p class="kl-soft">${all.length} ${all.length === 1 ? "topic" : "topics"}. The newest is first. Tap one to see its sentences.</p><ul class="kl-cards">${all
          .map(({ id, times, x }) =>
            x
              ? `<li>${button(`<span class="kl-num" aria-hidden="true">✓</span><span><strong>${esc(x.title)}</strong><small>${esc(niceDay(times.at(-1).day))} · ${scoreOf(times.at(-1))}${times.length > 1 ? ` · written ${often(times.length)}` : ""}</small></span>`, () => { looking = id; show(14); window.scrollTo(0, 0); }, "kl-card done")}</li>`
              : "",
          )
          .join("")}</ul>`
      : panel(`<p>Nothing yet. A topic is listed here when its writing is finished and saved.</p>${row(go(1, names[1], main1))}`, "kl-center")) +
    waiting
  );
}
/* What a grown-up wants to know about a finished passage. */
function doneNote(x) {
  const own = p.results.filter((r) => r.lesson === x.id),
    read = own.filter((r) => r.mode === 0).at(-1),
    when = p.topics[x.id].completedOn || read?.day || p.topics[x.id].moved;
  return [
    x.grade && x.grade !== p.grade ? `Grade ${x.grade}` : "",
    when ? esc(niceDay(when)) : "",
    read?.total ? `${read.score} of ${read.total} right` : "",
    timesRead(p.topics[x.id]) ? `read ${often(timesRead(p.topics[x.id]))}` : "not read yet",
    own.some((r) => r.mode === 2) ? "spelling done" : "",
    own.some((r) => r.mode === 1) ? "writing done" : "",
  ]
    .filter(Boolean)
    .join(" · ");
}
function chooser() {
  const kinds = topicsBySubject(),
    now = kinds.find((x) => x.v === only);
  if (!now) {
    only = "";
    return "<h1>Choose a passage</h1>" + part("Pick a subject", subjectCards(false), "Each one shows how many topics are done.");
  }
  const item = (x, sign, note) =>
    `<li>${button(
      `<span class="kl-num" aria-hidden="true">${sign}</span><span><strong>${esc(x.title)}</strong><small>${note}</small></span>`,
      () => {
        pickTopic(x.id);
        show(0);
      },
      "kl-card" + (isNew(x) ? "" : " done"),
    )}</li>`;
  const list = (items) => `<ul class="kl-cards">${items.join("")}</ul>`,
    fresh = now.list.filter(isNew),
    lastDay = (x) => p.topics[x.id].completedOn || p.results.filter((r) => r.lesson === x.id).at(-1)?.day || "",
    tab = (name, done) => button(name, () => openSubject(only, done), finished === done ? "on" : "");
  // The part of the subject each new passage belongs to, such as Number or Life systems.
  const strands = {};
  for (const x of fresh) (strands[(x.strand || "").replace(/^[A-Z] • /, "")] ??= []).push(x);
  const groups = Object.entries(strands);
  return (
    row(button("‹ All subjects", () => openSubject("", false), plain)) +
    `<h1>${kindName(now.v)}</h1>${progress(now.done.length, now.list.length)}` +
    `<div class="kl-seg" role="group" aria-label="Which topics">${tab(`To do (${fresh.length})`, false)}${tab(`Done (${now.done.length})`, true)}</div>` +
    (finished
      ? now.done.length
        ? part(
            "Topics done",
            list([...now.done].sort((a, b) => lastDay(b).localeCompare(lastDay(a))).map((x) => item(x, "✓", doneNote(x)))),
            "The newest is first. Tap one to read it again. The questions will be different.",
          )
        : '<p class="kl-soft">Topics are listed here when they are finished.</p>'
      : fresh.length
        ? groups
            .map(([name, items], n) => {
              const inside = list(items.map((x, k) => item(x, x.own ? "★" : k + 1, about0(x))));
              return groups.length === 1
                ? inside
                : `<details class="kl-more" ${n ? "" : "open"}><summary>${esc(name)} (${items.length})</summary>${inside}</details>`;
            })
            .join("")
        : `<p class="kl-soft">You have done every topic here. A grown-up can add one or choose another grade.</p>${row(go(11, names[11], main1), go(9, "Choose a grade"))}`)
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
    (passed()
      ? part("Topics done", subjectCards(true), "Tap a subject to see what is finished, with the day and the score.")
      : "") +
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
    .then(async (raw) => {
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
      const begun = new Set(next.profiles.flatMap((c) => Object.keys(c.topics || {})));
      await Promise.all(known.filter((x) => !x.text && begun.has(x.id)).map(loadTopic));
      for (let c of next.profiles) {
        validateProfile(c, known);
        if (
          !grades.includes(c.grade) ||
          Object.keys(child("")).some(
            (k) => typeof c[k] !== typeof child("")[k],
          ) ||
          !Array.isArray(c.results) ||
          !Array.isArray(c.plan) ||
          !c.plan.every((i) => [0, 1, 2, 3, 4, 5, 6, 12].includes(i))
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
      `<h2>What to learn</h2><p>${library.length} topics are ready${planned ? ` of ${(planned + first.length).toLocaleString("en-CA")} planned` : ""}, ${library.filter((x) => x.grade === p.grade).length} of them for Grade ${p.grade}. ${l ? `Today’s topic is “${esc(l.title)}”.` : "No passages for this choice yet. Try another grade or subject, or add your own."}${p.suggestion ? ` The starter check suggests Grade ${p.suggestion}.` : ""}</p>` +
        row(
          select("Grade", opts(grades), p.grade, (v) => assign(+v, "All")),
          select(
            "Subject",
            subjects,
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
        [0, 1, 2, 3, 4, 5, 6, 12]
          .map((i) => [names[i], i])
          .map(([n, i]) =>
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
      "<h2>Voice</h2><p>The app uses a recorded voice where there is one. Your own passages, and words or topics that are not recorded yet, use this device’s voice.</p>" +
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
