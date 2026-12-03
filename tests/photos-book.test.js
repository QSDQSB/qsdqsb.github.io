const test = require('node:test');
const assert = require('node:assert');

const lib = () => import('../scripts/photos/lib/book.mjs');
const land = (n) => Array.from({ length: n }, (_, i) => ({ slug: `p${i}`, ratio: 1.78 }));

test('the book runs spread, pair, three, and the last frames close it together', async () => {
  const { bookRows } = await lib();
  const kinds = (ps) => bookRows(ps).map(r => r.kind).join(',');
  assert.equal(kinds(land(6)), 'spread,pair,triple');
  assert.equal(kinds(land(35)), 'spread,pair,triple,spread,pair,triple,spread,pair,triple,spread,pair,triple,spread,pair,triple,spread,pair,pair');
  assert.equal(kinds(land(3)), 'spread,pair', 'a short gallery opens on a spread');
  assert.equal(kinds(land(1)), 'spread');
  assert.equal(kinds([]), '');
  // Every frame appears once, in order.
  assert.deepEqual(bookRows(land(35)).flatMap(r => r.items), [...Array(35).keys()]);
});

test('a portrait never takes a spread', async () => {
  const { bookRows } = await lib();
  const ps = [{ ratio: 0.66 }, { ratio: 1.5 }, { ratio: 1.5 }, { ratio: 1.5 }];
  assert.equal(bookRows(ps).map(r => r.kind).join(','), 'pair,pair');
  // Nor at the close: a last lone portrait joins the row before, or pairs with its last frame.
  const L = { ratio: 1.5 }, P = { ratio: 0.66 };
  assert.equal(bookRows([L, L, L, P]).map(r => r.kind).join(','), 'spread,triple');
  assert.deepEqual(bookRows([L, L, L, L, L, L, P]).map(r => r.items), [[0], [1, 2], [3, 4], [5, 6]]);
});

test('marked frames take the full width; the rest run in pairs and threes', async () => {
  const { bookRows } = await lib();
  const L = { ratio: 1.5 }, S = { ratio: 1.5, spread: true }, P = { ratio: 0.66, spread: true };
  const kinds = (ps, m) => bookRows(ps, m).map(r => r.kind).join(',');
  assert.equal(kinds([S, L, L, L, L, L, L, S, L]), 'spread,pair,pair,pair,spread,pair');
  assert.equal(kinds([L, L, L, L, L, L, L, S]), 'pair,triple,pair,spread');
  assert.equal(kinds([L, L, L, L, L, L, S]), 'pair,pair,pair,spread', 'never one frame left over');
  assert.equal(kinds([S, L, S]), 'spread,pair,spread', 'a frame alone between two marks is a row of one, set at a pair\'s share (pages/photobook/)');
  assert.equal(kinds([P, L, L]), 'triple', 'a marked portrait still never takes a spread');
  assert.equal(kinds(land(6), true), 'pair,pair,pair', 'a filtered book with no marked frame keeps the marked rhythm');
  assert.equal(kinds(land(6)), 'spread,pair,triple', 'nothing marked: the count decides, as before');
  const ps = [S, ...land(9), S];
  assert.deepEqual(bookRows(ps).flatMap(r => r.items), [...Array(11).keys()]);
});

test('the book never opens on its cover photograph', async () => {
  const { awayFromCover } = await lib();
  const ps = land(3);
  assert.deepEqual(awayFromCover(ps, 'p0').photos.map(p => p.slug), ['p1', 'p0', 'p2']);
  assert.equal(awayFromCover(ps, 'p0').cover, 'p0');
  assert.deepEqual(awayFromCover(ps, 'p2').photos.map(p => p.slug), ['p0', 'p1', 'p2'], 'a cover further in stays where it is');
  assert.deepEqual(awayFromCover(ps).photos.map(p => p.slug), ['p1', 'p0', 'p2'], 'nor on the first landscape it falls back to');
  assert.deepEqual(awayFromCover(land(1), 'p0').photos.map(p => p.slug), ['p0']);
});

test('the cover is the first featured landscape, else the first landscape', async () => {
  const { coverIndex } = await lib();
  assert.equal(coverIndex([{ ratio: 0.7 }, { ratio: 1.5 }, { ratio: 1.5, featured: true }]), 2);
  assert.equal(coverIndex([{ ratio: 0.7, featured: true }, { ratio: 1.5 }]), 1);
  assert.equal(coverIndex([]), null);
});

