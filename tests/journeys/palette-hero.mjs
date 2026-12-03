import { must } from './_lib.mjs';

export default { id: 'palette-hero', name: "Palette's head is the dye: choosing a voyage changes it at once with motion off, and the round vat stays", async run({ page, go }) {
  await go('/palette/');
  const layer = () => page.evaluate(() => { const m = document.querySelector('.palette-hero .page__hero-media--dye'), c = m?.lastElementChild; if (!c || c.tagName !== 'CANVAS') return null; c.dataset.seen ??= String(Math.random()); const d = c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data; return { id: c.dataset.seen, px: [...d].join(','), opacity: getComputedStyle(c).opacity, layers: m.children.length }; });
  await page.waitForFunction(() => document.querySelector('.palette-hero .page__hero-media--dye canvas'), null, { timeout: 15000 }).catch(() => {});
  const first = await layer();
  must(first && first.px.split(',')[3] > 200, "Palette's hero shows no dye");
  must((await page.locator('.palette-hero h1').innerText()).trim() === "QSD's Palette", "Palette's hero does not carry its title");
  await page.locator('.palette-voyages__list a[href="#barcelona"]').click();
  await page.waitForSelector('.palette-cards', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(150);
  const second = await layer();
  must(second && second.id !== first.id && second.px !== first.px, "choosing a voyage did not change the hero's dye");
  must(second.opacity === '1', `with motion off the hero's new dye is at ${second.opacity}, not there at once`);
  must(await page.locator('.palette-voyage__vat canvas').count() >= 1, "a voyage's round vat is gone from beside its colours");
  must((await page.locator('.palette-hero .colour-kicker').innerText()).trim().toLowerCase() === 'palette', 'the label over a voyage\'s title does not read "Palette"');
  // A very wide window puts corners of the dye far from every colour: none may come out black.
  await page.setViewportSize({ width: 3440, height: 700 });
  await go('/palette/?wide#paris');
  await page.waitForFunction(() => document.querySelector('.palette-hero .page__hero-media--dye canvas'), null, { timeout: 15000 }).catch(() => {});
  const black = await page.evaluate(() => { const c = document.querySelector('.palette-hero .page__hero-media--dye canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] < 12) n++; return n; });
  must(black === 0, `the dye on a wide window has ${black} black pixels`);
  // Pointing at the round vat stirs the cover with it; pointing away settles the cover back.
  await page.setViewportSize({ width: 1440, height: 900 });
  await go('/palette/?motion=on#paris');
  const ball = page.locator('.palette-voyage__vat canvas:not(.is-was)');
  await ball.waitFor({ timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(2000);
  // The cover is a live canvas here, so it is read through a copy.
  const cover = () => page.evaluate(() => { const c = document.querySelector('.palette-hero .page__hero-media--dye').lastElementChild, o = Object.assign(document.createElement('canvas'), { width: c.width, height: c.height }), x = o.getContext('2d'); x.drawImage(c, 0, 0); return o.toDataURL(); });
  const rest = await cover();
  await page.mouse.move(1100, 120); // bare cover, clear of its title and the masthead
  await page.waitForTimeout(1500);
  must(await cover() === rest, 'the cover answered the pointer itself');
  await ball.hover();
  await page.waitForTimeout(1500);
  must(await cover() !== rest, 'pointing at the round vat did not stir the cover');
  await page.mouse.move(2, 2);
  let settled = false; // the settle eases out, slower on a loaded machine: watched, not timed
  for (let t = 0; t < 12000 && !(settled = await cover() === rest); t += 500) await page.waitForTimeout(500);
  must(settled, 'the cover did not settle back once the pointer left the round vat');
} };
