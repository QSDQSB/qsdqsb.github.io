/**
 * Words chosen in a post, shared as a picture (a desktop with a mouse). A glass tool in the margin beside
 * the selection's last line (or C) opens a preview of the card: the words, the post's title above them,
 * on the post's hero blurred and darkened. With Cover on (remembered), the hero itself heads the card
 * as a band, the title set on it. The picture goes alone: the words stay on the page to be copied.
 *
 * The card is 1080 wide and as tall as the words need. The quote is set as the page reads it.
 * Styles: _sass/content/page/_quote-share.scss.
 */

import { share, said } from './share.js';
import { tips } from './photobook/tip.js';

// The card's drawing kit, fetched only when a card is first drawn.
let Draw, inks, room, load, tint, BAR, MARK;
const kit = async () => ({ Draw, inks, room, load, tint, BAR, MARK } = await import('./photobook/card.js'));

const article = globalThis.document?.querySelector('.page__content');   // none under node: the tests load this file

const QFONT = '"Playfair Display", "Songti SC", "Source Han Serif SC", "Noto Serif CJK SC", "STSong", "SimSun", "Noto Serif SC", serif';
const W = 1080, X = 96, IW = W - 2 * X;
const SMALL = 26;   // every line in Barlow capitals (the post's name, the address, the signature): 9 pt on a phone

/* ── Wrapping: Latin words kept whole, Han broken between characters, no stop opening a line ─ */

const NO_START = '。，、；：？！）」』》〉】”’…—·%,.!?;:)]}';
const NO_END = '（「『《〈【“‘([{';

