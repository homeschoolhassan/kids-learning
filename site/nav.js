/* Shared by every page: the course list, the bar at the top, the "All courses"
   menu and the "Keep learning" links at the end of a page.

   TO ADD A COURSE: add one entry to the `courses` of a subject below.
     id      never change it once published (it remembers the last visit)
     path    the file, from the top folder of the site
     icon    a name from ICONS, or one to three characters
     color   optional, when it should differ from the subject's color
     app     true for full-screen apps, which get no links at the end
   A subject with `in: 'school'` is kept inside the School building (see FOLDERS below) and not on
   the home page itself.
   Then put these two lines in the new page (adjust the ../ to its folder):
     in <head>:            <link rel="stylesheet" href="../site/nav.css">
     just after <body>:    <script src="../site/nav.js"></script>
   Build the page itself from the classes in site/course.css.                 */
(() => {
if (window.KL) return;

const G1 = 'Ontario-curriculum/Elementary/Grade1/', G2 = 'Ontario-curriculum/Elementary/Grade2/', G3 = 'Ontario-curriculum/Elementary/Grade3/';
const SUBJECTS = [
  { id: 'grade-1', in: 'school', mark: '1', name: 'Grade 1', color: '#c8402f',
    about: 'All seven Ontario curriculum subjects, taught lesson by lesson.',
    courses: [
      { id: 'g1-language', color: '#1c67c4', name: 'Language', icon: 'Aa', path: G1 + 'language-grade1-guide.html', about: 'Listening, speaking, reading and writing' },
      { id: 'g1-math', color: '#0b7f78', name: 'Mathematics', icon: '1+2', path: G1 + 'mathematics.html', about: 'Numbers, patterns, data, shapes and money' },
      { id: 'g1-science', color: '#2f7a3a', name: 'Science', icon: 'leaf', path: G1 + 'Grade 1 Science.html', about: 'Living things, energy, materials and seasons' },
      { id: 'g1-social', color: '#5a4fc4', name: 'Social Studies', icon: 'globe', path: G1 + 'social-studies-grade1-guide.html', about: 'People, places and communities' },
      { id: 'g1-arts', color: '#b03468', name: 'The Arts', icon: 'brush', path: G1 + 'arts-grade1-guide.html', about: 'Art, music, drama and dance' },
      { id: 'g1-health', color: '#a8560a', name: 'Health and PE', icon: 'ball', path: G1 + 'health-physical-education-grade1-guide.html', about: 'Moving, playing and staying healthy' },
      { id: 'g1-french', color: '#c8402f', name: 'French', icon: 'é', path: G1 + 'french-grade1-guide.html', about: 'First words and phrases in French' },
    ] },
  { id: 'grade-2', in: 'school', mark: '2', name: 'Grade 2', color: '#3d7a35',
    about: 'The Ontario curriculum for Grade 2, taught lesson by lesson.',
    courses: [
      { id: 'g2-language', color: '#1c67c4', name: 'Language', icon: 'Aa', path: G2 + 'language.html', about: 'Reading, spelling, sentences and stories' },
      { id: 'g2-math', color: '#0b7f78', name: 'Mathematics', icon: '2+2', path: G2 + 'mathematics.html', about: 'Numbers to 200, adding, sharing, shapes and money' },
      { id: 'g2-science', color: '#2f7a3a', name: 'Science', icon: 'leaf', path: G2 + 'science.html', about: 'Animals, liquids and solids, machines, air and water' },
      { id: 'g2-social', color: '#5a4fc4', name: 'Social Studies', icon: 'globe', path: G2 + 'social-studies.html', about: 'Family traditions and communities around the world' },
      { id: 'g2-arts', color: '#b03468', name: 'The Arts', icon: 'brush', path: G2 + 'arts.html', about: 'Dance, drama, music and visual arts' },
      { id: 'g2-health', color: '#a8560a', name: 'Health and PE', icon: 'ball', path: G2 + 'health.html', about: 'Moving, eating well, staying safe and feelings' },
      { id: 'g2-french', color: '#c8402f', name: 'French', icon: 'é', path: G2 + 'french.html', about: 'Words and short sentences for every day' },
    ] },
  { id: 'grade-3', in: 'school', mark: '3', name: 'Grade 3', color: '#0d6f8f',
    about: 'The Ontario curriculum for Grade 3, taught lesson by lesson.',
    courses: [
      { id: 'g3-language', color: '#1c67c4', name: 'Language', icon: 'Aa', path: G3 + 'language.html', about: 'Reading, writing, word building and grammar' },
      { id: 'g3-math', color: '#0b7f78', name: 'Mathematics', icon: '3×4', path: G3 + 'mathematics.html', about: 'Numbers to 1000, times tables, fractions and data' },
      { id: 'g3-science', color: '#2f7a3a', name: 'Science', icon: 'leaf', path: G3 + 'science.html', about: 'Plants, forces, strong structures and soils' },
      { id: 'g3-social', color: '#5a4fc4', name: 'Social Studies', icon: 'globe', path: G3 + 'social-studies.html', about: 'Canada from 1780 to 1850, and Ontario today' },
      { id: 'g3-arts', color: '#b03468', name: 'The Arts', icon: 'brush', path: G3 + 'arts.html', about: 'Dance, drama, music and visual arts' },
      { id: 'g3-health', color: '#a8560a', name: 'Health and PE', icon: 'ball', path: G3 + 'health.html', about: 'Moving well, staying safe and feeling good' },
      { id: 'g3-french', color: '#c8402f', name: 'French', icon: 'é', path: G3 + 'french.html', about: 'A head start on the French of Grade 4' },
    ] },
  { id: 'math', name: 'Math Games', color: '#1c67c4',
    about: 'Extra practice with numbers, as games.',
    courses: [
      { id: 'compare-bars', name: 'Compare Bars', icon: 'bars', path: 'Supplementary/Mathemathics/Compare Bars.html', about: 'More, fewer and how many more, step by step' },
      { id: 'multiplication', name: 'Multiplication Adventure', icon: 'times', path: 'Supplementary/Mathemathics/multiplication_adventure_updated.html', about: 'Learn the times tables, then race the clock' },
      { id: 'place-value', name: 'Place Value Quest', icon: '345', path: 'Supplementary/Mathemathics/place-value-quest_5.html', about: 'What each digit is worth, up to trillions' },
    ],
    later: ['Money basics', 'Saving and goals', 'Giving (Sadaqah)'] },
  { id: 'english', name: 'English', color: '#0b7f78',
    about: 'Spelling, reading, writing and grammar.',
    courses: [
      { id: 'spelling', name: 'Spelling and Knowledge Academy', icon: 'abc', path: 'Supplementary/English/Spelling-Knowledge-Academy/index.html', about: 'Listen, write it on paper, then check your spelling' },
      { id: 'grammar', name: 'Grammar Quest', icon: '“ ”', path: 'Supplementary/grammar-quest.html', about: 'Eleven grammar worlds, from nouns to sentences' },
    ] },
  { id: 'quran', name: 'Islam', color: '#2f7a3a',
    about: 'Learn about Islam, and learn to read the Quran.',
    courses: [
      { id: 'islamic-studies', name: 'Islamic Studies', icon: 'moon', path: 'Islam/studies/index.html', about: 'Pillars, faith, prayer, hadith, prophets and duas, in pictures' },
      { id: 'iqra', name: 'Iqra Path', icon: 'ا', app: true, path: 'Islam/Arabic/Quran Reader/Iqra Path.html', about: 'Letters and first words, then all 114 surahs with audio' },
      { id: 'noor', name: 'Noor Path', icon: 'نور', app: true, path: 'Islam/noor-path/index.html', about: 'Joining letters, vowels and tajweed with Hilal' },
    ],
    later: ['Memorization (Hifz)'] },
  { id: 'yoruba', name: 'Yoruba', color: '#a8560a',
    about: 'Learn to speak Yoruba, and the culture it comes from.',
    courses: [
      { id: 'yoruba-speak', name: 'Speak Yoruba', icon: 'Ẹ', path: 'Yoruba/speak/index.html', about: 'From first greetings to real conversation, with culture, stories and games' },
      { id: 'ijapa', name: 'Ìjàpá’s Yoruba', icon: 'ẹ', app: true, path: 'Yoruba/Ijapa-Yoruba.html', about: 'Words, tones and phrases through games' },
      { id: 'ijapa-studio', name: 'Recording Studio', icon: 'mic', app: true, path: 'Yoruba/Ijapa-Recording-Studio_1.html', about: 'For grown-ups: record the words in your own voice' },
    ],
  },
  { id: 'computers', name: 'Computers', color: '#5a4fc4',
    about: 'How computers and AI work.',
    courses: [
      { id: 'beep', name: 'Beep’s AI Adventure', icon: 'robot', path: 'AI/AI-Adventure.html', about: 'Nine islands about computers, code and AI' },
    ],
    later: ['Block coding', 'Train your own AI'] },
  { id: 'stories', name: 'Stories', color: '#b03468',
    about: 'Books to read together.',
    courses: [
      { id: 'little-laws', name: 'Little Laws, Big Lessons', icon: 'bulb', path: 'Library/Murphy-laws.html', about: '19 short stories about how people think and grow' },
    ],
    later: ['Picture books', 'Reading log'] },
];

/* Subjects kept together behind one building. Its drawing is in site/village.js, under the same id. */
const FOLDERS = [
  { id: 'school', name: 'School', color: '#c8402f', about: 'The Ontario curriculum, taught lesson by lesson.', later: ['Kindergarten', 'Grades 4 to 8', 'High school'] },
];
for (const f of FOLDERS) f.subjects = SUBJECTS.filter(s => s.in === f.id);
const folderOf = s => FOLDERS.find(f => f.id === s.in) || null;
/* What stands on the home page: each folder where its first subject is, and every other subject. */
const PLACES = SUBJECTS.flatMap(s => { const f = folderOf(s); return !f ? [s] : f.subjects[0] === s ? [f] : []; });

const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = {
  leaf: svg('<path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15Z"/><path d="M5 19 14 10"/>'),
  globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>'),
  brush: svg('<path d="m14 11 6-7M9 13c3-1 5 1 4 4-1 3-5 4-9 3 2-1 2-2 2-4 0-1 1-3 3-3Z"/>'),
  ball: svg('<circle cx="12" cy="12" r="9"/><path d="m12 8 4 3-1.5 4.500h-5L8 11Z"/><path d="M12 3v5M20.500 9.500 16 11M17 19.500l-2.500-4M7 19.500l2.500-4M3.500 9.500 8 11"/>'),
  bars: svg('<path d="M3 5h16v5H3zM3 14h9v5H3z"/><path d="M15 16.500h6" stroke-dasharray="1.500 3"/>'),
  times: svg('<path d="M7 7l10 10M17 7 7 17" stroke-width="3.500"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  robot: svg('<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 17h6M9 13h.01M15 13h.01"/>'),
  moon: svg('<path d="M19 14.5A8 8 0 1 1 10 4a6.5 6.5 0 0 0 9 10.5Z"/><path d="m17.5 3.5.8 1.9 2 .2-1.5 1.3.5 2-1.8-1.1-1.7 1.1.4-2-1.5-1.3 2-.2z"/>'),
  bulb: svg('<path d="M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8ZM10 21h4"/>'),
  home: svg('<path d="m3 11 9-8 9 8M6 9v11h12V9M10 20v-6h4v6"/>'),
  grid: svg('<rect x="4" y="4" width="6" height="6" rx="1.500"/><rect x="14" y="4" width="6" height="6" rx="1.500"/><rect x="4" y="14" width="6" height="6" rx="1.500"/><rect x="14" y="14" width="6" height="6" rx="1.500"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
};
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* Addresses work from any folder, on any host, with or without ".html". */
const ROOT = new URL('../', document.currentScript.src);
const plain = p => { try { p = decodeURIComponent(p); } catch (e) {} return p.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, ''); };
const url = path => new URL(path.split('/').map(encodeURIComponent).join('/'), ROOT).href;
const homeUrl = (route = '') => new URL(location.protocol === 'file:' ? 'index.html' : './', ROOT).href + (route && '#/' + route);

const all = SUBJECTS.flatMap(s => s.courses.map(c => Object.assign(c, { subject: s, url: url(c.path) })));
const here = plain(location.pathname);
const course = all.find(c => plain(new URL(c.url).pathname) === here) || null;

/* ---------- each child's own saved progress ----------
   Courses keep using localStorage as they always have. The first child owns what was already
   saved (main: true). For every other child, this gives the page a localStorage of their own,
   where each key really starts with kl~<child id>~. It has to run before the course's scripts.
   The rest of the family (timetable, class time, the clock) is in site/family.js.            */
const FAMILY = 'kl-family-v1', ACTIVE = 'kl-active-v1', ROLE = 'kl-role-v1', SHARED = ['portal-theme', FAMILY, ACTIVE, 'kl-seen-v1', 'kl-sync-v1', ROLE];
let raw = null;
try { raw = window.localStorage; raw.getItem(FAMILY); } catch (e) { raw = null; }
function family() {
  try { const f = JSON.parse(raw.getItem(FAMILY)); return f && Array.isArray(f.children) && f.children.length ? f : null; } catch (e) { return null; }
}
/* On a grown-up's own device nobody is learning, so nothing there counts for a child. */
const grownUp = () => { try { return raw.getItem(ROLE) === 'parent'; } catch (e) { return false; } };
function activeChild() { const f = family(); return f && !grownUp() && (f.children.find(c => c.id === raw.getItem(ACTIVE)) || f.children[0]) || null; }
const child = activeChild();
const openIdb = window.indexedDB && indexedDB.open.bind(indexedDB);
/* One child's saved keys: get, set, remove and list. */
function storeOf(c) {
  const pre = c && !c.main ? `kl~${c.id}~` : '', name = k => SHARED.includes(String(k)) ? String(k) : pre + k;
  return {
    getItem: k => raw ? raw.getItem(name(k)) : null,
    setItem: (k, v) => { if (raw) raw.setItem(name(k), v); },
    removeItem: k => { if (raw) raw.removeItem(name(k)); },
    keys: () => !raw ? [] : Object.keys(raw).filter(k => !SHARED.includes(k) && (pre ? k.startsWith(pre) : !k.startsWith('kl~'))).map(k => k.slice(pre.length)),
  };
}
if (child && !child.main) {
  const own = storeOf(child);
  const methods = { getItem: own.getItem, setItem: own.setItem, removeItem: own.removeItem, key: i => own.keys()[i] ?? null, clear: () => own.keys().forEach(own.removeItem) };
  const mine = new Proxy({}, {
    get: (t, k) => k === 'length' ? own.keys().length : methods[k] || (typeof k === 'string' ? own.getItem(k) ?? undefined : undefined),
    set: (t, k, v) => { own.setItem(k, v); return true; },
    has: (t, k) => k in methods || (typeof k === 'string' && own.getItem(k) !== null),
    deleteProperty: (t, k) => { own.removeItem(k); return true; },
    ownKeys: () => own.keys(),
    getOwnPropertyDescriptor: (t, k) => { const v = typeof k === 'string' ? own.getItem(k) : null; return v === null ? undefined : { value: v, writable: true, enumerable: true, configurable: true }; },
  });
  Object.defineProperty(window, 'localStorage', { configurable: true, get: () => mine });
  /* Noor Path also keeps the child's own recitations in a database. */
  if (openIdb) IDBFactory.prototype.open = (name, ...rest) => openIdb(name === 'noorpath' ? `noorpath~${child.id}` : name, ...rest);
}
/* A page kept in memory by the browser may belong to the child who was here before. */
addEventListener('pageshow', e => { if (e.persisted && activeChild()?.id !== child?.id) location.reload(); });

/* Iqra Path asks for a name first. The child has already said who they are. */
if (child && course && course.id === 'iqra' && !localStorage.getItem('iqra-path-v1')) {
  try { localStorage.setItem('iqra-path-v1', JSON.stringify({ kids: [{ id: child.id, name: child.name, created: Date.now(), lessons: {}, items: {}, days: {}, stars: 0, readLog: [] }], active: child.id, settings: {}, updatedAt: Date.now() })); } catch (e) {}
}

/* Remembers the last pages opened, for "Carry on" on the home page. */
const RECENT = 'kl-recent-v1';
const recent = () => { try { const r = JSON.parse(localStorage.getItem(RECENT)); return Array.isArray(r) ? r.filter(x => x && all.some(c => c.id === x.id)) : []; } catch (e) { return []; } };
function remember() {
  const list = [{ id: course.id, at: Date.now(), hash: location.hash }, ...recent().filter(x => x.id !== course.id)].slice(0, 6);
  try { localStorage.setItem(RECENT, JSON.stringify(list)); } catch (e) {}
}

const icon = c => `<span class="ic" style="--c:${c.color || c.subject.color}" aria-hidden="true">${ICONS[c.icon] || `<b data-n="${[...c.icon].length}">${c.icon}</b>`}</span>`;
const ICON_CSS = `.ic{flex:none;width:44px;height:44px;border-radius:12px;background:var(--c);color:#fff;display:grid;place-items:center;font:600 22px/1 Fredoka,Nunito,"Segoe UI",sans-serif}
.ic svg{width:26px;height:26px}.ic b{font-weight:600}.ic b[data-n="3"]{font-size:17px}`;

window.KL = { SUBJECTS, FOLDERS, PLACES, folderOf, all, course, recent, homeUrl, icon, ICON_CSS, ICONS, esc, raw, family, child, storeOf, openIdb, FAMILY, ACTIVE, ROLE, grownUp };

/* ---------- set up the page ---------- */
const head = document.head;
if (!document.querySelector('link[href*="site/nav.css"]')) head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="${new URL('site/nav.css', ROOT).href}">`);
if (!document.querySelector('link[href*="family=Fredoka:"]')) head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@400;600;700&display=swap">');
if (!document.querySelector('link[rel="icon"]')) head.insertAdjacentHTML('beforeend', `<link rel="icon" type="image/svg+xml" href="${new URL('site/icon.svg', ROOT).href}">`);

/* Reading aloud: window.Voice (see site/voice.js). */
head.append(Object.assign(document.createElement('script'), { src: new URL('site/voice.js', ROOT).href }));

const BASE = `*{box-sizing:border-box}:host{font:600 16px/1.3 Nunito,"Segoe UI",system-ui,sans-serif;color:#fff;text-align:left;direction:ltr;letter-spacing:normal}
a{color:inherit;text-decoration:none}button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}
:focus-visible{outline:3px solid #ffd24a;outline-offset:2px}h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}${ICON_CSS}`;

/* ---------- the bar and the menu ---------- */
const bar = document.createElement('kl-bar');
const s = course && course.subject, folder = s && folderOf(s);
const links = x => `<ul>${x.courses.map(c => `<li><a href="${c.url}"${c === course ? ' aria-current="page"' : ''}>${icon(c)}${c.name}</a></li>`).join('')}</ul>`;
bar.attachShadow({ mode: 'open' }).innerHTML = `<style>${BASE}
nav{height:100%;display:flex;align-items:center;gap:4px;background:#16325c;padding:env(safe-area-inset-top,0px) max(10px,env(safe-area-inset-right,0px)) 0 max(10px,env(safe-area-inset-left,0px))}
nav a,nav button{min-height:44px;display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:12px;white-space:nowrap}
nav a:hover,nav button:hover{background:#ffffff1f}nav svg{width:22px;height:22px;flex:none}
.home{font:600 18px/1 Fredoka,Nunito,sans-serif}.home svg{color:#ffd24a}
.sep{opacity:.5}.now{opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 8px;min-width:0}
.menu{margin-left:auto;background:#ffd24a;color:#16325c;font-weight:700}nav .menu:hover{background:#ffe07d}
nav .short{display:none}nav a:not(.home){min-width:0;overflow:hidden;text-overflow:ellipsis}
/* filled in by site/family.js: who is learning, and the class that is on now */
nav .kid{margin-left:auto;padding:0 10px 0 4px;flex:none}nav .kid svg{width:36px;height:36px}nav .kid~.menu{margin-left:0}
nav .class{background:#fff;color:#16325c;font-weight:700;margin-left:auto;display:block;line-height:44px;flex:0 1 auto;min-width:0;max-width:15em;overflow:hidden;text-overflow:ellipsis}nav .class:hover{background:#eaf0f8}nav .class~.kid{margin-left:0}nav .class.on{background:#ffffff1f;color:#fff}
@media(max-width:760px){.deep{display:none}}
@media(max-width:640px){.now,.now-sep{display:none}nav .kid span{display:none}nav .kid{padding:0 4px}nav:has(.class) .crumb{display:none}}
@media(max-width:480px){nav:has(.class) .home span{display:none}nav:has(.kid) .home{flex:none}}
@media(max-width:420px){nav .wide{display:none}nav .short{display:inline}nav{gap:0}nav a,nav button{padding:0 8px;gap:6px}}
dialog{border:0;padding:0;margin:0 0 0 auto;width:min(440px,100vw);height:100dvh;max-height:none;max-width:none;background:#fff;color:#16243f;overflow-y:auto;overscroll-behavior:contain}
dialog::backdrop{background:#0b1a33a6}dialog :focus-visible{outline-color:#1c67c4}
dialog[open]{animation:in .2s ease-out}@keyframes in{from{transform:translateX(40px);opacity:0}}
@media(prefers-reduced-motion:reduce){dialog[open]{animation:none}}
.top{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 8px 20px;z-index:1}
h2{font:600 24px/1.1 Fredoka,Nunito,sans-serif}.top button{width:44px;height:44px;display:grid;place-items:center;border-radius:12px;background:#eaf0f8}.top svg{width:22px}
details{margin:2px 0}summary{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 8px;border-radius:12px;cursor:pointer;font-weight:700;list-style:none}summary::-webkit-details-marker{display:none}summary:hover{background:#eaf0f8}
summary::after{content:"";margin-left:auto;margin-right:8px;width:9px;height:9px;border:solid #4c5b78;border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .15s}details[open]>summary::after{transform:rotate(225deg)}details ul{padding-left:12px}
section{padding:8px 12px 10px}h3 a{display:flex;align-items:center;min-height:40px;padding:0 8px;font:600 18px/1.2 Fredoka,Nunito,sans-serif;color:var(--c);border-radius:10px}h3 a:hover{text-decoration:underline}
li a{display:flex;align-items:center;gap:12px;min-height:52px;padding:4px 8px;border-radius:14px}li a:hover{background:#eaf0f8}li a[aria-current]{background:#fff0bf}
.foot{padding:12px 20px calc(28px + env(safe-area-inset-bottom,0px))}.voice{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:8px}.voice select{font:inherit;color:inherit;min-height:44px;padding:0 12px;border:2px solid #c9d6e8;border-radius:12px;background:#fff}
.foot a{color:#1c67c4;text-decoration:underline;display:inline-flex;min-height:44px;align-items:center}
</style>
<nav aria-label="Site">
  <a class="home" href="${homeUrl()}" aria-label="${course ? 'Home' : 'Kids Learning, home'}">${ICONS.home}<span>${course ? 'Home' : 'Kids Learning'}</span></a>
  ${folder ? `<span class="sep crumb deep" aria-hidden="true">/</span><a class="crumb deep" href="${homeUrl(folder.id)}">${folder.name}</a>` : ''}
  ${s ? `<span class="sep crumb" aria-hidden="true">/</span><a class="crumb" href="${homeUrl(s.id)}">${s.name}</a><span class="sep now-sep" aria-hidden="true">/</span><span class="now" aria-current="page">${course.name}</span>` : ''}
  <button class="menu" aria-haspopup="dialog" aria-label="All courses">${ICONS.grid}<span class="wide">All courses</span><span class="short">Courses</span></button>
</nav>
<dialog aria-label="All courses"><div class="top"><h2>All courses</h2><button aria-label="Close">${ICONS.close}</button></div>
${PLACES.map(x => `<section style="--c:${x.color}"><h3><a href="${homeUrl(x.id)}">${x.name}</a></h3>${x.subjects ? x.subjects.map(g =>
  `<details${g === s ? ' open' : ''}><summary>${g.name}</summary>${links(g)}</details>`).join('') : links(x)}</section>`).join('')}
<p class="foot"><label class="voice">Reading voice <select><option value="woman">Voice 1 (woman)</option><option value="man">Voice 2 (man)</option></select></label><a href="${homeUrl('parents')}">For parents: progress and timetable</a></p></dialog>`;
const root = KL.barRoot = bar.shadowRoot, menu = root.querySelector('dialog');
root.querySelector('.menu').onclick = () => { menu.showModal(); const c = menu.querySelector('[aria-current]'); if (c) c.scrollIntoView({ block: 'center' }); };
root.querySelector('.top button').onclick = () => menu.close();
menu.onclick = e => { if (e.target === menu || e.target.closest('a')) menu.close(); };
const who = root.querySelector('.voice select');
who.onchange = () => { Voice.choose(who.value); Voice.say('Can you hear the word garden?'); };
root.querySelector('.menu').addEventListener('click', () => { who.value = Voice.speaker(); });
/* Pages listen for keys (space, arrows); don't let the bar or menu trigger them. */
bar.addEventListener('keydown', e => e.stopPropagation());

/* ---------- links at the end of a page ---------- */
function addNext() {
  if (!course || course.app) return;
  const inSubject = s.courses, i = inSubject.indexOf(course);
  let next = [...inSubject.slice(i + 1), ...inSubject.slice(0, i)].slice(0, 3);
  let title = `More in ${s.name}`;
  if (!next.length) { const k = SUBJECTS.indexOf(s); next = [1, 2, 3].map(n => SUBJECTS[(k + n) % SUBJECTS.length].courses[0]); title = 'Try something new'; }
  const el = document.createElement('kl-next');
  el.attachShadow({ mode: 'open' }).innerHTML = `<style>${BASE}
  :host{clear:both;margin-top:48px}nav{background:#16325c;padding:32px max(20px,calc(50% - 520px)) calc(36px + var(--next-pad,0px) + env(safe-area-inset-bottom,0px))}
  h2{font:600 24px/1.2 Fredoka,Nunito,sans-serif;margin-bottom:16px}
  ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px}
  li a{height:100%;display:flex;align-items:center;gap:14px;background:#fff;color:#16243f;border-radius:16px;padding:14px;font-weight:700}li a:hover{background:#fff0bf}
  .all{display:inline-flex;align-items:center;min-height:44px;margin-top:10px;text-decoration:underline}</style>
  <nav aria-label="Keep learning"><h2>${title}</h2><ul>${next.map(c => `<li><a href="${c.url}">${icon(c)}<span>${c.name}</span></a></li>`).join('')}</ul>
  <a class="all" href="${homeUrl()}">Back to the home page</a></nav>`;
  document.body.append(el);
}

function start() {
  const old = document.getElementById('home-btn'); if (old) old.remove();
  if (!bar.isConnected) document.body.prepend(bar);
  addNext();
  /* Home loads this itself, because its own views need it. */
  if (course && child) { const f = document.createElement('script'); f.src = new URL('site/family.js', ROOT).href; document.body.append(f); }
}
if (document.body) document.body.prepend(bar);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
if (course) { document.documentElement.style.setProperty('--c', course.color || s.color); remember(); addEventListener('pagehide', remember); }

/* A quick second tap can skip the fade between pages; that isn't an error. */
for (const type of ['pagereveal', 'pageswap']) addEventListener(type, e => { if (e.viewTransition) e.viewTransition.ready.catch(() => {}); });

/* Day or night, as chosen on the home page, for pages that support it. */
try {
  const t = localStorage.getItem('portal-theme');
  if (t && course && ['iqra', 'little-laws', 'spelling', 'compare-bars', 'multiplication', 'place-value', 'grammar', 'islamic-studies', 'yoruba-speak'].includes(course.id)) document.documentElement.dataset.theme = t;
} catch (e) {}
})();
