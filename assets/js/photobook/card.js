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
export const MARK = new URL('../../../images/QSDLogos/QSD_logo_stroke_hexagon.svg', import.meta.url).href;
const SKIP = new Set(['Shutter type', 'Focus']);   // the camera's mechanics stay on the page; the card keeps the film's look

/* The site's inks, read from its tokens (_sass/_tokens.scss) so the card never drifts from them. */
export function inks() {
  const css = getComputedStyle(document.documentElement), v = (k, d) => css.getPropertyValue(k).trim() || d;
  return {
    ink: v('--ink', '#e4e5e6'), ink2: v('--ink-2', '#bcc0c3'), ink3: v('--ink-3', '#8b9296'), line: v('--line', '#313436'),
    edge: v('--glass-edge', 'rgba(255,255,255,.1)'),
    brassLit: 'hsl(29, 65%, 70%)',   // $brass-lit: a thing that is on
    brass: 'rgba(195, 180, 152, .9)', // $brass, the mark's ink as the colophon sets it
    gt: '#5c6266',                    // the path's separators, a step under ink-3
  };
}
export const BAR = 'Barlow, "Helvetica Neue", Arial, sans-serif';
const SERIF = '"Playfair Display", Georgia, serif';
const DIDOT = 'Didot, "CMU Serif", "Playfair Display", serif';

const fetchImage = (src, cors) => new Promise((ok, no) => {
  const im = new Image(); if (cors) im.crossOrigin = 'anonymous';
  im.onload = () => ok(im); im.onerror = no; im.src = src;
});
// A picture for a canvas. The page's own copy (a hero, a print in the lightbox) was fetched without
// CORS, and a browser that hands that copy back (Chrome and Safari both can) refuses it to the canvas,
// so a second try asks for a fresh one.
export const load = (src, cors) => fetchImage(src, cors)
  .catch((e) => (cors && !src.startsWith('data:') ? fetchImage(`${src}${src.includes('?') ? '&' : '?'}card`, true) : Promise.reject(e)));

/** The card for frame `p`. crumbs: the path after the address (['Voyage', 'Rigi']). */
export async function frameCard(p, { crumbs = [] } = {}) {
  const C = inks();
  const size = p.sizes?.find((s) => s >= LONG) || p.sizes?.[p.sizes.length - 1] || 1280;
  const [photo, mark] = await Promise.all([
    load(`${p.url}/${size}.webp`, true),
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
  const name = `QSD-${(crumbs[crumbs.length - 1] || 'frame').normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\w-]+/g, '-').slice(0, 40)}-${p.frame || p.slug}.jpg`;
  return new File([blob], name, { type: 'image/jpeg' });
}

/* ── The room and the glass ─────────────────────────────────────────────────────────────────── */

// The lightbox's room (@mixin wash): the frame's own picture, spread 12% past the edges, blurred,
// saturated 1.5 and dimmed to .42, under its vignette. Blurred by hand on a small copy, which works in
// every engine (Safari's canvas has no filter), with the colour worked on the few pixels left.
// One pass of a box blur of radius r along each of `lines` lines of `len` pixels (RGB; edges held):
// step is the distance between a line's pixels, stride between lines, in pixels.
export function boxBlur(a, len, lines, r, step, stride) {
  const row = new Float32Array(len * 3), k = 2 * r + 1;
  for (let j = 0; j < lines; j++) {
    for (let i = 0; i < len; i++) for (let c = 0; c < 3; c++) row[i * 3 + c] = a[(j * stride + i * step) * 4 + c];
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let i = -r; i <= r; i++) sum += row[Math.min(len - 1, Math.max(0, i)) * 3 + c];
      for (let i = 0; i < len; i++) {
        a[(j * stride + i * step) * 4 + c] = sum / k;
        sum += row[Math.min(len - 1, i + r + 1) * 3 + c] - row[Math.max(0, i - r) * 3 + c];
      }
    }
  }
}
export function room(ctx, photo, W, H) {
  // An eighth of the card, blurred there, then scaled up: σ ≈ 3.5 px there, some 27 px on the card, the
  // wash's blur(36px) on a 1440 window. A picture only a few pixels across, scaled up, shows its grid as
  // a honeycomb of soft diamonds.
  const s = document.createElement('canvas'), sw = Math.round(W / 8), sh = Math.max(1, Math.round(H / 8));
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
  for (let n = 0; n < 3; n++) { boxBlur(a, sw, sh, 3, 1, sw); boxBlur(a, sh, sw, 3, sw, 1); }   // three boxes ≈ a Gaussian
  x.putImageData(px, 0, 0);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s, -0.12 * W, -0.12 * H, W * 1.24, H * 1.24);
  s.width = 0;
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

