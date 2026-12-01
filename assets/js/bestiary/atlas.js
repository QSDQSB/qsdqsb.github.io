/**
 * The Dolomites (/bestiary/map/, _layouts/bestiary-map.html): the window as a printed plate. The map
 * moves inside the neat line and always fills it; round it, a graduated border marks where the meridians and
 * parallels cross the window's edge, redrawn as the view moves; below, the scale follows the zoom.
 *
 * The sheet reaches down to Venice (assets/bestiary/atlas/, the files every Bestiary page's window draws from): the relief, the 1000 and 500 m lines,
 * the sea, the lakes and the rivers in lapis, and, fetched once the page is idle and added in small pieces,
 * the 100 m lines, shown close in. The places: the fables' own, written in the page as links
 * (_data/bestiary_atlas.yml), and the sheet's thousand others (places.json), set by their latitude and
 * longitude and thinned so none overlaps; a fable's place leads to it.
 *
 * The map is drawn into a canvas at rest. During a gesture it is not redrawn: that picture and the names are
 * moved and scaled as one, and the real redraw waits until the gesture rests. Only the border and the scale follow live.
 */
import { catmull, loadAtlas } from './geo.js';

const stage = document.querySelector('.atlas-stage');
if (stage) start();

async function start() {
  const dir = stage.dataset.atlas;
  const cv = stage.querySelector('.atlas-lines'), ctx = cv.getContext('2d');
  const marksEl = stage.querySelector('.atlas-places'), grat = document.querySelector('.atlas-grat'), rose = stage.querySelector('.atlas-rose');
  const scaleBar = document.querySelector('.atlas-scale__bar'), scaleEnds = document.querySelector('.atlas-scale__ends'), scaleKm = document.querySelector('.atlas-scale__km');
  const [{ overview, paths, W, H, unit, project, pathsOf }, others, sea, lakes, riverData] = await Promise.all([
    loadAtlas(dir),
    ...['places', 'sea', 'lakes', 'rivers'].map((f) => fetch(dir + f + '.json').then((r) => r.json()).catch(() => [])),
  ]);

  // The map is drawn into one canvas at rest, at the screen's pixels, and that picture is what a gesture
  // moves: thousands of vector lines redrawn under a moving transform stalled every browser, Safari most.
  // Each layer is one Path2D, built once: the 500 m and 1000 m lines, the water, the rivers, the paths.
  const relief = new Image();
  relief.src = dir + 'relief.webp';
  const lines = pathsOf(overview);
  const index = new Path2D(lines.filter((p) => !p.k).map((p) => p.d).join('')), indexK = new Path2D(lines.filter((p) => p.k).map((p) => p.d).join(''));
  // Water: the sea, then the lakes and the lagoon over it, as smooth closed curves filled even-odd (an island
  // stays dry), and the rivers as smooth lines; all clipped to the sheet. Rings and lines are lon/lat.
  const curve = (pts, closed) => {
    if (closed && pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts = pts.slice(0, -1);
    const n = pts.length, f = (v) => v.toFixed(1);
    if (n < 3) return 'M' + pts.map((p) => p.map(f).join(' ')).join('L') + (closed ? 'Z' : '');
    const at = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d + (closed ? 'Z' : '');
  };
  const onSheet = (ring) => ring.map(([lo, la]) => project(la, lo));
  const water = new Path2D([...sea, ...lakes].map((l) => l.rings.map((r) => curve(onSheet(r), true)).join('')).join(''));
  const rivers = new Path2D(riverData.map((rv) => rv.lines.map((l) => curve(onSheet(l), false)).join('')).join(''));
  const trails = new Path2D(paths.map((p) => `M${catmull(p.points.map(([la, lo]) => project(la, lo))).map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}`).join(''));
  const minor = []; // the 100 m lines, in pieces as they arrive (loadDetail)

  // The inks, from the page's own colours: the lines in its first ink, the water in lapis let into the paper.
  const css = getComputedStyle(stage), ink = (v) => css.getPropertyValue(v).trim();
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const INK = ink('--fable-ink'), LAPIS = ink('--atlas-lapis'), OXBLOOD = ink('--fable-oxblood');
  const WATER = `rgb(${rgb(LAPIS).map((v, i) => Math.round(v * 0.35 + rgb(ink('--fable-ground'))[i] * 0.65)).join(',')})`;

  // The sheet's other places, after the fables' own: a name, its kind's sign, a peak's height.
  const li = (p) => {
    const e = document.createElement('span');
    e.className = `atlas-mark atlas-mark--${p.kind}`;
    Object.assign(e.dataset, { lat: p.lat, lon: p.lon, kind: p.kind }, p.min_mpp ? { minMpp: p.min_mpp } : {}, p.ele ? { ele: p.ele } : {});
    const nm = document.createElement('span'); nm.className = 'atlas-mark__name'; nm.textContent = p.name;
    if (p.ele) { const h = document.createElement('span'); h.className = 'atlas-mark__ele'; h.textContent = p.ele; nm.append(' ', h); }
    e.append(nm);
    const item = document.createElement('li'); item.append(e); return item;
  };
  marksEl.append(...others.map(li));

  // The places, in the order they claim room: a fable's place, then cities, towns, the kinds of landmark,
  // groups, passes, valleys, rivers. Far out, only the first three.
  const RANK = { city: 1.5, town: 2, towers: 3, peak: 3.1, lake: 3.2, place: 3.3, massif: 4, pass: 4.1, valley: 4.2, river: 4.3 };
  // The metres a pixel at which a kind is first named, or the place's own min_mpp where that comes later: the
  // sheet opens on the fables' places, the cities and towns, the groups, the lakes and the highest summits;
  // the other summits of 3,000 m at 100 m a pixel, then the lesser peaks, the passes, valleys, rivers and
  // towers as it is drawn closer.
  const CLOSE = { peak: 60, pass: 40, valley: 50, river: 90, towers: 60 };
  const marks = [...marksEl.querySelectorAll('.atlas-mark')].map((e) => {
    const rank = e.classList.contains('atlas-mark--fable') ? 0 : RANK[e.dataset.kind] ?? 3.5;
    const kind = e.dataset.kind, ele = +e.dataset.ele || 0;
    const min = Math.min(+e.dataset.minMpp || Infinity, kind === 'peak' ? (ele >= 3300 ? Infinity : ele >= 3000 ? 100 : CLOSE.peak) : CLOSE[kind] ?? Infinity);
    return { e, at: project(+e.dataset.lat, +e.dataset.lon), rank, min, kind };
  }).sort((a, b) => a.rank - b.rank);
  const fables = marks.filter((m) => m.rank === 0).map((m) => m.at);
  const FOCUS = fables.length ? [0, 1].map((k) => fables.reduce((a, p) => a + p[k], 0) / fables.length) : [W / 2, H / 2];

  // The view always has the window's shape and never shows past the map: no farther out than the map fills,
  // no farther in than a twelfth of its width.
  const box = () => stage.getBoundingClientRect();
  const aspect = () => { const r = box(); return r.width / r.height; };
  function clampView(v) {
    const A = aspect(), w = Math.min(Math.min(W, H * A), Math.max(W / 12, v[2])), h = w / A, cx = v[0] + v[2] / 2, cy = v[1] + v[3] / 2;
    return [Math.min(W - w, Math.max(0, cx - w / 2)), Math.min(H - h, Math.max(0, cy - h / 2)), w, h];
  }
  const homeView = () => { const A = aspect(), w = Math.min(W, H * A); return clampView([FOCUS[0] - w / 2, FOCUS[1] - w / A / 2, w, w / A]); };
  const mpp = (v = vb) => (v[2] * unit) / box().width; // metres of ground per CSS pixel

  // A label's box is measured once (its size does not change) and computed after: no layout forced on a rest.
  let SIZE = new WeakMap();
  function place(far) {
    const r = box(), s = r.width / vb[2], pad = 8, kept = rose ? [rose.getBoundingClientRect()] : [], m = mpp();
    const gx = far ? 16 : 4, gy = far ? 10 : 2; // far out, names keep more room round them: fewer, calmer
    const fits = (b) => b.left >= r.left + pad && b.right <= r.right - pad && b.top >= r.top + pad && b.bottom <= r.bottom - pad
      && !kept.some((k) => b.left < k.right + gx && b.right > k.left - gx && b.top < k.bottom + gy && b.bottom > k.top - gy);
    for (const { e, at, rank, min, kind } of marks) {
      const sx = r.left + (at[0] - vb[0]) * s, sy = r.top + (at[1] - vb[1]) * s;
      if ((far && rank >= 3) || m > min || sx < r.left || sx > r.right || sy < r.top || sy > r.bottom) { e.classList.add('is-off'); continue; }
      let c = SIZE.get(e);
      if (!c) {
        e.style.translate = `${sx - r.left}px ${sy - r.top}px`; e.classList.remove('is-off', 'is-up', 'is-down', 'is-left');
        const b = e.getBoundingClientRect(); c = { dx: b.left - sx, dy: b.top - sy, w: b.width, h: b.height }; SIZE.set(e, c);
      }
      // beside its point, then above, then below (.is-up and .is-down move it by 68% of its height), then to its
      // left (.is-left), else left out
      let pos = null;
      for (const q of kind === 'massif' ? [''] : ['', 'up', 'down', 'left']) {
        const top = sy + c.dy + (q === 'up' ? -0.68 : q === 'down' ? 0.68 : 0) * c.h, left = q === 'left' ? sx - c.w - c.dx : sx + c.dx, b = { left, top, right: left + c.w, bottom: top + c.h };
        if (fits(b)) { kept.push(b); pos = q; break; }
      }
      e.style.translate = `${sx - r.left}px ${sy - r.top}px`;
      e.classList.toggle('is-off', pos === null); e.classList.toggle('is-up', pos === 'up'); e.classList.toggle('is-down', pos === 'down'); e.classList.toggle('is-left', pos === 'left');
    }
  }

  // The scale: the longest round distance (1, 2, 5, 10, 20, 50 km) that fits in 110 px at this zoom.
  function scale(m) {
    let km = 1; for (const k of [1, 2, 5, 10, 20, 50]) if ((k * 1000) / m <= 110) km = k;
    const px = (km * 1000) / m + 'px'; scaleBar.style.width = px; scaleEnds.style.width = px; scaleKm.textContent = km + ' km';
  }

  // The graduated border on the screen round the window: a double neat line, bars alternating every few
  // minutes of arc where the meridians and parallels cross the edge, figures at round ones, chosen so both
  // keep a readable size at any zoom.
  function cross(fixed, isLat, target, axis) { // where the meridian (lon fixed) or the parallel (lat fixed) meets an edge
    const f = isLat ? (q) => project(fixed, q) : (q) => project(q, fixed);
    let v = isLat ? 11.8 : 46.1;
    for (let i = 0; i < 6; i++) { const a = f(v)[axis], b = f(v + 0.01)[axis]; v += (target - a) / ((b - a) / 0.01); }
    return f(v)[1 - axis];
  }
  function drawGrat(v = vb) {
    const r = box(), s = r.width / v[2], narrow = r.width < 600, gap = 3, bw = narrow ? 5 : 6, o = gap + bw;
    const X = (x) => r.left + (x - v[0]) * s, Y = (y) => r.top + (y - v[1]) * s;
    const perMin = Math.abs(project(46.1, 11.8 + 1 / 60)[0] - project(46.1, 11.8)[0]) * s; // screen px per minute of longitude
    const bar = [1, 2, 5, 10, 15, 30].find((k) => k * perMin >= 14) || 30;
    const lab = [1, 2, 5, 10, 15, 30, 60].find((k) => k % bar === 0 && k * perMin >= (narrow ? 95 : 130)) || 60;
    const dms = (m) => `${Math.floor(m / 60)}°${String(m % 60).padStart(2, '0')}′`;
    let bars = '', text = '';
    const edge = (side, fixed, lo, hi) => {
      const isLon = side === 'top' || side === 'bottom', from = isLon ? 600 : 2640, to = isLon ? 840 : 2880;
      let prev = null;
      for (let m = Math.ceil(from / bar) * bar; m <= to; m += bar) {
        const pos = isLon ? cross(m / 60, false, fixed, 1) : cross(m / 60, true, fixed, 0);
        if (prev && (prev.m / bar) % 2 === 0) {
          const a = Math.max(lo, Math.min(prev.pos, pos)), z = Math.min(hi, Math.max(prev.pos, pos));
          if (z > a) {
            if (side === 'top') bars += `M${X(a)} ${r.top - o}H${X(z)}V${r.top - gap}H${X(a)}Z`;
            if (side === 'bottom') bars += `M${X(a)} ${r.bottom + gap}H${X(z)}V${r.bottom + o}H${X(a)}Z`;
            if (side === 'left') bars += `M${r.left - o} ${Y(a)}H${r.left - gap}V${Y(z)}H${r.left - o}Z`;
            if (side === 'right') bars += `M${r.right + gap} ${Y(a)}H${r.right + o}V${Y(z)}H${r.right + gap}Z`;
          }
        }
        if (m % lab === 0 && pos > lo && pos < hi) {
          if (side === 'top') text += `<text x="${X(pos)}" y="${r.top - o - 5}" text-anchor="middle">${dms(m)}</text>`;
          if (side === 'bottom') text += `<text x="${X(pos)}" y="${r.bottom + o + 13}" text-anchor="middle">${dms(m)}</text>`;
          if (side === 'left') text += `<text transform="translate(${r.left - o - 5} ${Y(pos)}) rotate(-90)" text-anchor="middle">${dms(m)}</text>`;
          if (side === 'right') text += `<text transform="translate(${r.right + o + 5} ${Y(pos)}) rotate(90)" text-anchor="middle">${dms(m)}</text>`;
        }
        prev = { m, pos };
      }
    };
    edge('top', v[1], v[0], v[0] + v[2]); edge('bottom', v[1] + v[3], v[0], v[0] + v[2]);
    edge('left', v[0], v[1], v[1] + v[3]); edge('right', v[0] + v[2], v[1], v[1] + v[3]);
    const rule = (d, cls) => `<rect class="atlas-grat__rule${cls ? ' ' + cls : ''}" x="${r.left - d}" y="${r.top - d}" width="${r.width + 2 * d}" height="${r.height + 2 * d}"/>`;
    grat.innerHTML = rule(0) + rule(gap) + rule(o, 'atlas-grat__rule--outer') + `<path class="atlas-grat__bars" d="${bars}"/>${text}`;
  }

  // The 100 m lines (3 MB): fetched and added in small pieces while the page is idle and no gesture is under
  // way, never in one block. Where there is no idle callback, a timer with a 6 ms budget stands in.
  const idle = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 400 })
    : setTimeout(() => { const t = performance.now(); f({ timeRemaining: () => Math.max(0, 6 - (performance.now() - t)) }); }, 40));
  let detail = null;
  const loadDetail = () => detail || (detail = fetch(dir + 'contours-detail.svg').then((r) => r.text()).then((text) => new Promise((done) => {
    const ds = pathsOf(text); let i = 0;
    const step = (dl) => {
      let d = '';
      while (i < ds.length && (dl.timeRemaining() > 2 || d.length < 20000)) { d += ds[i++].d; if (d.length > 80000) break; }
      minor.push(new Path2D(d));
      if (i < ds.length) idle(step); else { done(); if (!cv.style.transform) draw(); } // drawn in once they are all here, at rest
    };
    idle(step);
  })));

  // One picture of the view, at the screen's pixels (at most two to a CSS pixel).
  function draw() {
    const r = box(), dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const s = w / vb[2], px = dpr / s, m = mpp(), far = m > 220, o = Math.max(0, Math.min(1, (90 - m) / 40)); // px: a CSS pixel in map units
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.setTransform(s, 0, 0, s, -vb[0] * s, -vb[1] * s);
    const stroke = (p, colour, alpha, width, dash) => { ctx.globalAlpha = alpha; ctx.strokeStyle = colour; ctx.lineWidth = width * px; ctx.setLineDash(dash ? dash.map((v) => v * px) : []); ctx.stroke(p); };
    if (relief.complete && relief.naturalWidth) { ctx.globalAlpha = 0.6; ctx.drawImage(relief, 0, 0, W, H); }
    if (o > 0) for (const p of minor) stroke(p, INK, 0.42 * o, 0.6); // the 100 m lines: none past 90 m a pixel, all by 50
    if (!far) stroke(index, INK, 0.42, 1); // far out, the 1000 m lines alone
    stroke(indexK, INK, far ? 0.45 : 0.6, far ? 0.8 : 1.1);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    ctx.lineJoin = 'round'; stroke(rivers, LAPIS, 0.7, 1); ctx.lineJoin = 'miter';
    ctx.globalAlpha = 1; ctx.fillStyle = WATER; ctx.fill(water, 'evenodd'); stroke(water, LAPIS, 0.75, 0.8); // water hides the lines beneath
    ctx.restore();
    ctx.lineCap = 'round'; stroke(trails, OXBLOOD, 1, 2.2, [7, 5]); ctx.lineCap = 'butt';
    ctx.globalAlpha = 1;
  }
  relief.decode().then(() => { if (!cv.style.transform) draw(); }).catch(() => {});

  let vb = homeView(), vbC = vb.slice(), commitT = 0;
  function apply() {
    vbC = vb.slice(); stage.dataset.view = vb.map((v) => Math.round(v)).join(' '); draw(); drawGrat();
    const m = mpp();
    place(m > 220); scale(m);
    if (m < 90) loadDetail();
  }
  function move() {
    const s = box().width / vbC[2], k = vbC[2] / vb[2];
    cv.style.transform = marksEl.style.transform = `translate(${(vbC[0] - vb[0]) * s * k}px, ${(vbC[1] - vb[1]) * s * k}px) scale(${k})`;
    drawGrat(); scale(mpp());
    clearTimeout(commitT); commitT = setTimeout(commit, 160);
  }
  function commit() { clearTimeout(commitT); cv.style.transform = marksEl.style.transform = ''; apply(); }
  function zoomAt(cx, cy, k) {
    const r = box(), s = r.width / vb[2], mx = vb[0] + (cx - r.left) / s, my = vb[1] + (cy - r.top) / s, w = vb[2] / k;
    vb = clampView([mx - (mx - vb[0]) / k, my - (my - vb[1]) / k, w, w / aspect()]); move();
  }
  const panBy = (dx, dy) => { const s = box().width / vb[2]; vb = clampView([vb[0] - dx / s, vb[1] - dy / s, vb[2], vb[3]]); move(); };

  stage.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
  stage.addEventListener('dblclick', (e) => zoomAt(e.clientX, e.clientY, 2));
  const pts = new Map(); let last = null;
  stage.addEventListener('pointerdown', (e) => { if (e.target.closest('a')) return; stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); last = null; }); // a name that leads to a fable keeps its click
  ['pointerup', 'pointercancel'].forEach((t) => stage.addEventListener(t, (e) => { pts.delete(e.pointerId); last = null; if (!pts.size && cv.style.transform) commit(); }));
  stage.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, e); const p = [...pts.values()];
    if (p.length === 1) { if (last && last.n === 1) panBy(e.clientX - last.x, e.clientY - last.y); last = { n: 1, x: e.clientX, y: e.clientY }; }
    else if (p.length === 2) {
      const cx = (p[0].clientX + p[1].clientX) / 2, cy = (p[0].clientY + p[1].clientY) / 2, d = Math.hypot(p[0].clientX - p[1].clientX, p[0].clientY - p[1].clientY);
      if (last && last.n === 2) zoomAt(cx, cy, d / last.d);
      last = { n: 2, d };
    }
  });
  stage.addEventListener('keydown', (e) => {
    const r = box(), step = r.width / 8, c = [r.left + r.width / 2, r.top + r.height / 2];
    const act = { ArrowLeft: () => panBy(step, 0), ArrowRight: () => panBy(-step, 0), ArrowUp: () => panBy(0, step), ArrowDown: () => panBy(0, -step),
      '+': () => zoomAt(...c, 1.5), '=': () => zoomAt(...c, 1.5), '-': () => zoomAt(...c, 1 / 1.5), '0': () => { vb = homeView(); commit(); } }[e.key];
    if (act) { e.preventDefault(); act(); }
  });
  let resized = 0;
  addEventListener('resize', () => { clearTimeout(resized); resized = setTimeout(() => { SIZE = new WeakMap(); vb = clampView(vb); commit(); }, 250); });

  apply();
  stage.classList.add('is-drawn');
  idle(() => loadDetail());
}
