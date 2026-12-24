/* Builds a course for Grade 2 and up from a plain-text lesson file, in the same four steps as Grade 1.
   The page loads play.js and practice.js from Grade1/, then pics.js, tools.js, make.js, this file, the lessons, and compact.js last.

     G1.write({ subject: 'g3-math', grade: 'Grade 3', name: 'Mathematics', about: '…' }, String.raw`…lessons…`)

   Each line of the lessons starts with a mark and a space. "|" separates its parts.
     ##  b | Numbers                a strand: its key and its name
     #   b1 | Title | B1.1 | Titre  a lesson: its id (NEVER change it: progress is saved under it), title, curriculum codes, French title
     !   the big idea, in one sentence
     -   something to learn (**bold** works)
     ~   a picture, as described in pics.js
     =   Title | step | step        a worked example, shown one step at a time
     "   Title | paragraph | …      something to read
     w   word : meaning             a word to know. In French lessons, the French and the English
     ?   something to try together
     g   a tip for the grown-up
     >   the activity:  sort | question | Bin: a; b; c | Bin: d; e
                        order | question | first; second; third
                        match | question | a = b; c = d         (use => when a has an = in it. French: match | question, to use the first six words)
                        tap | Tap the verbs | Which word is a verb? | Words with *stars* are the ones to tap.
                        fill | question | He *ran* home.; She *sang*. | extra word; extra word
     L   a hands-on tool from play.js or tools.js, such as  clock5  or  graph:Question:A,B,C
     m   number questions from make.js, such as  add:1000
     c   a quick-check question, 1, 2 or 3 a practice question that is easy, medium or hard:
           Question [[picture]] | right answer | wrong | wrong > why it is right
         With no wrong answers the child types the answer. Other answers to accept go after //.                    */
