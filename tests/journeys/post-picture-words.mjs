import { must } from './_lib.mjs';

// Words over a picture in a post (.picture-words, content/page/_single.scss): on a phone and on a laptop
// Lontananza's verse stands in its four lines on the painting, the picture fills its box, and nothing
// runs past the column (the owner, 2026-12-04: a box 100 px wide had stacked it a character a line).
export default { id: 'post-picture-words', name: "Words over a picture in a post stand in their lines on a picture that fills its box, on a phone and on a laptop", async run({ page, go }) {
  const size = page.viewportSize();
  for (const [width, height] of [[390, 844], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await go('/posts/lontananza/');
    const box = page.locator('.picture-words').first();
    must(await box.count() === 1, 'Lontananza has no words over a picture');
    await box.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('.picture-words img')?.complete, null, { timeout: 8000 }).catch(() => {});
    const m = await box.evaluate((el) => {
      const r = el.getBoundingClientRect(), col = el.parentElement.getBoundingClientRect();
      const p = el.querySelector('p'), img = el.querySelector('img').getBoundingClientRect(), ps = getComputedStyle(p);
      // The words' own height (the paragraph itself stretches to the picture's).
      const range = document.createRange(); range.selectNodeContents(p);
      const inner = range.getBoundingClientRect().height;
      return { w: Math.round(r.width), col: Math.round(col.width), over: p.scrollWidth - p.clientWidth,
        lines: Math.round(inner / parseFloat(ps.lineHeight)),
        fill: Math.max(Math.abs(img.left - r.left), Math.abs(img.top - r.top), Math.abs(img.width - r.width), Math.abs(img.height - r.height)) };
    });
    must(m.w >= 240 && m.w <= m.col, `at ${width}×${height} the picture is ${m.w} px wide in a ${m.col} px column`);
    must(m.over <= 0, `at ${width}×${height} the words run ${m.over} px past their picture`);
    must(m.lines === 4, `at ${width}×${height} the four lines of verse stand in ${m.lines}`);
    must(m.fill <= 1, `at ${width}×${height} the picture is ${Math.round(m.fill)} px off filling its box`);
  }
  if (size) await page.setViewportSize(size);
} };
