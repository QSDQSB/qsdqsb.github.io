/**
 * A Bestiary page's window on the Dolomites (_includes/map-window.html, _sass/pages/bestiary/_fable.scss "The map
 * window"): one layer behind the page, the whole region on the door (laid on the page, scrolling with it),
 * the ground round its place on a fable (fixed, drifting gently). At rest it is a still picture: drawn once into a canvas at the screen's own pixels and kept,
 * so scrolling costs nothing. It moves only between pages: arriving from another Bestiary page by a view
 * transition, the window starts where that page's window was on the screen and travels to its own over a
 * scene (1.1 s), zooming about the one point the two windows share. The travel is pictures moved, not
 * lines redrawn: a few stills along the way, from the last page's window to this one's, drawn before it
 * starts, each scaled toward the place by a transform and crossfaded into the next.
 *
 * The layer files (assets/bestiary/atlas/) are the atlas's: the contours in UTM 32N (viewBox in units of
 * data-unit metres from data-x0, data-y1), the relief over the same extent, the paths and the places in
 * lat/lon, projected here. The 100 m lines (2.5 MB) are fetched only where the window comes close enough
 * to need them, and develop once it has landed.
 */
const el = document.querySelector('[data-map-window]');
const KEY = 'bestiary-map-window';
const SCENE = 1100; // the motion scale's Scene step (DESIGN-LANGUAGE, Motion)
// The layer is at half strength (_sass/pages/bestiary/_fable.scss, .map-window) and the names are drawn at its whole, to
// read at a glance. Everything else is drawn so it looks as the map did at a quarter: on a fable, its lines
// and paths at half; on the door, its relief and the lines over it at 0.78, the strength that matched the
// quarter's look by measure (the relief and the lines on it do not darken in proportion).
import { catmull, loadAtlas } from './geo.js';

const LINES = { door: 0.78, fable: 0.5 }, RELIEF = 0.78;
// Under a fable the ground is barely there (the owner, 2026-12-03): its lines and the other places' names at
// a fifth of the strength above, a tenth of the map in all; the story's own ink, its paths, its place's ring
// and its name, at the strength it always had, so the way walked stays when the travel lands.
const GROUND = { door: 1, fable: 0.2 };

// The contour files' lines, each with its extent, so a picture strokes only the lines in its window. The
// files write a line as M x y and relative cubics (c), closed or not.
function linesOf(text) {
  return [...text.matchAll(/<path( class="k")? d="([^"]+)"/g)].map((m) => {
    const v = m[2].match(/-?\d+(\.\d+)?/g).map(Number);
    let x = v[0], y = v[1], x0 = x, y0 = y, x1 = x, y1 = y;
    for (let i = 2; i + 5 < v.length; i += 6) {
      for (let j = 0; j < 6; j += 2) { const px = x + v[i + j], py = y + v[i + j + 1]; x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
      x += v[i + 4]; y += v[i + 5];
    }
    return { p: new Path2D(m[2]), k: !!m[1], b: [x0, y0, x1, y1] };
  });
}

// The house's standard curve (_tokens.scss, --ease-standard), solved for x by halving.
function curve() {
  const n = (getComputedStyle(document.documentElement).getPropertyValue('--ease-standard').match(/[\d.]+/g) || [0.4, 0, 0.2, 1]).map(Number);
  const b = (p, q, t) => 3 * p * t * (1 - t) ** 2 + 3 * q * t * t * (1 - t) + t ** 3;
  return (x) => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (b(n[0], n[2], m) < x) lo = m; else hi = m; } return b(n[1], n[3], (lo + hi) / 2); };
}

// Between two windows of one shape: the width by ratio (a zoom reads evenly), the corner moving with it, so
// the one point both windows put at the same place on the screen stays there.
function between(A, B, e) {
  const w = A[2] * (B[2] / A[2]) ** e;
  const f = Math.abs(A[2] - B[2]) < 1e-6 * A[2] ? e : (A[2] - w) / (A[2] - B[2]);
  return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, w, (A[3] * w) / A[2]];
}

