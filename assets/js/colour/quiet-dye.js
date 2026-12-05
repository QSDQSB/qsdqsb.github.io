/**
 * A quiet dye: what a page's band pours when it has no picture of its own (_includes/page__hero.html,
 * poured by ./quiet-band.js). The owner, 2026-12-05: "a random *not bright* colour … the title will
 * have high contrast", then: "should come from the site's real dry vats, not generated colours".
 *
 * So it is one of QSD's Palette's dry vats, a photograph's own (/assets/vats.json), drawn by the page's
 * address (FNV-1a over its text, so each page keeps its vat from visit to visit), with that vat's own
 * colours, in its own order, at its own shares, seen in less light: every colour darkened by one factor,
 * as if mixed with black, so its hue stays and the colours stay as light as one another as they were;
 * then muted by one factor if the most colourful is still loud. Every colour ends under DARK in lightness
 * and under MUTED in chroma (OKLCH, the space the vat mixes in), so the band is night in the photograph's
 * colours, never a bright block, and the title's ivory stands on it at 7:1 or more
 * (tests/colour-quiet-dye.test.js reads every vat).
 */

export const DARK = 0.36;   // the lightest any colour may be (OKLCH L, 0 black … 1 white)
export const MUTED = 0.07;  // the most colour any may carry (OKLCH C): muted, never neon

// FNV-1a over the address's text: the same page always draws the same number.
export function fnv(text) {
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h;
}

const toLin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toSrgb = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

// sRGB hex → OKLCH [L, C, h°] (Björn Ottosson's matrices).
export function lchOf(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => toLin(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}

// OKLCH → sRGB, 0–1 per channel, null when outside the screen's gamut.
function rgbOf(L, C, h) {
  const a = C * Math.cos((h * Math.PI) / 180), b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
  ];
  if (lin.some((v) => v < -1e-4 || v > 1 + 1e-4)) return null;
  return lin.map((v) => toSrgb(Math.min(1, Math.max(0, v))));
}

// A colour at L, C, h as hex: its chroma lowered until the screen can show it, its hue and lightness kept.
function hexOf(L, C, h) {
  let rgb = rgbOf(L, C, h);
  for (let c = C; !rgb && c > 0; c -= 0.005) rgb = rgbOf(L, Math.max(0, c - 0.005), h);
  return '#' + (rgb || [0, 0, 0]).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}

// A vat seen in less light: [[hex, share], …] → the same, every colour under DARK and MUTED.
export function darken(vat) {
  const lch = vat.map(([hex]) => lchOf(hex));
  const k = Math.min(1, DARK / Math.max(...lch.map(([L]) => L)));      // one factor for every colour
  const loud = Math.max(...lch.map(([, C]) => C * k));
  const quiet = loud > MUTED ? MUTED / loud : 1;                       // and one more if still loud
  return vat.map(([, pc], i) => [hexOf(lch[i][0] * k, lch[i][1] * k * quiet, lch[i][2]), pc]);
}

// The vats as /assets/vats.json lists them (["gallery/slug", "hex", share, …]) → [{ id, vat }].
export const vatsOf = (rows) => rows.map(([id, ...cs]) => ({ id, vat: cs.flatMap((c, i) => (i % 2 ? [] : [[`#${c}`, cs[i + 1]]])) }));

// The page's vat: which photograph it is, and its colours darkened. Null with no vats.
export function quietDye(text, vats) {
  if (!vats?.length) return null;
  const { id, vat } = vats[fnv(text) % vats.length];
  return { id, dye: darken(vat) };
}
