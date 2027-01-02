# Spelling & Knowledge Academy

Review branch `spelling-knowledge-academy` • Static Cloudflare Pages application • Starter release

## Content inventory

| Grade | Subject | Topic | Words in passage | Scored questions | Vocabulary | Dictation |
|---|---|---|---:|---:|---:|---:|
|1|Science|A garden in a cup|371|10|5|12|
|1|Mathematics|How long is our bridge?|352|10|5|12|
|1|Science|The quiet walk|330|10|5|12|
|1|Science|One tree, four seasons|343|10|5|12|
|1|Science|The day the power went out|308|10|5|12|
|1|Science|A home for a toy bear|313|10|5|12|
|1|Mathematics|Fair shares at the picnic|300|10|5|12|
|1|Mathematics|The coin jar|322|10|5|12|
|2|Science|Where did the puddle go?|494|10|5|12|
|2|Science|The pond that grew legs|470|10|5|12|
|2|Science|The great kitchen test|463|10|5|12|
|2|Science|Moving the giant pumpkin|453|10|5|12|
|2|Mathematics|The bird count|451|10|5|12|
|2|Mathematics|Pizza night puzzles|451|10|5|12|

14 distinct topics created and structurally validated, 0 independently reviewed for curriculum alignment. 140 multiple choice questions, 14 modelled discussions, 70 vocabulary entries, 168 dictation sentences. 2 grades populated, 0 grades complete. Six starter assessment items are separate. The curriculum links in `reference` follow the site's address pattern and have not been opened.

### Larger library

`data/topics` holds topics as text files, listed in `index.json` and fetched one file at a time, so the page opens as fast with 2,000 topics as with ten. Its README gives the format. `plan.txt` maps 2,066 topics for Grades 1 to 8: 1,812 across Language, Mathematics, Science, Social Studies and Health, and 254 across The Arts and French. Written so far: all of Grades 1, 2, 3 and 4, and 182 for Grade 5. `node make.mjs` prints the current totals. A written topic joins the site only when it is recorded, that is, when its id is in `site/voice/topics.txt`. Not independently reviewed or matched to curriculum expectations. `Voice.topic(id)` tells the shared player which topic is open. It then uses that topic's recordings in Cloudflare storage, or those in `site/voice/`, and the device's voice for a line that has neither.

### Word ladder

`data/words` holds 232,900 words in 2,329 levels of 100, easiest and most common first, made by `data/words/make.py` (sources and licences in `LICENCES.txt`). About 102,000 have a meaning or example. Unsuitable words are filtered by rule, not read one by one. `ladder.mjs` moves a child up after five right in a row, by more each time, and down after three misses in five. Words are saved in `p.bank` with `from` (`level-12` or a topic id), so a missed word comes back with its clue.

## Views

The page opens on Today's plan, with the word games and a "For grown-ups" section below it. Each view has its own address, such as `#read` or `#spelling-bee`, and links back to Today's plan.

1. Reading with section recovery, speech highlighting, glossary, timer, pace estimate, and type size.
2. Dictation with hidden text, full sentence before and after tokens, manual or delayed advance and manual notebook scoring. A PIN can gate review.
3. Spelling Bee with spoken prompts, hints, typed answers and variant support.
4. Vocabulary Builder with definition choices, examples and spoken feedback.
5. Word Scramble with tap or type input and extra practice for missed words.
6. Comprehension with explanations, a discussion prompt and a configurable pass score. Topic credit requires finishing the passage and passing the check.
7. Revision with due dates and distinct-day mastery.
8. Starter assessment recommending Grade 1 or 2 only. Parents select the practice grade.
9. Progress with scores, practice time, streaks and first milestones.
10. Parent dashboard with profile management, practice assignments, daily plan, voice settings, backups and reading reset.

11. Choose a passage: pick a subject, then “To do” (grouped by strand) or “Done” (with the day, score and writing). My progress opens the same lists.
12. Add your own passage (`#add`): a parent types a passage, picks spelling words and may add meanings.

13. Word ladder (`#ladder`): ten words a day at the child's level, heard or scrambled.
14. Spelling bee contest (`#contest`): one try for each word, harder every time, out after three misses.

### New and repeated reading

- Reading is ticked when a passage is passed and the day's reading minutes are used. Until then the next new passage is offered (`d.extra`). Writing and games stay on the day's topic (`d.lesson`).
- `topic.times` counts finished readings and `topic.asked` the questions asked, oldest first. Each check takes five, unseen ones first, so ten questions give two fully different checks.
- Each writing sitting is 90 to 100 words (`writing` in `logic.mjs`), whether it starts with sentences or with the spelling words. `topic.wrote` puts sentences not written yet first. A sitting is checked once all of it is written, and it is kept if the child stops halfway. A parent's own short passage gives all it has.
- The reading log under My progress shows the date, which reading it was, the time and the score.