export function tokens(text) {
  const out = []; let sp = false;
  // Words as the browser's dictionary finds them, so 相反 never parts across a line.
  const units = globalThis.Intl?.Segmenter ? [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(text)].map((x) => x.segment)
    : text.match(/[\p{Script=Latin}\p{N}'’\-&@#/]+|\s+|./gu) || [];
  for (const u of units) {
    if (/^\s+$/.test(u)) { sp = true; continue; }
    const prev = out[out.length - 1];
    if (prev && !sp && (NO_START.includes(u[0]) || NO_END.includes(prev.s.at(-1)))) prev.s += u;
    else out.push({ s: u, sp });
    sp = false;
  }
  return out;
}
function greedy(d, toks, w) {
  const lines = []; let cur = '';
  for (const { s, sp } of toks) {
    const next = cur ? cur + (sp ? ' ' : '') + s : s;
    if (!cur || d.w(next) <= w) { cur = next; continue; }
    lines.push(cur); cur = s;
  }
  if (cur) lines.push(cur);
  return lines;
}
// Lines as the page breaks them: { s, last }, last for a line that ends a paragraph or a <br> (U+2028)
// and so is not justified; null marks a paragraph's end, where a gap opens.
export function wrap(d, text, w) {
  const lines = [];
  for (const para of text.split(/\n+/).map((s) => s.trim()).filter(Boolean)) {
    for (const part of para.split('\u2028')) {
      const ls = greedy(d, tokens(part.trim()), w);
      ls.forEach((s, i) => lines.push({ s, last: i === ls.length - 1 }));
    }
    lines.push(null);
  }
  lines.pop();
  return lines;
}

// One line run to width w, as the page's text-align: justify: the room shared between characters, a
// Latin word kept whole and its spaces taking their share.
export function justify(d, line, x, y, w) {
  const units = line.match(/[\p{Script=Latin}\p{N}'’\-.,]+|\s+|./gu) || [];
  const ws = units.map((u) => d.c.measureText(u).width), gap = (w - ws.reduce((a, b) => a + b, 0)) / Math.max(1, units.length - 1);
  if (gap < 0 || gap > d.size * 0.6) { d.t(line, x, y); return; }   // nothing to share, or so much it would open holes
  let at = x; units.forEach((u, i) => { d.c.fillText(u, at, y); at += ws[i] + gap; });
}
const han = (s) => /\p{Script=Han}/u.test(s);

// The quote's size by its length: short words stand large, a long passage settles to reading size.
function quoteSize(text) {
  const n = [...text].reduce((a, c) => a + (/\p{Script=Han}/u.test(c) ? 1 : 0.55), 0);
  return n <= 30 ? 64 : n <= 80 ? 50 : n <= 160 ? 46 : n <= 320 ? 42 : 38;
}

/* ── The card ─────────────────────────────────────────────────────────────────────────────── */

// A photograph from the photo host at another long edge (its renditions: _docs/photos-pipeline.md).
// The page's own copy cannot be drawn on a canvas (it was fetched without CORS), so the card asks for
// one it can: as small as the blur allows, or as wide as the card.
const rendition = (src, size) => src.replace(/(\/t\/[0-9a-f]+\/)\d+\.(webp|jpg|avif)$/, `$1${size}.$2`);
const heroSrc = () => {
  const media = document.querySelector('.page__hero-media');
  return media && getComputedStyle(media).backgroundImage.match(/url\("?([^")]+)"?\)\s*$/)?.[1];
};
async function assets() {
  const src = heroSrc();
  const [hero, mark] = await Promise.all([
    src ? load(rendition(src, 480), true).catch(() => load(src, true)).catch(() => null) : null,   // blurred to 135 px wide: 480 is plenty
    load(MARK).catch(() => null),
  ]);
  return { hero, seal: mark && tint(mark, inks().brass) };
}
let shared;
const page = () => ({
  title: (document.querySelector('.page__title-text') || document.querySelector('.page__title'))?.textContent.trim() || document.title,
  path: location.pathname.split('/').filter(Boolean).map((s) => decodeURIComponent(s).toUpperCase()),
  ground: getComputedStyle(document.body).backgroundColor || '#141414',
});

function quote(d, text, x, y, w, dry, px = quoteSize(text)) {
  const lh = han(text) ? 1.95 : 1.65;
  d.f(`400 ${px}px ${QFONT}`, 0, d.C.ink);
  const ls = wrap(d, text, w); let at = y;
  ls.forEach((l) => {
    if (l === null) { at += px * 0.7; return; }
    const base = at + px * (0.5 + lh / 2) - px * 0.18;
    if (!dry) { if (l.last) d.t(l.s, x, base); else justify(d, l.s, x, base, w); }
    at += px * lh;
  });
  return at - y;
}

// The selection in its order: its words, and any photograph it runs across, as wide as the words.
// One size for all its words, by their whole length.
function body(d, blocks, x, y, w, dry) {
  const px = quoteSize(blocks.map((b) => b.text || '').join('') || 'x');
  let at = y;
  blocks.forEach((b, i) => {
    if (i) at += 48;
    if (b.text) { at += quote(d, b.text, x, at, w, dry, px); return; }
    const r = b.im.naturalWidth / b.im.naturalHeight, h = Math.min(w / r, w * 1.25);
    if (!dry) { d.c.save(); d.c.beginPath(); d.c.roundRect(x, at, h * r, h, 22); d.c.clip(); d.c.drawImage(b.im, x, at, h * r, h); d.c.restore(); }   // the page's 8 px corner as a phone shows the card (390 of 1080)
    at += h;
  });
  return at - y;
}

// Pieces the page draws for itself (a palette, a colour's chips, a chart): the card cannot draw them as
// they are, and their words are labels for the eye beside them, so it leaves them out.
const DRAWN = '.colour-figure, .jf-fig, svg, canvas, iframe, video, [aria-hidden="true"]';

// What a selection holds, in order: runs of words (paragraphs kept apart) and photographs.
function blocks(range) {
  const out = []; let buf = '';
  const flush = () => { if (buf.trim()) out.push({ text: buf.trim() }); buf = ''; };
  const walk = (n) => {
    if (n.nodeType === 3) { buf += n.data.replace(/\s*\n\s*/g, ' '); return; }   // a newline in the source shows as a space
    if (n.nodeType !== 1 || /^(FIGCAPTION|SCRIPT|STYLE|BUTTON|SUP)$/.test(n.tagName) || n.matches(DRAWN)) return;   // SUP: a footnote's number
    if (n.tagName === 'IMG') { flush(); out.push({ img: n.currentSrc || n.src }); return; }
    if (n.tagName === 'BR') { buf += '\u2028'; return; }   // a line break, inside its paragraph
    const block = /^(P|DIV|LI|H[1-6]|BLOCKQUOTE|FIGURE|UL|OL|SECTION)$/.test(n.tagName);
    if (block) buf += '\n';
    n.childNodes.forEach(walk);
    if (block) buf += '\n';
  };
  range.cloneContents().childNodes.forEach(walk); flush();
  return out;
}

function foot(d, P, seal, y, dry) {
  const mid = y + 52;
  if (!dry) {
    d.dots(X, y, X + IW, y);
    const base = mid + SMALL * 0.36;
    let cx = X;
    d.f(`500 ${SMALL}px ${BAR}`, 0.18, d.C.brassLit); cx += d.t('QSDQSB.COM', cx, base);
    const trail = P.path.slice(0, -1);   // the post's own name is already on the card
    for (const [i, s] of trail.entries()) {
      d.f(`500 ${SMALL}px ${BAR}`, 0, d.C.gt); cx += d.size * 0.55; d.t('/', cx, base); cx += d.w('/') + d.size * 0.55;
      d.f(`500 ${SMALL}px ${BAR}`, 0.18, i === trail.length - 1 ? d.C.ink2 : d.C.ink3); cx += d.t(d.fit(s, X + IW - 320 - cx), cx, base);
    }
    // The signature: the mark in brass, then BY QSD, as the site's ending sets them.
    d.f(`500 ${SMALL}px ${BAR}`, 0.22, d.C.ink);
    const tw = d.w('BY QSD'), M = 48;
    d.t('BY QSD', X + IW - tw, base);
    if (seal) d.c.drawImage(seal, X + IW - tw - 18 - M, mid - M / 2, M, M);
  }
  return 52 + 24 + 64;
}

// The card never squatter than a square: a short quote leaves room the band takes (Cover) or that
// sits evenly round the words.
const FLOOR = W;
function cover(d, P, A, text, dry) {
  const base = 560, h = band(d, P, A, text, true, base);
  return band(d, P, A, text, dry, base + Math.max(0, FLOOR - h));
}
function band(d, P, A, text, dry, BH) {
  if (!dry) {
    const c = d.c, r = A.hero.naturalWidth / A.hero.naturalHeight, rr = W / BH;
    const [sw, sh] = r > rr ? [A.hero.naturalHeight * rr, A.hero.naturalHeight] : [A.hero.naturalWidth, A.hero.naturalWidth / rr];
    // The band melts into the blurred room beneath it: its picture faded out by a mask, not painted over.
    const m = document.createElement('canvas'); m.width = W; m.height = BH;
    const mx = m.getContext('2d');
    mx.drawImage(A.hero, (A.hero.naturalWidth - sw) / 2, (A.hero.naturalHeight - sh) / 2, sw, sh, 0, 0, W, BH);
    let g = mx.createLinearGradient(0, BH * 0.4, 0, BH);
    g.addColorStop(0, 'rgba(6,6,8,0)'); g.addColorStop(1, 'rgba(6,6,8,.5)');
    mx.fillStyle = g; mx.fillRect(0, 0, W, BH);
    mx.globalCompositeOperation = 'destination-in';
    g = mx.createLinearGradient(0, BH * 0.45, 0, BH);
    g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
    mx.fillStyle = g; mx.fillRect(0, 0, W, BH);
    c.drawImage(m, 0, 0);
    m.width = 0;
  }
  // The title on the band's foot.
  d.f(`700 64px ${QFONT}`, 0, d.C.ink);
  const tl = wrap(d, P.title, IW).filter(Boolean).slice(0, 2).map((l) => l.s);
  if (!dry) tl.forEach((l, i) => d.t(l, X, BH - 40 - tl.length * 64 * 1.1 + 64 * 0.86 + i * 64 * 1.1));
  let y = BH + 72;
  y += body(d, text, X, y, IW, dry);
  y += 88;
  return y + foot(d, P, A.seal, y, dry);
}
function words(d, P, A, text, dry) {
  const qh = body(d, text, X, 0, IW, true);
  const natural = 120 + SMALL + 56 + qh + 96 + foot(d, P, A.seal, 0, true);
  const extra = Math.max(0, FLOOR - natural);
  let y = 120;
  d.f(`500 ${SMALL}px ${BAR}`, 0.22, d.C.brassLit);
  if (!dry) d.t(d.fit(P.title.toUpperCase(), IW), X, y + SMALL * 0.75);
  y += SMALL + 56 + extra / 2;
  y += body(d, text, X, y, IW, dry);
  y += 96 + extra / 2;
  return y + foot(d, P, A.seal, y, dry);
}

// Every cover brought to one brightness, so a night photograph still shows as a blurred picture and a
// bright one is held as dark: its mean light measured on a few pixels, then scaled to LIGHT.
const LIGHT = 30;   // of 255
function level(ctx, w, h) {
  const s = document.createElement('canvas'); s.width = s.height = 16;
  const x = s.getContext('2d', { willReadFrequently: true }); x.drawImage(ctx.canvas, 0, 0, 16, 16);
  const a = x.getImageData(0, 0, 16, 16).data; let l = 0;
  for (let i = 0; i < a.length; i += 4) l += 0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2];
  l /= a.length / 4;
  if (l > LIGHT) { ctx.fillStyle = `rgba(6,6,8,${1 - LIGHT / l})`; ctx.fillRect(0, 0, w, h); }
  else if (l > 1) {   // lifted by adding the room to itself, hue kept; never more than doubled
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, LIGHT / l - 1); ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
  }
}

export async function draw(bl, withCover = false) {
  const text = bl.map((b) => b.text || '').join('\n');
  await kit();
  shared ||= assets();
  const base = await shared, P = page(), C = inks(), src = withCover && base.hero && heroSrc();
  const A = src ? { ...base, hero: await load(rendition(src, 1280), true).catch(() => base.hero) } : base;   // the band: as wide as the card
  await Promise.all([
    document.fonts?.load(`400 48px ${QFONT}`, text), document.fonts?.load(`700 64px ${QFONT}`, P.title),
    document.fonts?.load(`500 16px ${BAR}`),
  ]);
  bl = (await Promise.all(bl.map(async (b) => (b.img ? { im: await load(rendition(b.img, 960), true).catch(() => null) } : b)))).filter((b) => b.text || b.im);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d'), d = new Draw(ctx, C);
  const make = withCover && A.hero ? cover : words;
  cv.width = W; cv.height = Math.ceil(make(d, P, A, bl, true));
  ctx.fillStyle = P.ground; ctx.fillRect(0, 0, W, cv.height);
  // The card on the post's own cover, blurred and darkened (the lightbox's room).
  if (base.hero) { room(ctx, base.hero, W, cv.height); level(ctx, W, cv.height); }
  make(d, P, A, bl, false);
  const blob = await new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('card'))), 'image/jpeg', 0.92));
  cv.width = 0;   // Safari holds a canvas's pixels until it is emptied
  // Named by the post and the quote's first words, so three quotes from one post stay three files.
  const slug = P.path.at(-1)?.toLowerCase().replace(/[^\w-]+/g, '-') || 'post';
  const lead = [...text.replace(/[\s\p{P}\p{S}\u2028]+/gu, ' ').trim()].slice(0, 16).join('').trim().replace(/ /g, '-');
  return new File([blob], `QSD-${slug}${lead ? `-${lead}` : ''}.jpg`, { type: 'image/jpeg' });
}

