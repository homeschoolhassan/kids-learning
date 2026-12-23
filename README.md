# Kids Learning

Lessons and games for home learning. It is a set of plain web pages: no server, no build step.

## How it is organized

| Path | What it holds |
| --- | --- |
| `index.html` | The home page |
| `site/nav.js` | The list of every course, the bar at the top, the course menu and the links at the end of pages |
| `site/course.css`, `site/course.js` | The shared look, quiz and course home of the learning pages |
| `site/voice.js`, `site/voice/` | Reads text aloud with recorded voices. `site/voice/record.py` makes new recordings |
| `site/back.js` | Makes Back work between the screens of the one-page apps |
| `site/home.js`, `site/village.js`, `site/home.css` | The home page's views, drawings and styles |
| `Ontario-curriculum/` | Grade 1 subjects |
| `Supplementary/` | Math games and English |
| `Islam/` | Iqra Path and Noor Path |
| `Yoruba/`, `AI/`, `Library/` | Yoruba, computers and stories |

## Add a course

1. Put the page in a folder.
2. Add one entry to `SUBJECTS` at the top of `site/nav.js`. It then appears on the home page, in the menu and in the links between courses.
3. Add the two lines described there to the new page.

Anything a page fixes to the top of the screen should use `top: var(--site-bar, 0px)`.

## Text that is read aloud

Every page can call `Voice.say('…')`. A line with a recording in `site/voice/` sounds natural; any other line uses the device's own voice. To record new or changed lines, follow the notes at the top of `site/voice/record.py`. Spelling Academy keeps its own recordings in its `voice/` folder.

## Saved progress

Progress is kept in each visitor's browser (localStorage, and IndexedDB for recordings). Don't rename the saved keys, or existing progress is lost. "For parents" on the home page downloads and restores a backup. A new IndexedDB database must also be added to `DBS` in `site/home.js` to be part of the backup.

## Try it locally

Run `python3 -m http.server` in this folder and open http://localhost:8000.
