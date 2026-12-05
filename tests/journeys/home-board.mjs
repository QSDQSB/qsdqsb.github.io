import { must } from './_lib.mjs';

// Recent updates grows to hold its board, as the index does (the owner, 2026-12-02: no box of its own
// scrolls inside a panel): on a short laptop, with the longest word the board can draw, nothing scrolls
// inside the panel and the way on stands below the board's last card, never over it. And a reader who
// asked for reduced motion sees the monogram alone on the hero, with no square of grain behind it.
export default { id: 'home-board', name: 'On a short laptop Recent updates grows to hold its board, the way on below it, card 4 as tall as the word beside it, its words at its foot, the colophon’s mark back at the top; the still monogram stands on no square', async run({ page, go }) {
  const size = page.viewportSize();
  for (const [width, height] of [[1280, 720], [1366, 768], [1024, 768], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await go('/');
    // The longest word of the twenty-one, twice over: the bottom row at its tallest.
    await page.evaluate(() => {
      const p = document.querySelector('#home-new .wn-card--word p');
      if (p) p.textContent = `${p.textContent} ${p.textContent} ${p.textContent}`;
      document.getElementById('home-new').scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(1200);   // the board's arrival
    const m = await page.evaluate(() => {
      const panel = document.getElementById('home-new'), body = panel.querySelector('.home__panel-body');
      const hint = panel.querySelector(':scope > .home__hint:not(.home__hint--up)').getBoundingClientRect();
      const lowest = Math.max(...[...panel.querySelectorAll('.wn-grid > *')].map((c) => c.getBoundingClientRect().bottom));
      // Card 4's words stand at its foot, as every card's do (the owner, 2026-12-04): what lies under them is its padding.
      const four = panel.querySelector('.wn-card--4'), words = four.querySelector('.wn-body').getBoundingClientRect();
      const fs = getComputedStyle(four), box = four.getBoundingClientRect();
      const foot = Math.round(box.bottom - words.bottom - parseFloat(fs.paddingBottom));
      // …and whole: on a short laptop they do not rise past its top inset, out of the card.
      const head = Math.round(words.top - box.top - parseFloat(fs.paddingTop));
      // …and as tall as the word beside it, which the long word has made the row's tallest (the owner, 2026-12-04).
      const word = panel.querySelector('.wn-card--word').getBoundingClientRect();
      const side = getComputedStyle(panel.querySelector('.wn-grid')).gridTemplateColumns.split(' ').length > 1;
      return { inner: body.scrollHeight - body.clientHeight, scrolls: getComputedStyle(body).overflowY, gap: Math.round(hint.top - lowest), foot, head, short: side ? Math.round(word.height - box.height) : 0 };
    });
    must(m.scrolls === 'visible' || m.inner <= 1, `at ${width}×${height} the board scrolls ${m.inner} px inside its panel`);
    must(m.gap >= 0, `at ${width}×${height} the way on stands ${-m.gap} px over the board's last card`);
    must(Math.abs(m.foot) <= 2, `at ${width}×${height} card 4's words end ${m.foot} px off its foot, not at it`);
    must(Math.abs(m.short) <= 1, `at ${width}×${height} card 4 stands ${m.short} px shorter than the word beside it`);
    must(m.head >= -1, `at ${width}×${height} card 4's words rise ${-m.head} px past its top inset, out of the card`);
  }
  // Where it fits, card 4 keeps the line under its title: an ordinary laptop's board, and a wide one.
  for (const [width, height] of [[1440, 900], [1536, 864], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await go('/');
    const line = await page.evaluate(() => {
      const four = document.querySelector('#home-new .wn-card--4'), ex = four.querySelector('.wn-ex');
      const room = Math.round(four.querySelector('.wn-body').getBoundingClientRect().top - four.getBoundingClientRect().top - parseFloat(getComputedStyle(four).paddingTop));
      return { shown: !!ex && getComputedStyle(ex).display !== 'none', room };
    });
    must(line.shown, `at ${width}×${height} card 4 has dropped the line under its title, which fits there`);
    must(line.room >= -1, `at ${width}×${height} card 4's words with their line rise ${-line.room} px past its top inset`);
  }
  // From the colophon, the mark goes all the way back to the top, gliding as a reader's browser glides
  // (motion on), and the panels snap again once it is there (the owner, 2026-12-04: "It stuck").
  await page.setViewportSize({ width: 1440, height: 900 });
  await go('/?motion=on');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1200);
  await page.locator('.site-colophon__mark').click();
  const gliding = await page.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType);
  must(gliding === 'none', `the glide back to the top runs with the panels still snapping (${gliding}), which can stop it at a panel`);
  await page.waitForFunction(() => window.scrollY < 1 && !document.documentElement.style.scrollSnapType, null, { timeout: 4000 }).catch(() => {});
  const top = await page.evaluate(() => ({ y: Math.round(window.scrollY), held: document.documentElement.style.scrollSnapType, snap: getComputedStyle(document.documentElement).scrollSnapType }));
  must(top.y === 0, `the colophon's way back to the top stopped ${top.y} px down the page`);
  must(!top.held && top.snap.includes('mandatory'), `back at the top, Home's panels do not snap again (${top.held || top.snap})`);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await go('/?mark=qsd-mark');
  await page.waitForFunction(() => document.querySelector('qsd-mark')?.shadowRoot?.querySelector('.grain'), null, { timeout: 5000 }).catch(() => {});
  const rest = await page.evaluate(() => {
    const root = document.querySelector('qsd-mark')?.shadowRoot;
    if (!root) return null;
    const o = (sel) => getComputedStyle(root.querySelector(sel)).opacity;
    return { grain: o('.grain'), dusk: o('.glow-dusk') };
  });
  await page.emulateMedia({ reducedMotion: null });
  if (size) await page.setViewportSize(size);
  must(rest !== null, 'the hero drew no monogram with ?mark=qsd-mark');
  must(rest.grain === '0' && rest.dusk === '0', `with reduced motion the still monogram stands on its grain (${rest.grain}) and its dusk bloom (${rest.dusk}), a square on the hero`);
} };
