/* Reads the plain-text lessons of the Yoruba speaking course into YoCourse.levels. The lessons are in levels-*.js and more-*.js:
     @ id | Yoruba title | English title | picture | I can …     starts a unit; never change an id, progress is saved under it
     w Yoruba | English | picture                                a word (#5 as a picture shows the number)
     s Yoruba | English                                          a sentence to learn by heart
     p Yoruba with _ | English with _ | a = b ; c = d            a sentence to change: each a goes in the gap
     n Yoruba = English ; …                                      words told apart only by their tune
     r Yoruba title | English title                              a story; its lines start with -, its questions with ?
     t place | picture                                           a conversation. Then, in turn:
       M Yoruba | English | picture                              what the other person says. M is Mummy; all are in PEOPLE
       > reply | English | wrong reply | English                 what the child says
     q question | English | how to begin | English               about the child's own life; there is no fixed answer
     v verb | base/he does/doing/did/done | rest ; …            actions for the sentence gym (gym.js): every person and time
     i a tip about the language     m something to do at home
   more-*.js adds units to the same levels. Their @ line ends with the unit they come after.
   Everything said in Yoruba has a recording, so run record.py after changing a line (see its top).                      */
window.YoCourse = (() => {
  const PEOPLE = {
    M: ['Màámi', '👩🏾'], B: ['Bàbá', '👨🏾'], G: ['Ìyá Àgbà', '👵🏾'], A: ['Bàbá Àgbà', '👴🏾'], T: ['Tèmi', '👧🏾'], D: ['Dàpọ̀', '👦🏾'],
    I: ['Ìyá Ọlọ́jà', '👩🏿'], O: ['Olùkọ́', '👩🏾‍🏫'], K: ['Dókítà', '👩🏾‍⚕️'], N: ['Ẹ̀gbọ́n Ṣọlá', '🧔🏾'],
  };
  const PRAISE = [['O ṣe dáadáa!', 'You did well!'], ['Ó dára púpọ̀!', 'Very good!'], ['O káre!', 'Well done!'], ['O gbìyànjú!', 'You tried hard!']];
  const SAY_AGAIN = [['Gbìyànjú lẹ́ẹ̀kan sí i.', 'Try once more.'], ['Káàbọ̀!', 'Welcome!'], ['Ó yá, jẹ́ ká lọ!', 'Come on, let’s go!']];
  const levels = [], units = [], byId = {};
  const split = (s, by = '|') => s.split(by).map(x => x.trim());
  const fail = (line, why) => { throw Error(`${why}: ${line}`); };
  const pairs = s => split(s, ';').map(x => { const p = split(x, '='); if (p.length !== 2) fail(s, 'Needs a = b'); return p; });
  const upper = s => s.replace(/^[“"]?\p{L}/u, c => c.toUpperCase());

  const level = (n, yo, en, age, goal, text) => { const L = { n, yo, en, age, goal, units: [] }; levels.push(L); read(L, text); };
  const more = (n, text) => read(levels.find(l => l.n === n), text);
  const verbs = s => split(s, ';').map(x => { const [yo, forms, rest = ''] = split(x), f = (forms || '').split('/'); if (f.length !== 5) fail(x, 'An action needs five forms'); return { yo, forms: f, rest }; });
  function read(L, text) {
    const n = L.n; let u = null;
    for (const line of text.split('\n').map(x => x.trim()).filter(Boolean)) {
      const k = line[0], f = split(line.slice(1));
      if (k === '@') {
        if (f.length !== 5 && f.length !== 6) fail(line, 'A unit needs five parts, or six when it is added');
        u = { id: f[0], yo: f[1], en: f[2], pic: f[3], can: f[4], level: n, words: [], basket: [], lines: [], swaps: [], verbs: [], culture: null, talk: null, story: null, asks: [], tune: null, tip: '', mission: '' };
        if (byId[u.id]) fail(line, 'Two units with this id');
        byId[u.id] = u;
        for (const list of [L.units, units]) { const at = f[5] ? list.indexOf(byId[f[5]]) : list.length - 1; if (f[5] && at < 0) fail(line, 'No unit to come after'); list.splice(at + 1, 0, u); }
      } else if (k === 'w') u.words.push({ yo: f[0], en: f[1], pic: f[2] || fail(line, 'No picture') });
      else if (k === 's') u.lines.push({ yo: f[0], en: f[1] });
      else if (k === 'p') u.swaps.push({ yo: f[0], en: f[1], all: pairs(f[2]).map(([a, b]) => ({ yo: upper(f[0].replace('_', a)), en: upper(f[1].replace('_', b)), a, b })) });
      else if (k === 'n') u.tune = pairs(line.slice(1)).map(([yo, en]) => ({ yo, en }));
      else if (k === 't') u.talk = { place: f[0], pic: f[1], turns: [] };
      else if (k === 'r') u.story = { yo: f[0], en: f[1], lines: [], asks: [] };
      else if (k === '-') u.story.lines.push({ yo: f[0], en: f[1] });
      else if (k === '?') u.story.asks.push({ q: f[0], right: f[1], wrong: f.slice(2) });
      else if (k === 'q') u.asks.push({ yo: f[0], en: f[1], start: f[2], startEn: f[3] });
      else if (k === 'v') u.verbs.push(...verbs(line.slice(1)));
      else if (k === 'i') u.tip = f.join(' | ');
      else if (k === 'm') u.mission = f.join(' | ');
      else if (k === '>') { if (f.length !== 4) fail(line, 'A reply needs four parts'); u.talk.turns.push({ me: true, yo: f[0], en: f[1], wrong: { yo: f[2], en: f[3] } }); }
      else if (PEOPLE[k]) u.talk.turns.push({ who: k, yo: f[0], en: f[1], pic: f[2] });
      else fail(line, 'Unknown line');
      if (k !== '?' && k !== '@' && !'im'.includes(k) && f.slice(0, 2).some(x => !x)) fail(line, 'Something is missing');
    }
  }
  /* Actions for the units of levels-*.js:  unit: verb | forms | rest ; … */
  const actions = text => { for (const line of text.split('\n').map(x => x.trim()).filter(Boolean)) { const i = line.indexOf(':'); (byId[line.slice(0, i)] || fail(line, 'No such unit')).verbs.push(...verbs(line.slice(i + 1))); } };
  /* words.js: more words for a unit. A word that an earlier or the same unit teaches already is left out. */
  const basket = text => {
    const taught = new Set(units.flatMap(u => u.words.map(w => w.yo.toLowerCase())));
    for (const line of text.split('\n').map(x => x.trim()).filter(Boolean)) { const i = line.indexOf(':'), u = byId[line.slice(0, i)] || fail(line, 'No such unit');
      for (const x of split(line.slice(i + 1), ';')) { const [yo, en, pic] = split(x); if (!pic) fail(x, 'A word needs three parts'); if (!taught.has(yo.toLowerCase())) { taught.add(yo.toLowerCase()); u.basket.push({ yo, en, pic }); } } }
  };
  const city = (n, name, pic, about) => { levels.find(l => l.n === n).city = { name, pic, about }; };
  function culture(text) {
    let c = null;
    for (const line of text.split('\n').map(x => x.trim()).filter(Boolean)) {
      const k = line[0], f = split(line.slice(1));
      if (k === '@') { c = { pic: f[1], title: f[2], facts: [], say: [], ask: null, together: '' }; (byId[f[0]] || fail(line, 'No such unit')).culture = c; }
      else if (k === '-') c.facts.push(f[0]);
      else if (k === 'y') c.say.push({ yo: f[0], en: f[1] });
      else if (k === '?') c.ask = { q: f[0], right: f[1], wrong: f.slice(2) };
      else if (k === 'd') c.together = f[0];
      else fail(line, 'Unknown line');
    }
  }
  /* Everything of a unit that is said in Yoruba, for the recordings. */
  const said = u => [...u.words, ...u.basket, ...u.lines, ...u.swaps.flatMap(s => s.all), ...(u.tune || []), ...(u.story ? [u.story, ...u.story.lines] : []),
    ...u.talk.turns.flatMap(t => t.me ? [t, t.wrong] : [t]), ...u.asks, ...(u.culture?.say || []), ...(u.gym || [])];
  return { PEOPLE, PRAISE, SAY_AGAIN, levels, units, byId, level, more, basket, actions, city, culture, said };
})();