test('the light is one phrase, and the glyph sits under the horizon after dusk', async () => {
  const { lightOf } = await lib();
  assert.equal(lightOf({ alt: 2.8, rising: false, toSunrise: 480, toSunset: 28, toNoon: -452 }).text, '28 min before sunset');
  assert.equal(lightOf({ alt: -0.7, rising: false, toSunrise: 450, toSunset: 0, toNoon: -480 }).text, 'Golden hour');
  assert.equal(lightOf({ alt: 1.2, rising: false, toSunrise: 470, toSunset: 6, toNoon: -474 }).text, 'Golden hour');
  assert.equal(lightOf({ alt: 1, rising: true, toSunrise: -12, toSunset: 950, toNoon: 470 }).text, 'Golden hour');
  assert.equal(lightOf({ alt: -3.5, rising: false, toSunrise: 430, toSunset: -20, toNoon: -500 }).text, 'Afterglow');
  assert.equal(lightOf({ alt: -5, rising: false, toSunrise: 400, toSunset: -37, toNoon: -520 }).text, 'Blue hour');
  assert.equal(lightOf({ alt: -7, rising: false, toSunrise: 400, toSunset: -46, toNoon: -520 }).text, 'Night');
  assert.equal(lightOf({ alt: 55.2, rising: true, toSunrise: -420, toSunset: 543, toNoon: 60 }).text, 'High sun');
  assert.equal(lightOf({ alt: 27, rising: true, toSunrise: -200, toSunset: 600, toNoon: 180 }).text, 'Morning light');
  assert.equal(lightOf({ alt: 27, rising: false, toSunrise: 700, toSunset: 150, toNoon: -250 }).text, 'Afternoon light');
  assert.equal(lightOf({ alt: 11, rising: false, toSunrise: 700, toSunset: 100, toNoon: -350 }).text, 'Low sun');
  assert.equal(lightOf({ alt: 3, rising: true, toSunrise: -25, toSunset: 900, toNoon: 480 }).text, '25 min after sunrise');
  const dusk = lightOf({ alt: -3.5, rising: false, toSunrise: 430, toSunset: -20, toNoon: -500 });
  assert.equal(dusk.below, true); assert.ok(dusk.y > 11 && dusk.x > 17);
  assert.equal(dusk.phase, 'golden');
  assert.equal(lightOf(null), null);
});

test('the glyph places the sun by the same day: a morning is not taken for last night', async () => {
  const { lightOf } = await lib();
  // 07:49 in June: last night's sunset (10 h ago) is nearer than tonight's.
  const morning = lightOf({ alt: 19.9, rising: true, toSunrise: -134, toSunset: -625, toNoon: 340 });
  assert.equal(morning.below, false);
  assert.ok(morning.x < 10 && morning.y < 11, `morning on the rising half of the arc: ${morning.x},${morning.y}`);
  const noon = lightOf({ alt: 66.8, rising: true, toSunrise: -464, toSunset: 485, toNoon: 0 });
  assert.ok(Math.abs(noon.x - 10) < 0.2 && noon.y < 3.2);
  // Night: a hollow circle under the horizon, deepest at the middle of the night.
  const late = lightOf({ alt: -15.4, rising: false, toSunrise: 361, toSunset: -130, toNoon: -605 });
  const small = lightOf({ alt: -18, rising: false, toSunrise: 120, toSunset: -370, toNoon: -850 });
  assert.ok(late.below && small.below && late.x > small.x && late.y > 11 && late.y <= 14.2);
});

test('glow and placeholder come from the thumbhash; a missing one gives nothing', async () => {
  const { glowOf, placeholderOf } = await lib();
  const th = 'XBgODIIp73xtd3eIeIeHh3eHeI0IZ3A='; // any valid thumbhash
  const g = glowOf(th);
  assert.equal(g.length, 3);
  for (const c of g) assert.match(c, /^rgb\(\d+,\d+,\d+\)$/);
  assert.match(placeholderOf(th), /^data:image\/png;base64,/);
  assert.equal(glowOf(null), null);
});

test('the colophon counts films, lenses and the half hours of the day', async () => {
  const { colophonOf } = await lib();
  const c = colophonOf([
    { taken: '2023-07-07T18:06:00+01:00', lens: 'XF90', settings: { filmSimulation: 'Classic Negative' }, light: { phase: 'day' } },
    { taken: '2023-07-07T18:17:00+01:00', lens: 'XF90', settings: { filmSimulation: 'Astia' }, light: { phase: 'day' } },
    { taken: '2023-07-12T21:14:00+01:00', lens: 'XF16', settings: { filmSimulation: 'Classic Negative' }, light: { phase: 'golden' } },
  ]);
  assert.deepEqual(c.films.map(f => [f.name, f.n, f.pc]), [['Classic Negative', 2, 67], ['Astia', 1, 33]]);
  assert.equal(c.films[0].hue, '#91b0a7');
  assert.deepEqual(c.lenses.map(l => l.name), ['XF 90', 'XF 16']);
  assert.deepEqual(c.hours.map(h => h.stack), [0, 1, 0], 'two frames in the 18:00 half hour stack');
  assert.deepEqual(c.phases, { day: 2, golden: 1, night: 0 });
});

