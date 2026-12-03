import { must } from './_lib.mjs';

// A page in two languages opens in the reader's remembered choice, else their device's language, else its
// own first panel (the owner, 2026-12-03), and the right text is the one painted before the switch arrives.
export default { id: 'language-device', name: 'A page in two languages opens in the reader\'s remembered choice, else the device\'s language, before and after its switch arrives', async run({ page, base }) {
  const browser = page.context().browser();
  const FABLE = '/bestiary/the-milk-plate/', POST = '/posts/in-the-naming-of-light/';
  const open = async (locale, to, { noScript = false, context = null } = {}) => {
    const ctx = context || await browser.newContext({ locale, viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    if (noScript) await p.route('**/bilingual-switch.js', (r) => r.abort());
    await p.goto(base + to, { waitUntil: 'load' });
    const read = await p.evaluate(() => {
      const shown = [...document.querySelectorAll('[data-bilingual] > [data-bilingual-lang]')].filter((s) => getComputedStyle(s).display !== 'none').map((s) => s.getAttribute('data-bilingual-lang'));
      const buttons = [...document.querySelectorAll('.bilingual-switch__button')].map((b) => b.textContent.trim());
      return { shown: shown.join(','), buttons: buttons.join('|') };
    });
    return { p, ctx, read };
  };
  // A fable reads 中 then EN; an English device opens it in English, a Chinese one in Chinese.
  let r = await open('en-GB', FABLE);
  must(r.read.buttons === '中|EN' && r.read.shown === 'EN', `a fable in en-GB: ${JSON.stringify(r.read)}`);
  await r.ctx.close();
  r = await open('zh-CN', FABLE);
  must(r.read.shown === '中', `a fable in zh-CN: ${JSON.stringify(r.read)}`);
  await r.ctx.close();
  // Before the switch arrives the device's text is already the one painted.
  r = await open('en-GB', FABLE, { noScript: true });
  must(r.read.shown === 'EN', `a fable in en-GB before its switch shows ${r.read.shown}`);
  await r.ctx.close();
  // A post written 中 first opens in English on an English device.
  r = await open('en-GB', POST);
  must(r.read.shown === 'EN', `a post written 中 first, in en-GB: ${JSON.stringify(r.read)}`);
  // The reader's own choice outranks the device: 中 pressed, then the page again, in English, before and after the switch.
  await r.p.locator('.bilingual-switch__button[data-bilingual-option="中"]').first().click();
  const kept = r.ctx;
  r = await open('en-GB', POST, { context: kept });
  must(r.read.shown === '中', `after choosing 中 the post reopens in ${r.read.shown}`);
  r = await open('en-GB', POST, { context: kept, noScript: true });
  must(r.read.shown === '中', `after choosing 中 the post is painted in ${r.read.shown} before its switch`);
  await kept.close();
} };
