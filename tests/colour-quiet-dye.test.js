const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// The quiet dye a band with no picture pours (assets/js/colour/quiet-dye.js): one of QSD's photographs'
// dry vats, drawn by the page's address and darkened, so the title reads.
const lib = () => import('../assets/js/colour/quiet-dye.js');

// WCAG's contrast between two hex colours.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const TITLE = '#e1e1e1'; // a shade under the title's ivory ($lighter-gray), so the margin is real

// The real vats, as /assets/vats.json carries them, from the fetched manifests (not in git: a fresh
// clone without `npm run photos:fetch` reads the made-up vats below alone).
const manifest = path.join(__dirname, '..', '_data', 'photo_manifests', 'palettes.json');
const realRows = () => {
  if (!fs.existsSync(manifest)) return [];
  const { voyages } = JSON.parse(fs.readFileSync(manifest, 'utf8'));
  return voyages.flatMap((v) => v.photos.filter((p) => p.sig).map((p) => [`${v.g}/${p.slug}`, ...p.sig.flatMap(([h, pc]) => [h.slice(1), pc])]));
};
// The loudest a vat can be: white, the screen's brightest primaries and secondaries, a black beside them.
const madeUp = [
  ['test/white', 'ffffff', 50, '000000', 50],
  ['test/primaries', 'ff0000', 25, '00ff00', 25, '0000ff', 25, 'ffff00', 25],
  ['test/cyan-magenta', '00ffff', 60, 'ff00ff', 30, 'f5f1ea', 10],
  ['test/already-dark', '101418', 70, '1c253c', 30],
];

test('every vat, darkened, keeps the title at 7:1 or more, under the limits, with its hues and its order of lightness', async () => {
  const { vatsOf, darken, lchOf, DARK, MUTED } = await lib();
  const vats = vatsOf([...realRows(), ...madeUp]);
  let worst = Infinity;
  for (const { id, vat } of vats) {
    const out = darken(vat), before = vat.map(([h]) => lchOf(h)), after = out.map(([h]) => lchOf(h));
    for (const [hex] of out) { assert.match(hex, /^#[0-9a-f]{6}$/); worst = Math.min(worst, contrast(hex, TITLE)); }
    after.forEach(([L, C, h], i) => {
      assert.ok(L <= DARK + 0.005, `${id}: a colour at L ${L.toFixed(3)}`);
      assert.ok(C <= MUTED + 0.005, `${id}: a colour at C ${C.toFixed(3)}`);
      // A hue is kept where there is colour enough to have one: rounding a dark colour to 8 bits moves
      // its a and b by about 0.004, which turns a quiet colour's hue by as much as that is of its chroma.
      const turn = Math.min(Math.abs(h - before[i][2]), 360 - Math.abs(h - before[i][2])), room = 3 + (Math.atan(0.006 / C) * 180) / Math.PI;
      if (C > 0.02 && before[i][1] > 0.02) assert.ok(turn < room, `${id}: colour ${i} turned from ${before[i][2].toFixed(0)}° to ${h.toFixed(0)}° (C ${C.toFixed(3)})`);
    });
    // As light as one another as they were: the order of lightness is the vat's own (ties within rounding).
    for (let i = 0; i < vat.length; i++) for (let j = 0; j < vat.length; j++) {
      if (before[i][0] > before[j][0] + 0.02) assert.ok(after[i][0] >= after[j][0] - 0.004, `${id}: colour ${i} was lighter than colour ${j} and is not`);
    }
  }
  assert.ok(worst >= 7, `the lightest colour gives the title only ${worst.toFixed(2)}:1`);
});

test('a page keeps its vat, its colours in its order at its own shares', async () => {
  const { vatsOf, quietDye } = await lib();
  const vats = vatsOf([...realRows(), ...madeUp]);
  const a = quietDye('/terms/', vats), b = quietDye('/terms/', vats);
  assert.deepEqual(a, b, 'the same page draws the same vat each visit');
  for (const url of ['/terms/', '/cv/', '/404.html', '/posts/a/']) {
    const { id, dye } = quietDye(url, vats), own = vats.find((v) => v.id === id).vat;
    assert.deepEqual(dye.map(([, pc]) => pc), own.map(([, pc]) => pc), `${url}: the shares are ${id}'s own`);
    assert.equal(dye.length, own.length);
  }
  assert.equal(quietDye('/terms/', []), null, 'with no vats, nothing is poured');
});
