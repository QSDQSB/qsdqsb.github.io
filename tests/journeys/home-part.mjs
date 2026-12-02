import { must } from './_lib.mjs';

export default { id: 'home-part', name: 'Recent updates names the part of a voyage that changed, not the voyage that holds it', async run({ page, go }) {
  await go('/');
  const cards = await page.$$eval('.wn-card', (as) => as.map((a) => a.getAttribute('href')));
  const parentOf = (href) => /^\/voyage\/[^/]+\/[^/]+\/$/.test(href) && href.split('/').slice(0, 3).join('/') + '/';
  // A card names its kind in a word with its mark; the Reverie card names none (the owner, 2026-12-02).
  const kinds = await page.$$eval('.wn-card .wn-kind', (ks) => ks.map((k) => [k.textContent.trim(), !!k.querySelector('svg[aria-hidden="true"] path')]));
  must(kinds.length > 0, 'no card on Home names its kind');
  for (const [word, marked] of kinds) must(marked, `Home names a card's kind "${word}" with no mark`);
  must(await page.locator('.wn-card--reverie .wn-kind').count() === 0, 'the Reverie card names a kind');
  for (const part of cards.filter(parentOf)) must(!cards.includes(parentOf(part)), `Home's board links ${part} and also ${parentOf(part)}, the voyage that holds it`);
  // The sitemap's lastmod is the board's own key (updated, else date) as this build has it, to the day.
  const xml = await (await page.request.get(new URL('/sitemap.xml', page.url()).href)).text();
  const days = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(([, loc, day]) => [new URL(loc, 'http://x').pathname, day])
    .filter(([href]) => /^\/(posts|voyage|portfolio)\/[^/]+\//.test(href));   // pieces, not the indexes (dated by the build's clock)
  const latest = days.reduce((m, [, day]) => (day > m ? day : m), '');
  const newest = days.filter(([, day]) => day === latest).map(([href]) => href);
  if (newest.length !== 1 || !parentOf(newest[0])) return;   // the newest change is not one part's alone: nothing more to see
  must(cards.includes(newest[0]), `the newest change is ${newest[0]}, and no card on Home links it`);
} };
