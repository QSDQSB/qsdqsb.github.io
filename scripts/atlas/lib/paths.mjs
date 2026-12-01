// Paths that look walked: least walking time by Tobler's hiking function over the ground (90 m cells), one
// search per destination, so every path to it ends on one tree and shared ground is one trail.
import proj4 from 'proj4';
import { blur, UTM32, toUTM } from './grid.mjs';

const toLL = proj4(UTM32, 'EPSG:4326');
const OFFS = []; for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
  const g = (a, b) => b ? g(b, a % b) : a;
  if ((dr || dc) && g(Math.abs(dr), Math.abs(dc)) === 1) OFFS.push([dr, dc, Math.hypot(dr, dc)]);
}

class Heap {   // a binary min-heap of (key, node)
  constructor() { this.k = []; this.v = []; }
  push(k, v) { const K = this.k, V = this.v; let i = K.length; K.push(k); V.push(v); while (i) { const p = (i - 1) >> 1; if (K[p] <= k) break; K[i] = K[p]; V[i] = V[p]; i = p; } K[i] = k; V[i] = v; }
  pop() { const K = this.k, V = this.v, top = V[0], tk = K[0], lk = K.pop(), lv = V.pop(); if (K.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= K.length) break; if (c + 1 < K.length && K[c + 1] < K[c]) c++; if (K[c] >= lk) break; K[i] = K[c]; V[i] = V[c]; i = c; } K[i] = lk; V[i] = lv; } return [tk, top]; }
  get size() { return this.k.length; }
}
function simplify(p, tol) {    // Douglas–Peucker
  if (p.length < 3) return p; const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let m = -1, md = tol; const [ax, ay] = p[a], [bx, by] = p[b], L = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((bx - ax) * (ay - p[i][1]) - (ax - p[i][0]) * (by - ay)) / L; if (d > md) { md = d; m = i; } }
    if (m > 0) { keep[m] = 1; st.push([a, m], [m, b]); } }
  return p.filter((_, i) => keep[i]);
}

// The ground at 90 m (3×3 averages of the 30 m cells), lightly smoothed, as Python's trial had it.
export function walkingGround(G) {
  const f = Math.round(90 / G.res), w = Math.floor(G.w / f), h = Math.floor(G.h / f), z = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let j = 0; j < f; j++) for (let i = 0; i < f; i++) s += G.z[(y * f + j) * G.w + x * f + i]; z[y * w + x] = s / (f * f); }
  return { w, h, res: G.res * f, x0: G.x0, y1: G.y1, z: blur(z, w, h, 0.7) };
}

// origins: {name: [x, y] UTM}; dest: [x, y]. Returns {name: {points: [[lat, lon]...], hours, joined}}.
export function network(A, dest, origins, { maxGrade = 0.36, margin = 90 } = {}) {
  const rc = ([x, y]) => [Math.floor((A.y1 - y) / A.res), Math.floor((x - A.x0) / A.res)];
  const ends = [rc(dest), ...Object.values(origins).map(rc)];
  const R0 = Math.max(0, Math.min(...ends.map(e => e[0])) - margin), R1 = Math.min(A.h - 1, Math.max(...ends.map(e => e[0])) + margin);
  const C0 = Math.max(0, Math.min(...ends.map(e => e[1])) - margin), C1 = Math.min(A.w - 1, Math.max(...ends.map(e => e[1])) + margin);
  const W = C1 - C0 + 1, H = R1 - R0 + 1, N = W * H, z = new Float32Array(N);
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) z[r * W + c] = A.z[(R0 + r) * A.w + C0 + c];
  const dist = new Float64Array(N).fill(Infinity), pred = new Int32Array(N).fill(-1), seen = new Uint8Array(N);
  const [dr0, dc0] = rc(dest), src = (dr0 - R0) * W + (dc0 - C0); dist[src] = 0; const heap = new Heap(); heap.push(0, src);
  while (heap.size) {                       // from the destination outward: the time to walk TO it
    const [d, u] = heap.pop(); if (seen[u]) continue; seen[u] = 1;
    const ur = (u / W) | 0, uc = u % W;
    for (const [dr, dc, k] of OFFS) {
      const vr = ur + dr, vc = uc + dc; if (vr < 0 || vc < 0 || vr >= H || vc >= W) continue;
      const v = vr * W + vc; if (seen[v]) continue;
      const len = A.res * k, g = (z[u] - z[v]) / len;                  // walking v -> u
      const t = len / (6 * Math.exp(-3.5 * Math.abs(g + 0.05))) * (Math.abs(g) > maxGrade ? 25 : 1) * (1 + Math.max(z[u] - 2800, 0) / 300);
      if (d + t < dist[v]) { dist[v] = d + t; pred[v] = u; heap.push(d + t, v); }
    }
  }
  const xy = i => [A.x0 + (C0 + i % W + 0.5) * A.res, A.y1 - (R0 + ((i / W) | 0) + 0.5) * A.res];
  const near = new Uint8Array(N), used = [], out = {};
  const names = Object.keys(origins).map(n => { const [r, c] = rc(origins[n]); return [n, (r - R0) * W + (c - C0)]; }).sort((a, b) => dist[b[1]] - dist[a[1]]);   // longest first
  for (const [name, start] of names) {
    const p = [start]; while (pred[p[p.length - 1]] >= 0 && !near[p[p.length - 1]]) p.push(pred[p[p.length - 1]]);
    const joined = pred[p[p.length - 1]] >= 0;
    if (joined) {                            // tie into the nearest point of the earlier trail
      const e = p[p.length - 1], er = (e / W) | 0, ec = e % W; let best = used[0], bd = Infinity;
      for (const q of used) { const d = ((q / W | 0) - er) ** 2 + (q % W - ec) ** 2; if (d < bd) { bd = d; best = q; } } p.push(best);
    }
    used.push(...p);
    for (const q of p) { const qr = (q / W) | 0, qc = q % W; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (Math.abs(a) + Math.abs(b) <= 2) { const rr = qr + a, cc = qc + b; if (rr >= 0 && cc >= 0 && rr < H && cc < W) near[rr * W + cc] = 1; } }
    const pts = simplify(p.map(xy), 60).map(([x, y]) => { const [lon, lat] = toLL.forward([x, y]); return [+lat.toFixed(5), +lon.toFixed(5)]; });
    out[name] = { points: pts, hours: +(dist[start] / 1000).toFixed(2), joined };
  }
  return out;
}
export const utmOf = ({ lat, lon }) => toUTM.forward([lon, lat]);
