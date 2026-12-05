import { must } from './_lib.mjs';

// One width, on one box (the owner, 2026-12-04: "per block cap is REALLY STUPID"): inside an article
// every paragraph, heading, quote and code block, and every piece of what follows the last sentence,
// stands on the same two edges, at a laptop's width and a wide window's. A block with a width of its
// own, a paragraph capped where the code beside it is not, fails here. A box set into the text (a
// notice), an inline label, a picture and the ornament before the ending are shapes, not lines, and
// are not read. And every page of words sets its title the same way (the owner, 2026-12-05: "all these
// pages share a same template"): it starts on the text's left edge, with a picture above or none,
// and the date row on a narrower window starts there too.
export default { id: 'article-one-width', name: 'Inside an article every paragraph, heading, code block and the ending stand on the same two edges, and the title starts on the text\'s', async run({ page, go }) {
  for (const width of [390, 1100, 1280, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    for (const url of ['/posts/leetcode-july-challenge/', '/posts/the-house-of-qsd/', '/posts/jianfei-diary/', '/terms/', '/404.html']) {
      await go(url);
      const at = await page.evaluate(() => {
        const edge = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; };
        const text = document.querySelector('.page__content');
        const blocks = [...text.children].filter((e) => e.offsetWidth && getComputedStyle(e).display === 'block' && e.matches('p:not([class*="notice"]), h2, h3, h4, blockquote, div.highlighter-rouge'));
        const ending = [...document.querySelectorAll('.page__ending > :not(hr)')].filter((e) => e.offsetWidth);
        const [l, r] = edge(text);
        const title = document.querySelector('.page__head .page__title-text');
        const date = document.querySelector('.page__article > .sidebar__right .page__date');
        const lead = [title, getComputedStyle(document.querySelector('.page__article > .sidebar__right') || text).position === 'absolute' ? null : date]
          .filter(Boolean).filter((e) => Math.abs(edge(e)[0] - l) > 1).map((e) => `${e.className} at ${edge(e)[0]}`);
        const off = [...blocks, ...ending].filter((e) => { const [a, b] = edge(e); return Math.abs(a - l) > 1 || Math.abs(b - r) > 1; })
          .map((e) => `${e.tagName.toLowerCase()}${e.className ? '.' + String(e.className).split(' ')[0] : ''} ${edge(e).join('..')}`);
        return { text: `${l}..${r}`, read: blocks.length + ending.length, off: off.slice(0, 3), title: !!title, lead };
      });
      must(at.read > 0, `${url} at ${width}: no block to read`);
      must(at.off.length === 0, `${url} at ${width}: the text runs ${at.text}, but ${at.off.join(', ')} stand on other edges`);
      must(at.title, `${url} at ${width}: no title in the article's head`);
      must(at.lead.length === 0, `${url} at ${width}: the text starts at ${at.text}, but ${at.lead.join(', ')}`);
    }
  }
} };
