// The card's room is blurred by hand (assets/js/photobook/card.js, boxBlur): light spreads evenly and none is lost.
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { pathToFileURL } = require('url');

test('a box blur spreads one bright pixel evenly and keeps its light', async () => {
  const { boxBlur } = await import(pathToFileURL(path.join(__dirname, '..', 'assets', 'js', 'photobook', 'card.js')).href);
  const n = 21, a = new Uint8ClampedArray(n * n * 4).fill(0);
  const at = (x, y) => (y * n + x) * 4;
  a[at(10, 10)] = 225;   // red only
  boxBlur(a, n, n, 2, 1, n); boxBlur(a, n, n, 2, n, 1);
  assert.strictEqual(a[at(10, 10)], 9);                       // 225 shared over a 5 × 5 box
  assert.strictEqual(a[at(8, 12)], a[at(12, 8)]);            // the same on every side
  assert.strictEqual(a[at(7, 10)], 0);                       // and no further than its radius
  let sum = 0; for (let i = 0; i < a.length; i += 4) sum += a[i];
  assert.strictEqual(sum, 225);
});
