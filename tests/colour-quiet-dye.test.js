const test = require('node:test');
const assert = require('node:assert');

// The quiet dye a band with no picture pours (assets/js/colour/quiet-dye.js): never bright, so the title reads.
const lib = () => import('../assets/js/colour/quiet-dye.js');

// WCAG's contrast between two hex colours.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const TITLE = '#e1e1e1'; // a shade under the title's ivory ($lighter-gray), so the margin is real

test('every page draws a quiet dye on which the title stands at 7:1 or more', async () => {
  const { quietDye } = await lib();
  let worst = Infinity;
  for (let i = 0; i < 4000; i++) {
    const dye = quietDye(`/page-${i}/`);
    assert.equal(dye.length, 4);
    assert.equal(Math.round(dye.reduce((s, [, pc]) => s + pc, 0)), 100, 'the shares make the whole vat');
    for (const [hex] of dye) { assert.match(hex, /^#[0-9a-f]{6}$/); worst = Math.min(worst, contrast(hex, TITLE)); }
  }
  assert.ok(worst >= 7, `the lightest shade gives the title only ${worst.toFixed(2)}:1`);
});

test('a page keeps its colour, and pages differ', async () => {
  const { quietDye, hueOf } = await lib();
  assert.deepEqual(quietDye('/terms/'), quietDye('/terms/'));
  const hues = new Set(['/terms/', '/cv/', '/about/', '/404.html', '/posts/a/', '/posts/b/'].map((u) => Math.round(hueOf(u) / 30)));
  assert.ok(hues.size >= 4, 'six addresses fall on at least four of the wheel\'s twelve sectors');
});
