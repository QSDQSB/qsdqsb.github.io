import { must } from './_lib.mjs';

export default { id: 'bestiary', name: 'The Bestiary opens from the masthead, a card opens a fable in two languages, and its way on leads on and back', async run({ page, go }) {
  await go('/');
  const door = page.locator('.masthead a[href$="/bestiary/"]').first();
  must(await door.count() === 1, 'the masthead has no way to the Bestiary');
  await go('/bestiary/');
  const cards = page.locator('a.bestiary-row');
  must(await cards.count() >= 2, `only ${await cards.count()} fable row(s) on the Bestiary`);
  // Each card's photograph arrives (a cover named by an address R2 no longer serves would be blank).
  const blank = await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll('.bestiary-row img')];
    await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    return imgs.filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src);
  });
  must(blank.length === 0, `a fable's cover did not load: ${blank.join(', ')}`);
  // The door's name and line are on its hero, as every hero page carries them.
  must(/Dolomiti Errata Bestiary/.test(await page.locator('.page__hero--overlay .page__title').innerText()), 'the door\'s name is not on its hero');
  // Pointing at a row shows its cover in the hero and rings its place on the map beneath; leaving the
  // list brings the door's painting back and takes the ring away.
  await page.waitForSelector('.map-window.is-landed', { timeout: 8000 }).catch(() => {});
  must(await page.locator('.map-window').getAttribute('data-ground') === '1', 'the door\'s map is not at its own strength');
  const hero = () => page.evaluate(() => ({
    bg: document.querySelector('.page__hero--overlay .page__hero-media').style.backgroundImage,
    ring: !!document.querySelector('.map-window__lit circle.is-lit'),
  }));
  const rest = await hero();
  await cards.nth(1).hover();
  const lit = await hero();
  const cover = await cards.nth(1).getAttribute('data-cover');
  must(lit.bg.includes(cover.split('/').pop()) && lit.ring, `pointing at the second row left the hero on ${lit.bg} with ${lit.ring ? 'a' : 'no'} ring on the map`);
  await page.mouse.move(5, 5);
  const left = await hero();
  must(left.bg === rest.bg && !left.ring, `leaving the list left the hero on ${left.bg} with ${left.ring ? 'a' : 'no'} ring`);
  // A story's ring on the map is a link to it, named for its title.
  const ring = page.locator('.bestiary-map__story').first();
  must(await ring.count() === 1, 'the map\'s rings are not links to their stories');
  const ringTo = await ring.getAttribute('href'), ringName = await ring.getAttribute('aria-label');
  must(!!ringName, 'a ring\'s link has no name');
  await Promise.all([page.waitForURL(`**${new URL(ringTo, page.url()).pathname}`), ring.click()]);
  await go('/bestiary/');
  await page.waitForSelector('.map-window.is-landed', { timeout: 8000 }).catch(() => {});
  const first = await cards.first().getAttribute('href');
  must(/\/bestiary\/the-pineapple-crown\/$/.test(first), `the first row is ${first}, not the anchor story`);
  await Promise.all([page.waitForURL(`**${first}`), cards.first().click()]);
  // It opens as a story: under the title, no record of its creature or its place (the owner, 2026-11-24).
  const head = await page.evaluate(() => document.querySelector('.fable__head')?.innerText || '');
  must(/The Pineapple Crown/.test(head), `the fable's head does not carry its title: ${head.slice(0, 80)}`);
  must(!/Orange Cat|Val di Cenere|橘猫|灰烬谷/.test(head), `the fable names its creature or place before the story: ${head.slice(0, 80)}`);
  // Three layers: the words bare on the map of its place, the map on the page's plain paper (the
  // owner, 2026-12-01: no veil, no wash).
  await page.waitForSelector('.map-window canvas', { state: 'attached', timeout: 8000 }).catch(() => {}); // drawn once its files and its names' face have come
  const room = await page.evaluate(() => ({ ground: getComputedStyle(document.body).backgroundColor, paper: getComputedStyle(document.documentElement).getPropertyValue('--fable-ground').trim(), map: !!document.querySelector('.map-window canvas'), wash: !!document.querySelector('.fable-room, .fable-sheet'), veil: getComputedStyle(document.querySelector('.fable'), '::before').content }));
  must(/^#[0-9a-f]{6}$/i.test(room.paper) && room.map && !room.wash && room.veil === 'none', `the fable's layers are not words, map and paper (${JSON.stringify(room)})`);
  // Under a fable the ground is barely there (the owner, 2026-12-03), a fifth of the door's, and once the map
  // has landed its place is ringed and named, in the middle of the screen.
  await page.waitForSelector('.map-window.is-landed', { timeout: 8000 }).catch(() => {});
  const map = await page.evaluate(() => { const m = document.querySelector('.map-window'); return { ground: m?.dataset.ground, named: m?.querySelector('canvas[data-named]')?.dataset.named || '' }; });
  must(map.ground === '0.2' && map.named, `the fable's map is not at its tenth with its place named (${JSON.stringify(map)})`);
  // Under its way on, the compass rose leads to the map, named for it.
  const rose = page.locator('.fable__compass a');
  must(await rose.isVisible(), 'the fable has no compass to the map under its way on');
  must(await rose.getAttribute('aria-label') === "Surveyor's Map", `the compass is named ${await rose.getAttribute('aria-label')}`);
  const fableAt = page.url();
  await Promise.all([page.waitForURL('**/bestiary/map/'), rose.click()]);
  await go(new URL(fableAt).pathname);
  await page.waitForSelector('.map-window canvas', { state: 'attached', timeout: 8000 }).catch(() => {});
  // Its two texts: the switch shows the other, and only one is shown at a time.
  const zh = page.locator('.bilingual-switch__button[data-bilingual-option="中"]');
  must(await zh.count() === 1, 'the fable has no switch to its Chinese text');
  await zh.click();
  const shown = await page.evaluate(() => [...document.querySelectorAll('.fable__text [data-bilingual-lang]')].filter((s) => !s.hidden).map((s) => s.getAttribute('lang')));
  must(shown.length === 1 && shown[0] === 'zh', `after the switch the fable shows ${JSON.stringify(shown)}, not its Chinese alone`);
  must((await page.locator('.fable__text section[lang="zh"]').innerText()).includes('橘猫'), 'the Chinese text does not read as the story');
  // Its design notes never reach the page: the philosophy that found the story stays in the bestiary.
  const body = await page.locator('.fable__text').innerText();
  must(!/Design Notes|Philosophical Concept|Creature Mapping|Leibniz/.test(body), 'the fable carries its design notes');
  const next = page.locator('.fable__onward a[rel="next"]');
  must(await next.count() === 1, 'the anchor story has no way on to the next fable');
  const nextHref = await next.getAttribute('href');
  await Promise.all([page.waitForURL(`**${nextHref}`), next.click()]);
  must(await page.locator('.fable__onward a[rel="prev"]').count() === 1, `${nextHref} has no way back to the fable before it`);
  const home = page.locator('.fable__onward a[href$="/bestiary/"]');
  await Promise.all([page.waitForURL('**/bestiary/'), home.click()]);
  // On a phone, paper edge to edge (the owner, 2026-11-24),
  // and the way on in two rows, the fables either side above the Bestiary.
  const size = page.viewportSize();
  await page.setViewportSize({ width: 390, height: 844 });
  await go(nextHref);
  const phone = await page.evaluate(() => {
    const top = (q) => document.querySelector(q)?.getBoundingClientRect().top ?? NaN;
    return { ground: getComputedStyle(document.body).backgroundColor !== 'rgba(0, 0, 0, 0)', prev: top('.fable__onward a[rel="prev"]'), index: top('.fable__onward a[href$="/bestiary/"]') };
  });
  if (size) await page.setViewportSize(size);
  must(phone.ground, `on a phone the fable is not on paper (${JSON.stringify(phone)})`);
  must(phone.prev < phone.index, `on a phone the way on is not in two rows (${JSON.stringify(phone)})`);
  // A fable and the map are the Bestiary's second layer: the masthead's way back leads to the door, as a voyage's to its parent.
  for (const from of [nextHref]) { // the map's own journey takes its way back (bestiary-map.mjs)
    await go(from);
    const chevron = page.locator('.masthead .masthead__back');
    must(await chevron.count() === 1, `${from} has no way back in the masthead`);
    await Promise.all([page.waitForURL('**/bestiary/'), chevron.click()]);
  }
  // A fable ends with the subscribe card and a way to the door's notes, which carry the map's credits.
  await go(nextHref);
  must(await page.locator('.fable .subscribe-slip').count() === 1, `${nextHref} does not end with the subscribe card`);
  await Promise.all([page.waitForURL(/\/bestiary\/#notes$/), page.locator('.fable__notes a').click()]);
  const notes = page.locator('#notes');
  must(await notes.isVisible(), 'the fable\'s Notes link does not land on the door\'s notes');
  const credit = await notes.innerText();
  must(/Copernicus/.test(credit) && /OpenStreetMap/.test(credit), `the door's notes do not credit the map's data: ${credit.slice(0, 120)}`);
} };
