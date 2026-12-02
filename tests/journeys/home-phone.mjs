import { must } from './_lib.mjs';

export default { id: 'home-phone', phone: true, name: "On a phone Home's last screen grows and the page scrolls to its ending: no box scrolls inside it", async run({ page, go }) {
  await go('/');
  // The owner's report (2026-12-02): the doors list scrolled in a box of its own, folding the list.
  const inner = await page.evaluate(() => [...document.querySelectorAll('#home-enter *')]
    .filter((e) => /(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 1).map((e) => e.className.toString()));
  must(inner.length === 0, `on a phone something inside Home's index scrolls on its own: ${inner.join(', ')}`);
  // The page's own scroll reaches the ending, its links clear to tap.
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(400);
  const reached = await page.evaluate(() => { const a = document.querySelector('.site-colophon a[href="/terms/"]'); if (!a) return false; const r = a.getBoundingClientRect();
    return r.bottom <= innerHeight && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('a') === a; });
  must(reached, "on a phone the page's scroll does not bring Home's ending into reach");
} };
