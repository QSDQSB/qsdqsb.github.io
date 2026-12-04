/**
 * A frame's card (I012): the photograph and its specs as one picture, to hand out through the
 * system's share sheet (../share.js). Drawn in the reader's browser, from the frame's own data and
 * a 1280 px rendition (stage 8: a photograph leaves the site at about link-preview size, never past
 * 1200 px on its long edge).
 *
 * The photograph runs to the card's edges; the specs stand on the specs panel's glass, joined to it:
 * beneath a landscape frame as the lightbox's band (place and gear | the six figures | the film and
 * its look), beside a portrait one as that band turned on its side. Behind the glass is the room the
 * lightbox gives the frame (@mixin wash: its own picture spread, blurred, deepened, vignetted). The
 * foot: the path, led by the address; the palette with its codes; the mark and SHOT BY QSD.
 *
 *   frameCard(p, { crumbs, n }) → Promise<File> (a JPEG)
 *
 * The owner chose this layout over ten rounds on 2026-12-04 (_plan/ideas/I012-…).
 */

import { sunGlyph, weatherGlyph } from './specs.js';

const LONG = 1200;                       // the photograph's long edge on the card
const COL = 440;                         // a portrait card's column
const HOME = 'qsdqsb.com';
const MARK = new URL('../../../images/QSDLogos/QSD_logo_stroke_hexagon.svg', import.meta.url).href;
const SKIP = new Set(['Shutter type', 'Focus']);   // the camera's mechanics stay on the page; the card keeps the film's look

/* The site's inks, read from its tokens (_sass/_tokens.scss) so the card never drifts from them. */
function inks() {
  const css = getComputedStyle(document.documentElement), v = (k, d) => css.getPropertyValue(k).trim() || d;
  return {
    ink: v('--ink', '#e4e5e6'), ink2: v('--ink-2', '#bcc0c3'), ink3: v('--ink-3', '#8b9296'), line: v('--line', '#313436'),
    edge: v('--glass-edge', 'rgba(255,255,255,.1)'),
    brassLit: 'hsl(29, 65%, 70%)',   // $brass-lit: a thing that is on
    brass: 'rgba(195, 180, 152, .9)', // $brass, the mark's ink as the colophon sets it
    gt: '#5c6266',                    // the path's separators, a step under ink-3
  };
}
const BAR = 'Barlow, "Helvetica Neue", Arial, sans-serif';
const SERIF = '"Playfair Display", Georgia, serif';
const DIDOT = 'Didot, "CMU Serif", "Playfair Display", serif';

const load = (src, cors) => new Promise((ok, no) => {
  const im = new Image(); if (cors) im.crossOrigin = 'anonymous';
  im.onload = () => ok(im); im.onerror = no; im.src = src;
});

