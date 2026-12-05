'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

test('a link inside the site lands in one step, or is named', async () => {
  const { check, redirectSources } = await import('../scripts/check-internal-links.mjs');
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'links-'));
  const put = (rel, body) => { fs.mkdirSync(path.dirname(path.join(site, rel)), { recursive: true }); fs.writeFileSync(path.join(site, rel), body); };
  put('posts/a/index.html', '');
  put('feed.xml', '');
  put('index.html', ['/posts/a/', '/posts/a/#x', '/feed.xml', '/api/subscribe', 'https://example.com/', '/posts/a', '/posts/b/', '/old/', '/nope.css']
    .map((h) => `<a href="${h}">`).join(''));
  const found = check(site, redirectSources('# a comment\n/old/ /posts/a/ 301\n'));
  assert.deepStrictEqual(found.map((f) => [f.href, f.why]), [
    ['/posts/a', 'a folder without its closing slash'],
    ['/posts/b/', 'no page there'],
    ['/old/', 'an old address in _redirects: link to where it goes'],
    ['/nope.css', 'nothing there'],
  ]);
  const { checkRedirects } = await import('../scripts/check-internal-links.mjs');
  assert.deepStrictEqual(checkRedirects('/x /posts/a/ 301\n/y /posts/gone/ 301\n/z /posts/a/ 302\n', site).map((f) => [f.href, f.why]), [
    ['/y → /posts/gone/', 'no page there'],
    ['/z → /posts/a/', 'answers 302, not 301'],
  ]);
  fs.rmSync(site, { recursive: true });
});
