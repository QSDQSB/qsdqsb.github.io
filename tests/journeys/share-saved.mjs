import { must } from './_lib.mjs';
import { letIn } from './share.mjs';

// A browser with no share sheet (Firefox on a desktop): the card is saved and the frame's address copied.
export default { id: 'share-saved', name: 'Where there is no share sheet, Share saves the card and copies the address', async run({ page, go, base }) {
  await letIn(page, base);
  await page.addInitScript(() => {
    delete Navigator.prototype.share; delete Navigator.prototype.canShare;
    window.__copied = [];
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { window.__copied.push(t); } } });
  });
  await go('/voyage/london/');
  const prints = page.locator('.photobook-frame__print');
  must(await prints.count() >= 1, 'the book has no prints');
  await prints.first().click();
  await page.waitForFunction(() => document.querySelector('.photobook-lightbox')?.open && location.hash.length > 1, null, { timeout: 8000 }).catch(() => {});
  const saved = page.waitForEvent('download', { timeout: 20000 }).catch(() => null);
  await page.locator('[data-act="share"]').click();
  const file = await saved;
  must(file, 'Share saved nothing');
  must(/^QSD-London-DSCF\d+\.jpg$/i.test(file.suggestedFilename()), `the card saved is not the frame's (${file.suggestedFilename()})`);
  const hash = new URL(page.url()).hash;
  await page.waitForFunction(() => window.__copied.length, null, { timeout: 5000 }).catch(() => {});
  must((await page.evaluate(() => window.__copied[0]))?.endsWith(`/voyage/london/${hash}`), 'the frame\'s address was not copied');
  must(/saved/.test(await page.locator('.photobook-lightbox__live').textContent()), 'the reader is not told the card was saved');
} };
