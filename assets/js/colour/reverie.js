/**
 * Reverie (_pages/reverie.html): one colour, and every photograph from any voyage that holds it, read
 * from each photograph's 24 dots (./cards.js holding: the same colour to the eye, a dot's worth of the
 * picture at least), the one it was found in first. The colour leads: a chip of it, exact and flat,
 * labelled with its hex and its name, standing on its dye across the whole width
 * (a rectangular vat, the colour given the most of it and that photograph's colours round it), its hex
 * set large. Beneath, the colours nearby, a step away each, to wander to; then the photographs, as the
 * palette page's cards but bare: prints and their words, nothing laid over the mood. A print opens in
 * the book's own lightbox, over the page (../photobook/lightbox.js: its specs, keys and rail), the
 * colour its first frame and each photograph's dye vat a dot on the rail; closing it is back in the
 * colour, where it was left. A voyage's name opens its palette.
 *
 * Moving to another colour stays in the page (history kept): the dye turns to the new colour in place,
 * as the palette page's vat does, and the hex gives way to the next. From further down, the page
 * changes as the site's pages do, out and back in at the top.
 *
 * ?c=<hex>&from=<gallery>/<slug>. Without a colour, the photograph's most vivid one of any size (its
 * largest is a shadow or a grey a third of the time); without a photograph,
 * the one that holds the colour most; without either, a photograph at random. The masthead's ‹ goes back
 * to the photograph it was found in, in its book.
 *
 * Beneath the hex, its name in Robert Ridgway's Color Standards and Color Nomenclature (1912), when
 * one of his colours lies within half again the eye's match of it (four colours in five have one).
 *
 * What a colour holds (its photograph, name, photographs, colours nearby, dye) is worked out in
 * ./reverie-parts.js, which a post's card of a colour shares (./figures.js).
 *
 * Data: /assets/colour-atlas.json (scripts/photos/lib/atlas.mjs atlasOf); /assets/ridgway.json
 * (scripts/colour/ridgway.mjs).
 */

import { tips } from '../photobook/tip.js';
import { crossfade } from '../photobook/wash.js';
import { develop } from '../photobook/develop.js';
import { lightbox } from '../photobook/lightbox.js';
import { vat, seedOf, glow, stillness as still } from './vat.js';
import { esc, reverieOf, ESSAY, shadeFor, place, ownScroll, cameFrom, backLabel, measureCards, json } from './cards.js';
import { namer, opening, gather, pour, nearRow, countLine, prints, stirring } from './reverie-parts.js';

const root = document.getElementById('reverie');
// Its prints develop over their blurred placeholders, as the book's do (../photobook/develop.js).
develop(root, '.palette-card__ph img');
const body = root?.querySelector('.reverie__stage');
const base = new URL('../../../', import.meta.url).pathname;

