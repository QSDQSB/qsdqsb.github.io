#!/usr/bin/env node
/**
 * The UI check: a unit test of the layout and the shared pieces, blind to content, in text.
 *
 *   npm run visual:build                  # _site/ with the specimen page (_config_visual.yml)
 *   npm run visual:diff                   # compare against tests/visual/layout/; exit 1 on any divergence
 *   npm run visual:capture                # rewrite it (after a change meant to be seen): --only <ids>
 *   npm run visual:shoot                  # every page whole, with its photographs, to look at (the Sunday scout)
 *
 *   --only <id>[,<id>]   restrict to these pages or pieces   --site <dir>   built site (default _site)
 *   --jobs <n>           pages loaded at once (default: half the cores, at most 6)
 *
 * One load of each page at each width, three readings, each kept as text in tests/visual/layout/<page>--<width>.json:
 *   Layout   the page's ground (html, body); every structural element's left edge, width, whether it
 *            shows, and its box as the style resolves it (flow, margins, paddings, gap, type, colour,
 *            corners, shadow), keyed by the last three steps of its path of classes; an element
 *            holding words, and the first p, h2, h3, a, blockquote, li, code and figure of the prose,
 *            by their style alone, never their extent. Heights are not read, an element only some
 *            content brings is not judged, a colour the page dyes inline is left out, so words,
 *            posts, voyages or photographs added change nothing; a page that loses a fifth of its
 *            elements fails (Jekyll renders a broken contract as an empty shell).
 *   Pieces   the parts whose content belongs to the design (the specimen's pieces in every state, the
 *            masthead, the colophon, the search panel): every element and ::before/::after in them,
 *            its box relative to the piece and its full resolved style (type, colour, borders,
 *            shadows, gradients, transforms, filters).
 *   Motion   nothing may move under ?motion=off (the kill switches' guarantee).
 *
 * The same on every machine: the page's clock is fixed and run forward, Math.random is seeded, every
 * photograph is answered with a flat tone, and the faces only a Mac has (Didot, Monaco, Songti) are
 * set aside, so text is drawn in the site's own fonts everywhere. Nothing is fetched from R2.
 *
 * Exit codes: 0 clean or captured · 1 divergence · 2 usage or environment problem
 */
import fs from 'node:fs';
import os from 'node:os';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const CURRENT_DIR = path.join(ROOT, 'tests', 'visual', 'current');
const LAYOUT_DIR = path.join(ROOT, 'tests', 'visual', 'layout'); // one file a reading, so two branches never meet in one (decisions/0014)

const CLOCK = new Date('2026-01-01T10:00:00Z'); // the pages' time, whatever the day of the run
const RUN_FOR = 8000;                            // longer than any page-side timer (Home's reveal fallback, 6 s)
const PHOTO = '<svg xmlns="http://www.w3.org/2000/svg" width="3" height="2"><rect width="3" height="2" fill="#2a2a2a"/></svg>';
// The faces only some systems have fall through to the site's own, so a Mac and a Linux box draw the same.
const SAME_FACES = `${['Didot', 'Songti SC', 'STSong', 'SimSun', 'Source Han Serif SC', 'Noto Serif CJK SC', '.SFNSText-Regular', 'San Francisco', 'Segoe UI', 'Helvetica Neue', 'Lucida Grande', 'Menlo', 'Consolas', 'Lucida Console']
  .map((f) => `@font-face{font-family:"${f}";src:url(data:,none)}`).join('')}@font-face{font-family:"Monaco";src:url(/assets/fonts/CourierPrime/CourierPrime-Regular.woff2)}`;

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
};

