/**
 * The dye as a hero's picture (`.page__hero-media--dye`, _sass/_components.scss): a palette's dye vat
 * (./vat.js, shape 'rect') poured across the hero's whole width, drawn small and spread, as Reverie's
 * opening is. Called again with another palette, the new dye is laid over the last
 * through the site's crossfade (../photobook/wash.js); at once with motion off. Without WebGL it is the
 * still every vat falls back to.
 *
 *   dyeHero(media, palette, { seed, stir })   palette: [{hex, pc, accent}] or [[hex, pc, accent]]
 *
 * `stir` is vat.js's: with it, the canvas returned takes `.stir(true)` and `.stir(false)` from whatever
 * should stir it (Palette's round vat). It never answers the pointer itself (_components.scss).
 *
 * A page with no script of its own sets `data-dye='[["#hex", pc], …]'` (and `data-dye-seed`, any text)
 * on the media, and loads this module: poured once, still. `data-dye="quiet"` pours the quiet dye of its
 * seed instead (./quiet-dye.js: a page of words with no picture). QSD's Palette (./palette.js) calls it.
 */

import { vat, seedOf } from './vat.js';
import { crossfade } from '../photobook/wash.js';
import { quietDye } from './quiet-dye.js';

export function dyeHero(media, palette, { seed = 1, stir = false } = {}) {
  const box = media.getBoundingClientRect();
  // A quarter of its size, not Reverie's eighth: spread over a hero's width, an eighth shows its steps.
  const field = vat(palette, { shape: 'rect', width: Math.max(16, Math.round(box.width / 4)), height: Math.max(9, Math.round(box.height / 4)), seed, stir, speed: 8 }); // slower than a round vat's 15: it is the whole width
  // A stirring dye holds a graphics context of its own: let go once the crossfade has removed it.
  for (const old of media.children) if (old.release) { old.stir(false); setTimeout(old.release, 1500); }
  crossfade(media, field);
  return field;
}

for (const el of document.querySelectorAll('.page__hero-media--dye[data-dye]')) {
  const seed = el.dataset.dyeSeed || el.dataset.dye;
  try { dyeHero(el, el.dataset.dye === 'quiet' ? quietDye(seed) : JSON.parse(el.dataset.dye), { seed: seedOf(seed) }); } catch { /* a dye that cannot be read: the page's ground */ }
}
