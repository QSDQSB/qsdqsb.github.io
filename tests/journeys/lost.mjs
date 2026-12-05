import { must } from './_lib.mjs';

export default { id: 'lost', name: 'A wrong address gets the 404 page with ways back', async run({ page, go }) {
  const status = await go('/no-such-page-here/', { expect: 404 });
  must(status === 404, `a missing page answered ${status}`);
  must(await page.locator('a[href="/"], a[href^="/voyage"], a[href^="/year-archive"]').count() >= 1, 'the 404 page offers no way back');
  // On a laptop the page is the article's: nothing runs past the window, and the song's title stands
  // centred over its lyrics (2026-12-04, when the 404 took the article template).
  const size = page.viewportSize();
  await page.setViewportSize({ width: 1440, height: 900 });
  await go('/no-such-page-here/', { expect: 404 });
  const m = await page.evaluate(() => {
    const s = document.getElementById('lyrics'), h = s?.querySelector('h2');
    if (!h) return null;
    const a = s.getBoundingClientRect(), b = h.getBoundingClientRect(), range = document.createRange();
    range.selectNodeContents(h);
    const t = range.getBoundingClientRect();
    return { wide: document.documentElement.scrollWidth - window.innerWidth, off: Math.round((t.left + t.right) / 2 - (a.left + a.right) / 2), inside: b.right <= a.right + 1 };
  });
  if (size) await page.setViewportSize(size);
  must(m !== null, 'the 404 page has lost its song');
  must(m.wide <= 0, `at 1440×900 the 404 page runs ${m.wide} px past the window`);
  must(Math.abs(m.off) <= 2, `at 1440×900 the song's title stands ${m.off} px off its lyrics' middle`);
} };
