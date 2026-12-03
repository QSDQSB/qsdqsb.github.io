/**
 * The door's index of plates (_layouts/bestiary.html, _sass/pages/bestiary/_door.scss "The index of plates"): the row
 * pointed at or focused shows its cover in the hero, laid over the last picture through the site's
 * crossfade (../photobook/wash.js; at once with motion off), and its place is ringed on the map beneath
 * (map-window.js listens for bestiary:point). When the pointer and the focus have both left the list, the
 * hero is the door's own painting again and nothing is ringed. Back from a fable, the row the reader left
 * by is lit at once, so the window travels out to its ring under that fable's cover.
 *
 * A touch neither points nor lights: it opens the fable. Where there is a pointer, the covers are fetched
 * once the page has settled, so a swap never waits on one.
 */
import { crossfade } from '../photobook/wash.js';

const rows = [...document.querySelectorAll('.bestiary-row')];
const list = document.querySelector('.bestiary-index__list');
const media = document.querySelector('.page__hero--overlay .page__hero-media');
const KEY = 'bestiary-door-lit';
const big = () => innerWidth * (devicePixelRatio || 1) > 1200; // a cover whole on a wide screen, its 960 tier on a small one
const src = (row) => (big() ? row.dataset.cover : row.dataset.coverSm);

// The hero's picture as the house hero sets it: the background (any overlay_filter gradient before the
// url, as page__hero.html writes it) and its --hero-pos.
const painting = media && { bg: media.style.backgroundImage, pos: media.style.getPropertyValue('--hero-pos') };
const filter = painting ? painting.bg.replace(/url\([^)]*\)\s*$/, '') : '';
const pictureOf = (row) => (row && row.dataset.cover ? { bg: `${filter}url("${src(row)}")`, pos: row.dataset.heroPos } : painting); // the map's entry has no cover: the painting stays

function layer(p) {
  const d = document.createElement('div');
  d.className = 'bestiary-hero-layer';
  d.style.backgroundImage = p.bg;
  d.style.setProperty('--hero-pos', p.pos);
  return d;
}

let shown = painting;
function show(p, now) {
  if (!media || p.bg === shown.bg) return;
  // The first swap: the picture showing becomes a layer, so it has something to fade out from.
  if (!now && !media.querySelector('.bestiary-hero-layer')) { const l = layer(shown); l.classList.add('is-on'); media.append(l); }
  shown = p;
  media.style.backgroundImage = p.bg; // under the layers: what an old one reveals as it fades, and what the seam's blur takes
  media.style.setProperty('--hero-pos', p.pos);
  if (now) media.querySelectorAll('.bestiary-hero-layer').forEach((l) => l.remove());
  else crossfade(media, layer(p));
}

function light(i, now) {
  const row = rows[i] || null;
  if (row && row.classList.contains('is-lit')) return;
  rows.forEach((r) => r.classList.toggle('is-lit', r === row));
  show(pictureOf(row), now);
  document.dispatchEvent(new CustomEvent('bestiary:point', { detail: row ? row.dataset.mapAt : null }));
}

rows.forEach((r, i) => {
  r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') light(i); });
  r.addEventListener('focus', () => light(i));
  r.addEventListener('click', () => { try { sessionStorage.setItem(KEY, i); } catch (_) { /* storage blocked: Back opens on the painting */ } });
});
if (list) {
  list.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !list.contains(document.activeElement)) light(-1); });
  list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget) && !list.matches(':hover')) light(-1); });
}

// The list, where it scrolls in itself (a wide screen, more fables than room): thinned at its foot while
// there is more below, and at its head once scrolled (_sass/pages/bestiary/_door.scss, .is-clipped, .is-scrolled).
const index = document.querySelector('.bestiary-index');
if (index) {
  const clip = () => { index.classList.toggle('is-clipped', index.scrollTop + index.clientHeight < index.scrollHeight - 2); index.classList.toggle('is-scrolled', index.scrollTop > 2); };
  index.addEventListener('scroll', clip, { passive: true });
  addEventListener('resize', clip);
  clip();
}

// The map's rings are links too (map-window.js, .bestiary-map__story): pointing at one lights its story
// as its row does, and leaving them and the list brings the painting back.
const storyOf = (n) => n && n.closest && n.closest('.bestiary-map__story');
const rowOf = (a) => rows.findIndex((r) => r.href === a.href);
const stays = (n) => !!(n && (storyOf(n) || (list && list.contains(n))));
document.addEventListener('pointerover', (e) => { const a = storyOf(e.target); if (a && e.pointerType === 'mouse') light(rowOf(a)); });
document.addEventListener('pointerout', (e) => { if (storyOf(e.target) && e.pointerType === 'mouse' && !stays(e.relatedTarget) && !stays(document.activeElement)) light(-1); });
document.addEventListener('focusin', (e) => { const a = storyOf(e.target); if (a) light(rowOf(a)); });
document.addEventListener('focusout', (e) => { if (storyOf(e.target) && !stays(e.relatedTarget)) light(-1); });
document.addEventListener('click', (e) => { const a = storyOf(e.target); if (a) { try { sessionStorage.setItem(KEY, rowOf(a)); } catch (_) { /* storage blocked */ } } });

const left = () => { try { return sessionStorage.getItem(KEY); } catch (_) { return null; } }; // read fresh each time
const relight = () => { const back = left(); if (back !== null && rows[+back]) light(+back, true); };
const nav = performance.getEntriesByType('navigation')[0];
if (nav && nav.type === 'back_forward') relight();
addEventListener('pageshow', (e) => { if (e.persisted) relight(); }); // a door kept whole by the browser (Safari on Back) runs none of the above

// The covers, fetched and decoded once the page has settled, where there is a pointer to swap them.
if (media && matchMedia('(hover: hover)').matches) {
  const fetchAll = () => rows.filter((r) => r.dataset.cover).forEach((r) => { const im = new Image(); im.src = src(r); im.decode().catch(() => {}); });
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1200));
  if (document.readyState === 'complete') idle(fetchAll);
  else addEventListener('load', () => idle(fetchAll), { once: true });
}
