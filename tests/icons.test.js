// Every icon a page names is drawn in _data/icons.yml: a name it lacks renders an empty svg that no
// other check sees (the UI check skips svg).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const drawn = new Set([...fs.readFileSync(path.join(root, '_data/icons.yml'), 'utf8').matchAll(/^([a-z0-9-]+):$/gm)].map((m) => m[1]));
const files = (dir) => fs.readdirSync(path.join(root, dir), { recursive: true }).filter((f) => /\.(html|md)$/.test(f)).map((f) => path.join(dir, f));

test('every icon named in a template or a page is drawn', () => {
  const named = [];
  for (const f of ['_includes', '_layouts', '_pages', '_posts'].flatMap(files)) {
    const text = fs.readFileSync(path.join(root, f), 'utf8');
    for (const m of text.matchAll(/include icon\.html name="([^"]+)"/g)) named.push([f, m[1]]);
    for (const m of text.matchAll(/^toc_icon:\s*["']?([a-z0-9-]+)/gm)) named.push([f, m[1]]);
    for (const m of text.matchAll(/toc_icon \| default: "([^"]+)"/g)) named.push([f, m[1]]);
  }
  assert.ok(named.length > 10, `found only ${named.length} icon names: the patterns have drifted from the markup`);
  const missing = named.filter(([, n]) => !drawn.has(n)).map(([f, n]) => `${f}: ${n}`);
  assert.deepStrictEqual(missing, []);
});