/** The card for frame `p`. crumbs: the path after the address (['Voyage', 'Rigi']). */
export async function frameCard(p, { crumbs = [] } = {}) {
  const C = inks();
  const size = p.sizes?.find((s) => s >= LONG) || p.sizes?.[p.sizes.length - 1] || 1280;
  const [photo, mark] = await Promise.all([
    // The lightbox's own copy of the print was fetched without CORS; a browser that hands that copy
    // back (Safari's cache can) would refuse it to the canvas, so a second try asks for a fresh one.
    load(`${p.url}/${size}.webp`, true).catch(() => load(`${p.url}/${size}.webp?card`, true)),
    load(MARK).catch(() => null),
    document.fonts?.ready,
    ...['500 16px', '400 18px', '300 15px'].map((f) => document.fonts?.load(`${f} ${BAR}`)),
    document.fonts?.load(`700 36px ${SERIF}`), document.fonts?.load(`400 40px ${DIDOT}`), document.fonts?.load(`italic 400 40px ${DIDOT}`),
  ]);
  const glyphs = await drawGlyphs(p, C), seal = mark && tint(mark, C.brass);
  const r = photo.naturalWidth / photo.naturalHeight;
  const portrait = r < 1;
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const d = new Draw(ctx, C);

  if (!portrait) {
    const W = LONG, PH = Math.round(LONG / r);
    // Lay out once to know the height, then draw.
    cv.width = W; cv.height = PH + band(d, p, crumbs, glyphs, seal, 0, W, true);
    room(ctx, photo, W, cv.height);
    ctx.drawImage(photo, 0, 0, W, PH);
    glass(ctx, 0, PH, W, cv.height - PH, C, 'top');
    band(d, p, crumbs, glyphs, seal, PH, W, false);
  } else {
    const PW = Math.round(LONG * r);
    cv.width = PW + COL; cv.height = LONG;
    room(ctx, photo, cv.width, cv.height);
    ctx.drawImage(photo, 0, 0, PW, LONG);
    glass(ctx, PW, 0, COL, LONG, C, 'left');
    column(d, p, crumbs, glyphs, seal, PW);
  }
  const blob = await new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('card'))), 'image/jpeg', 0.92));
  const name = `QSD-${(crumbs[crumbs.length - 1] || 'frame').normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\w-]+/g, '-')}-${p.frame || p.slug}.jpg`;
  return new File([blob], name, { type: 'image/jpeg' });
}

/* ── The room and the glass ─────────────────────────────────────────────────────────────────── */

// The lightbox's room (@mixin wash): the frame's own picture, spread 12% past the edges, blurred,
// saturated 1.5 and dimmed to .42, under its vignette. Drawn small and scaled up, which blurs it in
// every engine (Safari's canvas has no filter), with the colour worked on the few pixels left.
function room(ctx, photo, W, H) {
  const s = document.createElement('canvas'), sw = 24, sh = Math.max(1, Math.round(24 * H / W));
  s.width = sw; s.height = sh;
  const x = s.getContext('2d', { willReadFrequently: true });
  // cover: the picture's middle, as `background: center / cover`
  const pr = photo.naturalWidth / photo.naturalHeight, rr = W / H;
  const [cw, ch] = pr > rr ? [photo.naturalHeight * rr, photo.naturalHeight] : [photo.naturalWidth, photo.naturalWidth / rr];
  x.drawImage(photo, (photo.naturalWidth - cw) / 2, (photo.naturalHeight - ch) / 2, cw, ch, 0, 0, sw, sh);
  const px = x.getImageData(0, 0, sw, sh), a = px.data;
  for (let i = 0; i < a.length; i += 4) {
    const l = 0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2];
    for (let k = 0; k < 3; k++) a[i + k] = Math.max(0, Math.min(255, (l + (a[i + k] - l) * 1.5) * 0.42));
  }
  x.putImageData(px, 0, 0);
  // Up in two steps, so the scale is smooth rather than blocky.
  const m = document.createElement('canvas'); m.width = sw * 8; m.height = sh * 8;
  const mx = m.getContext('2d'); mx.imageSmoothingQuality = 'high'; mx.drawImage(s, 0, 0, m.width, m.height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(m, -0.12 * W, -0.12 * H, W * 1.24, H * 1.24);
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,255,255,.03)'); g.addColorStop(0.25, 'rgba(255,255,255,0)'); g.addColorStop(0.6, 'rgba(6,6,8,0)'); g.addColorStop(1, 'rgba(6,6,8,.55)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // radial-gradient(ellipse 80% 70% at 50% 42%, rgba(6,6,8,.1), rgba(6,6,8,.72) 100%): the ellipse's
  // radii are the farthest corner's, as CSS sizes an ellipse to it.
  const cx = W / 2, cy = 0.42 * H, rx = Math.SQRT2 * Math.max(cx, W - cx), ry = Math.SQRT2 * Math.max(cy, H - cy);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx);
  g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, 'rgba(6,6,8,.1)'); g.addColorStop(1, 'rgba(6,6,8,.72)');
  ctx.fillStyle = g; ctx.fillRect(-cx, -cy * rx / ry, W, H * rx / ry);
  ctx.restore();
}

