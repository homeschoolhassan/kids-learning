// Plays the rounds of a step, one after another, and gives the lantern at the end.
import { el } from './games.js';
import { ICON, HILAL, confetti, pick, wait } from './ui.js';
import { hush, say, fx } from './sound.js';
import { text } from './voice.js';
import * as store from './store.js';

let tidy = null;
export function leave() { tidy?.(); tidy = null; hush(); document.body.classList.remove('focus'); }

// result({ right, total }) may give back { line, next: { label, go } } for the last screen.
export function play(view, { id, rounds, exit, result }) {
  leave(); document.body.classList.add('focus'); view.innerHTML = '';
  let at = 0, right = 0, total = 0, run = 0; const scored = new Set();
  const dots = el('div', { class: 'dots', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': rounds.length }), box = el('div', { class: 'stage2' });
  const back = el('button', { class: 'mini prev', type: 'button', 'aria-label': 'Go back one game', html: ICON.back, onclick: () => { if (at > 0) { at--; show(); } } });
  view.append(el('div', { class: 'player2' }, el('div', { class: 'bar2' }, el('button', { class: 'mini', type: 'button', 'aria-label': 'Close', html: ICON.close, onclick: () => { leave(); exit(); } }), back, dots), box));
  function show() {
    tidy?.(); tidy = null; hush(); box.innerHTML = ''; box.scrollTop = 0; const mine = ++run;
    dots.setAttribute('aria-valuenow', at); dots.innerHTML = rounds.map((_, i) => `<i class="${i < at ? 'on' : i === at ? 'now' : ''}"></i>`).join('');
    back.hidden = !at || at >= rounds.length;
    if (at >= rounds.length) return end();
    const here = at;
    box.className = 'stage2 in2';
    tidy = rounds[at](box, {
      id,
      score(ok) { if (scored.has(here) || mine !== run) return; scored.add(here); total++; if (ok) { right++; cheer(box); } const d = store.day(); ok ? d.right++ : d.wrong++; store.save(); },
      next() { if (mine === run) { at++; show(); } }
    }) || null;
  }
  async function end() {
    const r = result({ right, total }) || {};
    box.append(el('div', { class: 'end2' }, lantern(r.lit !== false), el('div', { class: 'stars3', 'aria-label': (r.stars ?? 0) + ' of 3 stars', html: r.stars == null ? '' : [0, 1, 2].map(i => `<i class="${i < r.stars ? 'on' : ''}">★</i>`).join('') }),
      el('h1', { text: text(r.line) }), r.note && el('p', { text: r.note }), r.extra,
      el('div', { class: 'endrow' }, el('button', { class: 'pillb', type: 'button', onclick: () => { at = right = total = 0; scored.clear(); if (r.again) r.again(); else show(); } }, r.againLabel || 'Play again'),
        r.more && el('button', { class: 'pillb', type: 'button', onclick: r.more.go }, r.more.label),
        el('button', { class: 'cta', type: 'button', onclick: () => r.next ? r.next.go() : (leave(), exit()) }, r.next ? r.next.label : r.back || 'Back to the path'))));
    if (r.lit !== false) { fx('win'); confetti(); }
    // The finger that finished the last game must not press these.
    const row = box.querySelector('.endrow'); row.inert = true; setTimeout(() => { row.inert = false; }, 900);
    await wait(700); if (at >= rounds.length && box.isConnected) say(r.line);
  }
  show();
  return { get at() { return at; } };
}
// Hilal jumps and a few stars fly up when an answer is right.
function cheer(box) {
  const f = box.querySelector('.friend'); if (!f) return;
  f.classList.add('happy'); setTimeout(() => f.classList.remove('happy'), 900);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = f.getBoundingClientRect();
  for (let i = 0; i < 9; i++) {
    const s = el('span', { class: 'spark', text: '★', style: { left: r.left + r.width / 2 + 'px', top: r.top + r.height / 2 + 'px' } }), a = i / 9 * Math.PI * 2, d = 70 + Math.random() * 60;
    document.body.append(s);
    s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) scale(1.2) rotate(120deg)`, opacity: 0 }], { duration: 800, easing: 'ease-out' }).onfinish = () => s.remove();
  }
}
export function lantern(on = true) {
  return el('div', { class: 'lamp' + (on ? ' on' : ''), html: `<svg viewBox="0 0 80 110" aria-hidden="true"><path class="ringl" d="M40 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z"/><path class="cap" d="M22 34c2-10 34-10 36 0z"/><path class="glass" d="M20 36h40l7 32-13 24H26L13 68z"/><path class="rib" d="M40 36v56M27 36l-3 32 8 24M53 36l3 32-8 24"/><path class="cap" d="M28 92h24l4 8H24z"/><path class="flame" d="M40 50c8 9 9 15 0 22-9-7-8-13 0-22z"/></svg>` });
}
export { HILAL };
