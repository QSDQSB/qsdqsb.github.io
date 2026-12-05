import { must } from './_lib.mjs';

// A voyage in parts states when, how many parts and how many frames at its hero's right (Q25,
// parts-intro). From a tablet up a book hangs its own figures below its cover; the hero clips what
// hangs below it, so here they stay in the flow: every figure whole inside the hero, at every width.
export default { id: 'parts-facts', name: "A voyage in parts shows its facts whole at its hero's right, from a phone to a wide screen", async run({ page, go }) {
  const size = page.viewportSize();
  for (const [width, height] of [[1440, 900], [1024, 768], [800, 1000], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await go('/voyage/prague/');
    const m = await page.evaluate(() => {
      const hero = document.querySelector('.page__hero--overlay')?.getBoundingClientRect();
      const facts = [...document.querySelectorAll('.page__hero-facts dd')].map((d) => d.getBoundingClientRect());
      return hero && { n: facts.length, cut: facts.filter((r) => r.bottom > hero.bottom + 0.5 || r.right > hero.right + 0.5 || r.height === 0).length };
    });
    must(m && m.n >= 2, `at ${width}×${height} Prague's hero states ${m ? m.n : 'no'} facts`);
    must(m.cut === 0, `at ${width}×${height} ${m.cut} of Prague's ${m.n} facts are cut off by its hero`);
  }
  if (size) await page.setViewportSize(size);
} };
