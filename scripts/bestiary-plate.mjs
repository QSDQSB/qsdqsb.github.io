#!/usr/bin/env node
/**
 * The Bestiary's covers printed as plates, once, into image files: node scripts/bestiary-plate.mjs
 *
 * Each pixel's lightness (Rec. 709 weights on the sRGB values) is held under the paper by a table, then laid
 * between a light ink of the page's own (its first ink warmed 40% toward its brass, then let 33% toward
 * white) and white: out = dark + l × (1 − dark). The page multiplies the plate onto its map
 * (_sass/pages/_bestiary.scss), so its white is the map itself. Done in the browser as an SVG filter, this redrew a
 * 2880 px picture whenever the hero was painted again, and Safari stalled on it as the page scrolled.
 *
 * Reads the door's and each fable's cover and `room:` (_pages/bestiary.md, _bestiary/*.md) and writes,
 * beside the cover, <cover>-print.webp (whole) and <cover>-print-960.webp. The colour covers stay: the
 * index's small pictures show them. Run it again when a cover or a room's inks change.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const TABLE = [0, 0.26, 0.5, 0.64, 0.68]; // the lightest fifth held under the paper: a pale patch prints as the plate

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v * t + b[i] * (1 - t)); // t of a, the rest of b, as CSS color-mix in srgb
const darkInk = (ink, brass) => mix(mix(hex(ink), hex(brass), 0.6), [1, 1, 1], 0.67);
function table(x) {
  const s = Math.min(1, Math.max(0, x)) * (TABLE.length - 1), i = Math.min(TABLE.length - 2, Math.floor(s));
  return TABLE[i] + (TABLE[i + 1] - TABLE[i]) * (s - i);
}

// A page's cover (its `cover:`, else its hero's picture) and its room's first ink and brass.
function pageOf(file) {
  const fm = fs.readFileSync(file, 'utf8').split(/^---$/m)[1] || '';
  const cover = fm.match(/^cover:\s*"?([^"#\s]+)/m)?.[1] || fm.match(/^\s+overlay_image:\s*"?([^"#\s]+)\.webp/m)?.[1];
  const room = fm.split(/^room:/m)[1] || '';
  const ink = room.match(/^\s+ink:\s*"(#[0-9a-f]{6})"/im)?.[1] || '#2b2620';
  const brass = room.match(/^\s+brass:\s*"(#[0-9a-f]{6})"/im)?.[1] || '#7a5b2b';
  return { cover, ink, brass };
}

async function plate({ cover, ink, brass }) {
  const { data, info } = await sharp(path.join(ROOT, cover + '.webp')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const d = darkInk(ink, brass), out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 3) {
    const l = table((0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255);
    for (let c = 0; c < 3; c++) out[i + c] = Math.round((d[c] + l * (1 - d[c])) * 255);
  }
  const img = () => sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
  await img().webp({ quality: 82 }).toFile(path.join(ROOT, cover + '-print.webp'));
  await img().resize({ width: 960 }).webp({ quality: 82 }).toFile(path.join(ROOT, cover + '-print-960.webp'));
  console.log(`${cover}-print.webp  ${info.width}×${info.height}  ink ${ink}  brass ${brass}`);
}

// The arithmetic checked before anything is written: the table's ends and middle, a light dark ink.
console.assert(table(0) === 0 && table(1) === 0.68 && Math.abs(table(0.5) - 0.5) < 1e-9, 'the table is wrong');
console.assert(darkInk('#2b2620', '#7a5b2b').every((v) => v > 0.35 && v < 0.9), 'the dark ink is not a light ink');

const pages = [path.join(ROOT, '_pages/bestiary.md'), ...fs.readdirSync(path.join(ROOT, '_bestiary')).filter((f) => f.endsWith('.md')).map((f) => path.join(ROOT, '_bestiary', f))];
for (const page of pages.map(pageOf)) if (page.cover && !page.cover.includes('://')) await plate(page);