// The specs panel's glass (pages/photobook/_specs.scss): its fill over the room, its edge where it
// meets the photograph. The room beneath is already soft, so the glass's own blur adds nothing.
function glass(ctx, x, y, w, h, C, side) {
  ctx.fillStyle = 'rgba(12, 12, 16, .62)'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = C.edge;
  if (side === 'top') ctx.fillRect(x, y, w, 1); else ctx.fillRect(x, y, 1, h);
}

/* ── Type ───────────────────────────────────────────────────────────────────────────────────── */

class Draw {
  constructor(ctx, C) { this.c = ctx; this.C = C; ctx.textBaseline = 'alphabetic'; }
  // Sets a face; returns this for chaining. track: letter-spacing in em, as the stylesheet writes it.
  f(spec, track = 0, color = this.C.ink) { this.c.font = spec; this.track = track; this.size = parseFloat(spec.match(/(\d+(?:\.\d+)?)px/)[1]); this.c.fillStyle = color; return this; }
  w(s) { const n = [...s].length; return this.c.measureText(s).width + this.track * this.size * Math.max(0, n - 1); }
  // Draws s with its baseline at y; tracked text letter by letter, so every engine spaces it alike.
  t(s, x, y, align = 'left') {
    const w = this.w(s), x0 = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    if (!this.track) { this.c.fillText(s, x0, y); return w; }
    let at = x0; for (const ch of s) { this.c.fillText(ch, at, y); at += this.c.measureText(ch).width + this.track * this.size; }
    return w;
  }
  // Lines of s set in width w, balanced (as text-wrap: balance): the fewest lines greedy wrapping
  // needs, then the narrowest width that still keeps that many.
  // Balanced lines no wider than w. A word wider than w on its own (a Swiss street, "Mülibachersträssli")
  // is broken, at its own hyphens first and then between letters, each piece ending in a hyphen;
  // `broke` says whether one was.
  lines(s, w) {
    const toks = []; this.broke = false;
    for (const word of s.split(/\s+/)) {
      if (this.w(word) <= w) { toks.push([word, true]); continue; }
      this.broke = true; let lead = true;
      for (const part of word.split(/(?<=-)/)) {
        let rest = part;
        while (rest.length > 2 && this.w(rest) > w) {
          let k = rest.length - 1; while (k > 2 && this.w(`${rest.slice(0, k)}-`) > w) k--;
          toks.push([`${rest.slice(0, k)}-`, lead]); lead = false; rest = rest.slice(k);
        }
        toks.push([rest, lead]); lead = false;
      }
    }
    const wrap = (lim) => toks.reduce((ls, [t, sp]) => {
      const cand = ls.length ? `${ls[ls.length - 1]}${sp ? ' ' : ''}${t}` : t;
      if (ls.length && this.w(cand) <= lim) ls[ls.length - 1] = cand; else ls.push(t);
      return ls;
    }, []);
    const n = wrap(w).length; let lo = w / n, hi = w;
    for (let k = 0; k < 12; k++) { const mid = (lo + hi) / 2; if (wrap(mid).length > n) lo = mid; else hi = mid; }
    return wrap(hi);
  }
  dots(x0, y0, x1, y1) {   // a dotted hairline, `1px dotted var(--line)`
    const c = this.c; c.save(); c.strokeStyle = this.C.line; c.lineWidth = 1; c.setLineDash([1, 2]);
    c.beginPath(); c.moveTo(Math.round(x0) + 0.5, Math.round(y0) + 0.5); c.lineTo(Math.round(x1) + 0.5, Math.round(y1) + 0.5); c.stroke(); c.restore();
  }
}
const neg = (v) => String(v).replace('-', '−');

/* ── The pieces, each drawn at (x, y) within width w; each returns its height. dry: measure only. ── */

