/**
 * Drift (_pages/drift.html): one photograph at a time, each followed by the nearest in colour from
 * another voyage. The next frame is the first of this one's kindred (scripts/photos/lib/atlas.mjs)
 * not yet seen and not from any of the last three voyages, so the way keeps travelling; when every
 * kindred frame is spent, any frame not yet seen. The room takes each frame's colours; the way so
 * far gathers at the foot, a frame's dye vat for each (./vat.js), and a vat goes back to its frame.
 *
 * It opens on an overture: the room takes the first frame's colours while the title stands alone,
 * and only then does the frame itself develop, so the colour arrives before the picture. Nothing is
 * ever drawn over a print.
 *
 * On its own it drifts every few seconds; Space pauses, → and ← step, a tap on either half does the
 * same. Starts at ?from=<gallery>/<slug>, else anywhere. With &c=<hex> (Reverie's "Drift in this
 * colour"), the way is laid first through every photograph that holds that colour (./cards.js holding),
 * the most of it first, and only then wanders on; the masthead's ‹ (and Esc) go back to the colour.
 * In a colour the way begins with the colour itself, its dye full screen as Reverie opens on it (&src,
 * the photograph it was found in, lends its colours), then that photograph, then the others; it opens
 * on the colour, and with &open on a photograph chosen there, held until moved on.
 *
 * Data: /assets/colour-atlas.json.
 */

import { tips } from '../photobook/tip.js';
import { crossfade } from '../photobook/wash.js';
import { vat, seedOf, glow, stillness as still } from './vat.js';
import { esc, REVERIE, holding, varied, SHOWN, focus, shadeFor, dripper, json } from './cards.js';

