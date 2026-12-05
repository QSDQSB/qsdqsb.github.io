import { must } from './_lib.mjs';
import { letIn } from './share.mjs';

export default { id: 'quote-share', name: 'Words selected in a post raise a tool in the margin; C opens a panel with a picture of them, the Cover switch is kept and the preview is what Share sends, alone; a click beside or Escape closes it, and code raises no tool', async run({ page, go, base }) {
  // The cover's large copy comes late, so the switch is pressed while the first card is still drawing.
  await letIn(page, base);
  await page.route(/img\.qsdqsb\.com\/.*\/1280\./, async (route) => { await new Promise((k) => setTimeout(k, 1500)); await route.fallback(); });
  await go('/posts/in-the-naming-of-light/');
  await page.evaluate(() => localStorage.setItem('quote-share:cover', '0'));
  const pick = () => page.evaluate(async () => {
    const p = [...document.querySelectorAll('.page__content p')].find((x) => x.offsetParent && x.textContent.trim().length > 40);
    p.scrollIntoView({ block: 'center' });
    const r = document.createRange(); r.selectNodeContents(p);
    getSelection().removeAllRanges(); getSelection().addRange(r);
    document.dispatchEvent(new MouseEvent('mouseup'));
    await new Promise((k) => setTimeout(k, 300));
    const t = document.querySelector('.quote-share__tool'), tr = t.getBoundingClientRect(), ar = document.querySelector('.page__content').getBoundingClientRect();
    return { on: t.classList.contains('is-on'), inMargin: tr.left >= ar.right };
  });
  const closed = () => page.waitForFunction(() => !document.querySelector('dialog.quote-share'), null, { timeout: 3000 }).catch(() => {});
  const tool = await pick();
  must(tool.on, 'selecting a paragraph does not raise the share tool');
  must(tool.inMargin, 'the share tool stands over the words, not in the margin');
  await page.keyboard.press('c');
  must(await page.evaluate(() => document.activeElement?.classList.contains('quote-share__share')), 'the panel does not open on Share');
  const sw = page.locator('.quote-share__cover');
  must(await sw.getAttribute('aria-checked') === 'false', 'Cover is on though the reader left it off');
  await sw.click();   // before the first card has landed
  must(await sw.getAttribute('aria-checked') === 'true', 'the Cover switch does not turn on');
  must(await page.evaluate(() => localStorage.getItem('quote-share:cover')) === '1', 'the Cover choice is not kept');
  await page.waitForFunction(() => document.querySelector('dialog.quote-share[open] img')?.naturalWidth === 1080, null, { timeout: 15000 });
  await page.waitForTimeout(2500);
  const shown = await page.evaluate(async () => (await (await fetch(document.querySelector('.quote-share__card img').src)).blob()).size);
  // Share sends the card alone: a file, no link, and the one the preview shows.
  const sent = await page.evaluate(async () => {
    let got = null;
    navigator.canShare = () => true;
    navigator.share = async (d) => { got = { files: d.files?.length || 0, type: d.files?.[0]?.type, size: d.files?.[0]?.size, url: d.url ?? null }; };
    document.querySelector('.quote-share__share').click();
    for (let i = 0; i < 100 && !got; i++) await new Promise((k) => setTimeout(k, 100));
    return got;
  });
  must(sent && sent.files === 1 && sent.type === 'image/jpeg', `Share did not send one picture: ${JSON.stringify(sent)}`);
  must(sent.url === null, 'Share sends a link with the picture');
  must(sent.size === shown, `the preview shows another picture than the one Share sends (${shown} and ${sent.size} bytes)`);
  // The cover reaches the card: with it and without, the two cards differ.
  const [plain, covered] = await page.evaluate(async () => {
    const { draw } = await import('/assets/js/quote-share.js'), bl = [{ text: 'Kairos, the one right moment.' }];
    return [(await draw(bl, false)).size, (await draw(bl, true)).size];
  });
  must(plain !== covered, 'the card with its cover is the card without');
  // A click beside the panel closes it and clears the selection.
  await page.mouse.click(10, 10);
  await closed();
  const after = await page.evaluate(() => ({ open: !!document.querySelector('dialog.quote-share'), sel: getSelection().toString() }));
  must(!after.open, 'a click beside the panel does not close it');
  must(!after.sel, 'closing the panel leaves the words selected');
  // Escape closes it too.
  await pick();
  await page.keyboard.press('c');
  await page.waitForSelector('dialog.quote-share[open]');
  await page.keyboard.press('Escape');
  await closed();
  must(!(await page.evaluate(() => !!document.querySelector('dialog.quote-share') || !!getSelection().toString())), 'Escape does not close the panel and clear the selection');
  // Code is copied, not quoted.
  await go('/posts/leetcode-july-challenge/');
  const inCode = await page.evaluate(async () => {
    const c = document.querySelector('.page__content pre, .page__content table');
    if (!c) return null;
    c.scrollIntoView({ block: 'center' });
    const r = document.createRange(); r.selectNodeContents(c);
    getSelection().removeAllRanges(); getSelection().addRange(r);
    document.dispatchEvent(new MouseEvent('mouseup'));
    await new Promise((k) => setTimeout(k, 300));
    return document.querySelector('.quote-share__tool').classList.contains('is-on');
  });
  must(inCode !== null, 'the post chosen for code has no code');
  must(!inCode, 'a selection inside code or a table raises the share tool');
  // Another visit remembers Cover.
  await go('/posts/in-the-naming-of-light/');
  await pick();
  await page.keyboard.press('c');
  await page.waitForSelector('dialog.quote-share[open]');
  must(await page.locator('.quote-share__cover').getAttribute('aria-checked') === 'true', 'Cover is not remembered across a visit');
} };
