import { must } from './_lib.mjs';

export default { id: 'search', name: 'Search opens, finds a voyage, a page of its own and a title of stop words, needs every word, marks each result with its type, narrows by a tag and by kind, finds Chinese as written, a place in a voyage and a hex in Reverie, opens a result from anywhere on its row, walks by arrow keys, closes on Escape and when focus leaves, opens on "/", and comes back on Back from a result only', async run({ page, go }) {
  await go('/posts/');
  // Search's scripts and its store are fetched when it is first opened, not with every page.
  must(await page.evaluate(() => typeof window.lunr === 'undefined' && typeof window.store === 'undefined'), 'search came with the page: lunr or its store is loaded before the panel is opened');
  await page.locator('.search__toggle').click();
  await page.waitForSelector('.search-content.is--visible', { timeout: 5000 }).catch(() => {});
  must(await page.locator('.search-content.is--visible').count() === 1, 'the search panel did not open');
  await page.locator('#search').fill('prague');
  await page.waitForSelector('#results a[href]', { timeout: 20000 }).catch(() => {});
  must(await page.locator('#results a[href]').count() >= 1, 'searching "prague" found nothing');
  must(/\d/.test(await page.locator('#results-live').innerText().catch(() => '')), 'the number found is not said to a screen reader');
  // A result's words are shown as words: no entity left standing (the Voyage index once showed "&lt;!").
  await page.locator('#search').fill('porto');
  await page.waitForFunction(() => /porto/i.test(document.getElementById('results')?.innerText || ''), null, { timeout: 20000 }).catch(() => {});
  const shown = await page.locator('#results').innerText();
  must(/porto/i.test(shown), 'searching "porto" found nothing');
  must(!/&(lt|gt|amp|quot|#\d+);/.test(shown), `a result shows an entity as text: ${(shown.match(/.{0,30}&(?:lt|gt|amp|quot|#\d+);.{0,10}/) || [''])[0]}`);
  // Every word is marked in one pass: a later word never lands inside an earlier mark (R014: "naming
  // of light" once showed `In the light">Naming of Light`).
  await page.locator('#search').fill('naming of light');
  const titles = () => page.evaluate(() => [...document.querySelectorAll('#results .archive__item-title')].map((t) => t.textContent.trim()));
  await page.waitForFunction(() => /naming/i.test(document.getElementById('results')?.innerText || ''), null, { timeout: 20000 }).catch(() => {});
  const named = await titles();
  must(named.includes('In the Naming of Light'), `searching "naming of light" did not show its post's title whole: ${JSON.stringify(named.slice(0, 3))}`);
  must(!named.some((t) => /">|class=|<mark/.test(t)), `a result's title shows markup as text: ${named.find((t) => /">|class=|<mark/.test(t))}`);
  // A result says the passage it was found by, with the word marked in it.
  await page.locator('#search').fill('venice');
  const passage = () => page.evaluate(() => [...document.querySelectorAll('#results .search-result__snapshot mark')].some((m) => /venice/i.test(m.textContent)));
  await page.waitForFunction(() => [...document.querySelectorAll('#results .search-result__snapshot mark')].some((m) => /venice/i.test(m.textContent)), null, { timeout: 20000 }).catch(() => {});
  must(await passage(), 'searching "venice" showed no passage with the word marked in it');
  // Each result says its type with the type's mark and word (I009), and its tags as a post shows them:
  // the emoji hidden from a screen reader, the bare name, a way to that tag's list.
  const typed = await page.evaluate(() => [...document.querySelectorAll('#results .search-result__type')].map((t) => ({ svg: !!t.querySelector('svg[aria-hidden="true"]'), label: t.getAttribute('aria-label') })));
  must(typed.length >= 1 && typed.every((t) => t.svg && t.label), `a result's type has no mark or no name: ${JSON.stringify(typed.slice(0, 2))}`);
  const resultTag = page.locator('#results .page__taxonomy-item').first();
  must(await resultTag.count() === 1, 'searching "venice" showed no result with a tag');
  must(await resultTag.locator('.page__taxonomy-emoji[aria-hidden="true"]').count() === 1, "a result's tag does not keep its emoji apart from its name");
  // A tag on a result narrows the results to the pages carrying it, there in the panel, and shows as a
  // pill in the field; Backspace in the empty field lets the tag go.
  const tagKey = await resultTag.getAttribute('data-search-tag');
  await resultTag.click();
  await page.waitForSelector('.search-filter', { timeout: 3000 }).catch(() => {});
  must(/\/posts\/$/.test(new URL(page.url()).pathname), `a result's tag left the page: ${page.url()}`);
  must(await page.locator(`.search-filter[data-search-untag="${tagKey}"]`).count() === 1, "a result's tag did not narrow the results to it");
  must(await page.evaluate((k) => [...document.querySelectorAll('#results .list__item')].every((i) => i.querySelector(`[data-search-tag="${k}"][aria-pressed="true"]`)), tagKey), 'narrowed to a tag, a result does not carry it');
  // The kinds row stands only where the results are of two kinds or more, one of them on.
  must(await page.locator('#search-kinds').isHidden() || await page.locator('.search-kind[aria-pressed="true"]').count() === 1, 'the kinds row shows with none on');
  await page.locator('#search').fill('');
  await page.waitForFunction(() => document.querySelectorAll('#results .list__item').length > 1, null, { timeout: 5000 }).catch(() => {});
  must(await page.locator('#results .list__item').count() >= 2, 'a tag with no words did not list the pages that carry it');
  await page.locator('#search').press('Backspace');
  await page.waitForFunction(() => !document.querySelector('.search-filter'), null, { timeout: 3000 }).catch(() => {});
  must(await page.locator('.search-filter').count() === 0, 'Backspace in the empty field did not let the tag go');
  // Every word must be found: "prague castle" is the castle alone, not every page of Prague.
  await page.locator('#search').fill('prague castle');
  await page.waitForFunction(() => /castle/i.test(document.querySelector('#results .archive__item-title')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});
  const castle = await titles();
  must(castle[0] === 'Prague Castle' && !castle.includes('Prague'), `"prague castle" did not need both words: ${JSON.stringify(castle.slice(0, 4))}`);
  // A title of stop words, every one of which the index drops, is found by itself, first.
  await page.locator('#search').fill('what cannot be said');
  await page.waitForFunction(() => /what cannot be said/i.test(document.querySelector('#results .archive__item-title')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});
  must((await titles())[0] === 'What Cannot Be Said', `"what cannot be said" did not put its post first: ${JSON.stringify((await titles()).slice(0, 3))}`);
  // A kind narrows to it.
  await page.locator('#search').fill('venice');
  await page.waitForSelector('.search-kind[data-search-type="voyage"]', { timeout: 5000 }).catch(() => {});
  await page.locator('.search-kind[data-search-type="voyage"]').click();
  must(await page.evaluate(() => [...document.querySelectorAll('#results .search-result__type')].every((t) => t.classList.contains('search-result__type--voyage'))), 'narrowed to voyages, a result is of another kind');
  await page.locator('.search-kind[data-search-type=""]').click();
  // ↓ from the field walks onto the results, ↑ comes back.
  await page.locator('#search').focus();
  await page.keyboard.press('ArrowDown');
  must(await page.evaluate(() => document.activeElement?.classList.contains('search-result__link')), '↓ from the field did not reach a result');
  await page.keyboard.press('ArrowUp');
  must(await page.evaluate(() => document.activeElement?.id === 'search'), '↑ from the first result did not come back to the field');
  // A result opens from anywhere on its row, not its title alone.
  must(await page.evaluate(() => { const row = document.querySelector('#results .list__item p'); const r = row.getBoundingClientRect(); return !!document.elementFromPoint(r.left + 10, r.top + r.height / 2)?.closest('.search-result__link'); }), "a result's line does not open its page");
  // A page of its own (Palette, the Bestiary, a script-drawn Reverie) is found by its title, as a post is.
  for (const [q, url] of [['palette', '/palette/'], ['bestiary', '/bestiary/'], ['reverie', '/reverie/']]) {
    await page.locator('#search').fill(q);
    await page.waitForSelector(`#results a[href="${url}"]`, { timeout: 20000 }).catch(() => {});
    must(await page.locator(`#results a[href="${url}"]`).count() >= 1, `searching "${q}" did not find ${url}`);
  }
  // Chinese is found as written: one character finds every page holding it; a run mixed with Latin
  // ("QSD战争") is looked for as both; characters that never stand together find nothing.
  await page.locator('#search').fill('猫');
  await page.waitForFunction(() => [...document.querySelectorAll('#results .list__item')].every((i) => i.textContent.includes('猫')) && document.querySelector('#results .list__item'), null, { timeout: 5000 }).catch(() => {});
  const holding = await page.evaluate(() => store.filter((e) => [e.title, e.excerpt, e.content_excerpt, (e.tags || []).join(' ')].join(' ').includes('猫')).length);
  must(holding > 0 && await page.locator('#results .list__item').count() === Math.min(holding, 30), `"猫" found ${await page.locator('#results .list__item').count()} pages of the ${holding} holding it`);
  await page.locator('#search').fill('QSD战争');
  await page.waitForFunction(() => /war declaration/i.test(document.querySelector('#results .archive__item-title')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});
  must(/war declaration/i.test(await page.locator('#results .archive__item-title').first().textContent().catch(() => '')), '"QSD战争" did not find the war declaration');
  must(await page.locator('#results .search-result__snapshot mark', { hasText: '战争' }).count() >= 1, '"QSD战争" showed no passage with 战争 marked');
  // A phrase as a reader would put it, not word for word in the text, still finds the page it describes.
  await page.locator('#search').fill('巴伐利亚国王');
  await page.waitForFunction(() => /war declaration/i.test(document.querySelector('#results .archive__item-title')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});
  must(/war declaration/i.test(await page.locator('#results .archive__item-title').first().textContent().catch(() => '')), '"巴伐利亚国王" did not find the war declaration');
  await page.locator('#search').fill('谷灰烬');
  await page.waitForFunction(() => /no results/i.test(document.getElementById('results')?.innerText || ''), null, { timeout: 5000 }).catch(() => {});
  must(await page.locator('#results .list__item').count() === 0, 'characters that never stand together ("谷灰烬") found pages');
  // A hex is a colour: Reverie, asked for it.
  await page.locator('#search').fill('#8a3324');
  await page.waitForSelector('#results a[href*="/reverie/?c=8a3324"]', { timeout: 5000 }).catch(() => {});
  must(await page.locator('#results a[href*="/reverie/?c=8a3324"]').count() === 1, 'a hex did not lead to Reverie with its colour');
  // A place photographed in a voyage is found under it, opening that photograph (where the build holds
  // the photographs' places: they come with the manifests).
  const place = await page.evaluate(() => { const e = store.find((x) => x.places && x.places.length); return e && { name: e.places[0][0], url: e.url + '#' + e.places[0][2] }; });
  if (place) {
    await page.locator('#search').fill(place.name);
    await page.waitForSelector(`#results a[href="${place.url}"]`, { timeout: 5000 }).catch(() => {});
    const opens = await page.locator(`#results a[href="${place.url}"]`).count() === 1 || await page.evaluate((n) => [...document.querySelectorAll('#results .archive__item-title')].some((t) => t.textContent.trim().toLowerCase() === n.toLowerCase()), place.name);
    must(opens, `searching the place "${place.name}" did not lead to its photograph`);
  }
  // A tag picked from the suggestions narrows to it, its emoji ("🐮Ox") and all; a title is never offered.
  await page.locator('#search').fill('ox');
  await page.waitForSelector('.search-suggestion.is-tag', { timeout: 5000 }).catch(() => {});
  const tag = page.locator('.search-suggestion.is-tag').first();
  must(await tag.count() === 1, 'typing "ox" offered no tag to pick');
  must(await page.locator('.search-suggestion:not(.is-tag)').count() === 0, 'a title is offered among the suggestions');
  const picked = await tag.getAttribute('data-search-suggestion');
  await tag.click();
  await page.waitForSelector('.search-filter', { timeout: 5000 }).catch(() => {});
  must(await page.locator('.search-filter').count() === 1 && await page.inputValue('#search') === '', `picking the tag ${picked} did not narrow to it`);
  must(await page.locator('#results a[href]').count() >= 1, `picking the tag ${picked} found nothing`);
  await page.locator('.search-filter').click();
  must(await page.locator('.search-filter').count() === 0, "a tag's pill did not let it go");
  // The results for what was there are already shown: mark them, so the wait is for the next answer.
  const answered = () => page.waitForFunction(() => !document.getElementById('stale-results'), null, { timeout: 20000 }).catch(() => {});
  const markStale = () => page.evaluate(() => document.getElementById('results').insertAdjacentHTML('beforeend', '<i id="stale-results"></i>'));
  // A query that is only an emoji has nothing to look for, and finds nothing, not every page.
  await page.locator('#search').fill('kyoto');
  await page.waitForSelector('#results a[href]', { timeout: 5000 }).catch(() => {});
  await markStale();
  await page.locator('#search').fill('🐮');
  await answered();
  must(await page.locator('#stale-results').count() === 0, 'the search never answered an emoji alone');
  must(await page.locator('#results a[href]').count() === 0, `searching for an emoji alone listed ${await page.locator('#results a[href]').count()} results`);
  await page.keyboard.press('Escape');
  await page.waitForSelector('.search-content.is--visible', { state: 'detached', timeout: 3000 }).catch(() => {});
  must(await page.locator('.search-content.is--visible').count() === 0, 'Escape did not close the search panel');
  const isOpen = async () => await page.locator('.search-content.is--visible').count() === 1;
  // "/" opens it, the field ready; focus leaving for the page behind closes it.
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('/');
  await page.waitForFunction(() => document.activeElement?.id === 'search', null, { timeout: 3000 }).catch(() => {});
  must(await isOpen() && await page.evaluate(() => document.activeElement?.id === 'search'), '"/" did not open search with the field focused');
  await page.locator('#search').fill('kyoto');
  await page.waitForSelector('#results .search-result__link', { timeout: 5000 }).catch(() => {});
  await page.evaluate(() => [...document.querySelectorAll('.search-content a[href], .search-content button')].pop().focus());
  await page.keyboard.press('Tab');
  await page.waitForTimeout(200);
  must(!await isOpen(), 'focus left the panel for the page behind and the panel stayed open');
  // Back from a result brings the search again as it was left; Back from anywhere else does not.
  await page.locator('.search__toggle').click();
  await page.waitForSelector('#results .search-result__link', { timeout: 5000 }).catch(() => {});
  await Promise.all([page.waitForURL(/kyoto/, { timeout: 8000 }).catch(() => {}), page.locator('#results .search-result__link').first().click()]);
  await page.goBack();
  await page.waitForSelector('.search-content.is--visible', { timeout: 5000 }).catch(() => {});
  must(await isOpen() && await page.inputValue('#search') === 'kyoto', 'Back from a result did not bring the search again');
  await Promise.all([page.waitForURL(/kyoto/, { timeout: 8000 }).catch(() => {}), page.locator('#results .search-result__link').first().click()]);
  await go('/about/');
  await page.goBack();
  await page.waitForTimeout(800);
  must(!await isOpen(), 'Back from a page not opened from search reopened the panel');
} };
