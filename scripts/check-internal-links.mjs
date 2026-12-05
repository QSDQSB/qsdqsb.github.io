#!/usr/bin/env node
/**
 * Does every link inside the built site land on a page, in one step? A link to nothing is a 404; a
 * link to an address in _redirects, or to a folder without its closing slash, makes the reader's
 * browser ask twice. Only `href`s to this site's own paths are read; other hosts are not fetched.
 * Each line of _redirects must be a 301 to a page that is there.
 *
 *   node scripts/check-internal-links.mjs               # the built site in _site/
 *   node scripts/check-internal-links.mjs --site DIR
 *
 * Exit codes: 0 every link lands · 1 some do not · 2 no built site
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Paths a Pages Function or Cloudflare answers, not a file in the build.
const NOT_FILES = /^\/(api|cdn-cgi)\//;

export function redirectLines(text) {
  return text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/));
}

export function redirectSources(text) {
  return new Set(redirectLines(text).map(([src]) => src));
}

/** What is wrong with one href found in the built site, or null when it lands. */
export function judge(href, site, redirects) {
  if (!href.startsWith('/') || href.startsWith('//')) return null;
  let p = href.replace(/[?#].*$/, '');
  if (!p || NOT_FILES.test(p)) return null;
  try { p = decodeURIComponent(p); } catch { return 'not a valid address'; }
  if (redirects.has(p)) return 'an old address in _redirects: link to where it goes';
  if (p.endsWith('/')) return fs.existsSync(path.join(site, p, 'index.html')) ? null : 'no page there';
  if (fs.existsSync(path.join(site, p)) && fs.statSync(path.join(site, p)).isFile()) return null;
  if (fs.existsSync(path.join(site, p, 'index.html'))) return 'a folder without its closing slash';
  return 'nothing there';
}

function* htmlFiles(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(f);
    else if (e.name.endsWith('.html')) yield f;
  }
}

export function check(site, redirects) {
  const found = [];
  for (const file of htmlFiles(site)) {
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/\shref="([^"]*)"/g)) {
      const why = judge(m[1].replace(/&amp;/g, '&'), site, redirects);
      if (why) found.push({ page: '/' + path.relative(site, file).replace(/index\.html$/, ''), href: m[1], why });
    }
  }
  return found;
}

/** A line of _redirects that leads nowhere, or not for good: a renamed post leaves its 301s pointing at a 404. */
export function checkRedirects(text, site) {
  const sources = redirectSources(text);
  const found = [];
  for (const [src, dst, status] of redirectLines(text)) {
    const why = status !== '301' ? `answers ${status || 'with no status'}, not 301` : judge(dst || '', site, sources);
    if (why) found.push({ page: '_redirects', href: `${src} → ${dst}`, why });
  }
  return found;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const at = process.argv.indexOf('--site');
  const site = path.resolve(ROOT, at >= 0 ? process.argv[at + 1] : '_site');
  if (!fs.existsSync(path.join(site, 'index.html'))) {
    console.error(`No built site at ${site}: run npm run build first, or pass --site.`);
    process.exit(2);
  }
  const file = path.join(ROOT, '_redirects');
  const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const found = [...check(site, redirectSources(text)), ...checkRedirects(text, site)];
  if (found.length) {
    const seen = new Set();
    for (const f of found) {
      const key = `${f.href} ${f.why}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const pages = [...new Set(found.filter((g) => g.href === f.href && g.why === f.why).map((g) => g.page))];
      console.error(`  ${f.href} — ${f.why} (on ${pages.slice(0, 3).join(', ')}${pages.length > 3 ? ` and ${pages.length - 3} more` : ''})`);
    }
    console.error(`${seen.size} link(s) inside the site do not land in one step.`);
    process.exit(1);
  }
  console.log('Every link inside the site lands on a page.');
}
