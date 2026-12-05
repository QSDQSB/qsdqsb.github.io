import { must } from './_lib.mjs';

export default { id: 'phone-post', phone: true, name: 'On a phone a long title wraps inside the screen, under the masthead and clear of the picture\'s credit, and the subscribe field does not make an iPhone zoom', async run({ page, go }) {
  await go('/posts/war-declaration-to-boredom/');
  const title = await page.evaluate(() => { const t = document.querySelector('.page__head .page__title'); if (!t) return null; const r = t.getBoundingClientRect(); return { right: r.right, clipped: t.scrollWidth - t.clientWidth, lines: Math.round(r.height / parseFloat(getComputedStyle(t).lineHeight)), over: document.documentElement.scrollWidth - innerWidth, vw: innerWidth }; });
  must(title, 'the post has no title');
  must(title.lines >= 2, 'the long title is on one line: the journey cannot tell whether it would wrap');
  must(title.right <= title.vw && title.clipped <= 1, 'the long title runs off the screen');
  must(title.over <= 0, `the page scrolls sideways by ${title.over} px`);
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 568 });
    await go('/posts/war-declaration-to-boredom/');
    const head = await page.evaluate(() => {
      const box = (s) => document.querySelector(s)?.getBoundingClientRect();
      const words = box('.page__head .page__title'), lead = box('.page__head .page__lead') || words, credit = box('.page__hero-caption'), bar = box('.masthead__inner-wrap') || box('.masthead');
      return { top: words.top + scrollY, foot: lead.bottom + scrollY, credit: credit ? credit.top + scrollY : null, bar: bar ? bar.bottom + scrollY : 0 };
    });
    must(head.top >= head.bar, `at ${width} px the title's top (${Math.round(head.top)}) climbs under the masthead (${Math.round(head.bar)})`);
    must(head.credit !== null, 'the post has no picture credit: the journey cannot tell whether the words clear it');
    must(head.foot <= head.credit, `at ${width} px the title's line ends at ${Math.round(head.foot)}, over the picture's credit at ${Math.round(head.credit)}`);
  }
  const field = await page.evaluate(() => { const i = document.querySelector('.subscribe-slip__input'); return i ? parseFloat(getComputedStyle(i).fontSize) : null; });
  must(field !== null, 'the post has no subscribe slip');
  must(field >= 16, `the subscribe field is ${field} px by touch: under 16 px Safari on an iPhone zooms the page`);
} };