(function () {
  'use strict';
  var G1 = window.G1, el = G1.el;
  function parts(s) { return s.split('|').map(function (x) { return x.trim(); }); }
  function list(s) { return s.split(';').map(function (x) { return x.trim(); }).filter(Boolean); }

  function question(s) {
    var cut = s.lastIndexOf(' > '), why = cut < 0 ? '' : s.slice(cut + 3).trim(), p, pic;
    if (cut >= 0) s = s.slice(0, cut);
    s = s.replace(/\s*\[\[(.*?)\]\]/, function (all, x) { pic = x; return ''; });
    p = parts(s);
    return { q: p[0].replace(/ \/\/ /g, '\n'), a: p[1].replace(/\/\//g, '|'), others: p.slice(2), why: why, pic: pic };
  }
  function activity(l, s) {
    var p = parts(s);
    l.kind = p[0]; l.ask = p[1];
    if (p[0] === 'sort') l.bins = p.slice(2).map(function (b) { var i = b.indexOf(':'); return [b.slice(0, i).trim(), list(b.slice(i + 1))]; });
    if (p[0] === 'order') l.items = list(p[2]);
    if (p[0] === 'match') l.pairs = p[2] ? list(p[2]).map(function (x) { var by = x.indexOf(' => ') < 0 ? ' = ' : ' => ', i = x.indexOf(by); return [x.slice(0, i).trim(), x.slice(i + by.length).trim()]; }) : null;
    if (p[0] === 'tap') { l.one = p[2]; l.text = p[3]; }
    if (p[0] === 'fill') { l.gaps = list(p[2]).map(function (x) { return x.split('*'); }); l.more = list(p[3] || ''); }
  }

  G1.write = function (course, source) {
    var data = {}, l, id;
    G1.subject = course.subject;
    course.strands = {};
    source.split('\n').forEach(function (row) {
      var m = row.match(/^(##|[#!\-~="w?g>Lmc123]) (.*)$/), p;
      if (!m) { if (row.trim()) throw new Error('Not understood: ' + row); return; }
      var s = m[2].trim().replace(/"([^"]*)"/g, '“$1”').replace(/'/g, '’');
      switch (m[1]) {
        case '##': p = parts(s); course.strands[p[0]] = p[1]; break;
        case '#':
          p = parts(s);
          id = p[0];
          if (data[id]) throw new Error('Two lessons are called ' + p[0]);
          l = data[id] = { strand: p[0].replace(/\d+$/, ''), title: p[1], codes: p[2], french: p[3], learn: [], words: [], check: [], extra: [] };
          if (!course.strands[l.strand]) throw new Error('No strand for ' + p[0]);
          break;
        case '!': l.idea = s; break;
        case '-': case '~': case '=': case '"': l.learn.push([m[1], s]); break;
        case 'w': l.words.push(s.split(' : ')); break;
        case '?': l.together = s; break;
        case 'g': l.tip = s; break;
        case '>': activity(l, s); break;
        case 'L': l.lab = s; break;
        case 'm': l.make = G1.make(s, course.subject + id + s); break;
        case 'c': var q = question(s), c = [q.q, q.a].concat(q.others); c.why = q.why; c.pic = q.pic; l.check.push(c); break;
        default: var x = question(s); x.level = +m[1]; l.extra.push(x);
      }
    });
    Object.keys(data).forEach(function (id) {
      var d = data[id];
      if (d.kind === 'match' && !d.pairs) d.pairs = d.words.slice(0, 6);
      if (/fr$/.test(course.subject)) d.say = 'fr-CA';
    });
    G1.data = data;
    G1.course = course;
    course.build = build;
    course.grownUps = grownUps;
    course.sayable = sayable;
  };

  /* Text with **bold** and, in French lessons, « » around French. */
  function rich(tag, cls, s, parent) {
    var e = el(tag, cls, null, parent);
    s.split(/(\*\*.*?\*\*)/).forEach(function (x) { if (/^\*\*/.test(x)) el('strong', '', x.slice(2, -2), e); else e.append(x); });
    return e;
  }

  function build() {
    var main = el('main');
    document.body.insertBefore(main, document.querySelector('kl-next'));
    Object.keys(G1.data).forEach(function (id) {
      var d = G1.data[id], card = el('section', 'g1', null, el('div', '', null, main)), top = el('div', 'g1-top', null, card), fr = /fr$/.test(G1.subject);
      card.parentNode.hidden = true;
      card.dataset.key = G1.subject + '-' + id;
      el('span', 'g1-time', '⏱ About 15 minutes', top);
      G1.button('🔊 Read to me', null, top, 'g1-read');
      rich('p', 'g1-idea', d.idea, card);
      if (fr && d.words.length) words(card, d, true);
      var ul = null;
      d.learn.forEach(function (x) {
        if (x[0] === '-') { ul = ul || el('ul', 'g1-learn', null, card); rich('li', '', x[1], ul); return; }
        ul = null;
        if (x[0] === '~') G1.pic(x[1], card);
        if (x[0] === '=') example(card, parts(x[1]));
        if (x[0] === '"') { var box = el('article', 'g1-text', null, card), p = parts(x[1]);  el('h3', 'g1-h g1-readme', p[0], box); p.slice(1).forEach(function (t) { rich('p', 'g1-readme', t, box); }); if (fr) [].forEach.call(box.children, function (e) { e.lang = 'fr'; }); }
      });
      if (!fr && d.words.length) words(card, d, false);
      if (d.together) { el('h3', 'g1-h', '🤝 Try it together', card); rich('p', 'g1-try', d.together, card); }
      el('h3', 'g1-h', '✅ Quick check', card);
      d.check.forEach(function (c) {
        var q = el('fieldset', 'g1-q', null, card), opts;
        el('legend', '', c[0].replace(/\n/g, ' '), q);
        if (c.why) q.dataset.why = c.why;
        if (c.pic) G1.pic(c.pic, q);
        opts = el('div', 'g1-opts', null, q);
        c.slice(1).forEach(function (t, i) { var b = el('button', 'g1-opt', t, opts); b.type = 'button'; if (!i) b.setAttribute('data-ok', ''); });
        el('p', 'g1-msg', '', q).setAttribute('aria-live', 'polite');
      });
      el('div', 'g1-end', '', card).setAttribute('aria-live', 'polite');
      if (d.tip) { var tip = el('details', 'g1-more kl-more', null, card.parentNode); el('summary', '', 'For grown-ups', tip); rich('p', '', d.tip, tip); if (d.codes) el('p', 'kl-soft', 'Ontario curriculum: ' + d.codes, tip); }
    });
  }
  function words(card, d, french) {
    el('h3', 'g1-h', french ? 'Listen and say' : 'Words to know', card);
    var box = el('div', 'g1-words' + (french ? '' : ' g1-means'), null, card);
    d.words.forEach(function (w) {
      var p = el('div', 'ph', null, box), b = el('b', '', w[0], p);
      el('span', 'en', w[1], p);
      if (!french) return;
      b.lang = 'fr';
      G1.button('🔊', function () { G1.say([b]); }, p, 'g1-quiet').setAttribute('aria-label', 'Hear ' + w[0]);
    });
  }
  /* A worked example: the child thinks about each step before it is shown. */
  function example(card, p) {
    var box = el('div', 'g1-example', null, card), ol, next, at = 1;
    el('h3', 'g1-h g1-readme', p[0], box);
    ol = el('ol', '', null, box);
    p.slice(1).forEach(function (t, i) { rich('li', 'g1-readme', t, ol).hidden = i > 0; });
    if (p.length < 3) return;
    next = G1.button('Show the next step', function () {
      ol.children[at++].hidden = false;
      if (at === ol.children.length) next.remove();
    }, box, 'kl-btn-2');
  }

  function grownUps(more, strands, lessonsIn, titleOf, idOf) {
    el('p', 'kl-soft', 'What each lesson covers in the Ontario curriculum. Every lesson also has a tip for you under its first step.', more);
    strands.forEach(function (s) {
      el('h3', '', G1.course.strands[s], more);
      var ul = el('ul', 'g1-codes', null, more);
      lessonsIn(s).forEach(function (c) { var d = G1.data[idOf(c)]; el('li', '', titleOf(c) + (d.codes ? ' (' + d.codes + ')' : ''), ul); });
    });
  }

  var PART = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'] };
  var NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  var UNIT = { mm: 'millimetre', cm: 'centimetre', m: 'metre', km: 'kilometre', kg: 'kilogram', g: 'gram', mL: 'millilitre', L: 'litre' };
  function sayable(t) {
    return t.replace(/(\d+) (\d)\/(\d+)\b/g, '$1 and $2/$3').replace(/\b(\d+)\/(\d+)\b/g, function (all, a, b) { return PART[b] ? (NUM[a] || a) + ' ' + PART[b][a === '1' ? 0 : 1] : a + ' over ' + b; })
      .replace(/(\d) (mm|cm|km|kg|mL|m|g|L)(²?)(?![\p{L}\d])/gu, function (all, n, u, sq) { return n + (sq ? ' square ' : ' ') + UNIT[u] + (n === '1' && !/\d1 /.test(all) ? '' : 's'); })
      .replace(/ × /g, ' times ').replace(/(\d)\+(\d)/g, '$1 plus $2');
  }
})();