const DWELL = 7000;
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
  const caption = root.querySelector('.colour-drift__caption');
  const thread = root.querySelector('.colour-drift__thread');
  // The trail's vats, poured as it brings them near, one a frame (./cards.js dripper).
  const { drip } = dripper();
  const pourStep = (b, key, make) => drip([b], () => key, make, { root: thread, margin: '0px 400px', now: true });
  const openEl = root.querySelector('.colour-drift__open');
  const playEl = root.querySelector('[data-act="play"]');
  const room = root.querySelector('.colour-drift__wash');

  const q = new URLSearchParams(location.search), from = q.get('from'), opened = q.has('open'), src = q.get('src') || from;
  const colour = /^[0-9a-f]{6}$/i.test(q.get('c') || '') ? `#${q.get('c').toLowerCase()}` : null;
  // In a colour: the colour itself first (COLOUR), then the photograph it was found in, then the others
  // that hold it, the most of it first: Reverie's order, walked before anything else.
  const COLOUR = -1, indexOf = (key) => (key ? all.findIndex((p) => `${p.g}/${p.slug}` === key) : -1);
  const source = colour ? indexOf(src) : -1;
  const inColour = colour ? [...(source >= 0 ? [source] : []), ...varied(holding(all.filter((p) => p.dots), colour, { not: all[source] }), { most: SHOWN - (source >= 0 ? 1 : 0) }).map(({ f }) => all.indexOf(f))] : [];
  const dye = colour && source >= 0 && all[source].sig?.length ? focus(all[source].sig, colour) : colour ? [[colour, 100]] : null;
  // Opening on the colour itself, or on a photograph: as asked, else the colour's first, else any.
  const onColour = !!colour && !opened;
  let at = onColour ? COLOUR : indexOf(from);
  if (!onColour && at < 0) at = inColour[0] ?? Math.floor(Math.random() * all.length);
  if (colour) {
    root.querySelector('.colour-drift__head .colour-kicker').textContent = `In ${colour.toUpperCase()}`;
    // The way back is to the colour: the Reverie the reader came from, as they left it, when they came
    // from one; else the colour's own.
    const back = document.querySelector('.masthead__back'), reverie = REVERIE;
    const came = document.referrer && new URL(document.referrer).origin === location.origin && new URL(document.referrer).pathname === reverie;
    if (back) {
      back.href = came ? document.referrer : `${reverie}?c=${colour.slice(1)}${src ? `&from=${encodeURIComponent(src)}` : ''}`;
      back.setAttribute('aria-label', `Back to ${colour.toUpperCase()}`); back.dataset.tip = `Back to ${colour.toUpperCase()}`;
      back.addEventListener('click', (e) => { if (came && history.length > 1) { e.preventDefault(); history.back(); } });
      // Escape belongs first to whatever is open over the page: search spends the key (_main.js), and
      // the overflow menu is asked after.
      addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('.greedy-nav--menu-open')) back.click(); });
    }
  }

  const way = [];            // indices, in the order drifted
  const seen = new Set();
  let pos = -1, playing = !still() && !opened, timer = 0, current = null;
  // In a colour, the way is laid through its photographs at once (their vats along the foot), so ← and
  // → step through them in order from the one chosen; past the last, the drift goes on as ever.
  if (colour) {
    if (at !== COLOUR && !inColour.includes(at)) inColour.unshift(at);
    [COLOUR, ...inColour].forEach((i, k) => { way.push(i); seen.add(i); addStep(i, k); });
    pos = way.indexOf(at);
  }
  const first = { push: !way.length };

  function nextOf(i) {
    if (i === COLOUR) return inColour[0] ?? null;
    const held = inColour.find((j) => !seen.has(j));
    if (held != null) return held;
    const recent = new Set(way.slice(-3).filter((k) => k !== COLOUR).map((k) => all[k].v));
    const k = all[i].k || [];
    return k.find((j) => !seen.has(j) && !recent.has(all[j].v))
      ?? k.find((j) => !seen.has(j))
      ?? (() => { const left = all.map((_, j) => j).filter((j) => !seen.has(j)); return left.length ? left[Math.floor(Math.random() * left.length)] : null; })();
  }

  // The smallest rendition that covers the print as drawn (it is contained in the stage, never cropped)
  // at this screen's density, named by the long edge.
  const srcOf = (p) => {
    const r = p.r || 1.5, box = stage.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const need = Math.min(box.width * dpr * Math.max(1, 1 / r), box.height * dpr * Math.max(1, r));
    const s = p.sizes.filter((w) => w <= 2560);
    return `${p.url}/${s.find((w) => w >= need) || s[s.length - 1] || 480}.webp`;
  };
  const preload = (i) => { if (i != null && i !== COLOUR) { const im = new Image(); im.src = srcOf(all[i]); } };

  // The colour, full screen: its dye (the rectangular vat, drawn small and spread) and its hex upon it.
  function colourFrame() {
    const box = stage.getBoundingClientRect(), el = document.createElement('div');
    el.className = 'colour-drift__print colour-drift__colour';
    el.style.setProperty('--shade', shadeFor(colour));
    const field = vat(dye, { shape: 'rect', width: Math.max(1, Math.round(box.width / 8)), height: Math.max(1, Math.round(box.height / 8)), seed: seedOf(src || colour) });
    el.append(field);
    el.insertAdjacentHTML('beforeend', `<p class="reverie__hex colour-drift__hex" style="--c:${colour}">${colour.toUpperCase()}</p>`);
    el.ready = field.ready.then(() => el);
    return el;
  }

  function show(i, { push = true } = {}) {
    if (i === COLOUR) return showColour();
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
    preload(way[pos + 1] ?? nextOf(i));
    schedule();
  }

  function showColour() {
    const el = colourFrame();
    el.ready.then(() => {
      if (way[pos] !== COLOUR) return;
      stage.appendChild(el);
      caption.innerHTML = `<p class="colour-drift__meta">In ${inColour.length} photograph${inColour.length === 1 ? '' : 's'}</p>`; // the hex is on the dye itself
      openEl.href = `${REVERIE}?c=${colour.slice(1)}${src ? `&from=${encodeURIComponent(src)}` : ''}`;
      openEl.setAttribute('aria-label', 'Open in Reverie'); openEl.dataset.tip = 'Open in Reverie';
      for (const s of thread.children) s.classList.toggle('is-on', Number(s.dataset.k) === pos);
      const old = current; current = el;
      if (still()) { old?.remove(); el.classList.add('is-on'); }
      else { requestAnimationFrame(() => el.classList.add('is-on')); if (old) { old.classList.remove('is-on'); setTimeout(() => old.remove(), 1400); } }
    });
    wash({ sig: dye, g: 'colour', slug: src || colour });
    preload(way[pos + 1]);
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
    history.replaceState(null, '', `?from=${encodeURIComponent(`${p.g}/${p.slug}`)}${colour ? `&c=${colour.slice(1)}${src ? `&src=${encodeURIComponent(src)}` : ''}&open` : ''}`);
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
    if (i === COLOUR) {
      const c = document.createElement('button');
      c.type = 'button'; c.dataset.k = k; c.className = 'is-colour';
      pourStep(c, 'colour', () => vat(dye, { size: 20, seed: seedOf(src || colour) }));
      c.setAttribute('aria-label', `${k + 1}: ${colour.toUpperCase()}`); c.dataset.tip = colour.toUpperCase();
      thread.appendChild(c);
      return;
    }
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

  const next = () => {
    if (pos < way.length - 1) { pos++; return show(way[pos], { push: false }); }
    const n = nextOf(way[pos]);
    if (n != null) show(n);
  };
  const back = () => { if (pos > 0) { pos--; show(way[pos], { push: false }); } };
  function schedule() { clearTimeout(timer); if (playing) timer = setTimeout(next, DWELL); }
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
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else schedule(); });

  // The overture (is-overture, in the page from the first frame, so the tools never show and go): the
  // title alone in the first frame's colours; then it gives way and the frame develops. In a colour, the
  // colour is its own overture; with motion switched off for a screenshot, none. A reader who asked for
  // less motion still reads the title: the same pause, its changes made at once (pages/colour/).
  const quiet = !!window.QSD_MOTION_OFF;
  if (quiet || colour) { root.classList.remove('is-overture'); root.classList.add('is-under-way'); setPlaying(playing); show(at, first); return; }
  wash(all[at]);
  preload(at);
  setTimeout(() => {
    root.classList.add('is-under-way');
    setTimeout(() => { root.classList.remove('is-overture'); setPlaying(playing); show(at, first); }, 900);
  }, 2600);
}

if (root) main();
