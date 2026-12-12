import { must } from './_lib.mjs';

export default { id: 'drift', name: 'Drift opens on a photograph with its controls, a card\'s vat opens it from that photograph and its way back returns to the card\'s page, and two walks from one photograph part', async run({ page, go }) {
  await go('/drift/');
  await page.waitForSelector('.colour-drift__zone', { timeout: 15000 }).catch(() => {});
  must(await page.locator('.colour-drift__zone').count() === 2, 'Drift has no way forward or back');
  // Escape is the way back; with search open the key closes search and no more.
  await go('/drift/');
  await page.waitForSelector('.colour-drift__zone', { timeout: 15000 }).catch(() => {});
  await page.locator('.search__toggle').click();
  await page.waitForSelector('.search-content.is--visible', { timeout: 5000 }).catch(() => {});
  must(await page.locator('.search-content.is--visible').count() === 1, 'the search panel did not open over Drift');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);
  must(await page.locator('.search-content.is--visible').count() === 0, 'Escape did not close search');
  must(new URL(page.url()).pathname.includes('/drift/'), 'Escape closed search and also left Drift');

  // A card's vat is the door: Drift opens on that photograph, and Escape goes back to the card's page.
  await go('/palette/#stoos');
  const door = page.locator('a.palette-card__vat').first();
  await door.waitFor({ timeout: 15000 }).catch(() => {});
  const from = new URL(await door.getAttribute('href'), page.url()).searchParams.get('from');
  await door.scrollIntoViewIfNeeded();
  await Promise.all([page.waitForURL('**/drift/**'), door.click()]);
  await page.waitForSelector('.colour-drift__name', { timeout: 15000 }).catch(() => {});
  must(new URL(page.url()).searchParams.get('from') === from, "Drift did not open on the card's photograph");
  await page.keyboard.press('Escape');
  await page.waitForURL('**/palette/**', { timeout: 5000 }).catch(() => {});
  must(new URL(page.url()).pathname.endsWith('/palette/'), "Escape did not go back to the card's page");

  // From one photograph, walks part: in ten tries the first step is not always the same.
  const firsts = new Set();
  for (let i = 0; i < 10 && firsts.size < 2; i++) {
    await go(`/drift/?from=${encodeURIComponent(from)}`);
    await page.waitForSelector('.colour-drift__name', { timeout: 15000 }).catch(() => {});
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction((f) => new URL(location.href).searchParams.get('from') !== f, from, { timeout: 5000 }).catch(() => {});
    firsts.add(new URL(page.url()).searchParams.get('from'));
  }
  must(firsts.size > 1, 'every walk from one photograph takes the same first step');
} };
