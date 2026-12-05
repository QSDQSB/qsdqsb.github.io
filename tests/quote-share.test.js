// The quote card's line breaking (assets/js/quote-share.js): set as the page sets a post, justified,
// no stop opening a line, a Chinese word kept whole. Measured with a fake ruler, one unit a character.
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { pathToFileURL } = require('url');

const load = () => import(pathToFileURL(path.join(__dirname, '..', 'assets', 'js', 'quote-share.js')).href);
const ruler = () => {
  const drawn = [];
  const c = { measureText: (s) => ({ width: [...s].length }), fillText: (s, x) => drawn.push([s, x]) };
  return { c, size: 10, drawn, w: (s) => [...s].length, t: (s, x) => drawn.push([s, x]) };
};

test('no stop opens a line', async () => {
  const { wrap } = await load();
  const lines = wrap(ruler(), '他去了不少不同的地方，却时常觉得自己还在同一个地方。', 10).filter(Boolean);
  for (const { s } of lines) assert.ok(!/^[，。、；：？！」』）]/.test(s), `line opens with a stop: ${s}`);
});

test('a Chinese word is never parted across a line', async () => {
  const { tokens } = await load();
  assert.ok(tokens('QSD在新加坡有时候恰恰相反。').some(({ s }) => s.includes('相反')));
});

test('every line but a paragraph\'s last, or a line before a <br>, is full', async () => {
  const { wrap } = await load();
  const lines = wrap(ruler(), '一二三四五六七八九十一二三\n短句 下一行', 5);
  assert.deepStrictEqual(lines.map((l) => l && [l.s, l.last]), [
    ['一二三四五', false], ['六七八九十', false], ['一二三', true], null, ['短句', true], ['下一行', true],
  ]);
});

test('a justified line ends at the measure', async () => {
  const { justify } = await load();
  const d = ruler();
  justify(d, '一二三', 0, 0, 5);
  const [s, x] = d.drawn.at(-1);
  assert.strictEqual(x + [...s].length, 5);
});
