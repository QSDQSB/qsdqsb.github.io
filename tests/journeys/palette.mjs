import { must } from './_lib.mjs';

export default { id: 'palette', name: "Palette draws its voyages and opens one; its own page has no way back in the masthead, a voyage's palette has", async run({ page, go }) {
  await go('/palette/');
  await page.waitForSelector('.palette-voyages__list a[href^="#"]', { timeout: 15000 }).catch(() => {});
  const rows = page.locator('.palette-voyages__list a[href^="#"]');
  must(await rows.count() >= 10, `only ${await rows.count()} voyages in the palette list`);
  // The owner, 2026-12-02: a ‹ only inside a section. Palette's own page is a section's door.
  const back = page.locator('.masthead .masthead__back');
  must(!(await back.isVisible()), "Palette's own page shows a way back in the masthead");
  // At the foot, of the overview and of a voyage's palette, the way on to the essay on how the colours came by their names.
  const essay = page.locator('.palette-page .colour-next a[href$="/posts/in-the-naming-of-light/"]');
  must(await essay.count() === 1, 'the Palette has no way on to In the Naming of Light');
  await rows.first().click();
  await page.waitForFunction(() => location.hash.length > 1, null, { timeout: 5000 }).catch(() => {});
  must(new URL(page.url()).hash.length > 1, 'choosing a voyage did not change the address');
  await back.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  must(await back.isVisible(), "a voyage's palette shows no way back in the masthead");
  must(/^Back to /.test(await back.getAttribute('aria-label') || ''), `the way back is not named for where it leads: "${await back.getAttribute('aria-label')}"`);
  await page.waitForSelector('.palette-cards', { timeout: 8000 }).catch(() => {});
  must(await essay.count() === 1, "a voyage's palette has no way on to In the Naming of Light");
  // It ends with a way on: the next voyage by colour, and its own book.
  must(await page.locator('.palette-page .colour-next a[href^="#"]').count() === 1, "a voyage's palette has no way on to the next voyage by colour");
  must(await page.locator('.palette-page .colour-next a[href^="/voyage/"]').count() === 1, "a voyage's palette has no way on to its book");
  // Back on the page of every palette, the way back goes again.
  await page.goBack();
  await page.waitForFunction(() => location.hash.length <= 1, null, { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(300);
  must(!(await back.isVisible()), "back on Palette's own page, the way back in the masthead stays");
} };
