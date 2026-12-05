import { must } from './_lib.mjs';

export default { id: 'about', name: 'About leads to the CV, and the CV opens under its picture; Terms opens under the night photograph', async run({ page, go }) {
  await go('/about/');
  const cv = page.locator('.about__onward a[href="/cv/"]');
  must(await cv.count() === 1, 'About has no way to the CV');
  await cv.click();
  await page.waitForURL('**/cv/', { timeout: 10000 }).catch(() => {});
  must(new URL(page.url()).pathname === '/cv/', 'the way to the CV did not lead there');
  must(await page.locator('.page__hero--overlay').count() === 1, 'the CV opens without its picture');
  await go('/terms/');
  must(/Terms/.test(await page.locator('h1').first().innerText()), 'Terms opens without its title');
  // A page of words with no picture of its own opens under the site's own, the night photograph (the owner, 2026-12-05).
  const band = await page.evaluate(() => getComputedStyle(document.querySelector('.page__hero--overlay .page__hero-media') || document.body).backgroundImage);
  must(/QSD_Night_5v2[-.]/.test(band), `Terms' band is not the night photograph (${band.slice(0, 80)})`);
  const depth = await page.locator('.page__hero--overlay .page__hero-media').first().getAttribute('data-depth-map');
  must(/QSD_Night_5v2\.jpg\.depth\.jpg$/.test(depth || ''), `Terms' band has not the night photograph's depth map (${depth})`);
} };