function head(d, p, x, y, w, { place = 36, lh = 1.05 } = {}, dry) {
  const C = d.C; let at = y;
  d.f(`500 16px ${BAR}`, 0.18, C.brassLit); if (!dry) d.t(p.frame || '', x, at + 13); at += 16;
  if (p.place || p.city) {
    d.f(`700 ${place}px ${SERIF}`, 0, C.ink);
    const ls = d.lines(p.place || p.city, w);
    at += 9;
    for (const l of ls) { if (!dry) d.t(l, x, at + place * 0.82); at += place * lh; }
    at += 6;
  }
  if (p.city) { d.f(`500 15px ${BAR}`, 0.18, C.ink3); if (!dry) d.t(p.city.toUpperCase(), x, at + 12); at += 15; }
  if (p.camera || p.lens) {
    at += 16;
    if (p.camera) { d.f(`500 18px ${BAR}`, 0, C.ink); if (!dry) d.t(p.camera, x, at + 18); at += 24.3; }
    if (p.lens) { d.f(`400 18px ${BAR}`, 0, C.ink2); if (!dry) d.t(p.lens, x, at + 18); at += 24.3; }
  }
  return at - y;
}

// The six figures, as the panel sets them: a Didot numeral, its unit in small Barlow, a label.
function cells(p) {
  return [
    { v: p.focal ? String(Math.round(p.focal)) : '—', u: 'mm', l: 'Focal length' },
    { f: true, v: `/${p.aperture ?? '—'}`, l: 'Aperture' },
    { v: p.shutter || '—', u: 's', l: 'Shutter' },
    { v: String(p.iso ?? '—'), l: 'ISO' },
    p.weather && { v: `${neg(p.weather.t)}°C`, l: p.weather.text, lg: 'weather' },
    p.light && { v: `${neg(p.light.alt)}°`, l: p.light.text, vg: 'sun' },
  ].filter(Boolean);
}
function figs(d, p, glyphs, x, y, w, { cols = 3, num = 40, gap = 0, rowGap = 18, spread = true } = {}, dry) {
  const C = d.C, cs = cells(p), LBL = `500 14px ${BAR}`, LH = 18;
  for (const c of cs) c.ls = [c.l.toUpperCase()];
  const valW = (c) => {
    let vw = (c.f ? d.f(`italic 400 ${num}px ${DIDOT}`).w('ƒ') + num * 0.05 : 0) + d.f(`400 ${num}px ${DIDOT}`).w(c.v);
    if (c.u) vw += 3 + num * 0.14 + d.f(`400 17px ${BAR}`).w(c.u);
    if (c.vg && glyphs[c.vg]) vw += num * 0.14 + num * 0.62 * glyphs[c.vg].w / glyphs[c.vg].h;
    return vw;
  };
  const lblW = (c) => Math.max(...c.ls.map((l) => d.f(LBL, 0.18).w(l))) + (c.lg && glyphs[c.lg] ? glyphs[c.lg].w + 7 : 0);
  const cellW = (c) => Math.max(valW(c), lblW(c));
  let colW, free;
  const measure = () => {
    colW = [...Array(cols)].map((_, k) => Math.max(0, ...cs.filter((_, i) => i % cols === k).map(cellW)));
    free = w - colW.reduce((a, b) => a + b, 0);
  };
  measure();
  // Labels that leave the columns touching (PARTLY CLOUDY beside AFTERNOON LIGHT) take two lines,
  // the widest first, as the site's specs panel lets them.
  const least = (spread ? 24 : gap) * (cols - 1);
  while (free < least) {
    const c = cs.filter((q) => q.ls.length === 1 && /\s/.test(q.ls[0]) && lblW(q) >= valW(q)).sort((q, r) => lblW(r) - lblW(q))[0];
    if (!c) break;
    d.f(LBL, 0.18); const t = c.ls[0], word = Math.max(...t.split(/\s+/).map((wd) => d.w(wd)));
    c.ls = d.lines(t, Math.max(word, d.w(t) * 0.6)); if (c.ls.length > 2) c.ls = [c.ls[0], c.ls.slice(1).join(' ')];
    measure();
  }
  const between = spread ? Math.max(0, free / (cols - 1)) : gap;
  const rows = Math.ceil(cs.length / cols);
  const rowH = [...Array(rows)].map((_, r) => num + 7 + 14 + (Math.max(...cs.slice(r * cols, r * cols + cols).map((c) => c.ls.length)) - 1) * LH);
  const rowY = rowH.map((_, r) => rowH.slice(0, r).reduce((a, b) => a + b + rowGap, 0));
  if (!dry) cs.forEach((c, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    let cx = x + colW.slice(0, col).reduce((a, b) => a + b, 0) + col * between;
    const base = y + rowY[row] + num * 0.8;
    if (c.f) { d.f(`italic 400 ${num}px ${DIDOT}`, 0, C.ink); cx += d.t('ƒ', cx, base) + num * 0.05; }
    d.f(`400 ${num}px ${DIDOT}`, 0, C.ink); cx += d.t(c.v, cx, base);
    if (c.u) { d.f(`400 17px ${BAR}`, 0, C.ink3); d.t(c.u, cx + 3 + num * 0.14, base - 1); }
    // The sun's mark stands as tall as the numeral's x-height and a half, as the approved card set it.
    if (c.vg && glyphs[c.vg]) { const g = glyphs[c.vg], gh = num * 0.62; d.c.drawImage(g.im, cx + num * 0.14, base - gh, gh * g.w / g.h, gh); }
    let lx = x + colW.slice(0, col).reduce((a, b) => a + b, 0) + col * between;
    const lb = y + rowY[row] + num + 7 + 11;
    if (c.lg && glyphs[c.lg]) { const g = glyphs[c.lg]; d.c.drawImage(g.im, lx, lb - 15, g.w, g.h); lx += g.w + 7; }
    d.f(LBL, 0.18, C.ink3); c.ls.forEach((l, k) => d.t(l, lx, lb + k * LH));
  });
  return rowH.reduce((a, b) => a + b, 0) + (rows - 1) * rowGap;
}

