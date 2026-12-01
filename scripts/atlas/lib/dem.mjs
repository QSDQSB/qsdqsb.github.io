// The ground: Copernicus GLO-30 read straight from its public bucket (only the windows needed), reprojected
// onto a UTM 32N grid and cached locally. Nothing of it is ever committed.
import fs from 'node:fs';
import path from 'node:path';
import { fromUrl } from 'geotiff';
import proj4 from 'proj4';
import { UTM32 } from './grid.mjs';

const tileUrl = (lat, lon) => {
  const n = `Copernicus_DSM_COG_10_N${String(lat).padStart(2, '0')}_00_E${String(lon).padStart(3, '0')}_00_DEM`;
  return `https://copernicus-dem-30m.s3.amazonaws.com/${n}/${n}.tif`;
};

// The UTM grid that holds the region's lat/lon box: its edges projected, the extent snapped to the cell.
export function gridFor({ west, south, east, north }, res) {
  const f = proj4('EPSG:4326', UTM32), xs = [], ys = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64;
    for (const [lo, la] of [[west + (east - west) * t, south], [west + (east - west) * t, north], [west, south + (north - south) * t], [east, south + (north - south) * t]]) {
      const [x, y] = f.forward([lo, la]); xs.push(x); ys.push(y);
    }
  }
  const x0 = Math.floor(Math.min(...xs) / res) * res, y1 = Math.ceil(Math.max(...ys) / res) * res;
  const x1 = Math.ceil(Math.max(...xs) / res) * res, y0 = Math.floor(Math.min(...ys) / res) * res;
  return { x0, y1, res, w: Math.round((x1 - x0) / res), h: Math.round((y1 - y0) / res) };
}

// Read the lat/lon rasters covering the grid, then sample each grid cell (bilinear). Cached as raw float32.
export async function loadGround(region, res, cacheDir, log = console.log) {
  const g = gridFor(region, res);
  const key = `glo30v2-${g.x0}-${g.y1}-${g.w}x${g.h}-${res}`, bin = path.join(cacheDir, key + '.f32');
  if (fs.existsSync(bin)) { log(`ground: cached ${key}`); return { ...g, z: new Float32Array(fs.readFileSync(bin).buffer.slice(0)) }; }
  fs.mkdirSync(cacheDir, { recursive: true });
  // lon/lat of every cell, computed on a coarse lattice and interpolated (the projection is smooth at this scale)
  const inv = proj4(UTM32, 'EPSG:4326'), STEP = 16;
  const lw = Math.ceil(g.w / STEP) + 1, lh = Math.ceil(g.h / STEP) + 1, LL = new Float64Array(lw * lh * 2);
  for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) {
    const [lo, la] = inv.forward([g.x0 + (i * STEP + 0.5) * res, g.y1 - (j * STEP + 0.5) * res]);
    LL[(j * lw + i) * 2] = lo; LL[(j * lw + i) * 2 + 1] = la;
  }
  let lonMin = Infinity, lonMax = -Infinity, latMin = Infinity, latMax = -Infinity;
  for (let k = 0; k < LL.length; k += 2) { lonMin = Math.min(lonMin, LL[k]); lonMax = Math.max(lonMax, LL[k]); latMin = Math.min(latMin, LL[k + 1]); latMax = Math.max(latMax, LL[k + 1]); }
  // the source: one mosaic in lat/lon at the tiles' own spacing (1 arc-second below 50°N)
  const D = 1 / 3600, mw = Math.ceil((lonMax - lonMin) / D) + 4, mh = Math.ceil((latMax - latMin) / D) + 4;
  let phase = null, mLon0, mLat1; const M = new Float32Array(mw * mh).fill(NaN);
  for (let lat = Math.floor(latMin); lat <= Math.floor(latMax); lat++) for (let lon = Math.floor(lonMin); lon <= Math.floor(lonMax); lon++) {
    const tiff = await fromUrl(tileUrl(lat, lon)), img = await tiff.getImage();
    const [ox, oy] = img.getOrigin(), [rx, ry] = img.getResolution(), W = img.getWidth(), H = img.getHeight();
    const half = img.geoKeys.GTRasterTypeGeoKey === 2 ? 0 : 0.5;          // 2 = PixelIsPoint: the origin is a pixel centre
    if (phase === null) { phase = half; mLon0 = (Math.floor(lonMin / D) - 2 + phase) * D; mLat1 = (Math.ceil(latMax / D) + 2 - phase) * D; }
    const c0 = Math.max(0, Math.floor((mLon0 - ox) / rx) - 1), c1 = Math.min(W, Math.ceil((mLon0 + mw * D - ox) / rx) + 1);
    const r0 = Math.max(0, Math.floor((mLat1 - oy) / ry) - 1), r1 = Math.min(H, Math.ceil((mLat1 - mh * D - oy) / ry) + 1);
    if (c1 <= c0 || r1 <= r0) continue;
    const [band] = await img.readRasters({ window: [c0, r0, c1, r1] });
    for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) {
      const lo = ox + (c + half) * rx, la = oy + (r + half) * ry;   // the pixel's centre
      const mc = Math.round((lo - mLon0) / D), mr = Math.round((mLat1 - la) / D);
      if (mc >= 0 && mc < mw && mr >= 0 && mr < mh) M[mr * mw + mc] = band[(r - r0) * (c1 - c0) + (c - c0)];
    }
    log(`ground: tile N${lat} E${lon} window ${c1 - c0}×${r1 - r0}`);
  }
  const z = new Float32Array(g.w * g.h);
  for (let y = 0; y < g.h; y++) {
    const j = Math.min(Math.floor(y / STEP), lh - 2), fy = y / STEP - j;
    for (let x = 0; x < g.w; x++) {
      const i = Math.min(Math.floor(x / STEP), lw - 2), fx = x / STEP - i;
      const a = (j * lw + i) * 2, b = a + 2, c = a + lw * 2, d = c + 2;
      const lo = (LL[a] * (1 - fx) + LL[b] * fx) * (1 - fy) + (LL[c] * (1 - fx) + LL[d] * fx) * fy;
      const la = (LL[a + 1] * (1 - fx) + LL[b + 1] * fx) * (1 - fy) + (LL[c + 1] * (1 - fx) + LL[d + 1] * fx) * fy;
      const u = (lo - mLon0) / D, v = (mLat1 - la) / D, u0 = Math.floor(u), v0 = Math.floor(v), du = u - u0, dv = v - v0;
      const p = v0 * mw + u0;
      z[y * g.w + x] = (M[p] * (1 - du) + M[p + 1] * du) * (1 - dv) + (M[p + mw] * (1 - du) + M[p + mw + 1] * du) * dv;
    }
  }
  let holes = 0; for (const v of z) if (!Number.isFinite(v)) holes++;
  if (holes) throw new Error(`ground: ${holes} cells without data`);
  fs.writeFileSync(bin, Buffer.from(z.buffer));
  log(`ground: ${g.w}×${g.h} cells at ${res} m, cached ${key}`);
  return { ...g, z };
}