### 15-minute lessons

“A garden in a cup”, “How long is our bridge?” and “Where did the puddle go?” also have a 15-minute lesson, opened with a button in the reader. It is the passage followed by `data/extended.mjs`, in one recording of about 7.2 MB at `audio/<id>.mp3`, made with Kokoro (`af_heart`). `data/timing.mjs` holds the second at which each sentence starts, so keep text, recording and times in step. Listening can stop at any part and go on from there, and its time is not used to work out reading pace. If the recording can't load, the device's voice reads the lesson. `node --test tests/audio.mjs` checks lengths and times (needs ffprobe), and `python tests/lesson.py` plays one in a browser.

### Capitals and punctuation

Dictation steps are words. The marks around a word are shown with it and never spoken, unless a parent picks "Show them and say them". "Hide them" shows neither. Set per child in `p.marks`.

### A parent's own passages

Saved as `{id, title, text, words}` in `db.own`, and included in backups. With child accounts (`site/family.js`) each child has a separate `academy-v1`, so "Give to …" copies a passage into another child's. `own.mjs` turns one into a lesson: parts of up to 60 words, sentences to write, and missing-word questions. They are spoken by the device's voice, because recordings are made in advance. All of this text must go through `esc()` before it reaches the page.

These are initial implementations. Daily time targets are advisory. A plan selects the first unfinished topic in library order and keeps it for the day. Parents can explicitly assign another topic. No grade advancement or certificates are awarded.

## Storage and operation

No build. Serve the repository root with `python3 -m http.server 8031 --bind 127.0.0.1`. Open English → Spelling and Knowledge Academy. Start with Explorer or add a nickname under For grown-ups. Speech is recorded, so no voice needs choosing.

Profiles share the browser's localStorage key `academy-v1`. Export before clearing data. Backups contain all profiles, exclude the PIN and replace all profiles on import. Keep them private and restore only trusted files. The PIN discourages accidental access. It is visible to anyone with browser storage access. No account, cross-device sync or backend. 

### Recorded voice

Everything spoken is an mp3, made with Kokoro (Apache 2.0): voice 1 (`af_heart`) is in `voice/` and voice 2 (`am_michael`) in `voice/man/`. The choice is shared with the rest of the site (`site/voice.js`). `voice.mjs` turns a text into its file name. After changing lesson text, run `voice/make.py` (instructions at its top): it records only the missing phrases and deletes unused ones. `tests/content.mjs` fails if a recording is missing. If a recording can't load, or a parent picks a device voice, the device's own speech is used.

## Next development steps

1. Listen to every recording. Test interruptions, automatic delays, PIN review, keyboard navigation and full screen on Safari/iPad and Android. Time the sessions with learners. Support adjustable sentence counts and passage versions using measured pace and comprehension.
2. Review the starter references against Ontario expectations. In data/lessons.mjs append lessons in prerequisite order with stable IDs. Split by grade and strand as content grows. Check reference destinations and accuracy manually. Add automated duplicate-content and link checks. Expand Grades 1–2 first, then 3–8 across all subjects including Arts and French.
3. Add independent subject levels, graded placement evidence, longitudinal reports and grade completion gates. Build more vocabulary exercises, competition levels, timed drag-and-drop puzzles and different question formats.
4. Move history into indexed storage before large-scale use. Test migration, malformed backups, simultaneous tabs, quota failures and the 500,000-record target. No such capacity is claimed yet.

## Latest verification

From this directory, with the server above running, seventeen automated tests passed when counting each standalone script as one test and Node cases individually.

- `node tests/content.mjs` passed one content validation run for all lessons.
- `node --test tests/logic.mjs` passed thirteen unit tests covering the word ladder, spelling variants, punctuation, sentences, question choice, own passages, scrambles, scheduling and invalid restore state.
- `python tests/own.py` passed one Chromium workflow at phone and computer widths: new and repeated reading, a parent's passage from typing to deleting, punctuation settings and its backup.
- `python tests/topics.py` passed one Chromium workflow: a fetched topic from reading to missed words, French, the ladder, the contest, a backup and no internet.
- `python tests/browser.py` passed one Chromium workflow with Python Playwright installed. It checks portal navigation, 375/768/1280 px layouts, recovery, quiz credit, dictation order and review, spelling, grade and subject choices, profiles, backup restoration, vocabulary, scramble, assessment, topic sequencing, audio failure and rendering of Compare Bars and Noor Path. One recording is played for real; other speech is simulated. Width checks do not establish physical device compatibility. Other existing apps were not exercised.