// The film's edge print (its name in the film's own colour, its code) and its look beneath.
function film(d, p, x, y, w, { cols = 3, gap = 0, spread = true } = {}, dry) {
  const C = d.C; let at = y;
  if (p.film) {
    if (!dry) {
      d.c.fillStyle = 'rgba(233,229,219,.09)'; d.c.fillRect(x, at, w, 1); d.c.fillRect(x, at + 32, w, 1);
      d.f(`500 15px ${BAR}`, 0.24, p.hue || C.ink2); const fw = d.t(p.film.toUpperCase(), x + 12, at + 21.5);
      if (p.code) { d.f(`300 15px ${BAR}`, 0.14, 'rgba(233,229,219,.7)'); d.t(p.code.toUpperCase(), x + 12 + fw + 12, at + 21.5); }
    }
    at += 33;
  }
  const look = (p.settings || []).filter(([k]) => !SKIP.has(k));
  if (look.length) {
    at += 16;
    const cw = (s) => Math.max(d.f(`500 13px ${BAR}`, 0.18).w(s[0].toUpperCase()), d.f(`400 19px ${BAR}`).w(String(s[1])));
    const ws = look.map(cw), colW = [...Array(cols)].map((_, k) => Math.max(0, ...ws.filter((_, i) => i % cols === k)));
    const between = spread ? Math.max(0, (w - colW.reduce((a, b) => a + b, 0)) / (cols - 1)) : gap;
    const rows = Math.ceil(look.length / cols), rowH = 13 + 6 + 19;
    if (!dry) look.forEach(([k, v], i) => {
      const col = i % cols, row = Math.floor(i / cols), cx = x + colW.slice(0, col).reduce((a, b) => a + b, 0) + col * between, ry = at + row * (rowH + 14);
      d.f(`500 13px ${BAR}`, 0.18, C.ink3); d.t(k.toUpperCase(), cx, ry + 10);
      d.f(`400 19px ${BAR}`, 0, C.ink); d.t(String(v), cx, ry + 13 + 6 + 15);
    });
    at += rows * rowH + (rows - 1) * 14;
  }
  return at - y;
}

