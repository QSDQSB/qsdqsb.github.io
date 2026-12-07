/**
 * Drift (_pages/drift.html): one photograph at a time, each followed by the nearest in colour from
 * another voyage. The next frame is one of the nearest eight of this one's kindred
 * (scripts/photos/lib/atlas.mjs) not yet seen and not from any of the last three voyages, so the way
 * keeps travelling and two walks part; when every kindred frame is spent, any frame not yet seen. The
 * room takes each frame's colours; the way so far gathers at the foot, a frame's dye vat for each
 * (./vat.js), and a vat goes back to its frame.
 *
 * It opens on an overture: the first frame's dye vat fills the screen, dry, with the title alone upon
 * it, and only then does the frame itself develop over it, so the colour arrives before the picture.
 * Nothing is ever drawn over a print.
 *
 * On its own it drifts every few seconds; Space pauses, → and ← step, a tap on either half does the
 * same. Starts at ?from=<gallery>/<slug> (a card's vat is Drift's door, ./cards.js), else anywhere.
 * The masthead's ‹ (and Esc) go back to the page the reader came from. A colour's own page is
 * Reverie: Drift is a photograph's colours, never one hex.
 *
 * Data: /assets/colour-atlas.json.
 */

import { tips } from '../photobook/tip.js';
import { crossfade } from '../photobook/wash.js';
import { vat, seedOf, glow, stillness as still } from './vat.js';
import { esc, dripper, json, cameFrom, backLabel } from './cards.js';

const DWELL = 7000, CHOICE = 8;
const deg = (d) => `${d < 0 ? '−' : ''}${Math.abs(d)}°`;

const root = document.getElementById('colour-drift');

