#!/usr/bin/env node
/**
 * The stylesheet's layers (decisions/0015 §3): a partial may load the design layer, a file in its own
 * folder, and a file of a lower layer. Lowest first: design (_design.scss and the five it forwards);
 * base/; chrome/ and content/; pages/; the frame (_motion-off, _print). So a page never loads another
 * page (each file at the top of pages/ is a page, each folder below it one page's parts); chrome and
 * content never load a page; the design layer loads nothing outside itself. main.scss is exempt, and
 * vendor/ is not read.
 *
 *   node scripts/check-sass-layers.mjs              # the tree
 *   node scripts/check-sass-layers.mjs --self-test  # one planted breach of each rule, each refused
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DESIGN = new Set(['design', 'variables', 'tokens', 'mixins', 'responsive-policy', 'components']);
const FRAME = new Set(['motion-off', 'print']);
const RANK = { base: 1, chrome: 2, content: 2, pages: 3 };

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === 'vendor' && dir.endsWith('_sass') ? [] : walk(p);
    return e.name.endsWith('.scss') ? [p] : [];
  });
}

// Where a file sits: its layer's rank and the folder that counts as "its own".
function placeOf(sass, file) {
  const rel = path.relative(sass, file).split(path.sep);
  if (rel.length === 1) {
    const name = rel[0].replace(/^_/, '').replace(/\.scss$/, '');
    if (DESIGN.has(name)) return { rank: 0, own: null };
    if (FRAME.has(name)) return { rank: 4, own: null };
    return { rank: null };
  }
  const rank = RANK[rel[0]];
  if (rank === undefined) return { rank: null };
  // At the top of pages/ each file is its own page: no folder is shared.
  const own = rel[0] === 'pages' && rel.length === 2 ? null : path.dirname(file);
  return { rank, own };
}

// Sass's own order: beside the loading file first, then the load path (_sass).
function resolve(sass, from, url) {
  for (const base of [path.dirname(from), sass]) {
    const p = path.join(base, url);
    for (const c of [path.join(path.dirname(p), `_${path.basename(p)}.scss`), `${p}.scss`, path.join(p, '_index.scss')]) {
      if (fs.existsSync(c)) return c;
    }
  }
  return null;
}

function check(sass) {
  const found = [];
  for (const file of walk(sass)) {
    const rel = path.relative(path.dirname(sass), file);
    const me = placeOf(sass, file);
    if (me.rank === null) { found.push(`${rel}: a partial lives in base/, chrome/, content/ or pages/, or is the design layer or the frame`); continue; }
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      const m = line.match(/^\s*@(use|forward|import)\s+["']([^"']+)["']/);
      if (!m || m[2].startsWith('sass:')) return;
      const target = resolve(sass, file, m[2]);
      const at = `${rel}:${i + 1}`;
      if (!target) { found.push(`${at}: "${m[2]}" is no file here`); return; }
      const it = placeOf(sass, target);
      if (it.rank === 0) return;
      if (me.rank === 0) found.push(`${at}: the design layer loads nothing outside itself ("${m[2]}")`);
      else if (me.own && me.own === path.dirname(target)) return;
      else if (it.rank !== null && it.rank < me.rank) return;
      else if (it.rank === 3) found.push(`${at}: ${me.rank === 3 ? 'a page never loads another page' : 'chrome and content never load a page'} ("${m[2]}"); a mixin both need belongs in the design layer`);
      else found.push(`${at}: a partial loads the design layer, its own folder and lower layers, not "${m[2]}"`);
    });
  }
  return found;
}

function selfTest() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sass-layers-'));
  const sass = path.join(dir, '_sass');
  const put = (f, text = '') => { fs.mkdirSync(path.dirname(path.join(sass, f)), { recursive: true }); fs.writeFileSync(path.join(sass, f), text); };
  put('_design.scss', '@forward "variables";\n'); put('_variables.scss'); put('_motion-off.scss', '@use "base/reset";\n');
  put('base/_reset.scss', '@use "design" as *;\n@use "sass:math";\n');
  put('pages/_home.scss', '@use "design" as *;\n@use "base/reset";\n');
  put('pages/book/_index.scss', '@use "cover";\n'); put('pages/book/_cover.scss', '@use "shared" as *;\n'); put('pages/book/_shared.scss');
  put('vendor/_x.scss', '@use "pages/home";\n');
  const clean = check(sass);
  const breaches = [
    ['pages/_map.scss', '@use "home";\n', 'a page never loads another page'],
    ['pages/_about.scss', '@use "pages/book";\n', 'a page never loads another page'],
    ['pages/other/_a.scss', '@use "../book/shared";\n', 'a page never loads another page'],
    ['chrome/_bar.scss', '@use "pages/home";\n', 'chrome and content never load a page'],
    ['chrome/_menu.scss', '@use "content/page";\n', 'its own folder and lower layers'],
    ['chrome/_old.scss', '@import "pages/home";\n', 'chrome and content never load a page'],
    ['base/_type.scss', '@use "chrome/nav";\n', 'its own folder and lower layers'],
    ['_mixins.scss', '@use "base/reset";\n', 'the design layer loads nothing outside itself'],
    ['_stray.scss', '', 'a partial lives in'],
    ['content/_x.scss', '@use "nowhere";\n', 'is no file here'],
  ];
  put('content/_page.scss'); put('chrome/_nav.scss');
  let failed = clean.length ? [`the clean tree was refused: ${clean.join('; ')}`] : [];
  for (const [f, text, want] of breaches) {
    put(f, text);
    const got = check(sass).filter((x) => x.startsWith(path.join('_sass', f)));
    if (!got.some((x) => x.includes(want))) failed.push(`${f} (${text.trim() || 'empty'}) was not refused for "${want}": ${got.join('; ') || 'nothing'}`);
    fs.rmSync(path.join(sass, f));
  }
  fs.rmSync(dir, { recursive: true });
  if (failed.length) { console.error(`Sass layers self-test failed:\n  ${failed.join('\n  ')}`); process.exit(1); }
  console.log(`Sass layers self-test passed: the clean tree, and ${breaches.length} breaches each refused.`);
}

if (process.argv.includes('--self-test')) selfTest();
else {
  const found = check(path.join(ROOT, '_sass'));
  if (found.length) { console.error(`The stylesheet's layers are crossed (decisions/0015 §3):\n  ${found.join('\n  ')}`); process.exit(1); }
  console.log('Sass layers: every partial loads the design layer, its own folder or a lower layer.');
}