export class Draw {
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
  // s cut to width w, ended with an ellipsis where it had to be cut: the guard on every line the card
  // sets, so no text, however long, crosses into its neighbour.
  fit(s, w) {
    s = String(s); if (this.w(s) <= w) return s;
    const ch = [...s]; let lo = 0, hi = ch.length;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.w(`${ch.slice(0, m).join('').trimEnd()}…`) <= w) lo = m; else hi = m - 1; }
    return `${ch.slice(0, lo).join('').trimEnd()}…`;
  }
  // The same, cut after a whole word where one ends past half the width (a name reads better ending
  // "Gherdëina…" than "Gherdëina - St. C…"), never after a word of one or two letters, the stops and
  // dashes before the cut let go.
  fitWords(s, w) {
    s = String(s); if (this.w(s) <= w) return s;
    const ws = s.split(' ');
    for (let k = ws.length - 1; k > 0; k--) {
      const kept = ws.slice(0, k).join(' ').replace(/[\s,;:.\-–—]+$/, '');
      if (/(^|\s)\S{1,2}$/.test(kept)) continue;   // never end on a stub ("St…")
      const t = `${kept}…`;
      if (this.w(t) <= w) { if (this.w(t) >= w / 2) return t; break; }
    }
    return this.fit(s, w);
  }
  // Lines of s no wider than w, balanced (as text-wrap: balance), at most `most` of them, the last
  // ended with an ellipsis if the text runs on. A word wider than w on its own (a Swiss street,
  // "Mülibachersträssli") is broken, at its own hyphens first and then between letters, three or
  // more each side, the piece ending in a hyphen; the lines' `broke` says whether one was. cut: such
  // a word is cut with an ellipsis instead and the text ends there (a label, where a hyphen would read
  // as part of the word).
  lines(s, w, most = Infinity, cut = false) {
    const toks = []; let broke = false;
    const words = [];
    // A dash standing alone between words stays at the end of its line, never opens the next.
    for (const word of String(s).trim().split(/\s+/)) { if (/^[-–—]$/.test(word) && words.length) words[words.length - 1] += ` ${word}`; else words.push(word); }
    for (const word of words) {
      if (this.w(word) <= w) { toks.push([word, true, false]); continue; }
      broke = true; if (cut) { toks.push([this.fit(word, w), true, false]); break; }   // the text ends at its cut
      let lead = true;
      const parts = word.split('-').map((x, i, a) => (i < a.length - 1 ? `${x}-` : x)).filter(Boolean);
      for (const part of parts) {
        let rest = part;
        while (rest.length >= 6 && this.w(rest) > w) {
          let k = rest.length - 3; while (k > 3 && this.w(`${rest.slice(0, k)}-`) > w) k--;
          toks.push([`${rest.slice(0, k)}-`, lead, true]); lead = false; rest = rest.slice(k);
        }
        toks.push([rest, lead, false]); lead = false;
      }
    }
    const join = (ts) => ts.reduce((a, [t, sp], i) => `${a}${i && sp ? ' ' : ''}${t}`, '');
    const wrap = (lim, ts = toks) => ts.reduce((ls, tk) => {
      const cur = ls[ls.length - 1];
      if (cur && this.w(join([...cur, tk])) <= lim) cur.push(tk); else ls.push([tk]);
      return ls;
    }, []);
    // The narrowest width that keeps the lines of ts to their number at w.
    const balance = (ts) => {
      const n = wrap(w, ts).length; let lo = w / n, hi = w;
      for (let k = 0; k < 12; k++) { const mid = (lo + hi) / 2; if (wrap(mid, ts).length > n) lo = mid; else hi = mid; }
      return wrap(hi, ts).map(join);
    };
    let out = wrap(w);
    if (out.length > most) {
      // The lines before the last balanced among themselves; the rest of the text on the last line,
      // its broken words whole again, cut to fit.
      const tail = out.slice(most - 1).flat().map(([t, sp, soft], i, a) => [soft && i < a.length - 1 ? t.slice(0, -1) : t, i && sp]);
      out = [...(most > 1 ? balance(out.slice(0, most - 1).flat()) : []), this.fitWords(join(tail), w)];
    } else out = balance(toks);
    out = out.map((l) => this.fit(l, w)); out.broke = broke;
    return out;
  }
  dots(x0, y0, x1, y1) {   // a dotted hairline, `1px dotted var(--line)`
    const c = this.c; c.save(); c.strokeStyle = this.C.line; c.lineWidth = 1; c.setLineDash([1, 2]);
    c.beginPath(); c.moveTo(Math.round(x0) + 0.5, Math.round(y0) + 0.5); c.lineTo(Math.round(x1) + 0.5, Math.round(y1) + 0.5); c.stroke(); c.restore();
  }
}
const neg = (v) => String(v).replace('-', '−');

