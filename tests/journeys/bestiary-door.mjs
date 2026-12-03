import { must } from './_lib.mjs';

// The owner, 2026-12-03: "I don't see a good philosophy to encourage a short hero specifically." The door's
// head is the house's, as tall as Posts' head; the map lies on the page beneath it, and scrolled to, the whole
// map stands on the screen with every story's ring inside its frame.
export default { id: 'bestiary-door', name: "On a laptop the Bestiary's door has the house's head, and the map, scrolled to, stands whole with its rings in its frame", async run({ page, go }) {
  for (const [width, height] of [[1440, 900], [1280, 720]]) {
    await page.setViewportSize({ width, height });
    await go('/posts/');
    const house = await page.evaluate(() => document.querySelector('.page__hero--overlay')?.getBoundingClientRect().height ?? null);
    await go('/bestiary/');
    await page.waitForSelector('.map-window__lit circle', { timeout: 10000 }).catch(() => {});
    const head = await page.evaluate(() => document.querySelector('.page__hero--overlay')?.getBoundingClientRect().height ?? null);
    must(house !== null && head !== null, `at ${width}×${height} a head is missing (Posts ${house}, the door ${head})`);
    must(Math.abs(head - house) <= 1, `the door's head at ${width}×${height} is ${Math.round(head)} px, Posts' ${Math.round(house)} px`);
    await page.evaluate(() => { const f = document.querySelector('.bestiary-map').getBoundingClientRect(); scrollTo(0, f.top + scrollY - (innerHeight - f.height) / 2); });
    await page.waitForTimeout(400);
    const m = await page.evaluate(() => {
      const f = document.querySelector('.bestiary-map').getBoundingClientRect();
      const rings = [...document.querySelectorAll('.map-window__lit circle')].map((c) => { const r = c.getBoundingClientRect(); return [(r.left + r.right) / 2, (r.top + r.bottom) / 2]; });
      // each ring's link over its own ring: the link at the ring's centre is named for the row of that place
      const astray = [...document.querySelectorAll('.map-window__lit circle')].filter((c) => {
        const r = c.getBoundingClientRect(), a = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2)?.closest('a.bestiary-map__story');
        const row = document.querySelector(`.bestiary-row[data-map-at="${c.dataset.at}"] .bestiary-row__title`);
        return !a || !row || a.getAttribute('aria-label') !== row.textContent.trim();
      }).length;
      return { top: f.top, bottom: f.bottom, h: innerHeight, rings, astray, out: rings.filter(([x, y]) => x < f.left || x > f.right || y < f.top || y > f.bottom).length };
    });
    must(m.top >= 0 && m.bottom <= m.h + 1, `scrolled to at ${width}×${height}, the map runs ${Math.round(m.top)} to ${Math.round(m.bottom)} px on a ${m.h} px screen`);
    must(m.rings.length > 0, `the door's map at ${width}×${height} has no rings`);
    must(m.out === 0, `scrolled to at ${width}×${height}, ${m.out} of ${m.rings.length} rings stand outside the map's frame`);
    must(m.astray === 0, `scrolled to at ${width}×${height}, ${m.astray} of ${m.rings.length} rings have no link of their own over them`);
  }
} };