async function main() {
  ownScroll();
  // The colour the address asks for, at once, while the photographs are read: its hex and its flat
  // colour where the dye will pour.
  const asked = new URLSearchParams(location.search).get('c');
  if (/^[0-9a-f]{6}$/i.test(asked || '')) {
    root.querySelector('.reverie__code').textContent = `#${asked.toUpperCase()}`;
    root.querySelector('.reverie__chip').style.background = `#${asked}`;
    const d = root.querySelector('.reverie__dye'); d.style.backgroundColor = `#${asked}`; d.style.setProperty('--shade', shadeFor(`#${asked}`));
  }
  const names = json(new URL('../../ridgway.json', import.meta.url)).catch(() => ({ colours: [] }));
  let data = null;
  try { data = await json(new URL('../../colour-atlas.json', import.meta.url)); } catch { /* shown below */ }
  const pages = data?.pages || {};
  const frames = (data?.photos || []).filter((p) => pages[p.g] && p.dots && p.sig?.length);
  if (!frames.length) { body.innerHTML = '<p class="colour-empty">The colours are still being read from the photographs.</p>'; return; }

  /** The colour and the photograph it was found in, from an address (./reverie-parts.js opening). */
  function read(url) {
    const q = new URL(url, location.href).searchParams;
    return opening(frames, { hex: /^[0-9a-f]{6}$/i.test(q.get('c') || '') ? `#${q.get('c').toLowerCase()}` : null, from: q.get('from') || '' });
  }

  const dye = root.querySelector('.reverie__dye'), codeEl = root.querySelector('.reverie__code'), namedEl = root.querySelector('.reverie__named'), chipEl = root.querySelector('.reverie__chip'), hexEl = root.querySelector('.reverie__hex');
  // Ridgway's names: a colour is named by the nearest within reach.
  const nameOf = namer((await names).colours);
  const near = root.querySelector('.reverie__near');
  const back = document.querySelector('.masthead__back'), came = cameFrom();
  // The room below the opening, faintly lit by the photograph's dye (the palette page's room,
  // ../photobook/wash.js).
  const room = Object.assign(document.createElement('div'), { className: 'palette-ambience' });
  room.setAttribute('aria-hidden', 'true');
  root.prepend(room);
  let shown = null, hero = {};

  // The book's lightbox, over the page. Its frames are laid when it opens (the colour, then the
  // photographs as the cards stand), from every voyage's lightbox frames (/assets/frames.json,
  // fetched once, when first wanted).
  // Until they are in hand a print opens at once all the same, from the photograph's own record in
  // the atlas (no specs yet); the frames are laid again when they come.
  let book = null, booked = null;
  const books = () => (book ??= fetch(new URL('../../frames.json', import.meta.url)).then((r) => r.json()).catch(() => ({})).then((all) => { booked = all; if (shown && lbEl?.open) lay(); return all; }));
  const lbFrames = [], lbEl = document.getElementById('photobook-lightbox');
  const mat = () => lbEl?.querySelector('.photobook-lightbox__mat')?.getBoundingClientRect();
  const cardPrints = () => body.querySelectorAll('.palette-card__print');
  const lb = lightbox(lbFrames, {
    printOf: (i) => (i === 0 ? dye : cardPrints()[i - 1]),
    mark: (p) => (p.paint ? vat(p.dye, { size: 16, seed: p.seed }) : vat(p.signature || p.sig || [], { size: 16, seed: seedOf(`${p.g}/${p.slug}`) })),
  });
  function lay() {
    const all = booked || {}, { f, hex, found, focused } = shown, HEX = hex.toUpperCase();
    if (!booked) books();
    const seed = seedOf(`${f.g}/${f.slug}`);
    const colour = {
      slug: 'colour', name: HEX, place: nameOf(hex), city: `In ${found.length} photograph${found.length === 1 ? '' : 's'}`, dye: focused, seed,
      // The colour fills the lightbox's frame, whatever its shape: as wide and tall as the mat (as
      // Drift's colour fills its stage), its dye drawn at an eighth of that and spread.
      get ratio() { const m = mat(); return m?.width && m?.height ? m.width / m.height : innerWidth / innerHeight; },
      paint() {
        const el = document.createElement('div');
        const dye = (r = this.ratio) => { const w = mat()?.width || innerWidth; return vat(focused, { shape: 'rect', width: Math.max(16, Math.round(w / 8)), height: Math.max(9, Math.round(w / 8 / r)), seed }); };
        el.style.setProperty('--shade', shadeFor(hex));
        el.append(dye());
        el.insertAdjacentHTML('beforeend', `<p class="reverie__hex is-painted" style="--c:${hex}">${HEX}</p>`);
        // The mat grows once the frame is on (a painted frame has no specs, and the panel steps aside):
        // the frame takes its shape again from the mat as it then stands.
        requestAnimationFrame(() => {
          const m = mat(), r = m?.width && m.height ? m.width / m.height : 0;
          if (!el.isConnected || !r || Math.abs(r - parseFloat(lbEl.style.getPropertyValue('--pr'))) < 0.01) return;
          lbEl.style.setProperty('--pr', String(r));
          el.querySelector('.colour-vat')?.replaceWith(dye(r));
        });
        return el;
      },
      room: () => glow(focused, { seed }),
    };
    const photos = found.map(({ f: p }) => {
      const fr = (all[p.g] || []).find((x) => x.slug === p.slug) || { slug: p.slug, url: p.url, sizes: p.sizes, ratio: p.r, name: p.name, signature: p.sig };
      return { ...fr, g: p.g, voyage: pages[p.g].title };
    });
    lbFrames.splice(0, lbFrames.length, colour, ...photos);
  }
  async function openAt(k, img = null) { const was = shown; await changing; if (shown !== was) return; lay(); lb.open(k, null, img); }
  // The way back, named for the colour.
  const lbBack = lbEl?.querySelector('.photobook-lightbox__back');

  /**
   * A colour's Reverie, made ready off the page (the dye measured and drawn), then set in at once by the
   * returned `put`: a view transition must find its change ready, as the page does not draw while it waits.
   */
  async function prepare({ f, hex }) {
    const page = pages[f.g], HEX = hex.toUpperCase(), seed = seedOf(`${f.g}/${f.slug}`);
    // The photographs that hold it: the one it was found in first, then the nearest others, no voyage
    // crowding the rest out; and the colours a step away (./reverie-parts.js gather).
    const { focused, found, all, around } = gather(frames, { f, hex });
    // The opening: the photograph's colours turned toward this one (./cards.js focus) and poured into the
    // whole width (a rectangular vat, ./vat.js), so it lies in the middle and the others run as currents
    // round it. Still, from the shared context (no context of its own to make, no program to compile):
    // the colour changes at once. The stirrable one is made only when the dot is first pointed at (below).
    const { field, width: fw, height: fh } = pour(dye, focused, seed);
    await field.ready;

    return function put() {
      document.title = document.title.replace(/^[^·]*·/, `Reverie in ${HEX} ·`);
      if (back && !came) { const label = `Back to ${f.name || 'the photograph'}, in ${page.title}`; back.href = `${page.url}#${encodeURIComponent(f.slug)}`; back.setAttribute('aria-label', label); back.dataset.tip = label; }
      if (shown?.f !== f) crossfade(room, glow(f.sig, { seed }));
      dye.querySelector(':scope > .colour-vat')?.remove();
      hero.live?.release?.(); // the last colour's stirring field, if it was stirred, lets its context go
      hero = { field, live: null, spec: [focused, { shape: 'rect', width: fw, height: fh, seed, stir: 'hold', speed: 20 }], want: false };
      dye.prepend(field);
      dye.classList.add('is-poured');
      dye.style.backgroundColor = ''; // the flat colour only until the dye pours: its foot dissolves into the room
      dye.style.setProperty('--shade', shadeFor(hex));
      codeEl.textContent = HEX;
      chipEl.style.background = hex;
      const named = nameOf(hex);
      namedEl.textContent = named; // its line kept, named or not, so the hex never moves between colours
      near.innerHTML = nearRow(around, { label: false }); // the row is its own label, named for a screen reader (its nav's aria-label)
      // The photographs, bare: the print and its words; the first, where the colour was found, ringed.
      body.innerHTML = `
        <p class="reverie__count">${countLine(found.length, all)}</p>
        <h2 class="visually-hidden">The photographs</h2>
        ${prints(found, pages, { href: (p) => `${base}drift/?from=${encodeURIComponent(`${p.g}/${p.slug}`)}&c=${hex.slice(1)}&src=${encodeURIComponent(`${f.g}/${f.slug}`)}&open`, label: 'full screen, in this colour' })}
        <p class="colour-next"><a href="${base}drift/?from=${encodeURIComponent(`${f.g}/${f.slug}`)}&c=${hex.slice(1)}">Drift in this colour</a><a href="${base}palette/?at=${encodeURIComponent(f.slug)}#${f.g}">QSD's Palette for ${esc(page.title)}</a></p>
        <p class="reverie__credit">${ESSAY}<a href="${base}utils/ridgway/">Colour names after Robert Ridgway, 1912</a></p>`;
      measureCards(body);
      shown = { f, hex, found, focused };
      if (lbBack) { lbBack.lastChild.textContent = HEX; lbBack.setAttribute('aria-label', `Back to ${HEX}`); lbBack.dataset.tip = `Back to ${HEX} · Esc`; }
    };
  }

  /**
   * From one colour to the next (pages/colour/, the view transition's names). With the opening on
   * screen, it changes in place: the dye turns to the new colour and the hex gives way. From further
   * down, the page changes as the site's pages do (the root's fade) and comes back at the top.
   */
  let changing = Promise.resolve(), shownAt = '', wanted = '';
  // One change after another; a change that fails leaves the page as it was, and the next still runs.
  // `focus`: a change the reader asked for from a control the change takes away (a colour nearby):
  // focus goes to the new colour's hex, which says it, rather than falling to the page.
  function go(next, at = location.search, { focus = false } = {}) {
    wanted = at;
    changing = changing.then(async () => {
      if (at !== wanted) return; // passed over by a later change before it began
      const put = await prepare(next);
      if (at !== wanted) return;
      const inPlace = scrollY < dye.offsetHeight * 0.6;
      const update = () => { put(); shownAt = at; if (!inPlace) scrollTo({ top: 0, behavior: 'instant' }); if (focus) hexEl.focus({ preventScroll: true }); };
      if (still() || !document.startViewTransition) { update(); return; }
      const html = document.documentElement;
      html.classList.toggle('reverie-in-place', inPlace);
      await document.startViewTransition(update).finished.catch(() => {});
      html.classList.remove('reverie-in-place');
    }).catch(() => { wanted = shownAt; }); // a change that failed can be asked for again
    return changing;
  }

  // Pointing at the colour's dot stirs its dye; leaving it, the dye stays as it was left. The stirring
  // field is made on the first point (the same dye, measured already, so it takes the still one's place
  // unseen), and kept for this colour only.
  const stir = stirring(() => hero);
  chipEl.addEventListener('pointerenter', stir.enter);
  chipEl.addEventListener('pointerleave', stir.leave);

  // A colour nearby: its Reverie, in the page. A print: the lightbox, over the page.
  root.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const print = e.target.closest('.palette-card__print');
    if (print && lbEl) { e.preventDefault(); openAt([...cardPrints()].indexOf(print) + 1, print.querySelector('img')); return; }
    const a = e.target.closest('.reverie__near a[href]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    e.preventDefault();
    // The row is redrawn only when its change lands: a second press before then names the same colour,
    // which is on its way already.
    if (url.search === wanted) return;
    history.pushState({ colours: (history.state?.colours ?? 0) + 1 }, '', url.pathname + url.search);
    go(read(url.href), url.search, { focus: true });
  });
  // ← and → wander to the colour beside this one in the row nearby (dark to light), as a click there
  // would; not while the lightbox has the keys, or a field or a modifier does.
  // The row is drawn again round each new colour, so the one left is not always beside it: the key
  // the other way, straight after, steps back to it instead.
  let lastStep = null;
  addEventListener('keydown', (e) => {
    if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || lbEl?.open || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (lastStep && lastStep.key !== e.key && history.state?.colours === lastStep.depth) { e.preventDefault(); lastStep = null; history.back(); return; }
    const items = [...near.querySelectorAll('li')], here = items.findIndex((li) => li.querySelector('.is-here'));
    const to = items[here + (e.key === 'ArrowRight' ? 1 : -1)]?.querySelector('a[href]');
    if (here < 0 || !to) return;
    e.preventDefault(); to.click();
    lastStep = { key: e.key, depth: history.state?.colours };
  });
  // Back and forward between colours (the lightbox's own steps, open and closed, keep the address).
  addEventListener('popstate', () => { if (lbEl?.open || location.search === (wanted || shownAt)) return; go(read(location.href)); });

  // Back from a print (Drift's ‹): the page as it was left, where it was left (the card at the top).
  const kept = () => place(`reverie-at:${location.search}`);
  addEventListener('pagehide', () => kept().save());
  const returning = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';

  // The masthead's ‹, when the reader came from another page of the site: back the way they came, to
  // that page as they left it (the book at its frame, the palette where they were), over the colours
  // they have taken here since (each a step in the history, counted in its state).
  if (back && came) {
    const to = backLabel(came);
    back.href = came.href; back.setAttribute('aria-label', to); back.dataset.tip = to;
    back.addEventListener('click', (e) => { if (history.length > 1) { e.preventDefault(); history.go(-((history.state?.colours ?? 0) + 1)); } });
  }

  const first = read(location.href);
  // The address made whole (its colour and where it was found), keeping what the history holds for
  // this entry (the lightbox's, when the page is come back to with it open).
  history.replaceState({ ...history.state, colours: history.state?.colours ?? 0 }, '', reverieOf(first.f.g, first.f.slug, first.hex) + location.hash);
  wanted = location.search;
  changing = prepare(first).then((put) => {
    put(); shownAt = location.search;
    if (returning) requestAnimationFrame(() => kept().restore());
    // A link to one of its photographs (#slug), or to the colour as the lightbox's first frame
    // (#colour), opens it.
    const slug = decodeURIComponent(location.hash.slice(1));
    const at = !slug ? -1 : slug === 'colour' ? 0 : shown.found.findIndex(({ f: p }) => p.slug === slug) + 1 || -1;
    if (at >= 0) openAt(at);
    // The lightbox's frames are wanted by the first print opened: asked for once the page has drawn
    // and is at rest, so that first press opens at once (not where the reader is saving data).
    else if (!navigator.connection?.saveData) (window.requestIdleCallback || ((f) => setTimeout(f, 1200)))(() => books());
  });
}

if (body) { tips(); main(); }
