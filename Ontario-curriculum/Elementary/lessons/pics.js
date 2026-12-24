/* Pictures for the lessons and questions of Grade 2 and up. A lesson file names one with a short text:
     blocks:347                     hundreds, tens and ones
     array:3x4                      3 rows of 4 dots             groups:3x4   3 rings with 4 dots each
     line:0,100,10;30;30>50         a number line from 0 to 100 by 10s, a dot on 30, a jump from 30 to 50
     frac:3/4,6/8                   fraction bars with labels    part:3/4     one bar, no label      pie:3/4   a circle, no label
     clock:3,25
     bars:Title;Dogs=4,Cats=6;2     a bar graph with a scale of 2
     picto:Title;⭐=2;Mon=3,Tue=2.5  a pictograph where one picture means 2
     grid:5,3                       a rectangle of squares       cells:##.|###   any shape made of squares
     table:Name,Score;Ali,4         a table. The first row is the heading
     venn:Can fly;Has fur;robin;bat;cat
     solid:cube                     cube, prism, pyramid, cylinder, cone, sphere
     poly:5                         a shape with 5 equal sides
     money:$5,$2,25,10              bills and coins
     scale:3 + 4;7                  a balance with two sides
     flow:seed>sprout>plant         steps with arrows
     code:repeat 3|  forward 1      lines of code
     map:5,4;🏫=2,3;🌳=4,1           a grid map with letters, numbers and a compass
     ruler:0,7                      a ruler, with something that goes from 0 cm to 7 cm
     notes:q,q,h,ee,w,r             music notes: quarter, half, two eighths, whole, rest
     show:🌱🌿                       one or more big pictures                                         */
