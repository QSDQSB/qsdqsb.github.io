import { must } from './_lib.mjs';

export default { id: 'post', name: 'A post opens from the archive, its contents list points at real headings, and a tag under it leads to its list on the tag page', async run({ page, go }) {
  await go('/posts/');
  const href = await page.locator('a.card[href*="/posts/"]').first().getAttribute('href');
  must(href, 'the archive lists no posts');
  await go(href);
  // The masthead's way back from a post is the posts' index, and the Posts room is its location, not this page.
  must(await page.locator('a.masthead__back[href="/posts/"]').count() === 1, `${href} has no way back to /posts/`);
  must(await page.locator('.greedy-nav a[href="/posts/"][aria-current="true"]').count() >= 1, `${href} does not mark Posts as its location`);
  must((await page.locator('.page__content').innerText()).trim().length > 200, `${href} has no body text`);
  const dead = await page.locator('.toc__menu a[href^="#"]').evaluateAll((as) => as.map((a) => decodeURIComponent(a.getAttribute('href').slice(1))).filter((id) => id && !document.getElementById(id)));
  must(dead.length === 0, `contents links with no heading: ${dead.slice(0, 3).join(', ')}`);
  // A tag under a post: its emoji is the eye's, its name the ear's, and it leads to /tags/#<slug> (2026-12-02).
  const tag = page.locator('.page__taxonomy-item').first();
  must(await tag.count() === 1, `${href} shows no tag under it`);
  must(/^\/tags\/#[^#]+$/.test(new URL(await tag.getAttribute('href'), page.url()).pathname + new URL(await tag.getAttribute('href'), page.url()).hash), 'a tag under a post does not lead to its list on /tags/');
  must(await tag.locator('[aria-hidden="true"]').count() === 1, "a tag's emoji is not hidden from a screen reader");
  const name = (await tag.evaluate((a) => [...a.childNodes].filter((n) => !(n.nodeType === 1 && n.getAttribute('aria-hidden') === 'true')).map((n) => n.textContent).join(''))).trim();
  must(name && !/^\p{Extended_Pictographic}/u.test(name), `a tag's spoken name is not its bare name: "${name}"`);
} };
