import { must } from './_lib.mjs';

export default { id: 'home', name: 'Home opens and its doors lead somewhere', async run({ page, go, ok }) {
  await go('/');
  must(await page.locator('.home__panel').count() >= 3, 'Home has fewer than three panels');
  const doors = await page.locator('.masthead a[href^="/"], .home__doors a[href^="/"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  must(doors.length >= 4, `only ${doors.length} ways on from Home`);
  for (const href of doors) must(await ok(href), `${href} does not answer`);
  // The hero pays for one door plate; the others are painted when their panel shows.
  const waiting = () => page.locator('.door-shot[data-plate]').count();
  must(await waiting() >= 3, 'every door plate was painted with the page, below a hero that shows none of them');
  await page.evaluate(() => document.getElementById('home-enter').scrollIntoView({ behavior: 'instant' }));
  await page.waitForFunction(() => !document.querySelector('.door-shot[data-plate]'), null, { timeout: 4000 }).catch(() => {});
  must(await waiting() === 0, 'the door plates were not painted when their panel came into view');
  // Nothing below the last panel for the scroll to snap back from. The index, the last, may be taller than
  // a screen (it grows to hold the colophon, the owner, 2026-12-02): the page ends where it ends.
  const tail = await page.evaluate(() => { const last = [...document.querySelectorAll('.home__panel')].pop(); return Math.round(document.documentElement.scrollHeight - (last.offsetTop + last.offsetHeight)); });
  // And none of it scrolls in a box of its own inside the index.
  must(await page.evaluate(() => { const b = document.querySelector('#home-enter .home__panel-body'); return b.scrollHeight <= b.clientHeight + 1; }), 'the index scrolls inside its own box');
  must(Math.abs(tail) <= 2, `Home runs ${tail} px past its last panel`);
  // From the index's head the keyboard reaches its foot: End lands on the colophon (the snap point at its foot).
  await page.evaluate(() => scrollTo({ top: document.getElementById('home-enter').offsetTop, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await page.keyboard.press('End');
  await page.waitForFunction(() => Math.abs(document.documentElement.scrollHeight - innerHeight - scrollY) <= 2, null, { timeout: 3000 }).catch(() => {});
  const short = await page.evaluate(() => Math.round(document.documentElement.scrollHeight - innerHeight - scrollY));
  must(Math.abs(short) <= 2, `End from the index's head stops ${short} px short of the foot`);
  // What is new comes straight after the welcome; the rooms close the page as its index.
  const order = await page.$$eval('.home__panel', (ps) => ps.map((p) => (p.matches('.home__panel--new') ? 'new' : p.matches('.home__panel--index') ? 'rooms' : 'welcome')));
  must(order.join() === 'welcome,new,rooms', `Home's panels run ${order.join(', ')}`);
  // The way on from the first screen: named, it leads to Recent updates by a press and by the keyboard,
  // and with motion off it stands still, its words shown.
  const hint = page.locator('.home__hero .home__hint');
  const arrived = async (how) => {
    await page.waitForFunction(() => Math.abs(document.getElementById('home-new').getBoundingClientRect().top) <= 2, null, { timeout: 4000 }).catch(() => {});
    const at = await page.evaluate(() => ({ top: document.getElementById('home-new').getBoundingClientRect().top, focus: !!document.activeElement?.closest('#home-new') }));
    must(Math.abs(at.top) <= 2 && at.focus, `the way on did not lead to Recent updates by ${how} (top ${at.top}, focus there: ${at.focus})`);
  };
  await go('/');
  must(/recent updates/i.test(await hint.getAttribute('aria-label') || ''), 'the way on has no name');
  const still = await page.evaluate(() => ({
    running: [...document.querySelectorAll('.home__hint, .home__hint *')].flatMap((el) => el.getAnimations()).length,
    hidden: [...document.querySelectorAll('.home__hint-word > span')].filter((s) => getComputedStyle(s).opacity !== '1').length,
  }));
  must(still.running === 0 && still.hidden === 0, `with motion off the way on still moves (${still.running} running) or hides ${still.hidden} letters`);
  // Each screen names its neighbours: the way on at its foot, the way back up at its head.
  const ways = await page.$$eval('.home__panel', (ps) => ps.map((p) => [...p.querySelectorAll(':scope > .home__hint')].map((h) => h.getAttribute('href')).join(' ')));
  must(ways.join(' | ') === '#home-new | #home-welcome #home-enter | #home-new', `Home's ways between its screens run ${ways.join(' | ')}`);
  await hint.click();
  await arrived('a press');
  await go('/');
  await hint.focus();
  await page.keyboard.press('Enter');
  await arrived('the keyboard');
  // Each room's figure is what its page lists; About holds its one QSD.
  const figures = await page.$$eval('.home__doors .door', (ds) => ds.map((d) => [d.getAttribute('href'), d.querySelector('.door__fig')?.textContent.trim() ?? null]));
  const listed = { '/year-archive/': '#main a.card', '/voyage/': '.container a.card', '/palette/': '.palette-voyages__list a', '/bestiary/': '.bestiary-row:not(.bestiary-row--map)' };
  for (const [href, figure] of figures) {
    if (href === '/about/') { must(figure === '1', `About's door says ${figure}, not its one QSD`); continue; }
    if (!listed[href]) { must(figure === null, `${href}'s door carries a figure, ${figure}`); continue; }
    await go(href);
    await page.waitForSelector(listed[href], { timeout: 8000 }).catch(() => {});   // Palette's list is drawn by its script
    const count = await page.locator(listed[href]).count();
    must(figure === String(count), `${href}'s door says ${figure}, its page lists ${count}`);
  }
} };