// The palette: each colour as wide as its tempered share (the square root, as the site's bar), never
// narrower than its code; the code beneath it.
function palette(d, p, x, y, w, { min = 84, code = 15, track = 0.1 } = {}, dry) {
  const sig = p.signature || []; if (!sig.length) return 0;
  const gap = 3, room = w - gap * (sig.length - 1), wt = sig.map(([, pc]) => Math.sqrt(pc));
  const ws = wt.map(() => 0), fixed = new Set();
  for (let pass = 0; pass < sig.length; pass++) {
    const left = room - [...fixed].reduce((a, i) => a + min, 0), tw = wt.reduce((a, v, i) => a + (fixed.has(i) ? 0 : v), 0);
    let again = false;
    wt.forEach((v, i) => { if (fixed.has(i)) { ws[i] = min; return; } ws[i] = left * v / tw; if (ws[i] < min) { fixed.add(i); again = true; } });
    if (!again) break;
  }
  if (!dry) {
    let at = x;
    sig.forEach(([hex], i) => {
      d.c.fillStyle = hex; d.c.fillRect(at, y, ws[i], 6);
      d.c.strokeStyle = 'rgba(255,255,255,.14)'; d.c.lineWidth = 1; d.c.strokeRect(at + 0.5, y + 0.5, ws[i] - 1, 5);
      d.f(`500 ${code}px ${BAR}`, track, d.C.ink2); d.t(hex.slice(1).toUpperCase(), at, y + 6 + 8 + code * 0.75);
      at += ws[i] + gap;
    });
  }
  return 6 + 8 + code;
}
const paletteMin = (p, min = 84) => (p.signature?.length || 0) * (min + 3) - 3;

// The path, led by the address: QSDQSB.COM / VOYAGE / RIGI / DSCF5789. Split: the address on its own
// line over the rest (a portrait's column is too narrow for one line).
function path(d, p, crumbs, x, y, { split = false, dry = false, max = Infinity } = {}) {
  const C = d.C, segs = [...crumbs.map((c) => [c, C.ink3]), [p.frame || '', C.ink2]];
  const sepW = () => { d.f(`500 15px ${BAR}`, 0, C.gt); return d.size * 1.1 + d.w('/'); };
  const sep = (cx, base) => { const w = sepW(); if (!dry) d.t('/', cx + d.size * 0.55, base); return w; };
  const segW = (s) => d.f(`500 15px ${BAR}`, split ? 0.14 : 0.18).w(s.toUpperCase());
  d.f(`500 15px ${BAR}`, 0.18, C.brassLit); let cx = x, base = y + 12, w = 0;
  cx += dry ? d.w(HOME.toUpperCase()) : d.t(HOME.toUpperCase(), cx, base);
  if (split) { w = cx - x; cx = x; base += 26; } else cx += sep(cx, base);
  let lines = split ? 2 : 1;
  segs.forEach(([s, col], i) => {
    if (i) {
      // Too long for the column: the trail breaks after a separator, never inside a name.
      if (cx + sepW() + segW(s) > x + max) { if (!dry) sep(cx, base); w = Math.max(w, cx - x); cx = x; base += 22; lines++; }
      else cx += sep(cx, base);
    }
    d.f(`500 15px ${BAR}`, split ? 0.14 : 0.18, col); cx += dry ? d.w(s.toUpperCase()) : d.t(s.toUpperCase(), cx, base);
  });
  return { h: 15 + (split ? 26 : 0) + (lines - (split ? 2 : 1)) * 22, w: Math.max(w, cx - x) };
}

