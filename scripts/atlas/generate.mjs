// The atlas, drawn from the ground: node generate.mjs [config] [outDir]
// Writes contours-overview.svg, contours-detail.svg and paths.json. places.json is authored, never written here.
import fs from 'node:fs';
import path from 'node:path';
import { loadGround } from './lib/dem.mjs';
import { carve } from './lib/carve.mjs';
import { blur } from './lib/grid.mjs';
import { contourLayers } from './lib/contours.mjs';
import { walkingGround, network, utmOf } from './lib/paths.mjs';
import { selfCheck } from './lib/bezier.mjs';
import { reliefLayer } from './lib/relief.mjs';
import { seaLayer } from './lib/sea.mjs';

const [cfgPath = 'atlas.config.json', outDir = 'out'] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8')), t0 = Date.now();
const lap = what => console.log(`${((Date.now() - t0) / 1000).toFixed(1).padStart(6)} s  ${what}`);
selfCheck();
fs.mkdirSync(outDir, { recursive: true });

const G = await loadGround(cfg.region, cfg.resolution, 'cache', m => lap(m));
// written places with a shape are carved into the ground first, so their walls are contours like any other
const ends = {};
for (const wp of cfg.written) { const c = carve(G, wp); ends[wp.name] = c.mouth; lap(`carved ${wp.name}: floor ${c.floorAt.toFixed(0)} m`); }

const C = cfg.contours, z = blur(G.z, G.w, G.h, C.groundSigma / G.res); lap('ground smoothed');
const layers = contourLayers(G, z, C);
fs.writeFileSync(path.join(outDir, 'contours-overview.svg'), layers.overview);
fs.writeFileSync(path.join(outDir, 'contours-detail.svg'), layers.detail);
lap(`contours: ${layers.stats.lines} lines (${layers.stats.heavy} heavy), ${layers.stats.curves} Béziers`);

// relief: the carved ground shaded, shadow only, under the contours
const R = await reliefLayer(G); fs.writeFileSync(path.join(outDir, 'relief.webp'), R.webp); lap(`relief: ${R.w}×${R.h} cells of 120 m`);
// the same ground lit, for a dark sheet (the dusk): ivory on the slopes that face the light
const RL = await reliefLayer(G, { tone: 'light', ink: [251, 244, 237], strength: 0.32 }); fs.writeFileSync(path.join(outDir, 'relief-light.webp'), RL.webp); lap('relief, lit, for a dark ground');

// the sea, traced from the ground's 0 m cells
const SEA = seaLayer(G); fs.writeFileSync(path.join(outDir, 'sea.json'), JSON.stringify(SEA)); lap(`sea: ${SEA[0].rings.length} rings`);

// paths: each link is legs (from -> via... -> to); legs ending at the same place share one search
const A = walkingGround(G), at = name => ends[name] || utmOf(cfg.points[name]);
const legs = cfg.links.flatMap(l => { const s = [l.from, ...(l.via || []), l.to]; return s.slice(0, -1).map((a, i) => [a, s[i + 1]]); });
const byDest = {}; for (const [a, b] of legs) (byDest[b] ||= {})[a] = at(a);
const paths = [];
for (const [dest, origins] of Object.entries(byDest)) {
  const got = network(A, at(dest), origins);
  for (const [from, r] of Object.entries(got)) { paths.push({ from, to: dest, hours: r.hours, joined: r.joined, points: r.points }); lap(`path ${from} -> ${dest}: ${r.hours} h${r.joined ? ', joins an earlier trail' : ''}`); }
}
fs.writeFileSync(path.join(outDir, 'paths.json'), JSON.stringify(paths));
for (const f of ['contours-overview.svg', 'contours-detail.svg', 'relief.webp', 'relief-light.webp', 'sea.json', 'paths.json']) console.log(`${f.padEnd(24)} ${fs.statSync(path.join(outDir, f)).size.toLocaleString()} bytes`);