(function () {
  'use strict';
  var G1 = window.G1 = window.G1 || {}, INK = '#16243f', HUE = ['#1e63d6', '#e0662b', '#2a8f4c', '#8a46b4', '#c23a6b', '#0d7d86'];
  function svg(w, h, body, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + w + 'px" role="img" aria-label="' + esc(label) + '">' + body + '</svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function text(x, y, s, size, more) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 16) + '" text-anchor="middle" fill="' + INK + '" ' + (more || '') + '>' + esc(s) + '</text>'; }
  function rect(x, y, w, h, fill, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function line(a, b, c, d, w, colour) { return '<path d="M' + a + ' ' + b + 'L' + c + ' ' + d + '" stroke="' + (colour || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round"/>'; }
  function pairs(s) { return s.split(',').map(function (x) { var i = x.lastIndexOf('='); return [x.slice(0, i), +x.slice(i + 1)]; }); }
  function bar(n, d, y, w, fill) {
    var out = '';
    for (var i = 0; i < d; i++) out += rect(4 + i * w / d, y, w / d, 40, i < n ? fill : '#fff', 'stroke="' + INK + '" stroke-width="2"');
    return out;
  }

  var PIC = {
    blocks: function (a) {
      var n = +a, H = Math.floor(n / 100), T = Math.floor(n / 10) % 10, O = n % 10, x = 4, out = '', i, k;
      for (i = 0; i < H; i++) {
        var hx = x + (i % 5) * 62, hy = 4 + Math.floor(i / 5) * 64, g = '';
        for (k = 1; k < 10; k++) g += 'M' + (hx + k * 5.6) + ' ' + hy + 'v56M' + hx + ' ' + (hy + k * 5.6) + 'h56';
        out += rect(hx, hy, 56, 56, '#8db8f5', 'stroke="#1e4f9c" stroke-width="2"') + '<path d="' + g + '" stroke="#1e4f9c" stroke-width=".6"/>';
      }
      if (H) x += Math.min(H, 5) * 62 + 12;
      for (i = 0; i < T; i++) {
        var g2 = '';
        for (k = 1; k < 10; k++) g2 += 'M' + (x + i * 13) + ' ' + (4 + k * 5.6) + 'h8';
        out += rect(x + i * 13, 4, 8, 56, '#ffc56b', 'stroke="#8f5400" stroke-width="1.500"') + '<path d="' + g2 + '" stroke="#8f5400" stroke-width=".8"/>';
      }
      if (T) x += T * 13 + 12;
      for (i = 0; i < O; i++) out += rect(x + (i % 3) * 13, 4 + Math.floor(i / 3) * 13, 9, 9, '#8fd6a0', 'stroke="#1c6b33" stroke-width="1.500"');
      if (O) x += Math.min(O, 3) * 13;
      return svg(Math.max(60, x + 4), H > 5 ? 128 : 66, out, 'Base ten blocks: ' + H + ' hundreds, ' + T + ' tens, ' + O + ' ones');
    },
    array: function (a) {
      var p = a.split('x'), r = +p[0], c = +p[1], out = '', s = 26;
      for (var i = 0; i < r * c; i++) out += '<circle cx="' + (16 + (i % c) * s) + '" cy="' + (16 + Math.floor(i / c) * s) + '" r="9" fill="' + HUE[Math.floor(i / c) % 2] + '"/>';
      return svg(c * s + 6, r * s + 6, out, r + ' rows of ' + c + ' dots');
    },
    groups: function (a) {
      var p = a.split('x'), g = +p[0], n = +p[1], out = '', per = Math.min(g, 5);
      for (var i = 0; i < g; i++) {
        var x = 44 + (i % per) * 88, y = 44 + Math.floor(i / per) * 88;
        out += '<circle cx="' + x + '" cy="' + y + '" r="40" fill="#fff6dc" stroke="' + INK + '" stroke-width="2"/>';
        for (var k = 0; k < n; k++) out += '<circle cx="' + (x - 20 + (k % 4) * 13.500 + (n < 4 ? (4 - n) * 6.750 : 0)) + '" cy="' + (y - (Math.ceil(n / 4) - 1) * 7 + Math.floor(k / 4) * 14) + '" r="5" fill="' + HUE[1] + '"/>';
      }
      return svg(per * 88, Math.ceil(g / per) * 88, out, g + ' groups of ' + n);
    },
    line: function (a) {
      var p = a.split(';'), r = p[0].split(',').map(Number), w = 560, at = function (v) { return 24 + (v - r[0]) * (w - 48) / (r[1] - r[0]); };
      var out = line(12, 70, w - 12, 70, 3), many = (r[1] - r[0]) / r[2] > 12, i = 0;
      for (var v = r[0]; v <= r[1] + 1e-9; v += r[2], i++) out += line(at(v), 62, at(v), 78, 2) + (many && i % 2 ? '' : text(at(v), 98, v, 16));
      p.slice(1).forEach(function (m) {
        var j = m.split('>');
        if (j.length > 1) {
          var x1 = at(+j[0]), x2 = at(+j[1]), h = Math.min(46, 20 + Math.abs(x2 - x1) / 5), d = +j[1] - +j[0];
          out += '<path d="M' + x1 + ' 60Q' + (x1 + x2) / 2 + ' ' + (60 - h * 1.7) + ' ' + x2 + ' 60" fill="none" stroke="' + HUE[1] + '" stroke-width="3"/><path d="M' + (x2 - (d > 0 ? 9 : -9)) + ' 50L' + x2 + ' 60l' + (d > 0 ? -3 : 3) + ' -13z" fill="' + HUE[1] + '"/>' + text((x1 + x2) / 2, 56 - h * .85, (d > 0 ? '+' : '−') + Math.abs(d), 15, 'font-weight="700"');
        } else {
          var q = m.split('=');
          out += '<circle cx="' + at(+q[0]) + '" cy="70" r="8" fill="' + HUE[0] + '"/>' + text(at(+q[0]), 48, q[1] || '', 18, 'font-weight="700"');
        }
      });
      return svg(w, 104, out, 'A number line from ' + r[0] + ' to ' + r[1]);
    },
    frac: function (a) {
      var out = '', list = a.split(',');
      list.forEach(function (f, i) { var p = f.split('/'); out += bar(+p[0], +p[1], 4 + i * 52, 330, ['#8db8f5', '#ffc56b', '#8fd6a0', '#e4b0ea'][i % 4]) + text(368, 32 + i * 52, f, 22, 'font-weight="700"'); });
      return svg(400, list.length * 52, out, 'Fraction bars: ' + list.join(', '));
    },
    part: function (a) { var p = a.split('/'); return svg(340, 50, bar(+p[0], +p[1], 4, 330, '#8db8f5'), 'A bar cut into equal parts, some coloured'); },
    pie: function (a) {
      var p = a.split('/').map(Number), out = '<circle cx="75" cy="75" r="68" fill="#fff" stroke="' + INK + '" stroke-width="2"/>', t = 2 * Math.PI / p[1];
      for (var i = 0; i < p[1]; i++) {
        var x = 75 + 68 * Math.sin(i * t), y = 75 - 68 * Math.cos(i * t);
        if (i < p[0]) out += p[1] === 1 ? '<circle cx="75" cy="75" r="68" fill="#ffc56b"/>' : '<path d="M75 75L' + x + ' ' + y + 'A68 68 0 ' + (t > Math.PI ? 1 : 0) + ' 1 ' + (75 + 68 * Math.sin((i + 1) * t)) + ' ' + (75 - 68 * Math.cos((i + 1) * t)) + 'z" fill="#ffc56b"/>';
        out += line(75, 75, x, y, 2);
      }
      return svg(150, 150, out, 'A circle cut into equal parts, some coloured');
    },
    clock: function (a) {
      var p = a.split(',').map(Number), out = '<circle cx="90" cy="90" r="85" fill="#fff" stroke="' + INK + '" stroke-width="4"/>', i;
      for (i = 0; i < 60; i++) { var r = i * Math.PI / 30, s = i % 5 ? 79 : 75; out += line(90 + s * Math.sin(r), 90 - s * Math.cos(r), 90 + 82 * Math.sin(r), 90 - 82 * Math.cos(r), i % 5 ? 1 : 3); }
      for (i = 1; i <= 12; i++) out += text((90 + 62 * Math.sin(i * Math.PI / 6)).toFixed(1), (96 - 62 * Math.cos(i * Math.PI / 6)).toFixed(1), i, 17, 'font-weight="700"');
      out += '<g stroke-linecap="round"><path class="h" d="M90 90V52" stroke="#c62828" stroke-width="7" transform="rotate(' + (p[0] * 30 + p[1] / 2) + ' 90 90)"/><path class="m" d="M90 90V24" stroke="#1e63d6" stroke-width="4" transform="rotate(' + p[1] * 6 + ' 90 90)"/></g><circle cx="90" cy="90" r="5" fill="' + INK + '"/>';
      return svg(180, 180, out, 'A clock with a short red hour hand and a long blue minute hand');
    },
    bars: function (a) {
      var p = a.split(';'), d = pairs(p[1]), step = +p[2] || 1, top = Math.ceil(Math.max.apply(null, d.map(function (x) { return x[1]; })) / step) * step, H = 170, w = Math.max(70, 420 / d.length), W = 50 + d.length * w, out = text(W / 2 + 20, 20, p[0], 18, 'font-weight="700"');
      for (var v = 0; v <= top; v += step) { var y = 32 + H - H * v / top; out += line(46, y, W, y, 1, '#b9c4d6') + text(26, y + 5, v, 15); }
      d.forEach(function (x, i) { var h = H * x[1] / top; out += rect(56 + i * w, 32 + H - h, w - 22, h, HUE[i % 6]) + text(56 + i * w + (w - 22) / 2, H + 54, x[0], 15); });
      return svg(W, H + 64, out + line(46, 32, 46, 32 + H) + line(46, 32 + H, W, 32 + H), 'Bar graph: ' + p[0]);
    },
    picto: function (a) {
      var p = a.split(';'), k = p[1].split('='), d = pairs(p[2]), out = text(210, 20, p[0], 18, 'font-weight="700"');
      d.forEach(function (x, i) {
        var y = 58 + i * 38;
        out += '<text x="100" y="' + y + '" font-size="16" text-anchor="end" fill="' + INK + '">' + esc(x[0]) + '</text>' + line(110, y - 24, 110, y + 12, 2);
        for (var j = 0; j < Math.floor(x[1]); j++) out += text(134 + j * 34, y, k[0], 24);
        if (x[1] % 1) out += '<svg x="' + (118 + Math.floor(x[1]) * 34) + '" y="' + (y - 28) + '" width="16" height="40">' + text(16, 28, k[0], 24) + '</svg>';
      });
      return svg(420, 74 + d.length * 38, out + text(210, 64 + d.length * 38, 'Each ' + k[0] + ' means ' + k[1], 16), 'Pictograph: ' + p[0]);
    },
    grid: function (a) { var p = a.split(',').map(Number), row = ''; while (row.length < p[0]) row += '#'; var rows = []; while (rows.length < p[1]) rows.push(row); return PIC.cells(rows.join('|')); },
    cells: function (a) {
      var out = '', rows = a.split('|');
      rows.forEach(function (r, y) { r.split('').forEach(function (c, x) { if (c === '#') out += rect(3 + x * 32, 3 + y * 32, 32, 32, '#bfe3c8', 'stroke="#1c6b33" stroke-width="2"'); }); });
      return svg(rows[0].length * 32 + 6, rows.length * 32 + 6, out, 'A shape made of squares');
    },
    table: function (a) {
      return '<table>' + a.split(';').map(function (r, i) { return '<tr>' + r.split(',').map(function (c) { return i ? '<td>' + esc(c) + '</td>' : '<th>' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table>';
    },
    venn: function (a) {
      var p = a.split(';'), out = '<circle cx="150" cy="130" r="98" fill="#1e63d6" fill-opacity=".18" stroke="#1e63d6" stroke-width="3"/><circle cx="270" cy="130" r="98" fill="#e0662b" fill-opacity=".18" stroke="#e0662b" stroke-width="3"/>' + text(120, 22, p[0], 17, 'font-weight="700"') + text(300, 22, p[1], 17, 'font-weight="700"');
      [[106, p[2]], [210, p[3]], [314, p[4]]].forEach(function (c) { (c[1] || '').split(',').filter(Boolean).forEach(function (x, i, all) { out += text(c[0], 136 + (i - (all.length - 1) / 2) * 24, x, 15); }); });
      return svg(420, 232, out, 'Venn diagram: ' + p[0] + ' and ' + p[1]);
    },
    solid: function (a) {
      var S = 'stroke="' + INK + '" stroke-width="2.500" stroke-linejoin="round"', D = ' stroke-dasharray="5 5" fill="none" ';
      var draw = {
        cube: '<path d="M20 50h80v80H20z" fill="#8db8f5" ' + S + '/><path d="M20 50l30-30h80l-30 30z" fill="#c4dbfb" ' + S + '/><path d="M100 50l30-30v80l-30 30z" fill="#5d95e6" ' + S + '/>',
        prism: '<path d="M10 60h100v50H10z" fill="#ffc56b" ' + S + '/><path d="M10 60l28-28h100l-28 28z" fill="#ffe1b3" ' + S + '/><path d="M110 60l28-28v50l-28 28z" fill="#e39b2f" ' + S + '/>',
        pyramid: '<path d="M75 14 20 108l66 24z" fill="#f2a08a" ' + S + '/><path d="M75 14l11 118 48-38z" fill="#d86c50" ' + S + '/><path d="M20 108 72 82l62 12" ' + D + S + '/>',
        cylinder: '<path d="M30 34v76a45 16 0 0 0 90 0V34z" fill="#8fd6a0" ' + S + '/><ellipse cx="75" cy="34" rx="45" ry="16" fill="#c9efd2" ' + S + '/>',
        cone: '<path d="M75 12 28 110a47 16 0 0 0 94 0z" fill="#e4b0ea" ' + S + '/><path d="M28 110a47 16 0 0 1 94 0" ' + D + S + '/>',
        sphere: '<circle cx="75" cy="72" r="56" fill="#ffd66b" ' + S + '/><path d="M19 72a56 17 0 0 0 112 0" fill="none" ' + S + '/>'
      };
      return a.split(',').map(function (n) { return svg(150, 144, draw[n], 'A solid shape'); }).join('');
    },
    poly: function (a) {
      return a.split(',').map(function (n) {
        var pts = []; n = +n;
        for (var i = 0; i < n; i++) { var t = (i + (n % 2 ? 0 : .5)) * 2 * Math.PI / n; pts.push((65 + 56 * Math.sin(t)).toFixed(1) + ',' + (65 - 56 * Math.cos(t)).toFixed(1)); }
        return svg(130, 130, '<polygon points="' + pts.join(' ') + '" fill="#bfe3c8" stroke="#1c6b33" stroke-width="3" stroke-linejoin="round"/>', 'A shape with straight sides');
      }).join('');
    },
    money: function (a) {
      var x = 4, out = '', BILL = { 5: '#9cc3ee', 10: '#cdb0e2', 20: '#a9d9ae', 50: '#f0a9a5', 100: '#d9c49a' }, COIN = { '$2': [34, '#d9dde3'], '$1': [31, '#e7bf57'], 25: [28, '#d9dde3'], 10: [21, '#d9dde3'], 5: [25, '#d9dde3'] }, label = [];
      a.split(',').forEach(function (m) {
        var v = m.replace('$', '');
        label.push(m[0] === '$' ? m : m + '¢');
        if (m[0] === '$' && +v >= 5) { out += rect(x, 12, 104, 50, BILL[v], 'rx="5" stroke="' + INK + '" stroke-width="2"') + text(x + 52, 45, m, 22, 'font-weight="700"'); x += 112; return; }
        var c = COIN[m] || COIN[v], r = c[0];
        out += '<circle cx="' + (x + r) + '" cy="37" r="' + (r - 1) + '" fill="' + c[1] + '" stroke="' + INK + '" stroke-width="2"/>' + (m === '$2' ? '<circle cx="' + (x + r) + '" cy="37" r="20" fill="#e7bf57"/>' : '') + text(x + r, 43, m[0] === '$' ? m : m + '¢', 16, 'font-weight="700"');
        x += 2 * r + 8;
      });
      return svg(x, 74, out, 'Money: ' + label.join(', '));
    },
    scale: function (a) {
      var p = a.split(';');
      return svg(360, 130, line(60, 50, 300, 50, 5) + '<path d="M180 50l26 66h-52z" fill="#ffc56b" stroke="' + INK + '" stroke-width="2"/>' + rect(8, 8, 124, 40, '#c4dbfb', 'rx="8" stroke="' + INK + '" stroke-width="2"') + rect(228, 8, 124, 40, '#c9efd2', 'rx="8" stroke="' + INK + '" stroke-width="2"') + text(70, 36, p[0], 22, 'font-weight="700"') + text(290, 36, p[1], 22, 'font-weight="700"'), 'A balance: ' + p[0] + ' and ' + p[1]);
    },
    flow: function (a) { return '<ol class="g1-flow">' + a.split('>').map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'; },
    code: function (a) { return '<pre>' + esc(a.split('|').join('\n')) + '</pre>'; },
    map: function (a) {
      var p = a.split(';'), s = p[0].split(',').map(Number), out = '', x, y;
      for (y = 0; y < s[1]; y++) for (x = 0; x < s[0]; x++) out += rect(30 + x * 52, 6 + y * 52, 52, 52, '#e4f3dd', 'stroke="#7da06d" stroke-width="1.500"');
      for (x = 0; x < s[0]; x++) out += text(56 + x * 52, s[1] * 52 + 26, 'ABCDEFGH'[x], 17, 'font-weight="700"');
      for (y = 0; y < s[1]; y++) out += text(15, 38 + (s[1] - 1 - y) * 52, y + 1, 17, 'font-weight="700"');
      p.slice(1).forEach(function (m) { var k = m.split('='), c = k[1].split(','); out += text(56 + (c[0] - 1) * 52, 42 + (s[1] - c[1]) * 52, k[0], 28); });
      var cx = 30 + s[0] * 52 + 46;
      out += '<path d="M' + cx + ' 28l9 34h-18z" fill="#c62828"/><path d="M' + cx + ' 96l9-34h-18z" fill="#8d99a6"/>' + text(cx, 22, 'N', 17, 'font-weight="700"') + text(cx, 114, 'S', 17, 'font-weight="700"') + text(cx + 28, 68, 'E', 17, 'font-weight="700"') + text(cx - 28, 68, 'W', 17, 'font-weight="700"');
      return svg(cx + 40, s[1] * 52 + 34, out, 'A grid map with a compass');
    },
    ruler: function (a) {
      var p = a.split(',').map(Number), out = rect(16 + p[0] * 32, 10, (p[1] - p[0]) * 32, 20, HUE[1], 'rx="6"') + rect(4, 40, 344, 44, '#ffe39a', 'rx="4" stroke="' + INK + '" stroke-width="2"');
      for (var i = 0; i <= 10; i++) out += line(16 + i * 32, 40, 16 + i * 32, 54, 2) + text(16 + i * 32, 74, i, 16, 'font-weight="700"');
      return svg(352, 88, out, 'A ruler. The thing on it goes from ' + p[0] + ' to ' + p[1]);
    },
    notes: function (a) {
      var x = 16, out = '';
      a.split(',').forEach(function (n) {
        var head = function (px, full) { return '<ellipse cx="' + px + '" cy="66" rx="10" ry="7" transform="rotate(-20 ' + px + ' 66)" fill="' + (full ? INK : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; };
        if (n === '|') { out += line(x, 14, x, 82, 3); x += 24; return; }
        if (n === 'r') { out += '<path d="M' + (x + 2) + ' 22l12 16-9 11 11 15c-9-4-14 1-7 11" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'; x += 42; return; }
        if (n === 'ee') { out += head(x + 4, true) + head(x + 38, true) + line(x + 13, 64, x + 13, 18, 3) + line(x + 47, 64, x + 47, 18, 3) + line(x + 13, 19, x + 47, 19, 8); x += 76; return; }
        out += head(x + 6, n === 'q') + (n === 'w' ? '' : line(x + 15, 63, x + 15, 16, 3)); x += 46;
      });
      return svg(x, 92, out, 'Music notes');
    },
    show: function (a) { return '<p class="g1-show" aria-hidden="true">' + esc(a) + '</p>'; }
  };

  /* Draws one of the pictures above in parent. */
  G1.pic = function (spec, parent) {
    var i = spec.indexOf(':'), box = G1.el('div', 'g1-pic', null, parent);
    if (!PIC[spec.slice(0, i)]) throw new Error('No such picture: ' + spec);
    box.innerHTML = PIC[spec.slice(0, i)](spec.slice(i + 1));
    return box;
  };
})();