/* ── The trigger ──────────────────────────────────────────────────────────────────────────── */

const GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11M8.5 7L12 3.5 15.5 7M8.5 10.5H6v9h12v-9h-2.5"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function init() {
  tips();
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'quote-share__tool';
  btn.setAttribute('aria-label', 'Share these words as a picture');
  btn.setAttribute('aria-keyshortcuts', 'C');
  btn.dataset.tip = 'Share · C';
  btn.innerHTML = `${GLYPH}<span>Share</span>`;
  btn.inert = true;   // out of the tab order and unheard while it is not shown
  document.body.append(btn);
  btn.addEventListener('mousedown', (e) => e.preventDefault());   // keep the selection

  let sel = null, range = null, bl = [], timer, down = false;
  const hide = () => { btn.classList.remove('is-on'); btn.inert = true; sel = null; range = null; };
  const update = () => {
    const s = getSelection();
    if (!s.rangeCount || s.isCollapsed || document.querySelector('dialog[open]')) return hide();
    const r = s.getRangeAt(0), at = r.commonAncestorContainer;
    if (!article.contains(at) || (at.nodeType === 1 ? at : at.parentElement).closest(`pre, table, ${DRAWN}`)) return hide();   // code and tables are copied, not quoted; a drawn piece is not words
    const got = blocks(r), text = got.map((b) => b.text || '').join('\n').trim();
    if ([...text].length < 2 && !got.some((b) => b.img)) return hide();
    sel = text || page().title; bl = got; range = r;
    btn.classList.toggle('is-docked', !MARGIN.matches);
    if (MARGIN.matches) place(btn, r);
    btn.classList.add('is-on'); btn.inert = false;
  };
  const open = (byKey) => { if (!sel || document.querySelector('dialog[open]')) return; panel(sel, bl, byKey); hide(); };

  // A drag is read when the button is let go; a selection made with the keys, once it rests.
  document.addEventListener('mousedown', () => { down = true; });
  document.addEventListener('mouseup', () => { down = false; setTimeout(update); });
  document.addEventListener('selectionchange', () => { clearTimeout(timer); if (!down) timer = setTimeout(update, 180); });
  window.addEventListener('resize', () => { if (range) update(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return hide();
    // C, as the lightbox's Share; a key held with a modifier is the browser's (Cmd+C copies).
    if (e.key.toLowerCase() !== 'c' || e.altKey || e.metaKey || e.ctrlKey || e.target.closest?.('input, textarea, [contenteditable]')) return;
    if (sel) { e.preventDefault(); open(true); }
  });
  btn.addEventListener('click', (e) => open(e.detail === 0));   // detail 0: pressed with a key
}

