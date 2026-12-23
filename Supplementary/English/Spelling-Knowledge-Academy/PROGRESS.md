# Spelling & Knowledge Academy

Review branch `spelling-knowledge-academy` • Static Cloudflare Pages application • Starter release

## Content inventory

| Grade | Subject | Topic | Words in passage | Scored questions | Discussion prompts | Vocabulary | Dictation |
|---|---|---|---:|---:|---:|---:|---:|
|1|Science|A garden in a cup|371|5|1|5|12|
|1|Mathematics|How long is our bridge?|352|5|1|5|12|
|2|Science|Where did the puddle go?|494|5|1|5|12|

3 distinct topics created and structurally validated, 0 independently reviewed for curriculum alignment. 3 passages, 18 comprehension prompts (15 multiple choice and 3 modelled discussions), 15 vocabulary entries, 36 dictation sentences. 2 grades populated, 0 grades complete. Six additional starter assessment items are separate.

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

These are initial implementations. Daily time targets are advisory. One reviewed sentence can count as a dictation activity. A plan selects the first unfinished topic in library order and keeps it for the day. Parents can explicitly assign another topic. No grade advancement or certificates are awarded.

## Storage and operation

No build. Serve the repository root with `python3 -m http.server 8031 --bind 127.0.0.1`. Open English → Spelling and Knowledge Academy. Start with Explorer or add a nickname under For grown-ups. Speech is recorded, so no voice needs choosing.

Profiles share the browser's localStorage key `academy-v1`. Export before clearing data. Backups contain all profiles, exclude the PIN and replace all profiles on import. Keep them private and restore only trusted files. The PIN discourages accidental access. It is visible to anyone with browser storage access. No account, cross-device sync or backend. 

### Recorded voice

Everything spoken is an mp3 in `voice/`, made with the Kokoro voice `af_heart` (Apache 2.0). `voice.mjs` turns a text into its file name. After changing lesson text, run `voice/make.py` (instructions at its top): it records only the missing phrases and deletes unused ones. `tests/content.mjs` fails if a recording is missing. If a recording can't load, or a parent picks a device voice, the device's own speech is used.

## Next development steps

1. Listen to every recording. Test interruptions, automatic delays, PIN review, keyboard navigation and full screen on Safari/iPad and Android. Time the sessions with learners. Support adjustable sentence counts and passage versions using measured pace and comprehension.
2. Review the starter references against Ontario expectations. In data/lessons.mjs append lessons in prerequisite order with stable IDs. Split by grade and strand as content grows. Check reference destinations and accuracy manually. Add automated duplicate-content and link checks. Expand Grades 1–2 first, then 3–8 across all subjects including Arts and French.
3. Add independent subject levels, graded placement evidence, longitudinal reports and grade completion gates. Build more vocabulary exercises, competition levels, timed drag-and-drop puzzles and different question formats.
4. Move history into indexed storage before large-scale use. Test migration, malformed backups, simultaneous tabs, quota failures and the 500,000-record target. No such capacity is claimed yet.

## Latest verification

From this directory, with the server above running, seven automated tests passed when counting each standalone script as one test and Node cases individually.

- `node tests/content.mjs` passed one content validation run for all three lessons.
- `node --test tests/logic.mjs` passed five unit tests covering spelling variants, punctuation, scrambles, scheduling and invalid restore state.
- `python tests/browser.py` passed one Chromium workflow with Python Playwright installed. It checks portal navigation, 375/768/1280 px layouts, recovery, quiz credit, dictation order and review, spelling, grade and subject choices, profiles, backup restoration, vocabulary, scramble, assessment, topic sequencing, audio failure and rendering of Compare Bars and Noor Path. One recording is played for real; other speech is simulated. Width checks do not establish physical device compatibility. Other existing apps were not exercised.
