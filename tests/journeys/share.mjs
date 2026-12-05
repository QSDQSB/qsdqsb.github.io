import { must } from './_lib.mjs';

// The photographs' host lends its pixels to the site, its previews and localhost:4000
// (workers/photos-trigger/cors.json). A walk from any other origin (the harness's own port) is let
// in here; from those origins nothing is touched, so a host that stopped allowing the site fails.
const ALLOWED = /^(https:\/\/qsdqsb\.com|https:\/\/([\w-]+\.)?qsdqsb-house-of-wonders\.pages\.dev|http:\/\/localhost:4000)$/;
export async function letIn(page, base) {
  const origin = new URL(base).origin;
  if (ALLOWED.test(origin)) return;
  await page.route('https://img.qsdqsb.com/**', async (route) => {
    const res = await route.fetch().catch(() => null);
    if (!res) return route.abort();
    await route.fulfill({ response: res, headers: { ...res.headers(), 'access-control-allow-origin': origin } });
  });
}

// The system's share sheet is stood in for: what the page hands it is what a reader would send.
export default { id: 'share', name: "A frame's Share hands over its card alone", async run({ page, go, base }) {
  await letIn(page, base);
  await page.addInitScript(() => {
    window.__shared = [];
    navigator.canShare = (d) => !!d;
    navigator.share = async (d) => {
      const f = d.files?.[0];
      const bm = f && await createImageBitmap(f).catch(() => null);
      window.__shared.push({ title: d.title, url: d.url, type: f?.type, name: f?.name, w: bm?.width, h: bm?.height });
    };
  });
  await go('/voyage/london/');
  const prints = page.locator('.photobook-frame__print');
  must(await prints.count() >= 1, 'the book has no prints');
  await prints.first().click();
  await page.waitForFunction(() => document.querySelector('.photobook-lightbox')?.open && location.hash.length > 1, null, { timeout: 8000 }).catch(() => {});
  must(await page.locator('[data-act="share"]').isVisible(), 'the lightbox shows no Share tool');
  await page.keyboard.press('c');
  await page.waitForFunction(() => window.__shared.length, null, { timeout: 20000 }).catch(() => {});
  const s = await page.evaluate(() => window.__shared[0]);
  must(s, 'C did not open the share sheet');
  must(s.type === 'image/jpeg' && /^QSD-London-DSCF\d+\.jpg$/i.test(s.name || ''), `the card is not a picture of the frame (${s.type}, ${s.name})`);
  must(Math.max(s.w || 0, s.h || 0) >= 1200 && Math.min(s.w || 0, s.h || 0) > 0, `the card did not draw (${s.w} × ${s.h})`);
  // A link beside the picture hides every app that takes only an image; the card prints its address.
  must(s.url === undefined, `the card went with a link, which narrows the sheet (${s.url})`);
  must(/· Shot by QSD$/.test(s.title || ''), `the title does not sign the card (${s.title})`);
} };