// The pages whose layout is read, one of each kind the site has.
const PAGES = [
  { id: 'home', url: '/' },
  { id: 'post', url: '/posts/shihuqiao/' },
  { id: 'post-bilingual', url: '/posts/defined-by-archive/' },
  { id: 'post-essay', url: '/posts/jianfei-diary/' },
  { id: 'post-letter', url: '/posts/war-declaration-to-boredom/' },
  { id: 'posts', url: '/year-archive/' },
  { id: 'voyage', url: '/voyage/' },
  { id: 'voyage-parts', url: '/voyage/prague/' },
  { id: 'photobook', url: '/voyage/london/' },
  { id: 'lightbox', url: '/voyage/london/#dscf7406', setup: (page) => page.waitForSelector('#photobook-lightbox[open]', { timeout: 10000 }) },
  { id: 'palette', url: '/palette/' },
  { id: 'reverie', url: '/reverie/?c=4a6fa5' },
  { id: 'ridgway', url: '/utils/ridgway/' },
  { id: 'voyage-tags', url: '/voyage-by-tags/' },
  { id: 'post-tags', url: '/tags/' },
  { id: 'bestiary', url: '/bestiary/' },
  { id: 'fable', url: '/bestiary/the-milk-plate/' },
  { id: 'about', url: '/about/' },
  { id: 'portfolio', url: '/portfolio/' },
  { id: '404', url: '/404.html' },
  { id: 'specimen', url: '/specimen/' },
];

// Words a reader writes, whose extent is theirs: never measured.
const PROSE = ['.page__content', '.fable__text', '.archive__item-excerpt', '.page__lead', '#results'];

// The pieces read whole: parts whose content belongs to the design, on the page that holds them.
const PIECES = [
  { id: 'specimen-new', page: 'specimen', selector: '[aria-labelledby="sp-new"]' },
  { id: 'specimen-built', page: 'specimen', selector: '[aria-labelledby="sp-built"]' },
  { id: 'specimen-scales', page: 'specimen', selector: '[aria-labelledby="sp-scales"]' },
  { id: 'masthead', page: 'about', selector: '.masthead__inner-wrap' },
  { id: 'colophon', page: 'specimen', selector: '.site-colophon' },
  { id: 'search', page: 'specimen', selector: '.search-content', setup: openSearch },
];

const LAYOUT_STYLE = ['display', 'position', 'float', 'margin', 'padding', 'gap', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing',
  'text-transform', 'text-decoration-line', 'color', 'background-color', 'background-image', 'border-top', 'border-bottom', 'border-left', 'border-radius', 'box-shadow', 'opacity'];
const PIECE_STYLE = ['display', 'position', 'float', 'margin', 'padding', 'gap', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height',
  'letter-spacing', 'text-transform', 'text-decoration-line', 'text-align', 'color', 'background-color', 'background-image', 'background-size',
  'border-top', 'border-right', 'border-bottom', 'border-left', 'border-radius', 'box-shadow', 'outline', 'outline-offset', 'opacity',
  'transform', 'filter', 'backdrop-filter', 'content',
  'z-index', 'overflow-x', 'overflow-y', 'clip-path', 'mask-image', 'mix-blend-mode', 'isolation', 'visibility', 'pointer-events', 'cursor',
  'text-shadow', 'white-space', 'text-wrap', 'vertical-align', 'font-feature-settings', 'font-variant-numeric', 'object-fit', 'object-position',
  'min-width', 'max-width', 'min-height', 'max-height', 'aspect-ratio',
  'flex-direction', 'flex-wrap', 'align-items', 'justify-content', 'grid-template-columns', 'grid-template-rows'];
// A fixed list, never "every property": a browser that adds properties would otherwise move every reading
// with nothing on the site changed. A property worth guarding is one more word here and one re-capture.

async function openSearch(page) {
  await page.click('.search__toggle');
  await page.clock.runFor(2000);
  await page.waitForSelector('.search-content.is--visible', { timeout: 5000 });
}

