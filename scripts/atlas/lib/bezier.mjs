// Fit cubic Béziers to a dense line within an error (Schneider, "An Algorithm for Automatically Fitting
// Digitized Curves", Graphics Gems, 1990): fit one curve, and split at the worst point until each piece fits.
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, s) => [a[0] * s, a[1] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = a => Math.hypot(a[0], a[1]);
const unit = a => { const n = len(a); return n > 1e-9 ? [a[0] / n, a[1] / n] : a; };
const bez = (c, t) => { const mt = 1 - t; return [0, 1].map(k => mt ** 3 * c[0][k] + 3 * mt * mt * t * c[1][k] + 3 * mt * t * t * c[2][k] + t ** 3 * c[3][k]); };
const d1 = (c, t) => { const mt = 1 - t; return [0, 1].map(k => 3 * mt * mt * (c[1][k] - c[0][k]) + 6 * mt * t * (c[2][k] - c[1][k]) + 3 * t * t * (c[3][k] - c[2][k])); };
const d2 = (c, t) => [0, 1].map(k => 6 * (1 - t) * (c[2][k] - 2 * c[1][k] + c[0][k]) + 6 * t * (c[3][k] - 2 * c[2][k] + c[1][k]));

function chord(p) {
  const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + len(sub(p[i], p[i - 1])));
  const L = d[d.length - 1]; return L > 0 ? d.map(v => v / L) : d;
}
function generate(p, u, t1, t2) {
  let c00 = 0, c01 = 0, c11 = 0, x0 = 0, x1 = 0; const a = p[0], b = p[p.length - 1];
  for (let i = 0; i < p.length; i++) {
    const t = u[i], mt = 1 - t, A1 = mul(t1, 3 * mt * mt * t), A2 = mul(t2, 3 * mt * t * t);
    c00 += dot(A1, A1); c01 += dot(A1, A2); c11 += dot(A2, A2);
    const base = add(mul(a, mt ** 3 + 3 * mt * mt * t), mul(b, 3 * mt * t * t + t ** 3)), tmp = sub(p[i], base);
    x0 += dot(A1, tmp); x1 += dot(A2, tmp);
  }
  const det = c00 * c11 - c01 * c01, seg = len(sub(b, a));
  let a1 = 0, a2 = 0; if (Math.abs(det) > 1e-12) { a1 = (x0 * c11 - c01 * x1) / det; a2 = (c00 * x1 - c01 * x0) / det; }
  if (a1 < 1e-6 * seg || a2 < 1e-6 * seg) a1 = a2 = seg / 3;            // Wu/Barsky heuristic
  return [a, add(a, mul(t1, a1)), add(b, mul(t2, a2)), b];
}
function reparam(c, p, u) {
  return u.map((t, i) => {
    const d = sub(bez(c, t), p[i]), q1 = d1(c, t), q2 = d2(c, t), den = dot(q1, q1) + dot(d, q2);
    return Math.max(0, Math.min(1, Math.abs(den) > 1e-12 ? t - dot(d, q1) / den : t));
  });
}
function worst(c, p, u) {
  let e = -1, at = 0; const [a, b, cc, d] = c;
  for (let i = 0; i < p.length; i++) {
    const t = u[i], m = 1 - t, k0 = m * m * m, k1 = 3 * m * m * t, k2 = 3 * m * t * t, k3 = t * t * t;
    const dx = k0 * a[0] + k1 * b[0] + k2 * cc[0] + k3 * d[0] - p[i][0], dy = k0 * a[1] + k1 * b[1] + k2 * cc[1] + k3 * d[1] - p[i][1], v = dx * dx + dy * dy;
    if (v > e) { e = v; at = i; }
  }
  return [e, at];
}
function fit(p, t1, t2, err, out) {
  if (p.length === 2) { const d = len(sub(p[1], p[0])) / 3; out.push([p[0], add(p[0], mul(t1, d)), add(p[1], mul(t2, d)), p[1]]); return; }
  let u = chord(p), c = generate(p, u, t1, t2);
  for (let k = 0; k < 5; k++) {
    if (worst(c, p, u)[0] <= err * err) { out.push(c); return; }
    u = reparam(c, p, u); c = generate(p, u, t1, t2);
  }
  let [e, i] = worst(c, p, u); if (e <= err * err) { out.push(c); return; }
  i = Math.max(1, Math.min(p.length - 2, i));
  const tc = unit(sub(p[i - 1], p[i + 1]));                              // shared tangent: the pieces meet smoothly
  fit(p.slice(0, i + 1), t1, tc, err, out); fit(p.slice(i), mul(tc, -1), t2, err, out);
}

