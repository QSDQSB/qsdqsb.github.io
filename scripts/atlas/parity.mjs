// Node's contours against the Python trial's: how far each line lies from the other's, in metres, both ways.
// The carved valley is left out (its noise is drawn by a different random generator, by design).
import fs from 'node:fs';
const [a, b, layer = 'contours-overview.svg'] = [process.argv[2] || 'out', process.argv[3] || '../out/atlas', process.argv[4]];
function samples(file, per = 6) {
  const s = fs.readFileSync(file, 'utf8'), at = k => +s.match(new RegExp(k + '="([^"]+)"'))[1];
  const x0 = at('data-x0'), y1 = at('data-y1'), u = at('data-unit'), out = [];
  for (const [, d] of s.matchAll(/<path d="([^"]+)"/g)) {
    const v = d.match(/-?\d+/g).map(Number); let cx = v[0], cy = v[1];
    for (let i = 2; i + 5 < v.length; i += 6) {
      const [x1, y1_, x2, y2, x, y] = v.slice(i, i + 6);
      for (let k = 1; k <= per; k++) { const t = k / per, m = 1 - t;
        const px = cx + 3 * m * m * t * x1 + 3 * m * t * t * x2 + t ** 3 * x, py = cy + 3 * m * m * t * y1_ + 3 * m * t * t * y2 + t ** 3 * y;
        out.push([x0 + px * u, y1 - py * u]); }
      cx += x; cy += y;
    }
  }
  return out;
}
const cen = [627000 + 0, 0];  // replaced below from the config
const cfg = JSON.parse(fs.readFileSync('atlas.config.json', 'utf8'));
const { default: proj4 } = await import('proj4');
const [vx, vy] = proj4('EPSG:4326', '+proj=utm +zone=32 +datum=WGS84 +units=m +no_defs').forward([cfg.written[0].lon, cfg.written[0].lat]);
const away = ([x, y]) => Math.hypot(x - vx, y - vy) > 3000;
function gaps(from, to) {
  const C = 60, grid = new Map(); for (const p of to) { const k = `${Math.floor(p[0] / C)},${Math.floor(p[1] / C)}`; (grid.get(k) || grid.set(k, []).get(k)).push(p); }
  const d = [];
  for (const p of from) { if (!away(p)) continue; let best = 240;
    const gx = Math.floor(p[0] / C), gy = Math.floor(p[1] / C);
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) for (const q of grid.get(`${gx + i},${gy + j}`) || []) best = Math.min(best, Math.hypot(p[0] - q[0], p[1] - q[1]));
    d.push(best); }
  d.sort((x, y) => x - y); const q = f => d[Math.floor(f * (d.length - 1))];
  return `median ${q(0.5).toFixed(1)} m, 95th ${q(0.95).toFixed(1)} m, 99th ${q(0.99).toFixed(1)} m, within 30 m ${(100 * d.filter(x => x <= 30).length / d.length).toFixed(1)}% (${d.length.toLocaleString()} samples)`;
}
// the side measured against is sampled densely (every few metres): the gap is to the line, not to its points
const N = samples(`${a}/${layer}`), P = samples(`${b}/${layer}`), Nd = samples(`${a}/${layer}`, 60), Pd = samples(`${b}/${layer}`, 60);
console.log(`${layer}\n  Node -> Python: ${gaps(N, Pd)}\n  Python -> Node: ${gaps(P, Nd)}`);
if (process.env.SHIFT) {
  const sub = N.filter((_, i) => i % 20 === 0); let best = null;
  for (let dx = -30; dx <= 30; dx += 5) for (let dy = -30; dy <= 30; dy += 5) {
    const m = gaps(sub.map(([x, y]) => [x + dx, y + dy]), P).match(/median ([\d.]+)/)[1];
    if (!best || +m < best[0]) best = [+m, dx, dy];
  }
  console.log(`best shift of Node: ${best[1]} m east, ${best[2]} m north -> median ${best[0]} m`);
}
if (process.env.SLOPE) {
  const bin = fs.readdirSync('cache').find(f => f.startsWith('glo30v2')); const [, x0, y1, wh] = bin.match(/glo30v2-(\d+)-(\d+)-(\d+x\d+)/); const [w] = wh.split('x').map(Number);
  const z = new Float32Array(fs.readFileSync('cache/' + bin).buffer.slice(0));
  const slope = ([x, y]) => { const c = Math.floor((x - x0) / 30), r = Math.floor((y1 - y) / 30), i = r * w + c; return Math.hypot(z[i + 3] - z[i - 3], z[i + 3 * w] - z[i - 3 * w]) / 180; };
  const C = 60, grid = new Map(); for (const p of P) { const k = `${Math.floor(p[0] / C)},${Math.floor(p[1] / C)}`; (grid.get(k) || grid.set(k, []).get(k)).push(p); }
  const buckets = [[0, 0.1, []], [0.1, 0.25, []], [0.25, 0.5, []], [0.5, 9, []]];
  N.forEach((p, n) => { if (n % 4 || !away(p)) return; let best = 240; const gx = Math.floor(p[0] / C), gy = Math.floor(p[1] / C);
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) for (const q of grid.get(`${gx + i},${gy + j}`) || []) best = Math.min(best, Math.hypot(p[0] - q[0], p[1] - q[1]));
    const s = slope(p); for (const b of buckets) if (s >= b[0] && s < b[1]) b[2].push(best); });
  for (const [lo, hi, d] of buckets) { d.sort((a, b) => a - b); console.log(`  slope ${(lo * 100).toFixed(0)}–${hi > 1 ? '∞' : (hi * 100).toFixed(0)}%: median gap ${d[d.length >> 1].toFixed(1)} m, 95th ${d[Math.floor(d.length * 0.95)].toFixed(1)} m (${d.length.toLocaleString()} samples)`); }
}