test('bookOf takes the place from the locate sidecar, else the caption', async () => {
  const { bookOf } = await lib();
  const merged = { photos: [{ slug: 'a', ratio: 1.78, caption: 'Pembroke Road, London' }, { slug: 'b', ratio: 1.78 }] };
  const b = bookOf(merged, { b: { suggested: 'Tower Bridge, London' } });
  // The cover (the first landscape, a) gives the opening to b: the book never opens on it.
  assert.deepEqual(b.photos.map(p => p.place), [{ name: 'Tower Bridge', city: 'London' }, { name: 'Pembroke Road', city: 'London' }]);
  assert.equal(b.book.cover, 1);
  assert.equal(b.book.rows[0].kind, 'spread');
});

test('the specs list the in-camera rendering with short labels and no glosses', async () => {
  const { settingsOf } = await lib();
  const rows = settingsOf({ whiteBalance: 'Auto (white priority)', settings: { dynamicRange: 'Standard', grainRoughness: 'Weak', grainSize: 'Small', highlightTone: '-2 (soft)', color: '+3 (very high)', focusMode: 'AF-S', afMode: 'Single Point' } });
  // What the camera left at its default (DR Standard, WB Auto) is not shown; what was chosen is.
  assert.deepEqual(rows, [['Grain', 'Weak / S'], ['Highlights', '−2'], ['Colour', '+3'], ['Focus', 'AF-S · Single Point']]);
});

test('lenses read as a photographer says them', async () => {
  const { lensName } = await lib();
  assert.equal(lensName('XF90mmF2 R LM WR'), 'XF 90 mm f/2');
  assert.equal(lensName('XF16-55mmF2.8 R LM WR'), 'XF 16-55 mm f/2.8');
  assert.equal(lensName('XF23mmF1.4 R'), 'XF 23 mm f/1.4');
  assert.equal(lensName(null), null);
});

test("each film has its mark on the dial: Fujifilm's own letters, else two of its own", async () => {
  const { filmCode, colophonOf } = await lib();
  assert.equal(filmCode('Velvia'), 'V');
  assert.equal(filmCode('Classic Negative'), 'NC', "Fujifilm's own dial letters");
  assert.equal(filmCode('Provia'), 'STD');
  assert.equal(filmCode('Astia'), 'S');
  assert.equal(filmCode('Classic Chrome'), 'CC');
  assert.equal(filmCode('Eterna Bleach Bypass'), 'EB', 'the longer name is matched before Eterna');
  assert.equal(filmCode('Eterna'), 'E');
  assert.equal(filmCode('Acros+R'), 'A');
  assert.equal(filmCode('Something New'), 'SN', 'an unknown film takes its initials');
  assert.equal(filmCode(null), null);
  const films = colophonOf([{ film: 'Astia' }, { film: 'Pro Neg. Hi' }]).films;
  assert.deepEqual(films.map(f => f.code), ['S', 'NH']);
});

test('alt text: the owner\'s alt, else place, city and film', async () => {
  const { altOf, bookOf } = await lib();
  assert.equal(altOf({ place: { name: 'Tower Bridge', city: 'London' }, film: 'Classic Negative' }), 'Tower Bridge, London — Classic Negative');
  assert.equal(altOf({ name: 'Above the Cloud', film: 'Classic Chrome' }), 'Above the Cloud — Classic Chrome');
  assert.equal(altOf({ alt: '  Rain on a bus window ', place: { name: 'X' } }), 'Rain on a bus window');
  const merged = { gallery: 'london', photos: [{ slug: 'a', ratio: 1.5, place: 'Tower Bridge, London', settings: { filmSimulation: 'Velvia' } }, { slug: 'b', ratio: 1.5, alt: 'Mine' }] };
  const alt = (slug) => bookOf(merged).photos.find(p => p.slug === slug).alt;
  assert.equal(alt('a'), 'Tower Bridge, London — Velvia');
  assert.equal(alt('b'), 'Mine');
});
