#!/usr/bin/env node
/**
 * The catalogue's Scales table, made from the scales themselves, so the docs and the code cannot disagree
 * (the owner, 2026-12-02: item 10 of that day's list).
 *
 * A scale step is a line in `_sass/_variables.scss` whose comment says so, and what it is for:
 *
 *   $radius-picture: 8px; // @keep — a scale step (0009, pick 7): a picture inside an article
 *
 * and, for the two control fills, a line in `_sass/_tokens.scss`:
 *
 *   --control-soft: rgba(255, 255, 255, 0.1); // a scale step: a bare control under the pointer
 *
 * The part in brackets says whose the value is; the words after the colon say what it is for. The
 * table between the markers in `_docs/components.md` is written from them, grouped by name (GROUPS):
 *
 *   <!-- scales:begin (made by scripts/components-scales.mjs: edit the steps, not this table) -->
 *   …
 *   <!-- scales:end -->
 *
 *   node scripts/components-scales.mjs           # write the table
 *   node scripts/components-scales.mjs --check   # exit 1 if the table is not what the steps say
 *
 * Exit codes: 0 done or in step · 1 the table differs, or a step belongs to no group · 2 usage
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOC = join(ROOT, '_docs/components.md');
const BEGIN = '<!-- scales:begin (made by scripts/components-scales.mjs: edit the steps, not this table) -->';
const END = '<!-- scales:end -->';

// The table's rows, in this order; a step joins the first group whose pattern its name matches.
export const GROUPS = [
  ['Corners', /^\$(border-radius|radius-[\w-]+)$/],
  ['Words', /^\$(type-ui[\w-]*|tracking-[\w-]+)$/],
  ['Durations', /^\$duration-[\w-]+$/],
  ['Fills', /^--control-[\w-]+$/],
  ['Shadows', /^\$shadow-[\w-]+$/],
  ['Glass', /^\$glass-[\w-]+$/],
  ['Lines', /^\$icon-line$/],
  ['Depth', /^\$z-[\w-]+$/],
];

const STEP_RE = /^\s*(\$[\w-]+|--[\w-]+)\s*:\s*([^;]+);\s*\/\/\s*(?:@keep\s*—\s*)?a scale step(?:\s*\(([^)]*)\))?(?:\s*:\s*(.+))?\s*$/;

/** Every step in a stylesheet's text: { name, value, whose, use }. */
export function steps(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const m = line.match(STEP_RE);
    if (m) out.push({ name: m[1], value: m[2].trim(), whose: (m[3] || '').trim(), use: (m[4] || '').trim() });
  }
  return out;
}

const cell = (s) => s.replace(/\|/g, '\\|');

/** The table's markdown, and any step that fits no group. */
export function table(all) {
  const lost = all.filter((s) => !GROUPS.some(([, re]) => re.test(s.name)));
  const rows = GROUPS.map(([label, re]) => {
    const mine = all.filter((s) => GROUPS.find(([, r]) => r.test(s.name))?.[0] === label && re.test(s.name));
    if (!mine.length) return null;
    const parts = mine.map((s) => `\`${s.name}\` \`${s.value}\`${s.use ? ` ${cell(s.use)}` : ''}${s.whose ? ` (${cell(s.whose)})` : ''}`);
    return `| ${label} | ${parts.join(' · ')} |`;
  }).filter(Boolean);
  return { md: ['| Scale | Steps |', '|---|---|', ...rows].join('\n'), lost };
}

function main(argv) {
  const check = argv.includes('--check');
  if (argv.some((a) => a !== '--check')) { console.error('Usage: components-scales.mjs [--check]'); return 2; }
  const all = [
    ...steps(readFileSync(join(ROOT, '_sass/_variables.scss'), 'utf8')),
    ...steps(readFileSync(join(ROOT, '_sass/_tokens.scss'), 'utf8')),
  ];
  const { md, lost } = table(all);
  if (lost.length) {
    console.error(`A scale step belongs to no row of the table: ${lost.map((s) => s.name).join(', ')}. Add its group to GROUPS in scripts/components-scales.mjs.`);
    return 1;
  }
  const doc = readFileSync(DOC, 'utf8');
  const a = doc.indexOf(BEGIN), b = doc.indexOf(END);
  if (a < 0 || b < a) { console.error(`_docs/components.md has no ${BEGIN} … ${END} markers.`); return 1; }
  const next = `${doc.slice(0, a)}${BEGIN}\n${md}\n${doc.slice(b)}`;
  if (check) {
    if (next === doc) { console.log(`OK — the catalogue's scales are the stylesheet's (${all.length} steps).`); return 0; }
    console.error("The catalogue's Scales table is not what the scales say: run node scripts/components-scales.mjs and commit _docs/components.md.");
    return 1;
  }
  if (next !== doc) writeFileSync(DOC, next);
  console.log(`_docs/components.md: ${all.length} scale steps in ${GROUPS.length} rows.`);
  return 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) process.exit(main(process.argv.slice(2)));
