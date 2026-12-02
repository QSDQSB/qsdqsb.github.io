// The catalogue's Scales table (scripts/components-scales.mjs): a step's comment says whose it is and
// what it is for, and the table is written from that; a step no row takes is refused, not dropped.
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { pathToFileURL } = require('url');

const load = () => import(pathToFileURL(path.join(__dirname, '..', 'scripts', 'components-scales.mjs')).href);

test('a step is read with whose it is and what it is for', async () => {
  const { steps } = await load();
  const got = steps('$radius-picture: 8px; // @keep — a scale step (0009, pick 7): a picture inside an article\n$x: 1px;');
  assert.deepStrictEqual(got, [{ name: '$radius-picture', value: '8px', whose: '0009, pick 7', use: 'a picture inside an article' }]);
});

test('a token step and a bare step are read too', async () => {
  const { steps } = await load();
  assert.strictEqual(steps('  --control-soft: rgba(255, 255, 255, 0.1); // a scale step: a bare control').length, 1);
  assert.strictEqual(steps('$tracking-caps: 0.22em; // @keep — a scale step')[0].use, '');
});

test('the table puts each step in its row, and names a step no row takes', async () => {
  const { table } = await load();
  const { md, lost } = table([
    { name: '$duration-fast', value: '0.15s', whose: '0002', use: '' },
    { name: '$radius-hair', value: '3px', whose: '', use: 'a hairline' },
    { name: '$mystery', value: '1', whose: '', use: '' },
  ]);
  assert.match(md, /\| Corners \| `\$radius-hair` `3px` a hairline \|/);
  assert.match(md, /\| Durations \| `\$duration-fast` `0.15s` \(0002\) \|/);
  assert.deepStrictEqual(lost.map((s) => s.name), ['$mystery']);
});
