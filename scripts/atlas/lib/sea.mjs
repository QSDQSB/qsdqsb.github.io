// The sea, traced from the ground itself: Copernicus sets open sea to exactly 0 m. A 120 m grid marks a cell as sea
// when most of its 30 m cells are 0; the mask is traced like a contour, smoothed, and written as rings in lon/lat
// (islands kept as holes, drawn with even-odd fill).
import proj4 from 'proj4';
import { contours as d3contours } from 'd3-contour';
import { UTM32 } from './grid.mjs';
import { smoothLine } from './bezier.mjs';

export function seaLayer(G, { cell = 60, minArea = 1e6 } = {}) {
  const f = Math.round(cell / G.res), w = Math.floor(G.w / f), h = Math.floor(G.h / f), mask = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let n = 0; for (let j = 0; j < f; j++) for (let i = 0; i < f; i++) if (G.z[(y * f + j) * G.w + x * f + i] === 0) n++;
    mask[y * w + x] = n >= 0.75 * f * f ? 1 : 0;
  }
  const toLL = proj4(UTM32, 'EPSG:4326'), out = [];
  const area = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return Math.abs(a / 2); };
  for (const poly of d3contours().size([w, h]).smooth(true).contour(mask, 0.5).coordinates) {
    const rings = [];
    for (const ring of poly) {
      const p = ring.slice(0, -1).map(([u, v]) => [G.x0 + u * cell, G.y1 - v * cell]);
      if (p.length < 4 || area(p) < minArea) continue;
      rings.push(smoothLine(p, true, 75, 30).map(([x, y]) => toLL.forward([x, y]).map(v => +v.toFixed(5))));
    }
    if (rings.length) out.push(...rings);
  }
  return [{ name: 'Mare Adriatico', kind: 'sea', rings: out }];
}