// The signature: the hexagon mark in brass and SHOT BY QSD, as the site's ending sets them.
function sign(d, mark, x, y, align = 'left', dry) {
  d.f(`500 16px ${BAR}`, 0.22, d.C.ink);
  const tw = d.w('SHOT BY QSD'), w = 34 + 14 + tw, x0 = align === 'right' ? x - w : x;
  if (!dry) {
    if (mark) d.c.drawImage(mark, x0, y, 34, 34);
    d.t('SHOT BY QSD', x0 + 48, y + 17 + 5.5);
  }
  return { w, h: 34 };
}

/* ── The two arrangements ───────────────────────────────────────────────────────────────────── */

// Beneath a landscape: the band's three columns (1 : 2.3 : 1.9, dotted rules between), then the foot.
// Returns the band's whole height (dry) or draws it at y0.
function band(d, p, crumbs, glyphs, mark, y0, W, dry) {
  const X = 36, IW = W - 72, G = 30, fr = (IW - 2 * G) / 5.2;
  const c1 = fr, c2 = 2.3 * fr - G, c3 = 1.9 * fr - G;
  const x2 = X + fr + G, x3 = x2 + 2.3 * fr + G;
  const top = y0 + 1 + 24;
  // The band is as tall as the figures and the film need (or a one-line name at full size), never
  // taller for a long name: the name takes the largest size, 36 px down to 22, that fits that height
  // and the column's width.
  const figH = figs(d, p, glyphs, x2 + G, top, c2, {}, true), filmH = film(d, p, x3 + G, top, c3, {}, true);
  const H = Math.max(figH, filmH, head(d, { ...p, place: 'X' }, X, top, c1, { place: 36 }, true));
  let place = 36;
  // A word too long for the column is set smaller before it is broken; only at 22 px does it break.
  while (place > 22 && (head(d, p, X, top, c1, { place }, true) > H + 0.5 || d.broke)) place -= 1;
  const h = Math.max(head(d, p, X, top, c1, { place }, true), figH, filmH);
  if (!dry) {
    head(d, p, X, top, c1, { place }); figs(d, p, glyphs, x2 + G, top, c2); film(d, p, x3 + G, top, c3);
    d.dots(x2, top, x2, top + h); d.dots(x3, top, x3, top + h);
  }
  // The foot: path | palette | sign, or, where the path leaves the palette too little room, the
  // palette across and the path and sign beneath it.
  const fy = top + h + 24;
  const pw = path(d, p, crumbs, 0, 0, { dry: true }).w, sw = sign(d, mark, 0, 0, 'left', true).w;
  // Each side keeps what it needs (a grid of 1fr auto 1fr): the palette is centred on the card
  // where it can be, and otherwise pushed off the longer side.
  const palW = Math.min(470, IW - pw - sw - 72);
  const palX = Math.min(Math.max(X + IW / 2 - palW / 2, X + pw + 36), X + IW - sw - 36 - palW);
  let fh;
  if (palW >= paletteMin(p)) {
    fh = 34;
    if (!dry) {
      d.dots(X, fy, X + IW, fy);
      const mid = fy + 18 + 17;
      path(d, p, crumbs, X, mid - 8);
      palette(d, p, palX, mid - 14.5, palW);
      sign(d, mark, X + IW, mid - 17, 'right');
    }
  } else {
    fh = 29 + 18 + 34;
    if (!dry) {
      d.dots(X, fy, X + IW, fy);
      palette(d, p, X, fy + 18, IW);
      const mid = fy + 18 + 29 + 18 + 17;
      path(d, p, crumbs, X, mid - 8);
      sign(d, mark, X + IW, mid - 17, 'right');
    }
  }
  return 1 + 24 + h + 24 + 18 + fh + 22;
}

