/* Draws a QR code for one address of up to 106 characters (version 5, level L, one mask). */
window.QR = (() => {
const SIZE = 37, DATA = 108, EC = 26;
const exp = [], log = []; for (let i = 0, x = 1; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x > 255) x ^= 0x11d; }
const mul = (a, b) => a && b ? exp[(log[a] + log[b]) % 255] : 0;
function codewords(text) {
  const bytes = [...new TextEncoder().encode(text)]; if (bytes.length > 106) return null;
  let bits = '0100' + [bytes.length, ...bytes].map(b => b.toString(2).padStart(8, '0')).join('') + '0000';
  const data = bits.match(/.{8}/g).map(b => parseInt(b, 2)); for (let pad = 0xec; data.length < DATA; pad ^= 0xfd) data.push(pad);
  let gen = [1]; for (let i = 0; i < EC; i++) { const next = Array(gen.length + 1).fill(0); gen.forEach((g, k) => { next[k] ^= g; next[k + 1] ^= mul(g, exp[i]); }); gen = next; }
  const rest = [...data, ...Array(EC).fill(0)]; for (let i = 0; i < DATA; i++) { const f = rest[i]; if (f) gen.forEach((g, k) => { rest[i + k] ^= mul(g, f); }); }
  return [...data, ...rest.slice(DATA)];
}
function grid(text) {
  const words = codewords(text); if (!words) return null;
  const m = Array.from({ length: SIZE }, () => Array(SIZE).fill(null)), set = (r, c, v) => { if (r >= 0 && c >= 0 && r < SIZE && c < SIZE) m[r][c] = +v; };
  const square = (r, c, n) => { for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(r + y, c + x, n === 4 ? d !== 2 && d !== 4 : d !== 1); } };
  square(3, 3, 4); square(3, SIZE - 4, 4); square(SIZE - 4, 3, 4); square(30, 30, 2);
  for (let i = 8; i < SIZE - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  /* Level L with mask 0, already protected */
  const f = i => (0b111011111000100 >> i) & 1;
  for (let i = 0; i < 15; i++) {
    if (i < 6) set(i, 8, f(i)); else if (i < 8) set(i + 1, 8, f(i)); else if (i === 8) set(8, 7, f(i)); else set(8, 14 - i, f(i));
    if (i < 8) set(8, SIZE - 1 - i, f(i)); else set(SIZE - 15 + i, 8, f(i));
  }
  set(SIZE - 8, 8, 1);
  let n = 0; const bit = () => { const w = words[n >> 3], b = w === undefined ? 0 : (w >> (7 - (n & 7))) & 1; n++; return b; };
  for (let c = SIZE - 1, up = true; c > 0; c -= 2, up = !up) { if (c === 6) c--; for (let i = 0; i < SIZE; i++) { const r = up ? SIZE - 1 - i : i; for (const x of [c, c - 1]) if (m[r][x] === null) m[r][x] = bit() ^ ((r + x) % 2 === 0); } }
  return m;
}
function svg(text) {
  const m = grid(text); if (!m) return '';
  return `<svg class="qr" viewBox="-4 -4 45 45" role="img" aria-label="QR code that opens the family on another device" shape-rendering="crispEdges"><path fill="#fff" d="M-4-4h45v45h-45z"/><path fill="#000" d="${m.map((row, r) => row.map((v, c) => v ? `M${c} ${r}h1v1h-1z` : '').join('')).join('')}"/></svg>`;
}
return { svg, grid };
})();