/* ── The pieces, each drawn at (x, y) within width w; each returns its height. dry: measure only. ── */

// The place name's setting, the one rule for any name: the largest size from `big` down to `small` at
// which it takes at most `most` lines and `room` px with no word broken; failing that, `small`, words
// broken where they must be, at most `most` lines, the last ended with an ellipsis. The full name
// still travels with the share's title.
const PLACE_LINES = 3;
// Display type sits tight at its full size; as it gets smaller its leading opens, to 1.16 at the
// smallest, so a descender never meets the capital beneath it.
function setName(d, s, w, { big, small, step = 1, lh, room = Infinity, most = PLACE_LINES }) {
  const at = (px) => lh + (1.16 - lh) * (big - px) / (big - small);
  if (!s) return { px: big, ls: [], lh };
  for (let px = big; px >= small; px -= step) {
    d.f(`700 ${px}px ${SERIF}`); const ls = d.lines(s, w);
    if (!ls.broke && ls.length <= most && ls.length * px * at(px) <= room + 0.5) return { px, ls, lh: at(px) };
  }
  d.f(`700 ${small}px ${SERIF}`);
  return { px: small, ls: d.lines(s, w, most), lh: at(small) };
}
// A set name's height in the head.
const nameH = ({ px, ls, lh }) => (ls.length ? 9 + ls.length * px * lh + 6 : 0);

