// Contour lines from the ground, as fitted Bézier curves, written as two georeferenced SVGs: the heavy lines
// (the overview) and the rest (the detail, loaded on zoom).
import { contours as d3contours } from 'd3-contour';
import { smoothLine, fitLine } from './bezier.mjs';

// d3-contour returns the region at or above a level; its rings are the level's lines, except where a ring runs
// along the border of the grid to close the region. Those stretches are cut out, leaving open lines.
function linesOf(multi, w, h) {
  const edge = ([u, v]) => u <= 0 || v <= 0 || u >= w || v >= h, out = [];
  for (const poly of multi.coordinates) for (const ring0 of poly) {
    const ring = ring0.slice(0, -1), n = ring.length;                 // d3 repeats the first point at the end
    if (n < 3) continue;
    const cut = []; for (let i = 0; i < n; i++) if (edge(ring[i]) && edge(ring[(i + 1) % n])) cut.push(i);
    if (!cut.length) { out.push({ pts: ring, closed: true }); continue; }
    for (let k = 0; k < cut.length; k++) {                           // between two cuts: one open line
      const a = (cut[k] + 1) % n, b = cut[(k + 1) % cut.length], run = [];
      for (let i = a; ; i = (i + 1) % n) { run.push(ring[i]); if (i === b) break; }
      if (run.length >= 2) out.push({ pts: run, closed: false });
    }
  }
  return out;
}

export function contourLayers(G, z, { interval = 100, index = 500, lineSigma = 90, fitError = 15, minLength = 400, unit = 10 }) {
  const { w, h, res, x0, y1 } = G;
  let lo = Infinity, hi = -Infinity; for (const v of z) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const gen = d3contours().size([w, h]).smooth(true), rows = []; let curves = 0;
  for (let level = Math.max(interval, Math.ceil(lo / interval) * interval); level <= hi; level += interval) {   // no 0 m line: the coast is the sea layer's
    for (const { pts, closed } of linesOf(gen.contour(z, level), w, h)) {
      // grid units -> UTM metres (cell i spans [i, i+1]; its centre, where its height sits, is i + 0.5)
      const p = pts.map(([u, v]) => [x0 + u * res, y1 - v * res]);
      let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (L < minLength) continue;                                   // specks
      const segs = fitLine(smoothLine(p, closed, lineSigma, 15), closed, fitError); curves += segs.length;
      const cv = q => [Math.round((q[0] - x0) / unit), Math.round((y1 - q[1]) / unit)];
      let cur = cv(segs[0][0]); const d = [`M${cur[0]} ${cur[1]}`];
      for (const c of segs) {
        const [p1, p2, p3] = [cv(c[1]), cv(c[2]), cv(c[3])];
        d.push(`c${p1[0] - cur[0]} ${p1[1] - cur[1]} ${p2[0] - cur[0]} ${p2[1] - cur[1]} ${p3[0] - cur[0]} ${p3[1] - cur[1]}`); cur = p3;
      }
      if (closed) d.push('z');
      rows.push({ level, d: d.join('') });
    }
  }
  rows.sort((a, b) => a.level - b.level || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));   // a fixed order: a redraw diffs only where the ground changed
  const vw = Math.round(w * res / unit), vh = Math.round(h * res / unit);
  const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" data-crs="EPSG:32632" data-x0="${x0}" data-y1="${y1}" data-unit="${unit}">\n`;
  // the 1000 m lines carry class="k": far out, only they are shown
  const svg = pick => head + rows.filter(pick).map(r => `<path${r.level % 1000 === 0 ? ' class="k"' : ''} d="${r.d}"/>`).join('\n') + '\n</svg>\n';
  return {
    overview: svg(r => r.level % index === 0), detail: svg(r => r.level % index !== 0),
    stats: { lines: rows.length, curves, heavy: rows.filter(r => r.level % index === 0).length },
  };
}
