import { must } from './_lib.mjs';

// A page of words with no picture (Terms) pours a band from one of QSD's photographs' dry vats, darkened
// (the owner, 2026-12-05: "should come from the site's real dry vats, not generated colours"): poured with
// Reverie's own code (assets/js/colour/quiet-band.js), so a change to that code that leaves the band bare,
// or bright, fails here. It names the photograph it drew, keeps it from visit to visit, and only a band
// with no picture loads any of it.
export default { id: 'quiet-band', name: 'Terms\' band pours a photograph\'s vat, darkened, the same each visit, and a post loads none of it', async run({ page, go }) {
  const loaded = [];
  page.on('request', (r) => loaded.push(new URL(r.url()).pathname));
  const band = async () => {
    await page.waitForSelector('.page__hero-media--quiet.is-poured', { timeout: 15000 }).catch(() => {});
    return page.evaluate(() => {
      const el = document.querySelector('.page__hero-media--quiet'), c = el?.querySelector('canvas.colour-vat');
      if (!el || !c) return null;
      // The canvas as a picture: drawn into a 2D one, so a WebGL canvas reads too.
      const t = Object.assign(document.createElement('canvas'), { width: c.width, height: c.height }), x = t.getContext('2d');
      x.drawImage(c, 0, 0);
      const d = x.getImageData(c.width >> 1, c.height >> 1, 1, 1).data;
      const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      return { vat: el.dataset.vat || '', poured: el.classList.contains('is-poured'), opaque: d[3] > 200, lum: 0.2126 * lin(d[0]) + 0.7152 * lin(d[1]) + 0.0722 * lin(d[2]), mid: [...d].join(',') };
    });
  };
  await go('/terms/');
  const first = await band();
  must(first && first.poured, 'Terms\' band was not poured');
  must(/^[a-z0-9-]+(\/[a-z0-9-]+)*\/[^/]+$/i.test(first.vat), `Terms' band names no photograph's vat ("${first.vat}")`);
  must(first.opaque, 'Terms\' band is not painted in its middle');
  must(first.lum < 0.06, `Terms' band is too light for the title (luminance ${first.lum.toFixed(3)} in its middle)`);
  must(loaded.some((p) => p.endsWith('/assets/vats.json')) && !loaded.some((p) => p.endsWith('/assets/palettes.json')), 'Terms did not load the vats alone (vats.json, never the Palette\'s palettes.json)');
  await page.reload({ waitUntil: 'load' });
  const again = await band();
  must(again && again.vat === first.vat, `Terms drew ${again?.vat} on a second visit, ${first.vat} on the first`);
  must(again.mid === first.mid, 'Terms\' band came back in other colours');
  loaded.length = 0;
  await go('/posts/leetcode-july-challenge/');
  must(!(await page.locator('.page__hero-media--quiet').count()), 'a post with a picture has a quiet band');
  await page.waitForTimeout(300);
  must(!loaded.some((p) => /quiet-band\.js|vats\.json/.test(p)), 'a post with a picture loads the quiet band\'s files');
} };
