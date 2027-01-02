# Kids Learning

Lessons and games for home learning. It is a set of plain web pages with no build step. The only server part is one small function that syncs a family's devices.

## How it is organized

| Path | What it holds |
| --- | --- |
| `index.html` | The home page |
| `site/nav.js` | The list of every course, the bar at the top, the course menu and the links at the end of pages |
| `site/course.css`, `site/course.js` | The shared look, quiz and course home of the learning pages |
| `site/voice.js`, `site/voice/` | Reads text aloud with recorded voices. `site/voice/record.py` makes new recordings |
| `site/back.js` | Makes Back work between the screens of the one-page apps |
| `site/home.js`, `site/village.js`, `site/home.css` | The home page's views, drawings and styles |
| `site/family.js` | Children, the timetable, class time, learning time, and how far a child is in each course |
| `site/family-pages.js`, `site/family.css` | Today's classes, who is learning, and the parents' pages |
| `site/sync.js`, `functions/api/family.js` | Keeps a family's devices in step, if a parent turns it on |
| `site/qr.js` | Draws the square that another device scans to join |
| `Ontario-curriculum/Elementary/Grade1/` | Grade 1 subjects, and the lesson screens that every grade uses |
| `Ontario-curriculum/Elementary/Grade2/` | Grade 2 subjects, one file of plain-text lessons each |
| `Ontario-curriculum/Elementary/Grade3/` | Grade 3 subjects, one file of plain-text lessons each |
| `Ontario-curriculum/Elementary/lessons/` | Turns those lesson files into pages: pictures, hands-on tools and number questions |
| `Supplementary/` | Math games and English |
| `Islam/` | Islamic Studies (`studies/`), Iqra Path and Noor Path |
| `Islam/Arabic/Quran Reader/kids.js`, `kids.css` | Iqra Path's simple version for a child who can't read yet. A parent can switch to the full course |
| `Yoruba/speak/` | The Yoruba speaking course: six levels, 48 units, with a culture stop in each |
| `Yoruba/`, `AI/`, `Library/` | Ìjàpá's Yoruba word games and the Recording Studio, computers and stories |

## Add a course

1. Put the page in a folder.
2. Add one entry to `SUBJECTS` at the top of `site/nav.js`. It then appears on the home page, in the menu and in the links between courses. The grades have `in: 'school'`, so they stand inside the School building (`FOLDERS` in the same file) and not on the home page itself.
3. Add the two lines described there to the new page.

Anything a page fixes to the top of the screen should use `top: var(--site-bar, 0px)`.

## Grade 2 and up

Each subject's lessons are plain lines in a file such as `Grade3/math.js`. The top of `lessons/course.js` explains every kind of line, and `lessons/pics.js` lists the pictures. Never change a lesson's id (`b1`, `c3`): progress is saved under it. When the number of lessons changes, change it in `LESSONS` in `site/family.js` too.

`node site/tests/lessons.cjs` goes through every lesson, activity, question and quiz in a browser. Add an address, a folder for screenshots and a course id to check one course.

## Text that is read aloud

Every page can call `Voice.say('…')`. A line with a recording in `site/voice/` sounds natural; any other line uses the device's own voice. To record new or changed lines, follow the notes at the top of `site/voice/record.py`. Spelling Academy keeps its own recordings in its `voice/` folder.

## Islamic Studies

The lessons are plain lines in `Islam/studies/lessons.js`, explained at its top. Verses, hadith and duas are never typed by hand: add them to `Islam/studies/sources.py`, which copies them from their sources into `sources.js` and stops if a text doesn't match. Below a lesson's `+` are the cards and questions only older children get; each child's choice of level is saved with their progress. After adding a lesson, change the total in `site/family.js`. Check everything with `node site/tests/studies.cjs`.

## Speak Yoruba

The lessons are plain lines in `Yoruba/speak/levels-*.js`, `more-*.js` (units added between the others) and `culture.js`, explained at the top of `lines.js`. `words.js` has more words for each unit, `gym.js` makes the sentence drills from the actions in the lessons, and `home.js` is the home plan for parents. Never change a unit's id: progress is saved under it. When the number of steps changes, change it in `site/family.js` too.

Every Yoruba line has a recording in `Yoruba/speak/voice/`, made by a computer with Meta's `mms-tts-yor` model. Its licence (CC BY-NC 4.0) doesn't allow commercial use. After changing a line, follow the notes at the top of `voice/record.py`. It measures the pitch of every syllable and keeps the try that fits the accents best, but it can't replace a Yoruba speaker's ear: `voice/check.txt` lists the lines to listen to first, and the course marks them on its page for grown-ups. A parent can record any line there, and that recording is used instead. Ìjàpá's Yoruba uses the same voice.

Check everything with `node site/tests/yoruba.cjs http://localhost:8000 all`.

## Children and the timetable

A parent adds children and classes under "For parents" on the home page. Nothing about a family is in this repository: it is saved in the browser and, if a parent turns on syncing, locked in the site's database.

- The first child keeps the progress already saved. For every other child, `site/nav.js` gives the page a `localStorage` of their own, in which each key really starts with `kl~<child id>~`. Courses don't need to know about it, but they must load `site/nav.js` before their own scripts.
- To show how far a child is in a new course, add it to `COURSES` in `site/family.js`.
- PINs keep children out. They are not real security, because everything is on the device.

### Syncing

`functions/api/family.js` runs on Cloudflare Pages and needs a D1 database bound to the project as `DB` (Settings, Bindings). It makes its own tables. Without the database the site works as before, on one device.

The family code never leaves the family's devices. Everything is encrypted with it in the browser, so the database holds no names or scores that anyone can read. If every device loses the code, the online copy can't be opened. Recordings aren't synced.

Try it locally with `npx wrangler pages dev . --d1 DB --port 8788`, then run `node site/tests/sync.cjs`.

### Tests

Run `node site/tests/family.cjs` with a local server to check all of this in a browser (it needs Playwright). `node site/tests/arabic.cjs` plays the simple Arabic lessons.

## Saved progress

Progress is kept in each visitor's browser (localStorage, and IndexedDB for recordings). Don't rename the saved keys, or existing progress is lost. "For parents" on the home page downloads and restores a backup. A new IndexedDB database must also be added to `DBS` in `site/home.js` to be part of the backup.

## Try it locally

Run `python3 -m http.server` in this folder and open http://localhost:8000.
