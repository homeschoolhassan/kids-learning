# Spelling & Knowledge Academy

Review branch `dictation-voice` • Static Cloudflare Pages application • Starter release

## Content inventory

| Grade | Subject | Topic | Words (short / full) | Scored questions | Discussion prompts | Vocabulary | Dictation |
|---|---|---|---:|---:|---:|---:|---:|
|1|Science|A garden in a cup|371 / 1,981|5|2|5|12|
|1|Mathematics|How long is our bridge?|352 / 2,006|5|2|5|12|
|2|Science|Where did the puddle go?|494 / 2,104|5|2|5|12|

3 distinct topics created and structurally validated, 0 independently reviewed for curriculum alignment. 3 passages with extended listening versions, 21 comprehension prompts (15 multiple choice and 6 modelled discussions), 15 vocabulary entries, 36 dictation sentences. 2 grades populated, 0 grades complete. Six additional starter assessment items are separate.

## Reading and dictation audio

Read aloud plays one continuous 15-minute lesson at normal speed. Each extends the independent reading passage with original follow-up explanations, experiments and questions. Pausing keeps the exact position. Returning to the reader and choosing Read aloud resumes at the start of the saved paragraph. Read independently returns to the shorter passage. The daily goal is separate from recording length. Listening alone earns no quiz credit.

The 36 dictation sentences use 154 distinct MP3 prompts including writing cues. Play word starts with the first word. Next word crosses sentence boundaries. Automatic mode spaces the remaining prompts to approximate the daily target or uses a chosen fixed delay. Capitalization guidance is visual. Punctuation is spoken. The parent dashboard can preview dictation and select device voices separately for reading and dictation. The recordings use synthetic US English with Canadian spelling in the text. Browser speech prefers Canadian English and remains available for other activities and when a file cannot play.

Audio was generated locally with [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx) 0.6.1 and Kokoro v1.0 int8. Dictation uses af_sarah and reading uses af_heart. No voice subscription, upload of learner data or client model is required. The three full MP3s each transfer about 7.2 MB on demand. If a host lacks byte ranges, the player fetches a seekable copy in memory.

When editing content, keep `data/lessons.mjs` and `data/extended.mjs` in sync with `audio/<lesson id>.mp3`. The arrays in `data/timing.mjs` contain absolute sentence start times in seconds grouped by paragraph. For dictation, map each sentence and each sayToken result in `clips.mjs` to a file in `voice/`. Review pronunciation and timing after any change.

## Ten working dashboard views

1. Reading with section recovery, speech highlighting, glossary, timer, pace estimate, type size and contrast.
2. Dictation with hidden text, single-word cues without introductory phrases, manual or delayed advance and manual notebook scoring. A PIN can gate review.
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

No build. Serve the repository root with `python3 -m http.server 8031 --bind 127.0.0.1`. Open Supplementary → English → Spelling & Knowledge Academy. Start with Explorer or add a nickname in Parent Dashboard. Select and test an English voice before notebook practice.

Profiles share the browser's localStorage key `academy-v1`. Export before clearing data. Backups contain all profiles, exclude the PIN and replace all profiles on import. Keep them private and restore only trusted files. The PIN discourages accidental access. It is visible to anyone with browser storage access. No account, cross-device sync or backend. Device voices may use the device provider’s network service.

## Next development steps

1. Listen to all new clips with a child. Test real en-CA voices, interruptions, automatic delays, PIN review, keyboard navigation and full screen on Safari/iPad and Android. Time the sessions with learners. Support adjustable sentence counts and passage versions using measured pace and comprehension.
2. Review the starter references against Ontario expectations. In data/lessons.mjs append lessons in prerequisite order with stable IDs. Split by grade and strand as content grows. Check reference destinations and accuracy manually. Add automated duplicate-content and link checks. Expand Grades 1–2 first, then 3–8 across all subjects including Arts and French.
3. Add independent subject levels, graded placement evidence, longitudinal reports and grade completion gates. Build more vocabulary exercises, competition levels, timed drag-and-drop puzzles and different question formats.
4. Move history into indexed storage before large-scale use. Test migration, malformed backups, simultaneous tabs, quota failures and the 500,000-record target. No such capacity is claimed yet.

## Latest verification

From this directory, with the server above running, twelve automated tests passed when counting each standalone script as one test and Node cases individually.

- `node tests/content.mjs` passed one content validation run for all three lessons.
- `node --test tests/logic.mjs` passed five unit tests covering spelling variants, punctuation, scrambles, scheduling and invalid restore state.
- `python tests/browser.py` passed one Chromium workflow with Python Playwright installed. It checks portal navigation, 375/768/1280 px layouts, recovery, quiz credit, dictation order and review, spelling, grade and subject choices, profiles, backup restoration, vocabulary, scramble, assessment, topic sequencing, audio failure and rendering of Compare Bars and Noor Path. The browser played real MP3s, then used a simulated device voice on failed dictation downloads. The reading test seeks through the first recording, checks section resume and reaches the last paragraph. Width checks do not establish physical device compatibility. Other existing apps were not exercised.
- `node --test tests/audio.mjs` uses ffprobe to check 154 prompts plus the three recording durations and sentence cue counts in four tests.
- `python tests/fallback.py` checks that an unavailable lesson recording falls back to the complete text through the device speech API. It captures speech requests with a mock.
