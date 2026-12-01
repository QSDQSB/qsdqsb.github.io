import { must } from './_lib.mjs';

export default { id: 'bestiary-map', name: 'The Dolomites, the Bestiary\'s map, opens from the Bestiary\'s index, draws, zooms from the keyboard, names a fable that leads to it, and its masthead leads back', async run({ page, go }) {
  await go('/bestiary/');
  const entry = page.locator('a.bestiary-row--map');
  must(await entry.count() === 1, 'the Bestiary\'s index does not close with the map');
  await Promise.all([page.waitForURL('**/bestiary/map/'), entry.click()]);
  await page.waitForSelector('.atlas-stage.is-drawn', { timeout: 8000 }).catch(() => {});
  must(await page.locator('.atlas-stage.is-drawn').count() === 1, 'the map was not drawn');
  const view = () => page.locator('.atlas-stage').getAttribute('data-view');
  const before = await view();
  await page.locator('.atlas-stage').focus();
  await page.keyboard.press('+');
  await page.waitForTimeout(400); // the redraw waits for the gesture to rest
  const after = await view();
  must(after && after !== before, `pressing + left the map's view at ${after}`);
  const fable = page.locator('a.atlas-mark--fable:not(.is-off)');
  must(await fable.count() >= 1, 'no fable\'s place is named on the map');
  must(await fable.first().isVisible(), 'a fable\'s place is not visible on the map');
  // OpenStreetMap's credit stands beside the map, linked to its licence; the rest are in the door's notes.
  must(await page.locator('.atlas-plate__imprint a[href*="openstreetmap.org/copyright"]').count() === 1, 'the map carries no OpenStreetMap credit beside it');
  const back = page.locator('.masthead .masthead__back');
  must(await back.count() === 1, 'the map has no way back in the masthead');
  await Promise.all([page.waitForURL('**/bestiary/'), back.click()]);
} };
