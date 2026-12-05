import { must } from './_lib.mjs';

// The rooms in the order the bar writes them (_data/navigation.yml), read from the links' own words.
const order = (list) => list.locator('a[data-section]').allTextContents().then((t) => t.map((s) => s.trim()));

export default { id: 'masthead-overflow', name: 'On a narrow screen the room you are in stays in the bar, the rooms that do not fit open beneath it in their order, and one leads on', async run({ page, go }) {
  await page.setViewportSize({ width: 400, height: 800 });
  await go('/about/');
  const bar = page.locator('.greedy-nav .visible-links');
  const panelList = page.locator('.greedy-nav .hidden-links');
  // The owner, 2026-12-02: a phone's bar always shows the room the page belongs to.
  await bar.locator('a[aria-current]').waitFor({ timeout: 5000 }).catch(() => {}); // the bar is fitted by its script, after load
  must(await bar.locator('a[aria-current]').count() === 1, 'About, the room you are in, is not in the bar on a narrow screen');
  must(await panelList.locator('a[aria-current]').count() === 0, 'About, the room you are in, was put away in the overflow panel');
  const all = [...await order(bar), ...await order(panelList)];
  const toggle = page.locator('.greedy-nav__toggle');
  must(await toggle.isVisible(), 'a narrow screen shows no overflow button on About');
  await toggle.click();
  const panel = page.locator('.greedy-nav--menu-open .hidden-links');
  await panel.waitFor({ state: 'visible', timeout: 2000 }).catch(() => {});
  must(await panel.isVisible(), 'the overflow button did not open the rest of the rooms');
  // Each list keeps the bar's own order: the panel's rooms are those after the bar's, as written.
  const inPanel = await order(panelList);
  const expected = (await page.evaluate(() => [...document.querySelectorAll('.greedy-nav a[data-section]')]
    .sort((a, b) => Number(a.closest('li').dataset.navOrder) - Number(b.closest('li').dataset.navOrder))
    .map((a) => a.textContent.trim())));
  must(JSON.stringify(inPanel) === JSON.stringify(expected.filter((t) => inPanel.includes(t))), `the panel's rooms are out of order: ${inPanel.join(', ')}`);
  must(all.length === expected.length, 'a room is missing from the bar and the panel together');
  const other = panel.locator('a').first();
  const href = await other.getAttribute('href');
  await Promise.all([page.waitForURL(`**${href}`), other.click()]);

  // Where the way back takes room too (a voyage's palette at 320 px), the room is still in the bar.
  await page.setViewportSize({ width: 320, height: 700 });
  await go('/voyage/'); // from another page, so the address with a voyage in it is a page of its own
  await go('/palette/#paris');
  await page.locator('.masthead__back:not([hidden])').waitFor({ timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(300);
  must(await bar.locator('a[aria-current]').count() === 1, "Palette, the room you are in, is not in the bar on a voyage's palette at 320 px");

  // A page inside a room (a post under Posts, its way back beside the mark) keeps that room in the bar too.
  await go('/posts/shihuqiao/');
  await page.locator('.masthead__back').waitFor({ timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(300);
  must(await bar.locator('a[aria-current="true"][href="/posts/"]').count() === 1, 'Posts, the room a post is in, is not in the bar on a post at 320 px');
  must(await panelList.locator('a[aria-current]').count() === 0, 'Posts, the room a post is in, was put away in the overflow panel');
} };