function head(d, p, x, y, w, { name = { px: 36, ls: [], lh: 1.05 } } = {}, dry) {
  const C = d.C; let at = y;
  d.f(`500 16px ${BAR}`, 0.18, C.brassLit); if (!dry) d.t(d.fit(p.frame || '', w), x, at + 13); at += 16;
  if (name.ls.length) {
    d.f(`700 ${name.px}px ${SERIF}`, 0, C.ink);
    at += 9;
    for (const l of name.ls) { if (!dry) d.t(l, x, at + name.px * 0.82); at += name.px * name.lh; }
    at += 6;
  }
  if (p.city) { d.f(`500 15px ${BAR}`, 0.18, C.ink3); if (!dry) d.t(d.fit(p.city.toUpperCase(), w), x, at + 12); at += 15; }
  if (p.camera || p.lens) {
    at += 16;
    if (p.camera) { d.f(`500 18px ${BAR}`, 0, C.ink); if (!dry) d.t(d.fit(p.camera, w), x, at + 18); at += 24.3; }
    if (p.lens) { d.f(`400 18px ${BAR}`, 0, C.ink2); if (!dry) d.t(d.fit(p.lens, w), x, at + 18); at += 24.3; }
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
// Columns as wide as their contents ask; where together they ask more than `room`, the widest give
// way first, down to one shared width, and the narrow keep theirs.
function capCols(colW, room) {
  if (colW.reduce((a, b) => a + b, 0) <= room) return colW;
  let left = room, n = colW.length;
  for (const v of [...colW].sort((a, b) => a - b)) { if (v * n <= left) { left -= v; n--; } else break; }
  const cap = left / n;
  return colW.map((v) => Math.min(v, cap));
}
function figs(d, p, glyphs, x, y, w, { cols = 3, num: big = 40, gap = 0, rowGap = 18, spread = true } = {}, dry) {
  const C = d.C, cs = cells(p), LBL = `500 14px ${BAR}`, LH = 18;
  let num = big;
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
  // The numerals set smaller, never under three quarters of their size, while they alone ask more
  // than the width (an ISO of six figures beside a long shutter); a label gives way before them.
  const least = (spread ? 24 : gap) * (cols - 1);
  const valCols = () => [...Array(cols)].reduce((a, _, k) => a + Math.max(0, ...cs.filter((_, i) => i % cols === k).map(valW)), 0);
  while (num > big * 0.75 && valCols() + least > w) num -= 1;
  measure();
  // Labels that leave the columns touching (PARTLY CLOUDY beside AFTERNOON LIGHT) take two lines,
  // the widest first, as the site's specs panel lets them.
  while (free < least) {
    const c = cs.filter((q) => q.ls.length === 1 && /\s/.test(q.ls[0]) && lblW(q) >= valW(q)).sort((q, r) => lblW(r) - lblW(q))[0];
    if (!c) break;
    d.f(LBL, 0.18); const t = c.ls[0], word = Math.max(...t.split(/\s+/).map((wd) => d.w(wd)));
    c.ls = d.lines(t, Math.max(word, d.w(t) * 0.6), 2, true);
    measure();
  }
  // Still too wide (a label of one long word): the widest columns give way, each label cut to its
  // column with an ellipsis.
  if (free < least) {
    const cap = capCols(colW, w - least);
    cs.forEach((c, i) => {
      const lw = cap[i % cols] - (c.lg && glyphs[c.lg] ? glyphs[c.lg].w + 7 : 0);
      // Set again in the narrower width, two lines at most, the ellipsis only ever on the last; a word
      // too long for the column is cut rather than broken.
      d.f(LBL, 0.18); c.ls = d.lines(c.l.toUpperCase(), lw, 2, true);
    });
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
      d.f(`500 15px ${BAR}`, 0.24, p.hue || C.ink2); const fw = d.t(d.fit(p.film.toUpperCase(), w - 24), x + 12, at + 21.5);
      const cw = w - 24 - fw - 12;   // the code where the name leaves it room, else not at all
      if (p.code && cw > 30) { d.f(`300 15px ${BAR}`, 0.14, 'rgba(233,229,219,.7)'); d.t(d.fit(p.code.toUpperCase(), cw), x + 12 + fw + 12, at + 21.5); }
    }
    at += 33;
  }
  const look = (p.settings || []).filter(([k]) => !SKIP.has(k));
  if (look.length) {
    at += 16;
    const cw = (s) => Math.max(d.f(`500 13px ${BAR}`, 0.18).w(s[0].toUpperCase()), d.f(`400 19px ${BAR}`).w(String(s[1])));
    const ws = look.map(cw), colW = capCols([...Array(cols)].map((_, k) => Math.max(0, ...ws.filter((_, i) => i % cols === k))), w - 24 * (cols - 1));
    const between = spread ? Math.max(0, (w - colW.reduce((a, b) => a + b, 0)) / (cols - 1)) : gap;
    const rows = Math.ceil(look.length / cols), rowH = 13 + 6 + 19;
    if (!dry) look.forEach(([k, v], i) => {
      const col = i % cols, row = Math.floor(i / cols), cx = x + colW.slice(0, col).reduce((a, b) => a + b, 0) + col * between, ry = at + row * (rowH + 14);
      d.f(`500 13px ${BAR}`, 0.18, C.ink3); d.t(d.fit(k.toUpperCase(), colW[col]), cx, ry + 10);
      d.f(`400 19px ${BAR}`, 0, C.ink); d.t(d.fit(v, colW[col]), cx, ry + 13 + 6 + 15);
    });
    at += rows * rowH + (rows - 1) * 14;
  }
  return at - y;
}

// The palette: each colour as wide as its tempered share (the square root, as the site's bar), never
// narrower than its code; the code beneath it.
function palette(d, p, x, y, w, { min = 84, code = 15, track = 0.1 } = {}, dry) {
  const gap = 3, sig = (p.signature || []).slice(0, Math.max(1, Math.floor((w + gap) / (min + gap)))); if (!p.signature?.length) return 0;
  const room = w - gap * (sig.length - 1), wt = sig.map(([, pc]) => Math.sqrt(pc));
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
  // A name longer than a whole line is cut to it (the line keeps room for the separator after it).
  const cut = (s) => { const room = max - sepW(); d.f(`500 15px ${BAR}`, split ? 0.14 : 0.18); return d.fit(s.toUpperCase(), room); };
  const segW = (s) => d.f(`500 15px ${BAR}`, split ? 0.14 : 0.18).w(cut(s));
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
    const t = cut(s); d.f(`500 15px ${BAR}`, split ? 0.14 : 0.18, col); cx += dry ? d.w(t) : d.t(t, cx, base);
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
  // and the column's width unbroken; past that it breaks and stops at three lines (setName).
  const figH = figs(d, p, glyphs, x2 + G, top, c2, {}, true), filmH = film(d, p, x3 + G, top, c3, {}, true);
  const bare = head(d, p, X, top, c1, {}, true);
  const H = Math.max(figH, filmH, bare + nameH({ px: 36, ls: ['X'], lh: 1.05 }));
  const name = setName(d, p.place || p.city, c1, { big: 36, small: 22, lh: 1.05, room: H - bare - 15 });
  const h = Math.max(bare + nameH(name), figH, filmH);
  if (!dry) {
    head(d, p, X, top, c1, { name }); figs(d, p, glyphs, x2 + G, top, c2); film(d, p, x3 + G, top, c3);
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
    // The path beneath the palette keeps clear of the sign, wrapping after a separator if it must.
    const pmax = IW - sw - 36, ph = path(d, p, crumbs, 0, 0, { dry: true, max: pmax }).h;
    fh = 29 + 18 + Math.max(34, ph);
    if (!dry) {
      d.dots(X, fy, X + IW, fy);
      palette(d, p, X, fy + 18, IW);
      const mid = fy + 18 + 29 + 18 + 17;
      path(d, p, crumbs, X, mid - 8, { max: pmax });
      sign(d, mark, X + IW, mid - 17, 'right');
    }
  }
  return 1 + 24 + h + 24 + 18 + fh + 22;
}

// Beside a portrait: the same groups in the same order down a 440 px column, on one rhythm from top
// to bottom (the room left over shared equally between them), the foot flush left.
function column(d, p, crumbs, glyphs, mark, PW) {
  const X = PW + 40, IW = COL - 80, TOP = 44, BOT = LONG - 38, RULE = 26;
  const FIGS = { cols: 2, num: 46, gap: 56, rowGap: 22, spread: false };
  const rest = [
    figs(d, p, glyphs, X, 0, IW, FIGS, true),
    film(d, p, X, 0, IW, { cols: 3 }, true),
    (p.signature?.length ? 6 + 8 + 14 + 24 + 22 : 0) + 34 + 22 + path(d, p, crumbs, X, 0, { split: true, dry: true, max: IW }).h,
  ];
  // The name sets itself smaller, 38 px down to 28, before the column runs out of room (setName).
  const bare = head(d, p, X, 0, IW, {}, true);
  const room = BOT - TOP - 2 * RULE - rest.reduce((a, b) => a + b, 0) - bare - 15;
  const name = setName(d, p.place || p.city, IW, { big: 38, small: 28, step: 2, lh: 1.08, room });
  const hs = [bare + nameH(name), ...rest];
  const free = Math.max(0, BOT - TOP - hs.reduce((a, b) => a + b, 0) - 2 * RULE), gap = free / 3;
  let y = TOP;
  head(d, p, X, y, IW, { name }); y += hs[0] + gap;
  d.dots(X, y, X + IW, y); y += RULE;
  figs(d, p, glyphs, X, y, IW, FIGS); y += hs[1] + gap;
  d.dots(X, y, X + IW, y); y += RULE;
  film(d, p, X, y, IW, { cols: 3 }); y += hs[2] + gap;
  if (p.signature?.length) { palette(d, p, X, y, IW, { min: 62, code: 14, track: 0.06 }); y += 28 + 24; d.dots(X, y, X + IW, y); y += 22; }
  sign(d, mark, X, y); y += 34 + 22;
  path(d, p, crumbs, X, y, { split: true, max: IW });
}

// The mark in one ink, as the colophon masks it: its shape, filled with the colour.
export function tint(im, color) {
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
