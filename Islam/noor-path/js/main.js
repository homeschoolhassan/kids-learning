import { $, $$, HILAL, stopAll } from './ui.js';
import * as store from './store.js';
import { pathScreen, juzScreen, stepScreen, playScreen, parentsScreen } from './screens.js';
import { leave } from './play.js';
import { quranScreen } from './quran.js';

$('#hilal-top').innerHTML = HILAL;
const view = $('#view');
async function route() {
  stopAll(); leave(); document.body.classList.remove('reading');
  document.querySelectorAll('.sheet,.scrim').forEach(e => e.remove());
  const [tab, arg] = (location.hash.slice(1) || 'path').split('/');
  document.body.dataset.tab = tab;
  $$('#tabs .tab').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  $('#star-count').textContent = '★ ' + store.totalStars();
  scrollTo(0, 0);
  if (tab === 'step' && arg) await stepScreen(view, arg);
  else if (tab === 'juz') { document.body.dataset.tab = 'path'; $('#tabs .tab').classList.add('on'); juzScreen(view, +arg); }
  else if (tab === 'play') playScreen(view);
  else if (tab === 'quran') await quranScreen(view, arg);
  else if (tab === 'parents') await parentsScreen(view);
  else { document.body.dataset.tab = 'path'; $('#tabs .tab').classList.add('on'); pathScreen(view); }
}
$$('#tabs .tab').forEach(b => { b.onclick = () => { const h = '#' + b.dataset.tab; if (location.hash === h) route(); else location.hash = h; }; });
addEventListener('hashchange', route);
document.fonts.load('40px Hafs').finally(route);
