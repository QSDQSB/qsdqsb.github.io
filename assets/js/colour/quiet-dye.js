/**
 * A quiet dye: the palette a page's band pours when it has no picture of its own (_includes/page__hero.html,
 * poured by ./dye-hero.js). The owner, 2026-12-05: "a random *not bright* colour … a hue-based algorithm,
 * then a threshold … in this case the title will have high contrast."
 *
 * One hue, drawn from the page's address (so each page has its own, and keeps it from visit to visit), and
 * four shades around it in OKLCH, the space the vat mixes in: a ground, a neighbour a little warmer, a deep, and
 * a drop two steps along the wheel: one colour's family, no contrasting hue. Every shade is held under DARK in lightness and under MUTED in chroma,
 * so the band is night in some colour, never a bright block, and the title's ivory stands on it at 7:1 or more
 * (tests/colour-quiet-dye.test.js reads every one).
 *
 */

export const DARK = 0.36;   // the lightest any shade may be (OKLCH L, 0 black … 1 white)
export const MUTED = 0.07;  // the most colour any shade may carry (OKLCH C): muted, never neon

// The address's hue, 0–360: FNV-1a over its text, so the same page always draws the same colour.
export function hueOf(text) {
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return (h % 3600) / 10;
}

// OKLCH → sRGB, 0–1 per channel (Björn Ottosson's matrices), null when outside the screen's gamut.
function rgbOf(L, C, h) {
  const a = C * Math.cos(h * Math.PI / 180), b = C * Math.sin(h * Math.PI / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
  ];
  if (lin.some((v) => v < -1e-4 || v > 1 + 1e-4)) return null;
  return lin.map((v) => { v = Math.min(1, Math.max(0, v)); return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055; });
}

// A shade at L, C, h as hex: its chroma lowered until the screen can show it.
function hexOf(L, C, h) {
  let rgb = rgbOf(L, C, h);
  for (let c = C; !rgb && c > 0; c -= 0.005) rgb = rgbOf(L, Math.max(0, c - 0.005), h);
  return '#' + (rgb || [L, L, L]).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}

// The palette for a page, in the vat's form: [hex, share] and, for the drop, [hex, share, 1].
export function quietDye(text) {
  const h = hueOf(text);
  return [
    [hexOf(0.27, MUTED * 0.8, h), 46],             // the ground
    [hexOf(0.32, MUTED, (h + 24) % 360), 28],      // a neighbour, warmer by a step
    [hexOf(0.19, MUTED * 0.5, (h + 348) % 360), 18], // the deep
    [hexOf(DARK, MUTED, (h + 40) % 360), 8, 1],    // a drop, two steps along: still its family
  ];
}
