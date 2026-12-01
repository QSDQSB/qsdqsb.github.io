/**
 * The Bestiary's map arithmetic, shared by the door's window and fables (map-window.js) and the map page
 * (atlas.js): the projection the atlas was drawn in, and the smooth line a path is drawn as.
 */

// WGS84 -> UTM (transverse Mercator), the projection the map was drawn in.
export function utm(lat, lon, zone) {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2);
  const φ = lat * Math.PI / 180, λ = lon * Math.PI / 180, λ0 = ((zone - 1) * 6 - 180 + 3) * Math.PI / 180;
  const N = a / Math.sqrt(1 - e2 * Math.sin(φ) ** 2), T = Math.tan(φ) ** 2, C = ep2 * Math.cos(φ) ** 2, A = Math.cos(φ) * (λ - λ0);
  const M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * φ - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * φ)
          + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * φ) - (35 * e2 ** 3 / 3072) * Math.sin(6 * φ));
  const x = k0 * N * (A + (1 - T + C) * A ** 3 / 6 + (5 - 18 * T + T * T + 72 * C - 58 * ep2) * A ** 5 / 120) + 500000;
  const y = k0 * (M + N * Math.tan(φ) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * A ** 4 / 24 + (61 - 58 * T + T * T + 600 * C - 330 * ep2) * A ** 6 / 720));
  return [x, y];
}

// A path through its points as a smooth line (Catmull-Rom), as the atlas draws it.
export function catmull(pts, per = 6) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
    for (let s = 0; s < per; s++) {
      const t = s / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// A contour file's lines as written: each path's data, and whether it is a 1000 m line (class "k").
export const pathsOf = (text) => [...text.matchAll(/<path( class="k")? d="([^"]+)"/g)].map((m) => ({ d: m[2], k: !!m[1] }));

// The atlas's overview lines and paths, and where the map sits on the earth (the overview's own attributes):
// its size in map units, the metres a unit is, and the projection from latitude and longitude onto it.
export async function loadAtlas(dir) {
  const [overview, paths] = await Promise.all([fetch(dir + 'contours-overview.svg').then((r) => r.text()), fetch(dir + 'paths.json').then((r) => r.json())]);
  const attr = (k) => overview.match(new RegExp(k + '="([^"]+)"'))[1];
  const [, , W, H] = attr('viewBox').split(' ').map(Number);
  const x0 = +attr('data-x0'), y1 = +attr('data-y1'), unit = +attr('data-unit');
  const project = (lat, lon) => { const [x, y] = utm(lat, lon, 32); return [(x - x0) / unit, (y1 - y) / unit]; };
  return { overview, paths, W, H, unit, project, pathsOf };
}
