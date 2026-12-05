import { must } from './_lib.mjs';

// One rail (the owner, 2026-12-05: "why is the author profile slightly off in different page ?" and
// "why are we still using the old layouts ?"): the profile beside a list (Posts, Subscribe, the tags, Portfolio) and
// beside a page of words (Terms) is one width and stands at one place, so a reader going from one to the
// other sees it stay put. From `ultra` a page of words is centred as a spread (content/page/_reading.scss)
// and its profile moves in with it, so the widths read here are the laptop's, where the rail first shows.
export default { id: 'one-rail', name: 'The profile stands at the same place, at the same width, beside a list and beside a page of words', async run({ page, go }) {
  for (const width of [1152, 1440, 1512]) {
    await page.setViewportSize({ width, height: 900 });
    const at = {};
    for (const url of ['/year-archive/', '/subscribe/', '/tags/', '/portfolio/', '/terms/']) {
      await go(url);
      at[url] = await page.evaluate(() => {
        const rail = document.querySelector('#main > .sidebar'), img = rail && rail.querySelector('img');
        if (!rail || !rail.offsetWidth || !img) return null;
        const [r, i] = [rail, img].map((e) => e.getBoundingClientRect());
        return `rail ${Math.round(r.left)}+${Math.round(r.width)}, portrait at ${Math.round(i.left)}`;
      });
      must(at[url], `${url} at ${width}: no profile beside the page`);
    }
    const seen = new Set(Object.values(at));
    must(seen.size === 1, `at ${width} the profile stands in ${seen.size} places: ${Object.entries(at).map(([u, v]) => `${u} ${v}`).join('; ')}`);
  }
} };