async function main() {
  tips();
  let data = null, failed = false;
  try { data = await json(new URL('../../colour-atlas.json', import.meta.url)); } catch { failed = true; }
  const all = data?.photos || [];
  const stage = root.querySelector('.colour-drift__stage');
  if (!all.length) {
    // The photographs could not be fetched (a line down), or the atlas is not built yet: said apart.
    stage.insertAdjacentHTML('beforeend', failed
      ? '<p class="colour-empty">The photographs could not be fetched just now.</p><p class="colour-drift__retry"><a href="">Try again</a></p>'
      : '<p class="colour-empty">The colours are still being read from the photographs.</p>');
    root.classList.remove('is-overture');
    root.querySelector('.colour-drift__foot').hidden = true;
    root.querySelector('.colour-drift__tools').hidden = true;
    return;
  }
  const pages = data.pages || {};
  // How many lists name each photograph: one named by many is met often enough already.
  const named = new Array(all.length).fill(0);
  for (const p of all) for (const j of p.k || []) named[j]++;
  // One of the nearest few, the nearer likelier and the much-named less so: two walks from one
  // photograph part ways, and none of them ends among the same few.
  const pick = (c) => {
    const w = c.map((j, r) => 1 / (r + 1) / (1 + named[j]));
    let x = Math.random() * w.reduce((a, b) => a + b, 0);
    return c.find((_, r) => (x -= w[r]) <= 0) ?? c[c.length - 1];
  };
  const caption = root.querySelector('.colour-drift__caption');
  const thread = root.querySelector('.colour-drift__thread');
  // The trail's vats, poured as it brings them near, one a frame (./cards.js dripper).
  const { drip } = dripper();
  const pourStep = (b, key, make) => drip([b], () => key, make, { root: thread, margin: '0px 400px', now: true });
  const openEl = root.querySelector('.colour-drift__open');
  const playEl = root.querySelector('[data-act="play"]');
  playEl.style.setProperty('--dwell', `${DWELL}ms`);
  const room = root.querySelector('.colour-drift__wash');

  const indexOf = (key) => (key ? all.findIndex((p) => `${p.g}/${p.slug}` === key) : -1);
  let at = indexOf(new URLSearchParams(location.search).get('from'));
  if (at < 0) at = Math.floor(Math.random() * all.length);
  // The way back is to the page the reader came from, as they left it; else the page's own (QSD's Palette).
  const backEl = document.querySelector('.masthead__back'), came = cameFrom();
  if (backEl) {
    if (came) { const to = backLabel(came); backEl.href = came.href; backEl.setAttribute('aria-label', to); backEl.dataset.tip = to; }
    backEl.addEventListener('click', (e) => { if (came && history.length > 1) { e.preventDefault(); history.back(); } });
    // Escape belongs first to whatever is open over the page: search spends the key (_main.js), and
    // the overflow menu is asked after.
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('.greedy-nav--menu-open')) backEl.click(); });
  }

  const way = [];            // indices, in the order drifted
  const seen = new Set();
  let pos = -1, playing = !still(), timer = 0, current = null;

  function nextOf(i) {
    const recent = new Set(way.slice(-3).map((k) => all[k].v));
    const k = (all[i].k || []).filter((j) => !seen.has(j));
    const fresh = k.filter((j) => !recent.has(all[j].v));
    if (k.length) return pick((fresh.length ? fresh : k).slice(0, CHOICE));
    const left = all.map((_, j) => j).filter((j) => !seen.has(j));
    return left.length ? left[Math.floor(Math.random() * left.length)] : null;
  }

  // The smallest rendition that covers the print as drawn (it is contained in the stage, never cropped)
  // at this screen's density, named by the long edge.
  const srcOf = (p) => {
    const r = p.r || 1.5, box = stage.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const need = Math.min(box.width * dpr * Math.max(1, 1 / r), box.height * dpr * Math.max(1, r));
    const s = p.sizes.filter((w) => w <= 2560);
    return `${p.url}/${s.find((w) => w >= need) || s[s.length - 1] || 480}.webp`;
  };
  const preload = (i) => { if (i != null) { const im = new Image(); im.src = srcOf(all[i]); } };

  // A frame's colours, full screen: its dye vat, drawn small and spread, dry. A frame whose palette is
  // still to be read lends its three swatches.
  function field(p) {
    const el = document.createElement('div');
    el.className = 'colour-drift__print colour-drift__field';
    el.append(vat(p.sig?.length ? p.sig : p.sw.map((h) => [h, 1]), { shape: 'rect', width: Math.max(1, Math.round(innerWidth / 8)), height: Math.max(1, Math.round(innerHeight / 8)), seed: seedOf(`${p.g}/${p.slug}`) }));
    root.insertBefore(el, root.querySelector('.colour-drift__head'));
    return el;
  }

  function show(i, { push = true } = {}) {
    const p = all[i];
    if (push) { way.push(i); pos = way.length - 1; seen.add(i); addStep(i, pos); }
    const img = new Image();
    img.className = 'colour-drift__print';
    img.alt = p.name || '';
    img.src = srcOf(p);
    img.style.setProperty('--r', p.r || 1.5);
    const put = () => {
      if (way[pos] !== i) return; // stepped on before this one arrived
      stage.appendChild(img);
      dress(p);
      const old = current; current = img;
      if (still()) { old?.remove(); img.classList.add('is-on'); }
      else {
        requestAnimationFrame(() => img.classList.add('is-on'));
        if (old) { old.classList.remove('is-on'); setTimeout(() => old.remove(), 1400); }
      }
    };
    if (img.complete) put(); else { img.onload = put; img.onerror = put; }
    wash(p);
    preload(way[pos + 1] ?? following(i));
    schedule();
  }

  // The words, the way and the address change with the picture, not before it.
  function dress(p) {
    const page = pages[p.g];
    caption.innerHTML = `<p class="colour-drift__name">${esc(p.name)}</p>
      <p class="colour-drift__meta">${esc([p.city, page?.title].filter((v, k, arr) => v && arr.indexOf(v) === k).join(' · '))}${p.light ? `<span>${esc(p.light)}${p.alt != null ? ` · ${deg(p.alt)}` : ''}</span>` : ''}</p>`;
    openEl.href = page ? `${page.url}#${p.slug}` : '#';
    openEl.setAttribute('aria-label', 'Open in its book'); openEl.dataset.tip = 'Open in its book';
    for (const s of thread.children) s.classList.toggle('is-on', Number(s.dataset.k) === pos);
    thread.querySelector('.is-on')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: still() ? 'instant' : 'smooth' });
    history.replaceState(null, '', `?from=${encodeURIComponent(`${p.g}/${p.slug}`)}`);
  }

  // The room: the frame's light (its dye vat's heart, ./vat.js glow) laid over the last, as the
  // lightbox's room and the palette page's turn (../photobook/wash.js). A frame whose palette is still
  // to be read lends its three swatches.
  let washed = null;
  function wash(p) {
    if (washed === p) return;
    washed = p;
    crossfade(room, glow(p.sig?.length ? p.sig : p.sw.map((h) => [h, 1]), { seed: seedOf(`${p.g}/${p.slug}`) }));
  }

  // Each frame on the way as its dye vat, the same one its card pours on the palette page; a frame
  // whose palette is still to be read keeps its three-band sliver of colour, drawn round. Poured as
  // the trail brings them near, one a frame (pourStep, above), not all at once.
  function addStep(i, k) {
    const p = all[i];
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.k = k;
    if (p.sig?.length) pourStep(b, `step/${i}`, () => vat(p.sig, { size: 20, seed: seedOf(`${p.g}/${p.slug}`) }));
    else b.style.cssText = `--t:${p.strip[0]};--m:${p.strip[1]};--b:${p.strip[2]}`;
    b.setAttribute('aria-label', `${k + 1}: ${p.name || ''}`);
    b.dataset.tip = p.name || '';
    thread.appendChild(b);
  }

  // The next frame is chosen once, when this one shows, so the one fetched ahead is the one that comes.
  let ahead = null;
  function following(i) {
    if (ahead?.from !== i || seen.has(ahead.n)) ahead = { from: i, n: nextOf(i) };
    return ahead.n;
  }
  const next = () => {
    if (pos < way.length - 1) { pos++; return show(way[pos], { push: false }); }
    const n = following(way[pos]);
    if (n != null) show(n);
  };
  const back = () => { if (pos > 0) { pos--; show(way[pos], { push: false }); } };
  // The play tool's foot fills as the dwell runs out, so the reader sees when the next will come.
  function schedule() {
    clearTimeout(timer);
    playEl.classList.remove('is-timing');
    if (!playing || document.hidden) return;
    void playEl.offsetWidth; // a fresh run of the line, from empty
    playEl.classList.add('is-timing');
    timer = setTimeout(next, DWELL);
  }
  function setPlaying(v) { playing = v; playEl.setAttribute('aria-pressed', String(v)); playEl.dataset.tip = v ? 'Pause · Space' : 'Drift · Space'; schedule(); }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (b?.dataset.act === 'next') { next(); }
    else if (b?.dataset.act === 'back') { back(); }
    else if (b?.dataset.act === 'play') { setPlaying(!playing); }
    const s = e.target.closest('.colour-drift__thread button');
    if (s) { pos = Number(s.dataset.k); show(way[pos], { push: false }); }
  });
  // A sideways swipe steps as ← and → do, as the book's lightbox turns its pages.
  let sx = null, sy = 0;
  stage.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; } });
  stage.addEventListener('pointercancel', () => { sx = null; });
  stage.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) (dx < 0 ? next : back)();
  });
  // A key held with a modifier is the browser's (Cmd+← is Back); Space on a focused control presses it.
  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); back(); }
    else if (e.key === ' ' && !e.target.closest?.('button, a')) { e.preventDefault(); setPlaying(!playing); }
  });
  // A hidden tab does not drift on unseen.
  document.addEventListener('visibilitychange', schedule);

  // The overture (is-overture, in the page from the first frame, so the tools never show and go): the
  // first frame's vat alone with the title; then the title gives way and the frame develops over its
  // colours. With motion switched off for a screenshot, none. A reader who asked for less motion
  // still reads the title: the same pause, its changes made at once (pages/colour/).
  if (window.QSD_MOTION_OFF) { root.classList.remove('is-overture'); root.classList.add('is-under-way'); setPlaying(playing); show(at); return; }
  wash(all[at]);
  current = field(all[at]);
  current.classList.add('is-on');
  preload(at);
  setTimeout(() => {
    root.classList.add('is-under-way');
    setTimeout(() => { root.classList.remove('is-overture'); setPlaying(playing); show(at); }, 900);
  }, 2600);
}

if (root) main();
