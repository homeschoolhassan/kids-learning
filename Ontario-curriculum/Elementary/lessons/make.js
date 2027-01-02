/* Number questions for the mathematics lessons. A lesson asks for them with "m name:argument".
   Each lesson gets the same set every time (up to 16 a level), so that they can be checked and recorded. */
(function () {
  'use strict';
  var G1 = window.G1, R; /* R: the lesson's own random numbers, 0 to 1 */
  var NAMES = ['Amina', 'Leo', 'Zara', 'Sam', 'Maya', 'Noah', 'Hana', 'Kofi', 'Mei', 'Yusuf'];
  function rnd(a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function one(list) { return list[rnd(0, list.length - 1)]; }
  function mix(list) { var a = list.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* A question with choices: easy 2, medium 3, hard 4. */
  function ask(l, q, a, wrong, why, pic) {
    var o = [String(a)];
    mix(wrong.map(String)).forEach(function (w) { if (o.length <= l && o.indexOf(w) < 0) o.push(w); });
    return { q: q, a: String(a), o: o, why: why, pic: pic };
  }
  function type(q, a, why, pic) { return { q: q, a: String(a), why: why, pic: pic }; }
  function near(a, steps) { return (steps || [1, 2, 10, 9]).reduce(function (o, s) { if (a - s >= 0) o.push(a - s); o.push(a + s); return o; }, []); }
  function plural(n, w) { return n + ' ' + (n === 1 ? w : w + 's'); }
  function split(n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; }
  function time(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  function sum3(n) { return split(n).map(function (d, i) { return d * [100, 10, 1][i]; }).filter(Boolean).join(' + '); }

  var MAKE = {
    place: function (l, top) {
      top = +top;
      var n = rnd(top > 200 ? 112 : 23, top - 1), d = split(n), big = top > 200;
      if (l === 1) return ask(l, 'What number do the blocks show?', n, [n + 10, n + (big ? 100 : 1), d[2] !== d[1] ? d[0] * 100 + d[2] * 10 + d[1] : n + 1], 'Count the hundreds, then the tens, then the ones.', 'blocks:' + n);
      if (l === 2) { var i = d[0] && rnd(0, 1) ? 0 : d[1] ? 1 : 2, v = d[i] * [100, 10, 1][i]; if (!d[i] || d.filter(function (x) { return x === d[i]; }).length > 1) return null; return ask(l, 'What is the digit ' + d[i] + ' worth in ' + n + '?', v, [d[i], d[i] * 10, d[i] * 100], 'It is in the ' + ['hundreds', 'tens', 'ones'][i] + ' place.'); }
      if (rnd(0, 1)) return type('What number is ' + mix(sum3(n).split(' + ')).join(' + ') + '?', n, 'Put the hundreds first, then the tens, then the ones.');
      return ask(l, 'Which one is the same as ' + n + '?', sum3(n), [d.filter(Boolean).join(' + '), sum3(n + 10), sum3(n + 1), sum3(n + (d[0] > 8 ? 9 : 100))].filter(function (x) { return x !== sum3(n); }), 'Look at what each digit is worth.');
    },
    compare: function (l, top) {
      top = +top;
      var a = rnd(top / 10, top - 1), s = [a], d = split(a);
      if (l === 1) { var b = a + one([-10, 10, -100, 100, 1]) * (top < 300 ? 1 : 1); if (b < 1 || b > top) return null; return ask(1, 'Which number is greater?', Math.max(a, b), [Math.min(a, b)], 'Compare the biggest place first.'); }
      [d[0] * 100 + d[2] * 10 + d[1], a + 10, a - 1, a - 10, a + 9].forEach(function (x) { if (s.length < 4 && s.indexOf(x) < 0 && x > 0 && x <= top) s.push(x); });
      if (l === 2) { s = s.slice(0, 3); var least = rnd(0, 1), v = Math[least ? 'min' : 'max'].apply(null, s); return ask(2, 'Which number is the ' + (least ? 'least' : 'greatest') + '?', v, s.filter(function (x) { return x !== v; }), 'Compare the hundreds, then the tens, then the ones.'); }
      var up = s.slice(0, 3).sort(function (x, y) { return x - y; }), j = function (o) { return o.map(function (k) { return up[k]; }).join(', '); };
      return ask(3, 'Which list goes from least to greatest?', j([0, 1, 2]), [j([2, 1, 0]), j([1, 0, 2]), j([0, 2, 1])], 'Start with the smallest number.');
    },
    round: function (l) {
      var to = l === 1 ? 10 : l === 2 ? one([10, 100]) : 100, n = l === 1 ? rnd(11, 99) : rnd(101, 989);
      if (n % to === 0) return null;
      var a = Math.floor(n / to + .5) * to, other = a > n ? a - to : a + to, why = n + ' is between ' + Math.floor(n / to) * to + ' and ' + (Math.floor(n / to) + 1) * to + '.' + (n % to === to / 2 ? ' Halfway rounds up.' : '');
      if (l === 3 && rnd(0, 1)) return type('Round ' + n + ' to the nearest hundred.', a, why);
      return ask(l, 'Round ' + n + ' to the nearest ' + (to === 10 ? 'ten' : 'hundred') + '.', a, [other, a + 2 * to, to === 100 ? Math.round(n / 10) * 10 : other + 1], why);
    },
    skip: function (l, bys) {
      var b = one(bys.split(',').map(Number).filter(function (x, i, all) { return l > 1 || i < all.length / 2; })), top = b >= 50 ? 1000 : 200, k = rnd(0, 6), n = b * k, back = l === 3 && rnd(0, 1), s = [0, 1, 2, 3, 4].map(function (i) { return n + b * i; });
      if (s[4] > top) return null;
      if (back) s.reverse();
      var hole = l === 3 ? rnd(1, 3) : 4, a = s[hole], q = s.map(function (x, i) { return i === hole ? '____' : x; }).join(', ');
      return (l === 3 ? type : function (x, y, z) { return ask(l, x, y, near(a, [b, 1, 10]), z); })('Count ' + (back ? 'back ' : '') + 'by ' + b + 's. What is missing?\n' + q, a, 'Each jump is ' + b + '.');
    },
    add: function (l, top) {
      top = +top;
      var a, b;
      if (top <= 100) { a = rnd(l === 1 ? 10 : 15, 60); b = rnd(l === 1 ? 2 : 12, 39); } else { a = l === 1 ? rnd(10, 89) * 10 : rnd(110, 680); b = l === 1 ? rnd(1, 9) * 10 : rnd(l === 2 ? 11 : 105, 299); }
      var s = a + b, carry = a % 10 + b % 10 > 9 || Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 > 9;
      if (s > top || (l === 1 && carry && top <= 100) || (l === 3 && !carry)) return null;
      if (l === 3) return rnd(0, 2) ? type(a + ' + ' + b + ' = ?', s, 'Add the ones, then the tens, then the hundreds. Trade ten for one of the next place.') : type(one(NAMES) + ' has ' + a + ' stickers and gets ' + b + ' more. How many stickers is that?', s, a + ' + ' + b + ' = ' + s);
      return ask(l, a + ' + ' + b + ' = ?', s, near(s, [10, 100, 1].filter(function (x) { return x < top; })), 'Check: ' + s + ' − ' + b + ' = ' + a + '.');
    },
    sub: function (l, top) {
      top = +top;
      var a, b;
      if (top <= 100) { a = rnd(20, 99); b = rnd(l === 1 ? 2 : 11, a - 5); } else { a = l === 1 ? rnd(20, 99) * 10 : rnd(210, 990); b = l === 1 ? rnd(1, 9) * 10 : rnd(l === 2 ? 12 : 105, l === 2 ? 99 : a - 50); }
      var borrow = a % 10 < b % 10 || Math.floor(a / 10) % 10 < Math.floor(b / 10) % 10, d = a - b;
      if (d < 1 || (l === 1 && top <= 100 && borrow) || (l === 3 && !borrow)) return null;
      if (l === 3) return rnd(0, 2) ? type(a + ' − ' + b + ' = ?', d, 'Check by adding: ' + d + ' + ' + b + ' = ' + a + '.') : type('A shop has ' + a + ' beads. It sells ' + b + '. How many are left?', d, a + ' − ' + b + ' = ' + d);
      return ask(l, a + ' − ' + b + ' = ?', d, near(d, [10, 100, 1].filter(function (x) { return x < top; })), 'Check by adding: ' + d + ' + ' + b + ' = ' + a + '.');
    },
    mental: function (l, top) {
      top = +top;
      var a = rnd(top > 200 ? 101 : 11, top * .7), k = one(top > 200 ? [9, 99, 98, 30, 200] : [9, 19, 11, 20]), minus = l > 1 && rnd(0, 1), s = minus ? a - k : a + k, r = Math.round(k / 10) * 10;
      if (s < 1 || s > top) return null;
      var why = k === r ? 'Only the ' + (k >= 100 ? 'hundreds' : 'tens') + ' change.' : (minus ? 'Take away ' : 'Add ') + r + ', then ' + ((k < r) === !minus ? 'take away ' : 'add ') + Math.abs(r - k) + '.', q = a + (minus ? ' − ' : ' + ') + k + ' = ?';
      return l === 3 ? type(q, s, why) : ask(l, q, s, near(s, [1, 2, 10]), why);
    },
    times: function (l, tables) {
      var t = one(tables.split(',').map(Number)), n = rnd(l === 1 ? 1 : 2, l === 1 ? 5 : 10), p = t * n;
      if (l === 1) return n > 5 || t > 6 ? ask(1, n + ' × ' + t + ' = ?', p, [p + t, p - t, n + t], 'That is ' + n + ' groups of ' + t + '.') : ask(1, 'Which fact does this show?', n + ' × ' + t + ' = ' + p, [n + ' + ' + t + ' = ' + (n + t), n + ' × ' + (t + 1) + ' = ' + n * (t + 1)], plural(n, 'row') + ' of ' + t + ' make ' + p + '.', 'array:' + n + 'x' + t);
      if (l === 2) return ask(2, n + ' × ' + t + ' = ?', p, [p + t, p - t, n + t, p + 1], n + ' groups of ' + t + ' make ' + p + '.');
      return rnd(0, 1) ? type('____ × ' + t + ' = ' + p, n, 'How many groups of ' + t + ' make ' + p + '?') : type(one(NAMES) + ' has ' + n + ' bags with ' + t + ' marbles in each. How many marbles?', p, n + ' × ' + t + ' = ' + p);
    },
    divide: function (l, tables) {
      var t = one(tables.split(',').map(Number)), n = rnd(2, l === 1 ? 5 : 10), p = t * n, why = n + ' × ' + t + ' = ' + p + ', so ' + p + ' ÷ ' + t + ' = ' + n + '.';
      if (l === 1) return t > 5 ? null : ask(1, 'Share ' + p + ' equally into ' + t + ' groups. How many in each?', n, [n + 1, n - 1, p - t], why, 'groups:' + t + 'x' + n);
      if (l === 2) return ask(2, p + ' ÷ ' + t + ' = ?', n, [n + 1, n - 1, n + 2, p - t], why);
      return rnd(0, 1) ? type(p + ' ÷ ____ = ' + n, t, why) : type(p + ' apples go into bags of ' + t + '. How many bags?', n, why);
    },
    remainder: function (l) {
      var t = rnd(2, l === 1 ? 3 : 6), n = rnd(2, 6), r = rnd(1, t - 1), p = t * n + r;
      var why = t + ' × ' + n + ' = ' + t * n + ', and ' + r + ' more ' + (r === 1 ? 'makes ' : 'make ') + p + '.';
      if (l === 3) return type(p + ' children ride in cars that hold ' + t + '. How many cars do they need?', n + 1, n + ' cars hold only ' + t * n + ' children, so one more car is needed.');
      return ask(l, 'Share ' + p + ' equally among ' + t + ' children. How many are left over?', r, [r + 1, r - 1, n, t].filter(function (x) { return x !== r; }), why);
    },
    frac: function (l, dens) {
      var d = one(dens.split(',').map(Number)), n = rnd(1, d - 1), a = n + '/' + d;
      if (l === 1) return ask(1, 'What fraction is coloured?', a, [d + '/' + n, (d - n) + '/' + d, n + '/' + (d + 1)].filter(function (x) { return x !== a; }), n + ' of the ' + d + ' equal parts ' + (n === 1 ? 'is' : 'are') + ' coloured.', (rnd(0, 1) ? 'part:' : 'pie:') + a);
      if (l === 2) return ask(2, 'What fraction is NOT coloured?', (d - n) + '/' + d, [a, d + '/' + n, (d - n) + '/' + n].filter(function (x) { return x !== (d - n) + '/' + d; }), 'Count the white parts out of ' + d + '.', 'part:' + a);
      return type('How many ' + { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 8: 'eighths', 10: 'tenths' }[d] + ' do you add to ' + a + ' to make one whole?', d - n, a + ' + ' + (d - n) + '/' + d + ' = ' + d + '/' + d);
    },
    time: function (l, step) {
      var h = rnd(1, 12), m = rnd(0, 60 / +step - 1) * +step;
      if (l < 3 || +step >= 15) { if (l === 1 && +step < 15) m = rnd(0, 11) * 5; return ask(l, 'What time is it?', time(h, m), [time(h % 12 + 1, m), time(Math.floor(m / 5) || 12, h * 5 % 60), time(h, (m + 5 * rnd(1, 5)) % 60), time((h + 10) % 12 + 1, m)], 'The short red hand shows the hour. The long blue hand shows the minutes.', 'clock:' + h + ',' + m); }
      m = rnd(0, 11) * 5; var k = one([15, 20, 25, 30, 45]), t = h * 60 + m + k, e = time((Math.floor(t / 60) - 1) % 12 + 1, t % 60);
      return ask(3, 'It is ' + time(h, m) + '. What time will it be in ' + k + ' minutes?', e, [time(h, (m + k) % 60), time(h % 12 + 1, m), time(h % 12 + 1, (m + k) % 60), time(h, (m + k + 5) % 60)], 'Count on ' + k + ' minutes.');
    },
    cents: function (l, top) {
      var c = [], n = rnd(2, l + 2), s = 0; top = +top || 200;
      for (var i = 0; i < n; i++) { var v = one(l === 1 ? [5, 10] : top > 200 ? [5, 10, 25, 100, 200] : [5, 10, 25]); c.push(v); s += v; }
      if (s > top) return null;
      c.sort(function (x, y) { return y - x; });
      var tag = function (v) { return v < 100 ? v + '¢' : '$' + Math.floor(v / 100) + '.' + (v % 100 < 10 ? '0' : '') + v % 100; };
      return ask(l, 'How much money is this?', tag(s), near(s, [5, 10, 25]).filter(Boolean).map(tag), 'Start with the biggest. Then count on.', 'money:' + c.map(function (v) { return v >= 100 ? '$' + v / 100 : v; }).join(','));
    },
    change: function (l) {
      if (l === 1) { var p = rnd(1, 19) * 5; return ask(1, 'A pencil costs ' + p + '¢. You pay $1. How much change?', 100 - p + '¢', [105 - p + '¢', p + '¢', 90 - p > 0 ? 90 - p + '¢' : '10¢'].filter(function (x) { return x !== 100 - p + '¢'; }), p + '¢ and ' + (100 - p) + '¢ make $1.'); }
      var paid = one(l === 2 ? [10, 20] : [20, 50, 100]), c = rnd(2, paid - 1), what = one(['book', 'hat', 'game', 'ball', 'puzzle']);
      return (l === 3 ? type : function (q, a, w) { return ask(2, q, '$' + a, ['$' + (a + 1), '$' + (a + 10), '$' + c, '$' + (a + 2)].filter(function (x) { return x !== '$' + a; }), w); })('A ' + what + ' costs $' + c + '. You pay with $' + paid + '. How many dollars of change do you get?', paid - c, 'Count up from ' + c + ' to ' + paid + '.');
    },
    area: function (l) {
      var w = rnd(2, l === 1 ? 4 : 8), h = rnd(2, l === 1 ? 3 : 5), a = w * h;
      if (l < 3) return ask(l, 'What is the area? Each square is 1 cm².', a + ' cm²', [a + w + ' cm²', 2 * (w + h) + ' cm²', w + h + ' cm²', a + 1 + ' cm²'].filter(function (x) { return x !== a + ' cm²'; }), h + ' rows of ' + w + ' squares make ' + a + '.', 'grid:' + w + ',' + h);
      return type('A rug is ' + w + ' m long and ' + h + ' m wide. How many square metres does it cover?', a, h + ' rows of ' + w + ' make ' + a + '.');
    },
    perimeter: function (l) {
      var w = rnd(2, l === 1 ? 5 : 12), h = rnd(1, l === 1 ? 4 : 9), p = 2 * (w + h);
      if (l === 1) return ask(1, 'Each side of a square is 1 cm. How far is it all the way around?', p + ' cm', [w * h + ' cm', w + h + ' cm', p + 2 + ' cm'].filter(function (x) { return x !== p + ' cm'; }), w + ' + ' + h + ' + ' + w + ' + ' + h + ' = ' + p, 'grid:' + w + ',' + h);
      if (l === 2) return ask(2, 'A garden is ' + w + ' m long and ' + h + ' m wide. What is its perimeter?', p + ' m', [w * h + ' m', w + h + ' m', p + 2 + ' m', p - 2 + ' m'].filter(function (x) { return x !== p + ' m'; }), 'Add all four sides: ' + w + ' + ' + h + ' + ' + w + ' + ' + h + ' = ' + p + '.');
      return w === h ? type('A square has a perimeter of ' + 4 * w + ' cm. How long is one side, in centimetres?', w, '4 × ' + w + ' = ' + 4 * w) : type('A rectangle has a perimeter of ' + p + ' cm. One side is ' + w + ' cm. How long is the side next to it, in centimetres?', h, 'Two sides of ' + w + ' make ' + 2 * w + '. The other two share ' + 2 * h + '.');
    },
    pattern: function (l, kind) {
      var up = one(kind === 'small' ? [2, 5, 10, 3] : [3, 4, 6, 25, 50, 20]), start = rnd(1, 20), down = l > 1 && rnd(0, 1), s = [0, 1, 2, 3, 4].map(function (i) { return start + up * i; });
      if (l === 3 && kind !== 'small' && rnd(0, 1)) { start = rnd(1, 5); s = [1, 2, 4, 8].map(function (x) { return x * start; }); return type('What comes next?\n' + s.join(', ') + ', ____', start * 16, 'Each number is double the one before.'); }
      if (down) s.reverse();
      if (l === 2 && rnd(0, 1)) return ask(2, 'What is the rule?\n' + s.slice(0, 4).join(', '), (down ? 'Subtract ' : 'Add ') + up, [(down ? 'Add ' : 'Subtract ') + up, (down ? 'Subtract ' : 'Add ') + (up + 1), (down ? 'Subtract ' : 'Add ') + (up - 1)], 'Look at how much it changes each time.');
      return (l === 3 ? type : function (q, a, w) { return ask(l, q, a, near(a, [1, up, 2]), w); })('What comes next?\n' + s.slice(0, 4).join(', ') + ', ____', s[4], (down ? 'Subtract ' : 'Add ') + up + ' each time.');
    },
    equal: function (l, top) {
      top = +top;
      var s = rnd(top / 5, l === 1 ? top / 2 : top), a = rnd(1, s - 1), b = rnd(1, s - 1);
      if (a === b || a === s - b) return null;
      if (l === 1) return ask(1, 'What number makes it balance?', s - a, near(s - a, [1, 2, 10]), a + ' + ' + (s - a) + ' = ' + s, 'scale:' + a + ' + ?;' + s);
      if (l === 2) return ask(2, a + ' + ' + (s - a) + ' = ' + b + ' + ____', s - b, near(s - b, [1, 2, 10]).concat(s), 'Both sides make ' + s + '.');
      return type(a + ' + ' + (s - a) + ' = ' + b + ' + ____', s - b, 'Both sides make ' + s + '.');
    },
    mean: function (l) {
      var k = l === 1 ? 2 : l === 2 ? 3 : 4, m = rnd(3, 9), s = []; while (s.length < k) s.push(m);
      for (var i = 0; i < 4; i++) { var a = rnd(0, k - 1), b = rnd(0, k - 1), x = rnd(1, 2); if (s[a] > x + 1) { s[a] -= x; s[b] += x; } }
      if (s.every(function (x) { return x === m; })) return null;
      var why = 'Add them to get ' + m * k + '. Share it into ' + k + ' equal groups.', q = 'What is the mean of these numbers?\n' + s.join(', ');
      return l === 3 ? type(q, m, why) : ask(l, q, m, [m + 1, m - 1, m * k, Math.max.apply(null, s)].filter(function (x) { return x !== m; }), why);
    },
    bars: function (l, step) {
      var set = one([['Favourite pets', 'pet', 'Dog', 'Cat', 'Fish', 'Bird'], ['Books read', 'child', 'Zara', 'Leo', 'Kofi', 'Mei'], ['Favourite sports', 'sport', 'Soccer', 'Hockey', 'Swimming', 'Tag'], ['Fruit sold', 'fruit', 'Apples', 'Pears', 'Plums', 'Limes']]), n = set.slice(2);
      step = +step; var v = []; while (v.length < 4) { var x = rnd(1, 9) * step; if (v.indexOf(x) < 0) v.push(x); }
      var pic = 'bars:' + set[0] + ';' + n.map(function (y, i) { return y + '=' + v[i]; }).join(',') + ';' + step, i = rnd(0, 3), j = (i + rnd(1, 3)) % 4;
      if (l === 1) return ask(1, 'What number does the bar for ' + n[i] + ' show?', v[i], [v[i] / step, v[i] + step, v[j]].filter(function (x) { return x !== v[i]; }), 'Go across from the top of the bar to the scale.', pic);
      if (l === 2) return ask(2, 'Which bar shows the ' + (rnd(0, 1) ? 'most' : 'least') + '?', 0, [], '', pic);
      return type('How many more does ' + n[v[i] > v[j] ? i : j] + ' have than ' + n[v[i] > v[j] ? j : i] + '?', Math.abs(v[i] - v[j]), 'Subtract: ' + Math.max(v[i], v[j]) + ' − ' + Math.min(v[i], v[j]) + '.', pic);
    },
    units: function (l) {
      var u = one([['cm', 'mm', 10], ['m', 'cm', 100], ['km', 'm', 1000]]), n = rnd(1, u[2] === 1000 ? 1 : 9), full = { mm: 'millimetres', cm: 'centimetres', m: 'metres' };
      if (l === 1) { var t = one([['a pencil', 'cm'], ['a classroom', 'm'], ['the drive to another city', 'km'], ['the thickness of a coin', 'mm'], ['a football field', 'm'], ['a book', 'cm'], ['an ant', 'mm'], ['the length of a highway', 'km']]); return ask(1, 'Which unit is best to measure ' + t[0] + '?', t[1], ['mm', 'cm', 'm', 'km'].filter(function (x) { return x !== t[1] && !(x === 'cm' && t[1] === 'mm') && !(x === 'mm' && t[1] === 'cm'); }), 'Think about how big it is.'); }
      if (l === 3 && u[2] < 1000) return type('How many ' + full[u[1]] + ' are in ' + n + ' ' + u[0] + '?', n * u[2], '1 ' + u[0] + ' = ' + u[2] + ' ' + u[1]);
      return ask(l, n + ' ' + u[0] + ' = ?', n * u[2] + ' ' + u[1], [n * u[2] * 10 + ' ' + u[1], n * u[2] / 10 + ' ' + u[1], n + ' ' + u[1]].filter(function (x) { return x !== n * u[2] + ' ' + u[1]; }), '1 ' + u[0] + ' = ' + u[2] + ' ' + u[1]);
    },
    ratio: function (l) {
      var k = one([2, 5, 10]), n = rnd(2, l === 1 ? 4 : 9), t = one([['cup of rice', 'cups of water', 2], ['bike', 'wheels', 2], ['hand', 'fingers', 5], ['nickel', 'pennies', 5], ['dime', 'pennies', 10], ['box', 'crayons', 10]].filter(function (x) { return x[2] === k; })), why = n + ' × ' + k + ' = ' + n * k, q = 'There ' + (k === 1 ? 'is ' : 'are ') + k + ' ' + t[1] + ' for every ' + t[0] + '. How many ' + t[1] + ' for ' + n + '?';
      return l === 3 ? type(q, n * k, why) : ask(l, q, n * k, [n + k, (n + 1) * k, (n - 1) * k, n], why);
    },

    /* ---------- Grade 2 ---------- */
    /* Facts to 20, such as 8 + 7 and 15 − 8. */
    facts: function (l) {
      var a = rnd(2, 10), b = rnd(2, 10), s = a + b;
      if (l === 1 ? s > 12 : s < 9) return null;
      var minus = rnd(0, 1), x = minus ? s : a, y = minus ? a : b, ans = minus ? b : s, sign = minus ? ' − ' : ' + ', why = minus ? 'Think: ' + a + ' + ' + b + ' = ' + s + '.' : a === b ? 'This is a double.' : Math.abs(a - b) === 1 ? 'Double ' + Math.min(a, b) + ' and add 1.' : 'Check: ' + s + ' − ' + b + ' = ' + a + '.';
      if (l === 3) return rnd(0, 1) ? type(x + sign + y + ' = ?', ans, why) : type((minus ? x : '____') + sign + (minus ? '____' : y) + ' = ' + (minus ? ans : s), a, why);
      return ask(l, x + sign + y + ' = ?', ans, near(ans, [1, 2, 3]), why);
    },
    /* Adding and taking away to 100. */
    hundred: function (l, kind) {
      var minus = kind === 'sub', a = rnd(l === 1 ? 11 : 14, 88), b = rnd(l === 1 ? 2 : 11, l === 1 ? 30 : 75), trade = minus ? a % 10 < b % 10 : a % 10 + b % 10 > 9, ans = minus ? a - b : a + b;
      if (ans < 3 || ans > 100 || (l === 1 && trade) || (l === 3 && !trade)) return null;
      var why = minus ? 'Check by adding: ' + ans + ' + ' + b + ' = ' + a + '.' : 'Tens first, then ones. Then put them together.', q = a + (minus ? ' − ' : ' + ') + b + ' = ?';
      if (l < 3) return ask(l, q, ans, near(ans, [1, 10, 2]), why);
      return rnd(0, 1) ? type(q, ans, why) : minus ? type(one(NAMES) + ' has ' + a + ' cards and gives away ' + b + '. How many cards are left?', ans, a + ' − ' + b + ' = ' + ans) : type(one(NAMES) + ' has ' + a + ' shells and finds ' + b + ' more. How many shells now?', ans, a + ' + ' + b + ' = ' + ans);
    },
    /* Counting to 200 by the numbers in bys. */
    count: function (l, bys) {
      var b = one(bys.split(',').map(Number)), k = rnd(0, 200 / b - 3), len = Math.min(5, 200 / b - k + 1), s = [], back = l === 3 && rnd(0, 1);
      while (s.length < len) s.push(b * (k + s.length));
      if (back) s.reverse();
      var hole = l < 2 ? len - 1 : rnd(1, len - 1), a = s[hole], q = 'Count ' + (back ? 'back ' : '') + 'by ' + b + 's. What number is missing?\n' + s.map(function (x, i) { return i === hole ? '____' : x; }).join(', ');
      return l === 3 ? type(q, a, 'Each number is ' + b + (back ? ' less.' : ' more.')) : ask(l, q, a, near(a, [b / 5 > 1 ? 5 : 1, 10, b * 2]), 'Each number is ' + b + ' more.');
    },
    even: function (l) {
      var n = rnd(l === 1 ? 1 : 11, l === 1 ? 20 : 99), odd = n % 2, why = 'Look at the ones: ' + n % 10 + ' is ' + (n % 10 % 2 ? 'odd' : 'even') + '.';
      if (l === 1) return ask(1, 'Is ' + n + ' even or odd?', odd ? 'odd' : 'even', [odd ? 'even' : 'odd'], why);
      if (l === 3 && rnd(0, 1)) return type('What is the next ' + (odd ? 'odd' : 'even') + ' number after ' + n + '?', n + 2, 'Skip one number each time.');
      var o = []; while (o.length < l) { var x = rnd(11, 99); if (x % 2 !== odd && o.indexOf(x) < 0) o.push(x); }
      return ask(l, 'Which number is ' + (odd ? 'odd' : 'even') + '?', n, o, why);
    },
    groups: function (l) {
      var n = rnd(2, 5), t = l === 1 ? rnd(2, 4) : one([2, 3, 4, 5, 10]), p = n * t, sum = Array(n + 1).join(' + ' + t).slice(3);
      if (l === 1) return ask(1, 'How many dots are there in all?', p, [p + t, p - 1, n + t].filter(function (x) { return x !== p; }), sum + ' = ' + p, 'groups:' + n + 'x' + t);
      if (l === 2) return t > 5 ? null : ask(2, 'What does the picture show?', n + ' groups of ' + t, [n + 1 + ' groups of ' + t, n + ' groups of ' + (t + 1), n + ' and ' + t].filter(function (x) { return x !== n + ' groups of ' + t; }), sum + ' = ' + p, 'groups:' + n + 'x' + t);
      return rnd(0, 1) ? type(n + ' bags have ' + t + ' oranges each. How many oranges are there?', p, sum + ' = ' + p) : ask(3, 'Which is the same as ' + sum + '?', n + ' groups of ' + t, [n + 1 + ' groups of ' + t, n + ' groups of ' + (t + 1), n + ' + ' + t, n - 1 + ' groups of ' + t], t + ' is there ' + n + ' times.');
    },
    /* Sharing up to 12 things. */
    sharing: function (l) {
      var k = one([2, 3, 4, 6]), each = rnd(1, Math.floor(12 / k)), p = k * each, what = one(['crackers', 'grapes', 'stickers', 'crayons', 'blocks']), why = k + ' groups of ' + each + ' make ' + p + '.';
      if (each === 1 && l > 1) return null;
      if (l === 1) return ask(1, 'Share ' + p + ' ' + what + ' among ' + k + ' friends. How many does each friend get?', each, [each + 1, k, p].filter(function (x) { return x !== each; }), why, 'groups:' + k + 'x' + each);
      if (l === 2) return ask(2, 'Share ' + p + ' ' + what + ' equally among ' + k + ' friends. How many does each friend get?', each, [each + 1, each - 1, p - k, each + 2].filter(function (x) { return x !== each; }), why);
      return type(rnd(0, 1) ? 'Put ' + p + ' ' + what + ' into groups of ' + each + '. How many groups do you make?' : 'Some friends share ' + p + ' ' + what + '. Each friend gets ' + each + '. How many friends are there?', k, why);
    },
    /* Coins up to 200 cents. */
    coins: function (l) {
      var c = [], n = rnd(2, l + 2), s = 0;
      for (var i = 0; i < n; i++) { var v = one(l === 1 ? [5, 10] : l === 2 ? [5, 10, 25] : [5, 10, 25, 25, 100]); c.push(v); s += v; }
      if (s > 200) return null;
      c.sort(function (x, y) { return y - x; });
      var pic = 'money:' + c.map(function (v) { return v >= 100 ? '$1' : v; }).join(',');
      return l === 3 ? type('How many cents is this?', s, 'Start with the biggest coin. Then count on.', pic) : ask(l, 'How many cents is this?', s + '¢', near(s, [5, 10, 25]).filter(Boolean).map(function (x) { return x + '¢'; }), 'Start with the biggest coin. Then count on.', pic);
    },
    ruler: function (l) {
      var from = l === 3 ? rnd(1, 4) : 0, n = rnd(2, 10 - from), what = one(['pencil', 'ribbon', 'key', 'leaf', 'worm']);
      return l === 3 ? type('How many centimetres long is the ' + what + '? Look where it starts!', n, 'It goes from ' + from + ' to ' + (from + n) + '.', 'ruler:' + from + ',' + (from + n)) : ask(l, 'How long is the ' + what + '?', n + ' cm', near(n, [1, 2]).filter(Boolean).map(function (x) { return x + ' cm'; }), 'It starts at 0. Read the number at the other end.', 'ruler:0,' + n);
    }
  };
  /* The bars question that asks for a name needs the numbers it was drawn with. */
  var bars = MAKE.bars;
  MAKE.bars = function (l, step) {
    var q = bars(l, step);
    if (l !== 2) return q;
    var d = q.pic.split(';')[1].split(',').map(function (x) { return x.split('='); }).sort(function (x, y) { return y[1] - x[1]; }), most = /most/.test(q.q);
    return ask(2, q.q, d[most ? 0 : 3][0], d.slice(most ? 1 : 0, most ? 4 : 3).map(function (x) { return x[0]; }), 'Compare how tall the bars are.', q.pic);
  };

  /* spec: "add:1000". seed: anything that is different for each lesson. Gives [, easy, medium, hard]. */
  G1.make = function (spec, seed) {
    var i = (spec + ':').indexOf(':'), f = MAKE[spec.slice(0, i)], s = 7;
    for (var c = 0; c < seed.length; c++) s = (s * 31 + seed.charCodeAt(c)) >>> 0;
    R = function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    return [0, 1, 2, 3].map(function (l) {
      var out = [], seen = {};
      for (var n = 0; l && n < 400 && out.length < 16; n++) {
        var q = f(l, spec.slice(i + 1));
        if (!q || seen[q.q + q.pic] || (q.o && q.o.length < Math.min(l + 1, 3))) continue;
        seen[q.q + q.pic] = true;
        out.push(q);
      }
      return out;
    });
  };
})();
