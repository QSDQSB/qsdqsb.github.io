import { must } from './_lib.mjs';

// The owner, 2026-12-01 (I008): "the bestiary page IS the hero + map (at least in laptop). page doesnt'
// need to be scrollable." Kept on 2026-12-02 when every other room's head took two thirds of the screen.
export default { id: 'bestiary-door', name: "On a laptop the Bestiary's door is one screen: its head a share of the window and the map ending inside it", async run({ page, go }) {
  for (const [width, height] of [[1440, 900], [1280, 720]]) {
    await page.setViewportSize({ width, height });
    await go('/bestiary/');
    await page.waitForSelector('.bestiary-map', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(400);
    const m = await page.evaluate(() => {
      const head = document.querySelector('.page__hero--overlay')?.getBoundingClientRect();
      const map = document.querySelector('.bestiary-map')?.getBoundingClientRect();
      return { head: head ? head.height : null, mapBottom: map ? map.bottom : null, h: innerHeight };
    });
    must(m.head !== null && m.mapBottom !== null, `the door at ${width}×${height} has no head or no map`);
    must(m.head <= 0.45 * m.h, `the door's head at ${width}×${height} is ${Math.round(m.head)} px, more than a share of the window (${m.h})`);
    must(m.mapBottom <= m.h + 1, `the door's map at ${width}×${height} ends at ${Math.round(m.mapBottom)} px, below the first screen (${m.h})`);
  }
} };
