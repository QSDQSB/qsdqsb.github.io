/**
 * The band of a page of words with no picture (_includes/page__hero.html, `.page__hero-media--quiet`): a
 * colour field poured as Reverie's opening is, with Reverie's own code (./reverie-parts.js pour: a
 * rectangular vat drawn at an eighth of the field and let soften as it spreads; ./cards.js shadeFor),
 * from one of QSD's photographs' dry vats, drawn by the page's address and darkened (./quiet-dye.js;
 * the vats alone, /assets/vats.json, not the Palette's whole file). Its wall's relief comes once it is
 * poured (is-poured, content/page/_hero.scss), as Reverie's does. Still; without WebGL, the vat's still.
 * With no vats, the band keeps its plain ground. data-vat names the photograph it drew.
 */
import { seedOf } from './vat.js';
import { shadeFor, json } from './cards.js';
import { pour } from './reverie-parts.js';
import { quietDye, vatsOf } from './quiet-dye.js';

const bands = document.querySelectorAll('.page__hero-media--quiet');
if (bands.length) {
  json(new URL('../../vats.json', import.meta.url)).then((data) => {
    const vats = vatsOf(data?.vats || []);
    for (const el of bands) {
      const text = el.dataset.quietSeed || location.pathname, chosen = quietDye(text, vats);
      if (!chosen) continue;
      const { id, dye } = chosen;
      el.dataset.vat = id;
      const { field } = pour(el, dye, seedOf(text));
      Promise.resolve(field.ready).then(() => {
        el.prepend(field);
        el.style.setProperty('--shade', shadeFor(dye[0][0]));
        el.classList.add('is-poured');
      });
    }
  }).catch(() => { /* no vats: the plain ground stays */ });
}