// Resample evenly along the line, then a Gaussian along its length: the grid's staircase goes.
export function smoothLine(p, closed, sigma, step) {
  const q0 = closed ? [...p, p[0]] : p, d = [0];
  for (let i = 1; i < q0.length; i++) d.push(d[i - 1] + len(sub(q0[i], q0[i - 1])));
  const L = d[d.length - 1], n = Math.max(Math.floor(L / step), 4), q = [];
  for (let k = 0, j = 0; k <= n; k++) {
    const s = L * k / n; while (j < d.length - 2 && d[j + 1] < s) j++;
    const f = d[j + 1] > d[j] ? (s - d[j]) / (d[j + 1] - d[j]) : 0; q.push(add(q0[j], mul(sub(q0[j + 1], q0[j]), f)));
  }
  if (closed) q.pop();
  const r = Math.max(Math.floor(3 * sigma / step), 1), wts = [];
  let ws = 0; for (let i = -r; i <= r; i++) { const v = Math.exp(-0.5 * (i * step / sigma) ** 2); wts.push(v); ws += v; }
  if (q.length <= 2 * r + 1) return q;
  const at = i => closed ? q[(i + q.length) % q.length] : q[Math.max(0, Math.min(q.length - 1, i))];
  const out = q.map((_, i) => { let x = 0, y = 0; for (let k = -r; k <= r; k++) { const v = at(i + k), wt = wts[k + r]; x += v[0] * wt; y += v[1] * wt; } return [x / ws, y / ws]; });
  if (!closed) { out[0] = q[0]; out[out.length - 1] = q[q.length - 1]; }
  return out;
}

// Béziers for one line. A closed line starts at its sharpest corner, so the seam hides.
export function fitLine(p, closed, err) {
  let t1, t2;
  if (closed) {
    let s = 0, best = Infinity;
    for (let i = 0; i < p.length; i++) { const a = dot(unit(sub(p[(i + 1) % p.length], p[i])), unit(sub(p[i], p[(i - 1 + p.length) % p.length]))); if (a < best) { best = a; s = i; } }
    p = [...p.slice(s), ...p.slice(0, s), p[s]];
    t1 = unit(sub(p[1], p[0])); t2 = unit(sub(p[p.length - 2], p[p.length - 1]));
  } else { t1 = unit(sub(p[Math.min(2, p.length - 1)], p[0])); t2 = unit(sub(p[Math.max(p.length - 3, 0)], p[p.length - 1])); }
  const out = [], RUN = 64;
  if (p.length <= RUN * 1.5) { fit(p, t1, t2, err, out); return out; }
  let a = 0, ta = t1;
  while (a < p.length - 1) {
    let b = Math.min(a + RUN, p.length - 1); if (p.length - 1 - b < RUN / 2) b = p.length - 1;
    const tb = b === p.length - 1 ? t2 : unit(sub(p[b - 1], p[b + 1]));
    fit(p.slice(a, b + 1), ta, tb, err, out); ta = mul(tb, -1); a = b;
  }
  return out;
}

// Self-check: a circle of 200 points comes back as a handful of curves within the error.
export function selfCheck() {
  const circ = Array.from({ length: 200 }, (_, i) => [Math.cos(2 * Math.PI * i / 200) * 1000, Math.sin(2 * Math.PI * i / 200) * 1000]);
  const segs = fitLine(circ, true, 2);
  let w = 0; for (const c of segs) for (let t = 0; t <= 1; t += 0.02) w = Math.max(w, Math.abs(len(bez(c, t)) - 1000));
  if (segs.length > 8 || w > 3) throw new Error(`bezier self-check: ${segs.length} curves, worst ${w}`);
  return { curves: segs.length, worst: w };
}
