// A written valley carved into the ground before it is contoured: a floor, walls, a sealed west end and a
// scree mouth to the east, its edges warped and the real ridges' grain kept on the new walls.
import { blur, noiseField, toUTM } from './grid.mjs';

export function carve(G, { lat, lon, length = 2700, floor = 1800, wall = 800, seed = 5 }) {
  const { res, w: W, h: H, x0, y1 } = G;
  const [cx, cy] = toUTM.forward([lon, lat]);
  const c0 = Math.floor((cx - x0) / res), r0 = Math.floor((y1 - cy) / res);
  const hw = Math.round(4500 / res), hh = Math.round(2700 / res), ww = 2 * hw + 1, wh = 2 * hh + 1;
  if (c0 - hw < 0 || r0 - hh < 0 || c0 + hw >= W || r0 + hh >= H) throw new Error('carve: too near the edge of the map');
  const win = new Float32Array(ww * wh);
  for (let j = 0; j < wh; j++) for (let i = 0; i < ww; i++) win[j * ww + i] = G.z[(r0 - hh + j) * W + (c0 - hw + i)];
  const m = s => s / res;                                   // metres -> cells
  const n1 = noiseField(ww, wh, m(540), 120, seed), n2 = noiseField(ww, wh, m(450), 90, seed + 1);
  const n3 = noiseField(ww, wh, m(720), 50, seed + 2), n4 = noiseField(ww, wh, m(270), 6, seed + 3), n5 = noiseField(ww, wh, m(630), 80, seed + 4);
  const smooth = blur(win, ww, wh, m(225)), L2 = length / 2;
  let lowest = Infinity;
  for (let j = 0; j < wh; j++) for (let i = 0; i < ww; i++) {
    const k = j * ww + i, X = (i - hw) * res, Y = -(j - hh) * res;
    const dx = X + n1[k], dy = Y + n2[k] + 140 * Math.sin(X / 700);   // the edges warped, the axis bent
    const along = Math.max(-L2, Math.min(L2, dx)), half = 150 + n3[k], dSide = Math.abs(dy);
    const dEnd = dx < -L2 ? -L2 - dx : 0, dMouth = dx > L2 ? dx - L2 : 0;
    const fl = floor + 25 * (along / L2) + n4[k];                     // the stream runs west
    const d = Math.hypot(Math.max(dSide - half, 0), dEnd), rim = 320 + n5[k];
    const prof = q => Math.pow(Math.max(0, Math.min(1, q)), 0.6);
    let wl = fl + wall * prof(d / rim);
    if (dx > L2) wl = Math.min(wl, fl + 400 * Math.max(0, Math.min(1, dMouth / 900)) + wall * prof((dSide - half) / rim));
    const grain = win[k] - smooth[k]; wl += Math.max(0, Math.min(1, d / rim)) * grain * 1.2;
    const target = Math.max(wl, d < 900 ? floor + wall - 50 + grain : -1e9);
    const reach = Math.hypot(Math.max(Math.abs(dx) - L2, 0), dSide), blend = Math.max(0, Math.min(1, 1 - (reach - 600) / 900)) ** 2;
    const v = (1 - blend) * win[k] + blend * (d < rim + 150 ? wl : Math.max(win[k], target));
    G.z[(r0 - hh + j) * W + (c0 - hw + i)] = v; if (blend > 0.9) lowest = Math.min(lowest, v);
  }
  return { cx, cy, mouth: [cx + L2 + 200, cy], floorAt: lowest };
}