// In the margin beside the selection's last line, midway between the words and the contents list (or
// the window's edge).
function place(btn, r) {
  const rects = [...r.getClientRects()].filter((q) => q.width > 1);
  if (!rects.length) return;
  const last = rects[rects.length - 1], right = article.getBoundingClientRect().right;
  const toc = document.querySelector('.sidebar__right .toc')?.getBoundingClientRect();
  const edge = toc && toc.width && toc.left > right ? toc.left : Math.min(innerWidth, right + 120);
  btn.style.left = `${(right + edge) / 2 - btn.offsetWidth / 2 + scrollX}px`;
  btn.style.top = `${last.top + scrollY + last.height / 2 - btn.offsetHeight / 2}px`;
}

/* ── The preview panel ────────────────────────────────────────────────────────────────────── */

// Cover, as the reader last left it.
const COVER = 'quote-share:cover';
const remembered = () => { try { return localStorage.getItem(COVER) === '1'; } catch { return false; } };
const remember = (on) => { try { localStorage.setItem(COVER, on ? '1' : '0'); } catch { /* private window: not kept */ } };

// Nothing is drawn until the panel opens (a card takes some 30 ms); everything it made goes when it closes.
function panel(text, bl, byKey) {
  const hero = !!document.querySelector('.page__hero-media');
  let on = hero && remembered(), busy = false;
  const cards = [], card = (c) => (cards[+c] ||= draw(bl, c).catch((e) => { console.warn(e); return null; }));
  const dlg = document.createElement('dialog');
  dlg.className = 'quote-share';
  dlg.setAttribute('aria-labelledby', 'quote-share-head');
  dlg.innerHTML = `
    <div class="quote-share__head">
      <h2 id="quote-share-head">Share these words as a picture</h2>
      <button type="button" class="quote-share__close" aria-label="Close">${CROSS}</button>
    </div>
    <div class="quote-share__card"><img alt="The picture that will be shared"><p class="quote-share__note" hidden>Too long for one picture. Select fewer words.</p></div>
    <div class="quote-share__bar">
      <button type="button" class="quote-share__cover" role="switch" aria-checked="false"${hero ? '' : ' hidden'}><span aria-hidden="true"></span>Cover</button>
      <p class="quote-share__said" role="status"></p>
      <button type="button" class="quote-share__share"${byKey ? ' autofocus' : ''} aria-disabled="true">${GLYPH}<span>Share</span></button>
    </div>`;
  document.body.append(dlg);
  const $ = (q) => dlg.querySelector(q);
  const img = $('img'), note = $('.quote-share__note'), go = $('.quote-share__share'), sw = $('.quote-share__cover'), status = $('.quote-share__said'), urls = [];
  const show = async () => {
    const want = on;
    sw.setAttribute('aria-checked', String(want));
    const f = await card(want);
    if (!dlg.open || want !== on) return;   // the switch moved while this card was drawn
    // A browser draws no picture past its size limit (this Chrome: some 20,000 characters), so a very long selection has none.
    img.hidden = !f; note.hidden = !!f; go.setAttribute('aria-disabled', String(!f));   // still focusable, so the panel opens on Share
    if (f) img.src = urls[+want] ||= URL.createObjectURL(f);
  };
  dlg.addEventListener('click', async (e) => {
    if (e.target === dlg || e.target.closest('.quote-share__close')) return dlg.close();
    if (e.target.closest('.quote-share__cover')) { on = !on; remember(on); status.textContent = ''; return show(); }
    if (!e.target.closest('.quote-share__share') || busy || go.getAttribute('aria-disabled') === 'true') return;
    busy = true; go.setAttribute('aria-busy', 'true');
    try {
      const file = await card(on);
      status.textContent = said(await share({ title: '', url: null, file }), file);
    } finally { busy = false; go.removeAttribute('aria-busy'); }
  });
  dlg.addEventListener('close', () => {
    urls.forEach((u) => u && URL.revokeObjectURL(u)); dlg.remove(); shared = null;
    getSelection().removeAllRanges();   // back to reading
  });
  dlg.showModal(); show();
  if (!byKey) document.activeElement?.blur();   // a tap opens with no ring on the cross; the C key opens on Share
}

// A wide window with a mouse has a margin to stand the tool in; anywhere else it waits at the screen's foot.
const MARGIN = globalThis.matchMedia?.('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
if (article) init();
