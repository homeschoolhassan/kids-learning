# Noor Path: read the Quran fluently

A tutor-style web app that takes a child from knowing the letters to reading any page of the Madani Mushaf with tajweed.

## Put it online (git)

This is a plain static site. There is no build step.

1. Copy everything in this folder into your git repository folder.
2. Commit and push.
3. Turn on static hosting for the repository, for example GitHub Pages (Settings, Pages, deploy from the main branch, root folder), Cloudflare Pages or Netlify.
4. Open the site address on her tablet or laptop. Use the same device and browser each time, because progress is saved in the browser. Use **Parents, Save a backup** to move it.

To test it on your own computer, run `python3 -m http.server` inside this folder and open http://localhost:8000. Opening index.html directly from the folder will not work.

## What is inside

| Tab | What it does |
|---|---|
| Today | One lesson a day, always in the same order: review what was missed, learn one tajweed rule, take its test (80% to pass), then read. Tajweed joins in once the child can join letters. Below it is the path: 763 lanterns: 8 places from the first letter to all of Juz Amma with tajwid, then the other 29 juz, about a page at a time, until the whole Quran is read. Tap the glowing one and play |
| Tajweed | 50 lessons in 8 units (js/tajweed.js), a test for each lesson and unit, a big test, a mixed review and a rule book. A lesson teaches a rule, shows it in three ayat, practises it and lets the child record it |
| Play | Games to play again with what the child already knows |
| Quran | All 114 surahs, ayah by ayah or as the 604 Madani pages. The ayah stays in view while the panel at the bottom plays Husary, shows a tapped word letter by letter with its tajwid, slows down, repeats, records, or hides the words to read from memory |
| Parents | Progress, recordings to check (Good or Practise again), where to start, settings, backups |

The path is in js/path.js, the games in js/games.js, which games a step has in js/rounds.js, and every spoken line in js/lines.js. A lantern lights after one good round (80% right the first time) or a second go. Its three stars come on three different days. A child who can already read starts further on after six quick questions, or a parent picks the place.

The app never judges a child's reading. The child records, then hears both readings, and a grown-up can check the recordings.

## Sources

- Quran text, word positions and Madani page lines: Quran.com API (KFGQPC Uthmanic Hafs).
- Fonts: KFGQPC Uthmanic Hafs, and Amiri Quran.
- Recitation: Sheikh Mahmoud Khalil Al-Husary. Murattal chapter audio comes from download.quranicaudio.com, and the slow teaching recitation (Al-Muallim) from everyayah.com. Both stream from those sites, so the device needs internet.
- Tajwid rules: A Classical Primer on Tajwid (commentary on Tuhfat al-Atfal, RISSC) and An Introduction to Tajweed (Saheeh International).
- Letter names, short sounds and picture words: Islam/Arabic/voice, see the README there. No computer voice reads the Quran or shows a tajwid rule.

`data/rules.json` says where each rule happens in Al-Fatiha and Juz Amma, as `[surah, ayah, word, first letter, last letter, (next word, first letter, last letter)]`. The rules were read from the marks of the mushaf, and an example was kept only where Quran.com's tajweed data has the same rule in the same word. Quran.com has no data for heavy and light letters, the two Laams or clear Noon and Meem, so those follow the marks alone, and Raa is used only where it has its own vowel.

`data/tajweed.json` holds the examples for the Tajweed lessons, from the whole Quran. `node data/tajweed.mjs` builds it: rules are read from the marks of the mushaf, an example is dropped where Quran.com's data does not agree, and an example that joins two words is used only where Husary joins them. `node data/tajweed.mjs look` lists samples to check by eye, and `compare` compares it with `rules.json`. `site/tests/tajweed.cjs` plays every lesson and test. Passing a tajweed lesson also lights the older rule lantern that teaches the same rule.

`data/t/NNN.json` says when Husary recites each word and letter of surah NNN, by ayah, as `[start, end, [[letter, time], ...], word]` in milliseconds. The word number is there only where he repeats a phrase. The times were measured from the recording with a speech model (wav2vec2-large-xlsr-53-arabic, forced alignment), and pauses were found from the loudness. Letters that were not heard clearly light together with the one before them, and where a word's letters are left out only the word lights up.

`timed` in `data/index.json` lists the surahs that have such a file. In every other surah the whole ayah lights up, because its word times have not been checked against the recording. The same goes for a single ayah that is not in its surah's file. Add a surah to the list when you add its file.

Tapping a word opens it in pieces: نَسۡتَعِينُ is nas, ta, ᶜeen. `js/say.js` works out the pieces and the English letters from the marks of the mushaf; it was compared with Quran.com's transliteration for all 77,429 words. The pieces are cut from Quran.com's word-by-word recitation, where each word is said slowly by itself (audio.qurancdn.com). `data/w/NNN.json` has each word's meaning (Quran.com) and the times of the cuts, measured with the same speech model. A word with no cuts yet (-1) uses Husary's own letter times. `data/w-words.py`, `w.mjs`, `w.py` and `w-pack.py` make the files, in that order.

`js/portions.js` cuts the juz before Juz Amma into lanterns. A long ayah is read in parts, cut at the mushaf's own pause marks where there are any.

## The tutor's voice

Hilal speaks in the site's natural recorded voices (`site/voice.js` and `site/voice/`). After changing a line in js/lines.js, record it again with `site/voice/record.py`. A line with no recording is read by the device's own voice.

A person's voice can replace any of them. Every line the tutor says has an id (see js/lines.js).

1. Record each line as an mp3 named after its id, for example `voice/hello.mp3`.
2. List the ids you recorded in `voice/manifest.json`, for example `["hello", "good1"]`.
3. Push. Recorded lines then play automatically. The other lines keep the site's voice.

## Data rebuild (only needed if you change the source data)

The `data/` folder was generated from the Quran.com API. `data/wordbank.json` holds the Juz Amma and Al-Fatiha words tagged by skill (sukun, shadda, long vowels, tanween, quiet letters, word pieces and so on).
