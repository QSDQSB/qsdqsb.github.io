import { must } from './_lib.mjs';
import { letIn } from './share.mjs';

export default { id: 'quote-share-phone', phone: true, name: "On a phone, words selected in a post bring the panel's Share pill to the foot of the screen; a tap opens the panel, which fits the screen, and the pill goes when the words are let go", async run({ page, go, base }) {
  await letIn(page, base);
  await go('/posts/in-the-naming-of-light/');
  const pick = (on) => page.evaluate(async (on) => {
    if (on) {
      const p = [...document.querySelectorAll('.page__content p')].filter((x) => x.offsetParent && x.textContent.trim().length > 60)[1];
      p.scrollIntoView({ block: 'center' });
      const r = document.createRange(); r.selectNodeContents(p);
      getSelection().removeAllRanges(); getSelection().addRange(r);
    } else getSelection().removeAllRanges();
    await new Promise((k) => setTimeout(k, 500));
    const t = document.querySelector('.quote-share__tool'), r = t.getBoundingClientRect();
    return { on: t.classList.contains('is-on'), docked: t.classList.contains('is-docked'), word: t.textContent.trim(), left: r.left, right: r.right, bottom: r.bottom };
  }, on);
  const t = await pick(true);
  must(t.on && t.docked, `selecting words on a phone does not bring the Share pill (${JSON.stringify(t)})`);
  must(/share/i.test(t.word), 'the pill does not say Share');
  const vw = await page.evaluate(() => innerWidth), vh = await page.evaluate(() => innerHeight);
  must(t.left >= 0 && t.right <= vw && t.bottom <= vh && t.bottom > vh * 0.75, `the pill is not at the foot of the screen (${JSON.stringify(t)})`);
  await page.locator('.quote-share__tool').tap();
  await page.waitForFunction(() => document.querySelector('dialog.quote-share[open] img')?.naturalWidth === 1080, null, { timeout: 20000 });
  const fit = await page.evaluate(() => {
    const d = document.querySelector('dialog.quote-share').getBoundingClientRect();
    return { panel: d.left >= 0 && d.right <= innerWidth, bar: [...document.querySelectorAll('.quote-share__bar > :not([hidden])')].every((e) => { const r = e.getBoundingClientRect(); return r.left >= d.left && r.right <= d.right; }), ring: document.activeElement?.matches(':focus-visible') && document.activeElement.closest('dialog') !== null };
  });
  must(fit.panel && fit.bar, `the panel or its bar runs off a phone's screen (${JSON.stringify(fit)})`);
  must(!fit.ring, 'a tap opens the panel with a focus ring');
  await page.locator('.quote-share__close').tap();
  await page.waitForFunction(() => !document.querySelector('dialog.quote-share'), null, { timeout: 3000 }).catch(() => {});
  must(!(await page.evaluate(() => !!document.querySelector('dialog.quote-share'))), 'the cross does not close the panel');
  const gone = await pick(false);
  must(!gone.on, 'the Share pill stays when no words are selected');
} };