// Beside a portrait: the same groups in the same order down a 440 px column, on one rhythm from top
// to bottom (the room left over shared equally between them), the foot flush left.
function column(d, p, crumbs, glyphs, mark, PW) {
  const X = PW + 40, IW = COL - 80, TOP = 44, BOT = LONG - 38, RULE = 26;
  let place = 38, hs;
  const measure = () => [
    head(d, p, X, 0, IW, { place, lh: 1.08 }, true),
    figs(d, p, glyphs, X, 0, IW, { cols: 2, num: 46, gap: 56, rowGap: 22, spread: false }, true),
    film(d, p, X, 0, IW, { cols: 3 }, true),
    (p.signature?.length ? 6 + 8 + 14 + 24 + 22 : 0) + 34 + 22 + path(d, p, crumbs, X, 0, { split: true, dry: true, max: IW }).h,
  ];
  // A long place name sets itself smaller before the column runs out of room.
  for (; place >= 28; place -= 2) { hs = measure(); if (hs.reduce((a, b) => a + b, 0) + 2 * RULE <= BOT - TOP && !d.broke) break; }
  if (place < 28) { place = 28; hs = measure(); }
  const free = Math.max(0, BOT - TOP - hs.reduce((a, b) => a + b, 0) - 2 * RULE), gap = free / 3;
  let y = TOP;
  head(d, p, X, y, IW, { place, lh: 1.08 }); y += hs[0] + gap;
  d.dots(X, y, X + IW, y); y += RULE;
  figs(d, p, glyphs, X, y, IW, { cols: 2, num: 46, gap: 56, rowGap: 22, spread: false }); y += hs[1] + gap;
  d.dots(X, y, X + IW, y); y += RULE;
  film(d, p, X, y, IW, { cols: 3 }); y += hs[2] + gap;
  if (p.signature?.length) { palette(d, p, X, y, IW, { min: 62, code: 14, track: 0.06 }); y += 28 + 24; d.dots(X, y, X + IW, y); y += 22; }
  sign(d, mark, X, y); y += 34 + 22;
  path(d, p, crumbs, X, y, { split: true, max: IW });
}

// The mark in one ink, as the colophon masks it: its shape, filled with the colour.
function tint(im, color) {
  const c = document.createElement('canvas'); c.width = c.height = 136;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0, 136, 136);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, 136, 136);
  return c;
}

/* ── Glyphs: the panel's own marks (./specs.js), inked for the card ─────────────────────────── */

async function drawGlyphs(p, C) {
  const ink = (svg, css) => svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" `).replace(/(<svg[^>]*>)/, `$1<style>${css}</style>`);
  const out = {};
  const make = async (key, svg, h) => {
    const vb = svg.match(/viewBox="([\d.\s-]+)"/)[1].split(/\s+/).map(Number);
    const sized = svg.replace(/<svg /, `<svg width="${vb[2] * 8}" height="${vb[3] * 8}" `);
    try { const im = await load(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(sized)}`); out[key] = { im, h, w: h * vb[2] / vb[3] }; } catch { /* the figure stands without its mark */ }
  };
  const jobs = [];
  if (p.weather) jobs.push(make('weather', ink(weatherGlyph(p.weather), `.w-ink{fill:none;stroke:${C.ink3};stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}.w-dot{fill:${C.ink3}}`), 20));
  if (p.light) jobs.push(make('sun', ink(sunGlyph(p.light), `.photobook-sun__arc{fill:none;stroke:${C.ink3};stroke-width:1${p.light.below ? ';stroke-dasharray:1.2 1.6' : ''}}.photobook-sun__horizon{stroke:${C.ink3};stroke-width:1}.photobook-sun__dot{fill:${C.brassLit}}.photobook-sun__dot--below{fill:none;stroke:${C.brassLit};stroke-width:1.2}`), 20));
  await Promise.all(jobs);
  return out;
}
