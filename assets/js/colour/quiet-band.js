/**
 * The band of a page of words with no picture (_includes/page__hero.html, `.page__hero-media--quiet`): a
 * colour field poured as Reverie's opening is, with Reverie's own code (./reverie-parts.js pour: a
 * rectangular vat drawn at an eighth of the field and let soften as it spreads; ./cards.js shadeFor),
 * from the quiet dye of the page's address (./quiet-dye.js). Its wall's relief comes once it is poured
 * (is-poured, content/page/_hero.scss), as Reverie's does. Still; without WebGL, the vat's still.
 */
import { seedOf } from './vat.js';
import { shadeFor } from './cards.js';
import { pour } from './reverie-parts.js';
import { quietDye } from './quiet-dye.js';

for (const el of document.querySelectorAll('.page__hero-media--quiet')) {
  const text = el.dataset.quietSeed || location.pathname, dye = quietDye(text);
  const { field } = pour(el, dye, seedOf(text));
  Promise.resolve(field.ready).then(() => {
    el.prepend(field);
    el.style.setProperty('--shade', shadeFor(dye[0][0]));
    el.classList.add('is-poured');
  });
}
