// Relief: the ground shaded by a light from the north-west, kept as shadow only (ink with alpha), so lit
// slopes stay paper. One image the size of the map's extent, laid under the contours.
import sharp from 'sharp';
import { blur } from './grid.mjs';

// tone 'shadow' (a light ground): ink where slopes turn from the light. tone 'light' (a dark ground): the ink is
// pale and laid where slopes face the light, as if the sheet were lit from the north-west.
export async function reliefLayer(G, { cell = 120, azimuth = 315, altitude = 40, exaggerate = 1.6, strength = 0.5, ink = [74, 58, 44], tone = 'shadow' } = {}) {
  const f = Math.round(cell / G.res), w = Math.floor(G.w / f), h = Math.floor(G.h / f), z = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {     // average down to the relief's cell
    let s = 0; for (let j = 0; j < f; j++) for (let i = 0; i < f; i++) s += G.z[(y * f + j) * G.w + x * f + i];
    z[y * w + x] = s / (f * f);
  }
  const zs = blur(z, w, h, 0.8);
  const az = (360 - azimuth + 90) * Math.PI / 180, zen = (90 - altitude) * Math.PI / 180;
  const px = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const at = (i, j) => zs[Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i))];
    // Horn's slope and aspect
    const a = at(x - 1, y - 1), b = at(x, y - 1), c = at(x + 1, y - 1), d = at(x - 1, y), e2 = at(x + 1, y), g = at(x - 1, y + 1), hh = at(x, y + 1), i2 = at(x + 1, y + 1);
    const dzdx = ((c + 2 * e2 + i2) - (a + 2 * d + g)) / (8 * cell) * exaggerate, dzdy = ((g + 2 * hh + i2) - (a + 2 * b + c)) / (8 * cell) * exaggerate;
    const slope = Math.atan(Math.hypot(dzdx, dzdy)), aspect = Math.atan2(dzdy, -dzdx);
    const lit = Math.cos(zen) * Math.cos(slope) + Math.sin(zen) * Math.sin(slope) * Math.cos(az - aspect);   // 1 lit, 0 dark
    const shade = tone === 'light' ? Math.max(0, Math.min(1, (lit - 0.6) / 0.4)) ** 1.1                       // lit slopes only
                                   : Math.max(0, Math.min(1, (0.78 - lit) / 0.78)) ** 0.85;                   // shadow only
    const k = (y * w + x) * 4; px[k] = ink[0]; px[k + 1] = ink[1]; px[k + 2] = ink[2]; px[k + 3] = Math.round(255 * strength * shade);
  }
  const webp = await sharp(Buffer.from(px.buffer), { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 78, alphaQuality: 70, effort: 6 }).toBuffer();
  return { webp, w, h };
}
