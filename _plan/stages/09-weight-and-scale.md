# Stage 9 · Weight and scale

**Status:** planned. Runs beside the others. **Tier:** 0.

## Goal

A site that stays fast as the archive grows. Implements
[0004](../decisions/0004-budgets-that-only-fall.md) and the rest of
[0003](../decisions/0003-stylesheet-organisation.md).

## Scope

- [ ] `scripts/check-budgets.mjs`, with the baseline measured when it is written.
- [ ] S02 · Heroes through the cover renditions, preloaded; the depth texture capped.
- [x] S08 · Done 2026-12-03: Font Awesome is gone (its 73 KB stylesheet, 21 KB compressed, blocked every page; its solid and brands fonts were 158 KB and 119 KB). The sixteen glyphs the site can show (eleven render today) are inline SVG from `_includes/icon.html`, traced from the shipped woff2 into `_data/icons.yml`, so each is the same glyph in the same box (compared on every built page, pixel for pixel at 8×: sub-pixel anti-aliasing only). A post's HTML grows by about 3 KB compressed. `$fa-font-path` is `$font-path`. As first written: Font Awesome replaced by an inline sprite of the glyphs used (about 35).
- [ ] S12 · Each frame's own `sizes`, kept right after a film change.
- [ ] S17 · Scripts loaded where they are used; Photobook modules preloaded.
- [ ] A07 · The colour atlas and `frames.json` sharded by voyage where a page needs one voyage.
- [ ] A06 · The Photobook's four scale limits, or a designed ceiling for a book (in the queue when
      a book nears 100 frames).
- [ ] C11 · One shared module for the colour pages' keys, way back and rendition choice.
- [x] A04 · Closed 2026-12-03 by the owner, in session: "None: one stylesheet" (cut Font Awesome, keep one
      stylesheet, close A04), answering [I011](../ideas/I011-both-yes-to-write-up-loading-each.md)'s question.
      I011 is dropped. What it measured stays there: the shared rules 30 KB compressed of 65, and Font
      Awesome a second sheet of about 21 KB compressed blocking every page, which S08 takes away.
      Measured 2026-12-03 by stage 15's M11: `main.css` 377,186 bytes raw, 63,470 gzip -9, 48,714 brotli
      -q 11, so over 0003's 200 KB raw line; the owner's close stands. Lightning CSS's minifier takes it to
      61,402 gzip (3.3 per cent; brotli 1.5) and is not adopted.
- [ ] S01, second half · Renditions for the 13 post covers outside `images/cover/`.
- [ ] S16 · Three surfaces that repaint for effects that could be composited: measure first.

**From the inbox, sorted 2026-11-27** (tier 0)
- [ ] F058 · `images/posts/all-souls-sun-dial.jpg` is 435 KB at 3250 px for a column of at most
      1200 px, with no smaller rendition for a phone. With S01's second half.
- [ ] F065 · Home's door plates fetch the same bytes as before, only later (Palette's is 1.26 MB): a
      plate is a crop of a wide picture and wants a `sizes` of its own. With S12.
- [ ] F066 · The lightbox, opened from a larger print, still fetches the smaller rendition its mat
      asks for and swaps to it: a wasted fetch. Skipping it changes which file is drawn, so its
      baseline is re-captured with it.
- [ ] F111 · `images/QSDSigils/proclamation-seal.webp` is 78 KB at 720 px and shown at 261 px at
      most: 540 px covers a dense screen.
- F101, F110 · The Chinese font's subset (234 KB on 2026-11-27, shared by the essays and the fables)
  is cut in slices with [stage 6](06-posts-and-about.md)'s batch, where Songti becomes every
  post's face; excerpt-only search for the fables stays here, with A07.

## Design notes

- S08 changes how icons are drawn. If any glyph looks different it is tier 1 and is shown.
- Measure paint timings by hand in a visible browser before and after S02 and S08; the audit could
  not (its browser pane was hidden).

## Exit

Every budget in 0004 is lower than on 2026-10-01 and the checker is in the gate.