function parseArgs(argv) {
  const args = { command: argv[0], only: null, site: '_site', jobs: Math.min(6, Math.max(1, Math.floor(os.cpus().length / 2))) };
  for (let i = 1; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--only') args.only = argv[++i].split(',');
    else if (a === '--site') args.site = argv[++i];
    else if (a === '--jobs') args.jobs = Number(argv[++i]);
    else { console.error(`Unknown argument: ${a}`); process.exit(2); }
  }
  if (!['capture', 'diff', 'shoot'].includes(args.command)) { console.error('Usage: visual-baseline.mjs capture|diff|shoot [--only ids] [--site dir] [--jobs n]'); process.exit(2); }
  return args;
}

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.geojson': 'application/geo+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain', '.xml': 'application/xml' };

function serve(siteDir) {
  const server = http.createServer((req, res) => {
    let file = path.join(siteDir, decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (!file.startsWith(siteDir)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) { res.writeHead(404, { 'Content-Type': MIME['.html'] }); return res.end(''); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port })));
}

async function openPage(browser, baseUrl, pageDef, viewportName, photos = false) {
  const context = await browser.newContext({ ...VIEWPORTS[viewportName], reducedMotion: 'no-preference', colorScheme: 'dark', locale: 'en-GB', timezoneId: 'UTC' });
  await context.addInitScript((faces) => {
    let seed = 0x9e3779b9; // mulberry32: whatever the page picks at random, it picks the same
    Math.random = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    // Shared by the readings: an element's name, and its resolved style as "prop: value | …".
    window.__ui = {
      keyOf: (el) => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).filter((c) => !/^(is-|has-|js-)/.test(c)).sort().join('.') : ''),
      // Values left at their default are not written: the line names only what the style sets.
      styleOf: (cs, props, dyed) => props.map((p) => {
        const v = dyed && /color|image|opacity/.test(p) ? '·' : cs.getPropertyValue(p).replace(/(-?\d+\.\d+)px/g, (m, n) => `${Math.round(n)}px`).replace(/url\("?[^)"]*"?\)/g, 'url()'); // which picture is the content's; that there is one, and any gradient, the style's
        return /^(none|normal|auto|static|start|0px|1|rgba\(0, 0, 0, 0\))$/.test(v) || (/^(border-|outline$)/.test(p) && /(^| )none( |$)/.test(v)) ? null : `${p}: ${v}`;
      }).filter(Boolean).join(' | '),
    };
    if (!faces) return;
    const style = document.createElement('style');
    style.textContent = faces;
    document.addEventListener('DOMContentLoaded', () => document.head.prepend(style));
  }, photos ? '' : SAME_FACES);
  await context.route((url) => !url.href.startsWith(baseUrl), (route, request) => {
    const url = request.url();
    const leaflet = url.match(/^https:\/\/unpkg\.com\/leaflet@[\d.]+\/dist\/(leaflet\.(?:js|css))$/);
    if (leaflet) return route.fulfill({ path: require.resolve(`leaflet/dist/${leaflet[1]}`), contentType: leaflet[1].endsWith('.css') ? MIME['.css'] : MIME['.js'], headers: { 'Access-Control-Allow-Origin': '*' } });
    if (photos && /^https:\/\/img\.qsdqsb\.com\//.test(url)) return route.continue();
    if (request.resourceType() === 'image' || /^https:\/\/img\.qsdqsb\.com\//.test(url)) return route.fulfill({ body: PHOTO, contentType: MIME['.svg'], headers: { 'Access-Control-Allow-Origin': '*' } });
    return route.abort();
  });
  const page = await context.newPage();
  await page.clock.install({ time: CLOCK });
  const [pathPart, hash] = pageDef.url.split('#');
  await page.goto(`${baseUrl}${pathPart}${pathPart.includes('?') ? '&' : '?'}motion=off${hash ? `#${hash}` : ''}`, { waitUntil: 'load', timeout: 60000 });
  await page.clock.runFor(RUN_FOR);
  if (pageDef.setup) await pageDef.setup(page);
  await page.evaluate(() => document.fonts.ready);
  await page.clock.runFor(1000);
  return { context, page };
}


/** Each structural element's "x w" and style (or 'hidden'), keyed by the last three steps of its path of classes. */
function readLayout(page) {
  return page.evaluate(([prose, props]) => {
    const { keyOf, styleOf } = window.__ui;
    const out = {};
    const walk = (el, trail, depth) => {
      for (const child of el.children) {
        if (['SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT', 'svg', 'BR'].includes(child.tagName) || child.matches('svg *')) continue;
        const path = [...trail, keyOf(child)];
        // The last three steps, reaching back to the nearest named one (at most six): enough to find it.
        const named = path.slice(0, -1).map((s, i) => (s.includes('.') ? i : -1)).filter((i) => i >= 0).pop() ?? 0;
        const key = path.slice(Math.max(path.length - 6, Math.min(path.length - 3, named))).join(' > ');
        // Words, with or without plain tags around them, are sized by what they say: their style is
        // read, never their extent, and nothing inside them.
        const words = [...child.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || (child.textContent.trim() && !child.querySelector('[class]'));
        if (((typeof child.className === 'string' && child.className.trim()) || words) && !(key in out)) {
          const cs = getComputedStyle(child);
          const box = child.getBoundingClientRect();
          // A colour, picture or fade the page sets inline (a card dyed from its photograph, a canvas a script
          // brings in) is the content's or the script's, not the stylesheet's. A move set inline is not a dye.
          out[key] = cs.display === 'none' || cs.visibility === 'hidden' ? 'hidden'
            : [words ? '' : `${Math.round(box.left + scrollX)} ${Math.round(box.width)}`, styleOf(cs, words ? props.filter((p) => p !== 'margin') : props, [...child.style].some((p) => !/^(translate|transform|will-change)$/.test(p)))]; // an auto margin beside words resolves by their length
        }
        // Inside words or a reader's prose: the type, from the first element of each kind, never the extent.
        if (words || prose.some((s) => child.matches(s))) {
          for (const tag of ['p', 'h2', 'h3', 'a', 'blockquote', 'li', 'code', 'figure', 'strong', 'em']) {
            const el = child.querySelector(tag);
            if (el && !(`${key} ${tag}` in out)) out[`${key} ${tag}`] = ['', styleOf(getComputedStyle(el), props)];
          }
          continue;
        }
        if (depth < 12) walk(child, path, depth + 1);
      }
    };
    // The page's ground: the root and the body themselves.
    out.html = ['', styleOf(getComputedStyle(document.documentElement), props)];
    out.body = ['', styleOf(getComputedStyle(document.body), props)];
    walk(document.body, [], 0);
    return out;
  }, [PROSE, LAYOUT_STYLE]);
}

/** Every element of a piece and its ::before/::after: "x y w h" from the piece's corner, and its full style. */
function readPiece(page, selector) {
  return page.evaluate(([selector, props]) => {
    const { keyOf, styleOf } = window.__ui;
    const root = document.querySelector(selector);
    if (!root) return null;
    const o = root.getBoundingClientRect();
    const out = {};
    const read = (el, trail) => {
      const cs = getComputedStyle(el);
      const box = el.getBoundingClientRect();
      out[trail] = cs.display === 'none' ? 'hidden' : [`${Math.round(box.left - o.left)} ${Math.round(box.top - o.top)} ${Math.round(box.width)} ${Math.round(box.height)}`, styleOf(cs, props)];
      for (const pseudo of ['::before', '::after']) {
        const ps = getComputedStyle(el, pseudo);
        if (ps.content !== 'none' && ps.content !== 'normal') out[`${trail}${pseudo}`] = ['', styleOf(ps, props)];
      }
      [...el.children].forEach((c, i) => { if (!['SCRIPT', 'STYLE', 'TEMPLATE'].includes(c.tagName)) read(c, `${trail} > ${i}:${keyOf(c)}`); });
    };
    read(root, keyOf(root));
    return out;
  }, [selector, PIECE_STYLE]);
}

/** Elements still moving under motion-off: the kill switches' guarantee, read on the same load. */
function stillMoving(page) {
  return page.evaluate(() => {
    const moving = new Set();
    for (const el of document.querySelectorAll('*')) {
      for (const pseudo of ['', '::before', '::after']) {
        const cs = getComputedStyle(el, pseudo || null);
        if (pseudo && cs.content === 'none') continue;
        const name = `${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : ''}${pseudo}`;
        if (cs.animationName && cs.animationName !== 'none') moving.add(`${name}: animation ${cs.animationName}`);
        if ((cs.transitionDuration || '').split(',').some((d) => parseFloat(d) > 0)) moving.add(`${name}: transition ${cs.transitionProperty}`);
      }
    }
    return [...moving];
  });
}

function compare(base, now) {
  const lines = [];
  const moved = (a, b) => { if (!a || !b) return false; const x = a.split(' ').map(Number), y = b.split(' ').map(Number); return x.length !== y.length || x.some((v, i) => Math.abs(v - y[i]) > 1); }; // words on one side: style alone
  const props = (s) => Object.fromEntries(s.split(' | ').filter(Boolean).map((d) => [d.slice(0, d.indexOf(': ')), d.slice(d.indexOf(': ') + 2)]));
  const restyled = (a, b, words) => { const x = props(a), y = props(b); return [...new Set([...Object.keys(x), ...Object.keys(y)])].filter((p) => x[p] !== y[p] && !(words && p === 'margin')).map((p) => `${p} ${x[p] ?? '(default)'} → ${y[p] ?? '(default)'}`).join(', '); };
  for (const key of new Set([...Object.keys(base), ...Object.keys(now)])) {
    const a = base[key], b = now[key];
    if (JSON.stringify(a) === JSON.stringify(b)) continue;
    if (a === undefined || b === undefined) continue; // an element only some content brings: not the layout's to judge
    if (Array.isArray(a) && Array.isArray(b)) {
      const what = [moved(a[0], b[0]) ? `${a[0]} → ${b[0]}` : '', a[1] !== b[1] ? restyled(a[1], b[1], !a[0] || !b[0]) : ''].filter(Boolean).join('; ');
      if (what) lines.push(`${key}: ${what}`);
      continue;
    }
    lines.push(`${key}: ${Array.isArray(a) ? a[0] : a} → ${Array.isArray(b) ? b[0] : b}`);
  }
  return lines;
}

// tests/visual/layout/<name>.json: { "styles": [...], "els": { key: [box, n] | "hidden" } }, one line each,
// so a change shows as the lines of the elements it moved.
function readLayoutFiles() {
  if (!fs.existsSync(LAYOUT_DIR)) return {};
  return Object.fromEntries(fs.readdirSync(LAYOUT_DIR).filter((f) => f.endsWith('.json')).map((f) => {
    const { styles, els } = JSON.parse(fs.readFileSync(path.join(LAYOUT_DIR, f), 'utf8'));
    return [f.slice(0, -5), Object.fromEntries(Object.entries(els).map(([k, v]) => [k, Array.isArray(v) ? [v[0], styles[v[1]]] : v]))];
  }));
}
function writeLayoutFile(name, reading) {
  const styles = [], index = new Map();
  const ref = (s) => { if (!index.has(s)) { index.set(s, styles.length); styles.push(s); } return index.get(s); };
  const els = Object.entries(reading).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(Array.isArray(v) ? [v[0], ref(v[1])] : v)}`);
  fs.mkdirSync(LAYOUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(LAYOUT_DIR, `${name}.json`), `{\n "styles": [\n${styles.map((x) => `  ${JSON.stringify(x)}`).join(',\n')}\n ],\n "els": {\n${els.join(',\n')}\n }\n}\n`);
}

async function pool(items, jobs, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(jobs, queue.length) }, async () => { while (queue.length) await work(queue.shift()); }));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const siteDir = path.resolve(ROOT, args.site);
  if (!fs.existsSync(path.join(siteDir, 'index.html'))) { console.error(`No built site at ${siteDir}: npm run visual:build`); return 2; }
  const wanted = (id) => !args.only || args.only.includes(id);
  const pieces = PIECES.filter((s) => wanted(s.id) || wanted(s.page));
  const pages = PAGES.filter((p) => wanted(p.id) || pieces.some((s) => s.page === p.id));
  if (args.command === 'shoot') { fs.rmSync(CURRENT_DIR, { recursive: true, force: true }); fs.mkdirSync(CURRENT_DIR, { recursive: true }); }

  const started = Date.now();
  const { server, port } = await serve(siteDir);
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const read = {};
  const failures = [];
  const tasks = pages.flatMap((p) => Object.keys(VIEWPORTS).map((v) => ({ p, v })));
  try {
    await pool(tasks, args.jobs, async ({ p, v }) => {
      const name = `${p.id}--${v}`;
      let opened;
      try {
        opened = await openPage(browser, baseUrl, p, v, args.command === 'shoot');
        if (args.command === 'shoot') { await opened.page.screenshot({ path: path.join(CURRENT_DIR, `${name}.png`), fullPage: true }); return; }
        const moving = await stillMoving(opened.page);
        if (moving.length) failures.push(`${name}: still moving under motion-off: ${moving.slice(0, 5).join('; ')}`);
        if (wanted(p.id)) read[name] = await readLayout(opened.page);
        for (const s of pieces.filter((s) => s.page === p.id)) {
          if (s.setup) { await opened.context.close(); opened = await openPage(browser, baseUrl, { ...p, setup: s.setup }, v); }
          const piece = await readPiece(opened.page, s.selector);
          if (piece) read[`${s.id}--${v}`] = piece; else failures.push(`${s.id}--${v}: no ${s.selector} on ${p.url}`);
        }
      } catch (err) {
        failures.push(`${name}: ${err.message.split('\n')[0]}`);
      } finally {
        await opened?.context.close();
      }
    });
  } finally {
    await browser.close();
    server.close();
  }
  const secs = ((Date.now() - started) / 1000).toFixed(0);

  if (args.command === 'shoot') {
    console.log(`Shot ${tasks.length - failures.length} pages, whole, with their photographs, in tests/visual/current/, in ${secs} s.`);
    for (const f of failures) console.log(`  ${f}`);
    return failures.length ? 1 : 0;
  }
  const base = readLayoutFiles();
  if (args.command === 'capture') {
    for (const [name, reading] of Object.entries(read)) writeLayoutFile(name, reading);
    console.log(`Captured ${Object.keys(read).length} readings into tests/visual/layout/, in ${secs} s.`);
    for (const f of failures) console.log(`  ${f}`);
    return failures.length ? 1 : 0;
  }
  for (const name of Object.keys(read).sort()) {
    if (!base[name]) { failures.push(`${name}: not in the baseline (npm run visual:capture -- --only ${name.split('--')[0]})`); continue; }
    const lost = Object.keys(base[name]).filter((k) => !(k in read[name]) && base[name][k] !== 'hidden');
    if (lost.length > Object.keys(base[name]).length / 5) { failures.push(`${name}: ${lost.length} of ${Object.keys(base[name]).length} elements are gone (an empty shell?)\n      ${lost.slice(0, 8).join('\n      ')}`); continue; }
    const lines = compare(base[name], read[name]);
    if (lines.length) failures.push(`${name}: diverged\n      ${lines.slice(0, 12).join('\n      ')}${lines.length > 12 ? `\n      … and ${lines.length - 12} more` : ''}`);
  }
  if (!failures.length) { console.log(`UI clean: ${Object.keys(read).length} readings of ${tasks.length} page loads, nothing moving under motion-off, in ${secs} s.`); return 0; }
  for (const f of failures) console.log(`FAIL  ${f}`);
  console.log(`\n${failures.length} divergence(s), in ${secs} s.`);
  return 1;
}

process.exit(await main());