async function start() {
  const dir = el.dataset.atlas, whole = el.dataset.span === 'whole';
  const relief = new Image();
  if (whole) relief.src = dir + 'relief.webp'; // the ground's shadows, in ink, for the paper: the door's ground only (a fable draws none)
  const faces = ['15px "Playfair Display"', 'italic 15px "Playfair Display"'].map((f) => document.fonts.load(f).catch(() => {})); // the names' face, before any is measured
  const [{ overview, paths, W, H, unit, project }] = await Promise.all([loadAtlas(dir), whole && relief.decode().catch(() => {}), ...faces]);
  const places = JSON.parse(el.dataset.places || '[]');
  const at = whole ? null : places.find((p) => p.name === el.dataset.at);
  if (!whole && !at) return; // a window on a place the atlas does not know: no map, rather than a wrong one
  const target = at && project(at.lat, at.lon);
  const lines = linesOf(overview);
  const ways = paths.map((p) => 'M' + catmull(p.points.map(([la, lo]) => project(la, lo))).map((q) => q.join(' ')).join('L'));
  const trails = ways.map((d) => new Path2D(d));
  let detail = null;

  // The window this page keeps, for the layer's box as it is laid out now. The door: the whole region
  // across the width. A fable: its place in the middle of the screen as the page opens, its name beside it
  // (the owner, 2026-12-03).
  // The door with a frame for its map (.bestiary-map, _layouts/bestiary.html): its core (map_window.core,
  // south west north east in degrees), else the whole region, fitted into the frame, contained; the window
  // is the rest of the layer round it, so a frame wider than the core shows more ground beside it.
  const frame = whole && document.querySelector('[data-map-frame]');
  const corner = (el.dataset.core || '').split(/[\s,]+/).map(Number);
  const core = corner.length === 4 && corner.every(isFinite)
    ? (([a, b, c, d]) => { const q = [[a, b], [a, d], [c, b], [c, d]].map(([la, lo]) => project(la, lo)), xs = q.map((v) => v[0]), ys = q.map((v) => v[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; })(corner)
    : [0, 0, W, H];
  // the frame against the layer: the door's layer lies on the page, so the two scroll together
  const framed = (box) => { const f = frame && frame.getBoundingClientRect(); return f && f.width && f.height ? { l: f.left - box.left, t: f.top - box.top, r: f.right - box.left, b: f.bottom - box.top } : null; };
  function own(box) {
    const f = framed(box);
    if (f) {
      const cw = core[2] - core[0], ch = core[3] - core[1], fw = f.r - f.l - 56, fh = f.b - f.t; // a story's number stands left of its ring: room for it inside the frame either side
      const s = Math.min(fw / cw, fh / ch); // CSS pixels per map unit
      const x = f.l + 28 + (fw - cw * s) / 2 - core[0] * s, y = f.t + (fh - ch * s) / 2 - core[1] * s;
      return [-x / s, -y / s, box.width / s, box.height / s];
    }
    if (whole) { const h = (W * box.height) / box.width; return [0, (H - h) / 2, W, h]; }
    const w = (+el.dataset.span * 1000) / unit, h = (w * box.height) / box.width;
    // the layer overhangs the screen (.map-window): the middle of what is seen, kept a little above the title,
    // which on a phone stands just under the middle
    const head = document.querySelector('.fable__head'), rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const ay = Math.min(Math.min(box.height, innerHeight) / 2, head ? head.getBoundingClientRect().top + scrollY - box.top - 2 * rem : Infinity);
    return [target[0] - w / 2, target[1] - (ay / box.height) * h, w, h];
  }
  const metres = (V, box) => (V[2] * unit) / box.width; // metres of ground per CSS pixel
  const strength = whole ? LINES.door : LINES.fable; // the strength the lines and paths are drawn at
  const ground = whole ? GROUND.door : GROUND.fable; // and the ground's share of it
  el.dataset.ground = ground; // read by the journey (tests/journeys/bestiary.mjs)
  const near = (V, box) => (whole ? 0 : Math.max(0, Math.min(1, (90 - metres(V, box)) / 40))); // how much of the 100 m lines a window shows (none on the door: 2.5 MB for lines at 85 m a pixel)

  // One still picture of a window, at the screen's pixels: the relief, the lines its scale shows (far out
  // only the 1000 m lines, which carry the shape; close in the 100 m lines too), the paths, and, on the
  // door, the region's edges faded (a tall window, the door on a phone, shows them). The inks are the
  // layer's: its colour for the lines, the page's oxblood (--fable-oxblood) for the paths.
  function picture(V, box, g = ground) { // g: the ground's share, eased from the door's on the travel
    const dpr = Math.min(2, devicePixelRatio || 1), css = getComputedStyle(el);
    const c = document.createElement('canvas');
    c.width = Math.round(box.width * dpr); c.height = Math.round(box.height * dpr);
    c.style.width = box.width + 'px'; c.style.height = box.height + 'px';
    const x = c.getContext('2d'), s = c.width / V[2], u = dpr / s, m = metres(V, box), o = near(V, box);
    const seen = (b) => b[2] > V[0] && b[0] < V[0] + V[2] && b[3] > V[1] && b[1] < V[1] + V[3];
    x.setTransform(s, 0, 0, s, -V[0] * s, -V[1] * s);
    x.globalAlpha = RELIEF * g;
    if (whole && relief.naturalWidth) x.drawImage(relief, 0, 0, W, H); // the door's ground only: close in, enlarged, its shadows blur behind a fable's words
    x.strokeStyle = css.color; x.lineCap = 'round';
    const stroke = (list, width, alpha) => { x.globalAlpha = alpha * strength * g; x.lineWidth = width * u; for (const l of list) if (seen(l.b)) x.stroke(l.p); };
    if (detail && o > 0) { stroke(detail, 0.6, 0.42 * o); c.dataset.detail = '1'; }
    if (m <= 220) stroke(lines.filter((l) => !l.k), 1, 0.42);
    stroke(lines.filter((l) => l.k), 1.5, 0.82);
    if (!whole) { // the door draws no path (the owner: its index shows the places, not the ways)
      const pc = document.createElement('canvas'); pc.width = c.width; pc.height = c.height; // the paths on a sheet of their own, so they alone can thin
      const y = pc.getContext('2d');
      y.setTransform(x.getTransform()); y.strokeStyle = css.getPropertyValue('--fable-oxblood').trim(); y.lineWidth = 2.2 * u; y.setLineDash([7 * u, 5 * u]); y.lineCap = 'round';
      for (const t of trails) y.stroke(t); // whole at rest as on the travel, under the words too: the way stays where it was walked
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = strength; x.drawImage(pc, 0, 0); x.restore();
    }
    x.globalCompositeOperation = 'destination-in';
    if (whole) for (const g of [x.createLinearGradient(0, 0, 0, H), x.createLinearGradient(0, 0, W, 0)]) { // its sides too, where a frame shows them; a fable's window lies inside the region, edge to edge
      g.addColorStop(0, 'transparent'); g.addColorStop(0.08, '#000'); g.addColorStop(0.92, '#000'); g.addColorStop(1, 'transparent');
      x.fillStyle = g; x.fillRect(V[0], V[1], V[2], V[3]);
    }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const f = framed(box);
    const list = whole && box.height <= innerHeight + 1 && document.querySelector('.bestiary-index');
    if (list) { // a wide door: the ground under the list at half, as quiet as a fable's, thinning back to whole past its edge
      const r = list.getBoundingClientRect().right - el.getBoundingClientRect().left;
      const g = x.createLinearGradient(0, 0, r + 160, 0); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(r / (r + 160), 'rgba(0,0,0,.55)'); g.addColorStop(1, 'transparent');
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, box.width, box.height);
    }
    const copy = whole && document.querySelector('.page__hero-copy');
    if (copy) { // the door's name and line stand on the plate alone: the map thins away under them, with no shape to its going
      const r = copy.getBoundingClientRect(), e = el.getBoundingClientRect(), cx = (r.left + r.right) / 2 - e.left, cy = (r.top + r.bottom) / 2 - e.top, rx = r.width / 2 + 120, ry = r.height / 2 + 70;
      x.save(); x.translate(cx, cy); x.scale(rx / ry, 1);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, ry); g.addColorStop(0, 'rgba(0,0,0,.92)'); g.addColorStop(0.55, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'transparent');
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(-ry, -ry, 2 * ry, 2 * ry); x.restore();
    }
    x.globalCompositeOperation = 'destination-in';
    if (f && box.height > innerHeight + 1) { // a phone's door: the ground ends a little below its frame, the list on bare paper
      const g = x.createLinearGradient(0, f.b, 0, f.b + 48); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent');
      x.fillStyle = g; x.fillRect(0, 0, box.width, box.height);
    }
    x.globalCompositeOperation = 'source-over';
    names(x, V, box, css.color, css.getPropertyValue('--fable-oxblood').trim(), g);
    return c;
  }

  // The places' names, drawn into the still with the lines, so they share the layer's strength and travel
  // with it, in the atlas's kinds: a city or a town in small capitals by a ring, a peak by a triangle with
  // its height, a pass after ")(", a lake in lapis italic, a group spaced and italic, a fable's own place
  // in oxblood. Each tries beside its point, then above, then below, and is left out where it would meet
  // a name already set, a fable's ring, the hero, the door's list or a fable's words: the more
  // important first (a fable's place, then cities, towns, groups, lakes, peaks, passes).
  const RANK = { written: 0, place: 0, city: 1, town: 2, massif: 3, lake: 4, peak: 5, pass: 6 };
  const order = places.map((p) => ({ p, at: project(p.lat, p.lon) })).sort((a, b) => (RANK[a.p.kind] ?? 7) - (RANK[b.p.kind] ?? 7));
  const fableAt = new Set([...document.querySelectorAll('.bestiary-row:not(.bestiary-row--map)')].map((r) => r.dataset.mapAt));
  if (at) fableAt.add(at.name);

  // The door's stories on its map, laid out in CSS pixels of the layer for a window: each place inside the
  // frame, its ring, its number at the ring's left and its name at its right (else below, else above, clear
  // of the names set before it), in the list's order. The rings' svg draws them; the map's names keep clear.
  const measure = document.createElement('canvas').getContext('2d');
  function stories(V, box) {
    const k = box.width / V[2], f = framed(box), size = box.width < 600 ? 15 : 17, out = [], seen = new Set();
    measure.font = `${size}px "Playfair Display", serif`;
    for (const r of [...document.querySelectorAll('.bestiary-row:not(.bestiary-row--map)')]) {
      const p = places.find((q) => q.name === r.dataset.mapAt);
      if (!p || seen.has(p.name)) continue;
      seen.add(p.name);
      const [px, py] = project(p.lat, p.lon), sx = (px - V[0]) * k, sy = (py - V[1]) * k;
      if (f && (sx < f.l || sx > f.r || sy < f.t || sy > f.b)) continue;
      const no = r.querySelector('.bestiary-row__no')?.textContent || '', nw = measure.measureText(no).width;
      out.push({ p, no, px, py, sx, sy, size, w: measure.measureText(p.name).width, mark: { l: sx - 25 - nw, r: sx + 15, t: sy - 15, b: sy + 15 } });
    }
    // the names after every ring and number is placed, so a name never runs into another story's mark
    const hit = (b, o) => b.l < o.r + 4 && b.r > o.l - 4 && b.t < o.b && b.b > o.t;
    for (const st of out) {
      const h = st.size * 1.3;
      st.label = [0, h, -h].map((dy) => ({ l: st.sx + 20, r: st.sx + 20 + st.w, t: st.sy + dy - h / 2, b: st.sy + dy + h / 2 }))
        .find((b) => !out.some((o) => (o !== st && hit(b, o.mark)) || (o.label && hit(b, o.label)))) || { l: st.sx + 20, r: st.sx + 20 + st.w, t: st.sy - h / 2, b: st.sy + h / 2 };
    }
    return out;
  }
  function names(x, V, box, ink, oxblood, g) {
    const k = box.width / V[2], m = metres(V, box), er = el.getBoundingClientRect();
    const rect = (q, wide) => { const n = q && document.querySelector(q); if (!n) return null; const r = n.getBoundingClientRect(); return wide ? { l: r.left - er.left - 20, r: r.right - er.left + 20, t: -1e5, b: 1e5 } : { l: r.left - er.left, r: r.right - er.left, t: r.top - er.top, b: r.bottom - er.top }; };
    // the door's name and list stay where they are; a fable's words run the page's height
    const out = (whole ? [rect('.page__hero-copy'), rect('.bestiary-index')] : []).filter(Boolean); // the door: clear of its name and line, and its list
    const words = whole ? null : rect('.fable', true); // a fable's words: the ground's names keep clear of them, the story's own place only of its title
    const title = whole ? null : rect('.fable__head');
    const S = ([px, py]) => [(px - V[0]) * k, (py - V[1]) * k];
    const f = framed(box), [ex0, ey0] = S([0.06 * W, 0.06 * H]), [ex1, ey1] = S([0.94 * W, 0.94 * H]); // inside the door's frame, and the region's faded edges
    const x0 = Math.max(ex0, f ? f.l : 8), y0 = Math.max(ey0, 8), x1 = Math.min(ex1, f ? f.r : box.width - 8), y1 = Math.min(ey1, f ? f.b : box.height - 8); // on the door, up under the hero too: its plate is printed over the map
    if (whole) for (const st of stories(V, box)) out.push(st.mark, { ...st.label, t: st.label.t - 6, b: st.label.b + 6 }); // the stories' rings, numbers and names, with room round them
    else for (const { p, at: q } of order) if (fableAt.has(p.name)) { const [sx, sy] = S(q); out.push({ l: sx - 15, r: sx + 15, t: sy - 15, b: sy + 15 }); }
    const meets = (b, own) => b.l < x0 || b.r > x1 || b.t < y0 || b.b > y1 || (own ? (title ? [title, ...out] : out) : words ? [words, ...out] : out).some((o) => b.l < o.r + 3 && b.r > o.l - 3 && b.t < o.b + 1 && b.b > o.t - 1);
    const small = box.width < 600;
    x.textBaseline = 'middle';
    for (const { p, at: q } of order) {
      const own = fableAt.has(p.name), kind = own ? 'written' : p.kind;
      if (p.min_mpp && m > p.min_mpp && !own) continue;
      if (whole && (own || p.kind === 'pass')) continue; // the door: its stories are the rings' words, and no passes
      const [sx, sy] = S(q);
      if (sx < x0 || sx > x1 || sy < y0 || sy > y1) continue;
      const size = { city: 17, massif: 13, lake: 13, written: 16 }[kind] || 15;
      const px = Math.max(12, small ? Math.round(size * 0.85) : size); // never under 12 px
      x.font = `${kind === 'city' || kind === 'town' ? 'small-caps ' : ''}${['massif', 'lake', 'written', 'place'].includes(kind) ? 'italic ' : ''}${px}px "Playfair Display", serif`;
      x.letterSpacing = kind === 'massif' ? '0.2em' : kind === 'city' ? '1.5px' : kind === 'town' ? '1px' : '0px';
      const label = (kind === 'pass' ? ')( ' : '') + p.name, ele = kind === 'peak' && p.ele && !whole ? ' ' + p.ele : ''; // heights on a fable's map, not the door's
      const sym = kind === 'peak' || kind === 'city' || kind === 'town' ? 16 : 0, lead = own ? 20 : -5;
      const w = sym + x.measureText(label).width + (ele ? x.measureText(ele).width * 0.8 : 0), h = px * 1.25;
      const tries = kind === 'massif' ? [[-w / 2, 0]] : [[lead, 0], [lead, -h * 0.85], [lead, h * 0.85]];
      const spot = tries.map(([dx, dy]) => ({ l: sx + dx, r: sx + dx + w, t: sy + dy - h / 2, b: sy + dy + h / 2 })).find((b) => !meets(b, own));
      if (!spot) continue;
      out.push(spot);
      const cy = (spot.t + spot.b) / 2;
      x.fillStyle = x.strokeStyle = kind === 'lake' ? '#3d5a73' : own ? oxblood : ink;
      x.globalAlpha = (kind === 'massif' ? 0.62 : 0.8) * (own ? 1 : g); // a step under the layer's whole: the stories' words lead
      x.setLineDash([]); x.lineWidth = 1.6;
      if (own && !whole) { x.beginPath(); x.arc(sx, sy, 7, 0, 7); x.stroke(); x.canvas.dataset.named = p.name; } // a fable's place ringed, as the door rings it; the journey reads that it was named
      if (kind === 'peak') { x.beginPath(); x.moveTo(spot.l + 5, cy - 5); x.lineTo(spot.l + 10, cy + 4); x.lineTo(spot.l, cy + 4); x.closePath(); x.fill(); }
      if (kind === 'city' || kind === 'town') { x.beginPath(); x.arc(spot.l + 5, cy, kind === 'city' ? 4 : 3.5, 0, 7); x.stroke(); if (kind === 'city') { x.beginPath(); x.arc(spot.l + 5, cy, 1.4, 0, 7); x.fill(); } }
      x.fillText(label, spot.l + sym, cy);
      if (ele) { const lw = x.measureText(label).width; x.font = `${Math.round(px * 0.78)}px "Playfair Display", serif`; x.globalAlpha = 0.56 * g; x.fillText(ele, spot.l + sym + lw, cy + 1); }
    }
    x.globalAlpha = 1; x.letterSpacing = '0px';
  }
  // A picture of window Vi, set where window V would show it: moved and scaled, never redrawn.
  const put = (c, Vi, V, box) => { c.style.transform = `translate(${((Vi[0] - V[0]) / V[2]) * box.width}px, ${((Vi[1] - V[1]) / V[3]) * box.height}px) scale(${Vi[2] / V[2]})`; };

  // The door: every fable's place ringed in oxblood, the one pointed at in its index (door.js) grown. One
  // svg over the still in the window's own units, laid after the layer (not under its blend and fade);
  // shown only once the window has landed.
  const rows = whole ? [...document.querySelectorAll('.bestiary-row:not(.bestiary-row--map)')] : [];
  const lit = rows.length ? document.createElementNS('http://www.w3.org/2000/svg', 'svg') : null;
  if (lit) { lit.classList.add('map-window__lit'); lit.setAttribute('aria-hidden', 'true'); el.after(lit); }
  // Every fable's place a ring, drawn once a window has landed (a place outside the frame gets none); a row
  // pointed at grows its ring.
  function rings() {
    const box = el.getBoundingClientRect(), u = vb[2] / box.width; // the window's units per CSS pixel
    lit.setAttribute('viewBox', vb.join(' '));
    lit.style.width = box.width + 'px'; lit.style.height = box.height + 'px'; // the still's own size, whatever the page grows to after
    lit.style.strokeWidth = 1.6 * u;
    // its number at its left, as the list sets it, so a row and its ring read together; its name at its right
    lit.innerHTML = stories(vb, box).map((st) => `<circle data-at="${st.p.name}" cx="${st.px}" cy="${st.py}" r="${7 * u}"/>`
      + `<text class="map-window__no" x="${st.px - 22 * u}" y="${st.py}" font-size="${st.size * u}">${st.no}</text>`
      + `<text class="map-window__place" x="${vb[0] + st.label.l * u}" y="${vb[1] + ((st.label.t + st.label.b) / 2) * u}" font-size="${st.size * u}">${st.p.name}</text>`).join('');
    links(vb, box);
  }

  // Each story's ring, number and name as one link to it, laid in the frame (the words' layer, over the
  // map): a click or a tap opens the story, and pointing lights it as its row does (door.js). At least 44
  // pixels square round the ring, and drawn as nothing: the ring and its words are the svg's. Out of the
  // tab order, the rows being the keyboard's way to the same stories; named for the screen reader.
  function links(V, box) {
    if (!frame) return;
    frame.querySelectorAll('.bestiary-map__story').forEach((a) => a.remove());
    const f = framed(box); // laid out as at the top: what the map lags the page by is added back as it moves (glide, below)
    for (const st of stories(V, box)) {
      const row = rows.find((r) => r.dataset.mapAt === st.p.name);
      const l = Math.min(st.mark.l, st.label.l), r = Math.max(st.mark.r, st.label.r), t = Math.min(st.mark.t, st.label.t), b = Math.max(st.mark.b, st.label.b);
      const w = Math.max(44, r - l), h = Math.max(44, b - t);
      const a = document.createElement('a');
      a.className = 'bestiary-map__story';
      a.setAttribute('href', row.getAttribute('href'));
      a.tabIndex = -1;
      a.setAttribute('aria-label', row.querySelector('.bestiary-row__title').textContent.trim());
      a.style.cssText = `left:${(l + r) / 2 - w / 2 - f.l}px;top:${(t + b) / 2 - h / 2 - f.t}px;width:${w}px;height:${h}px`;
      frame.append(a);
    }
    glide();
  }
  // Where the layer is fixed, it follows the page's scroll gently: at most DRIFT of it, and slower on a long
  // page, so its overhang below the screen (_sass/pages/bestiary/_fable.scss, .map-window) lasts to the page's foot.
  // Still for a reader who asked for less motion. The door's layer and its rings lie on the page and never drift.
  const DRIFT = 0.15;
  let fixed = false, speed = 0; // measured when the page or the screen changes size, never on a scroll
  function gauge() {
    fixed = getComputedStyle(el).position === 'fixed';
    speed = !fixed || (window.QSD && window.QSD.motionOff()) ? 0
      : Math.max(0, Math.min(DRIFT, (el.offsetHeight - innerHeight) / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
    glide();
  }
  function glide() { el.style.translate = `0 ${-scrollY * speed}px`; }
  addEventListener('scroll', glide, { passive: true });
  new ResizeObserver(gauge).observe(document.body); // a page growing as its pictures and fonts arrive
  addEventListener('resize', gauge);
  function ring(name) {
    if (lit && vb) lit.querySelectorAll('circle').forEach((c) => c.classList.toggle('is-lit', name === '*' || c.dataset.at === name)); // '*': the map's entry, which holds every story
  }
  if (lit) document.addEventListener('bestiary:point', (e) => ring(e.detail));

  let vb, still = null;
  function rest(V, box) {
    vb = V;
    if (lit) { rings(); ring(document.querySelector('.bestiary-row.is-lit')?.dataset.mapAt); }
    el.querySelectorAll('canvas').forEach((c) => { if (c !== still) { c.width = 0; c.remove(); } });
    if (!still) { still = picture(V, box); el.prepend(still); }
    still.style.transform = ''; still.style.opacity = '';
    requestAnimationFrame(() => el.classList.add('is-landed'));
    // The 100 m lines, where the window is close enough: fetched once, then the still drawn again with
    // them and developed over the first (CSS, .map-window__develop), the first then let go.
    if (near(V, box) > 0) {
      const develop = () => {
        if (vb !== V) return;
        const old = still;
        still = picture(V, box); still.classList.add('map-window__develop');
        old.after(still);
        requestAnimationFrame(() => requestAnimationFrame(() => still.classList.add('is-on')));
        setTimeout(() => { old.width = 0; old.remove(); }, 700);
      };
      if (detail) { if (!still.dataset.detail) develop(); }
      else fetch(dir + 'contours-detail.svg').then((r) => r.text()).then((t) => { detail = linesOf(t); develop(); });
    }
  }

  // Where this page's window was on the screen, handed to the next Bestiary page as it is left (a view
  // transition's pageswap names where the reader is going), so that page can travel on from it.
  addEventListener('pageswap', (e) => {
    const to = e.activation && e.activation.entry && e.activation.entry.url;
    if (!to || !vb) return;
    const r = el.getBoundingClientRect();
    try { sessionStorage.setItem(KEY, JSON.stringify({ to, vb, box: [r.left, r.top, r.width], ground })); } catch (_) { /* storage blocked: the next page simply opens on its window */ }
  });

  let raf = 0;
  function arrive() {
    let from = null;
    try { from = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (_) { /* none */ }
    const box = el.getBoundingClientRect(), B = own(box);
    cancelAnimationFrame(raf);
    const calm = !window.QSD || window.QSD.motionOff() || !document.documentElement.classList.contains('by-transition');
    if (!from || from.to.split('#')[0] !== location.href.split('#')[0] || calm) { if (still && vb + '' !== B + '') { still.remove(); still = null; } rest(B, box); return; }
    // The last page's window, put on this layer's box: the same ground under the same pixels.
    const k = from.vb[2] / from.box[2];
    const A = [from.vb[0] + (box.left - from.box[0]) * k, from.vb[1] + (box.top - from.box[1]) * k, box.width * k, box.height * k];
    // The stills along the way, at most two and a half times apart in scale: each is crossfaded into the
    // next as it grows, so none is seen enlarged past that while it still shows; the last is this page's own.
    const n = Math.max(2, Math.ceil(Math.abs(Math.log(A[2] / B[2])) / Math.log(2.5)) + 1);
    const views = Array.from({ length: n }, (_, i) => between(A, B, i / (n - 1)));
    el.classList.remove('is-landed');
    el.querySelectorAll('canvas').forEach((c) => c.remove());
    const g0 = typeof from.ground === 'number' ? from.ground : ground; // the ground eased from the last page's to this one's, never a cut
    const pics = views.map((V, i) => { const c = picture(V, box, g0 + (ground - g0) * (i / (n - 1))); c.style.opacity = 0; el.append(c); return c; });
    still = pics[n - 1];
    const ease = curve();
    const frame = (e) => {
      const V = between(A, B, e), u = e * (n - 1), i = Math.min(n - 2, Math.floor(u)), f = u - i;
      vb = V;
      // every still kept just visible, so the browser holds each one ready and none is uploaded mid-travel
      pics.forEach((c, j) => { c.style.opacity = j === i ? 1 - f : j === i + 1 ? f : 0.001; put(c, views[j], V, box); });
    };
    frame(0);
    let t0 = 0;
    const step = (now) => {
      t0 = t0 || now;
      const t = Math.min(1, (now - t0) / SCENE);
      frame(ease(t));
      if (t < 1) raf = requestAnimationFrame(step); else rest(B, box);
    };
    raf = requestAnimationFrame(step);
  }
  gauge(); // before the first window: a page reloaded part-way down is drawn as at its top
  arrive();
  // Back to a page kept whole by the browser: it travels from where the reader just was, once its reveal has
  // said whether a transition brought it (the head's by-transition).
  addEventListener('pageshow', (e) => { if (e.persisted) addEventListener('pagereveal', arrive, { once: true }); });

  // A new width (a phone turned, a window resized): the window again, at once.
  // A framed map on a wide screen follows the height too (its row is a share of the screen); elsewhere a phone's
  // bar coming and going would redraw it as the page scrolls.
  const size = () => innerWidth + (frame && innerWidth >= 1024 ? 'x' + innerHeight : '');
  let seen = size(), t;
  addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => { if (size() === seen) return; seen = size(); cancelAnimationFrame(raf); const box = el.getBoundingClientRect(); if (still) { still.remove(); still = null; } rest(own(box), box); }, 250); // a travel under way stops: the window lands at once
  });
}

if (el) start();
