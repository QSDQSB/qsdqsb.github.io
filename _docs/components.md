# Components

The site's shared pieces. They come from the Photobook's design, the site's canonical system,
and live in `_sass/_components.scss`, imported before the pages that use them. A page includes a
piece; it does not restyle it.

**Reuse before you create.** Before writing a label, title, button, pill, glass or row of links
for a new page, find it here. A new piece earns its place only by a need none of these meets. Then
it goes into `_components.scss` with a line in this file, not into the page's own partial. The
palette page once invented its own title, label, links and buttons, near-copies of the book's.
That is what made it look like a different site (2026-09-27).

## Words

| Piece | Mixin | For | Used by |
|---|---|---|---|
| Eyebrow | `eyebrow` | The spaced-capital label above a title or section (never under 11px), spaced `$tracking-caps` (0.22em) as every spaced capital is: onward links, a button in capitals | `.photobook-kicker`, `.colour-kicker` |
| Display title | `display-title` | A page's title, as every hero page and book cover sets it | `.photobook-cover__title h1`, `.colour-head h1` |
| Lede | `lede` | The line under a title, in Playfair upright as every hero's line is (font only; the page sets width and colour). No page sets a line in Didot italic (Q24, 2026-11-27) | `.colour-lede`, `.utils-list p`, a gloss's Latin line, the 404's line, a proclamation's subject |
| Room head | `room-head` (+ `room-head-column($rail, $gap)`) | How a room opens: one height on every room (two thirds of a laptop's screen, half a phone's), the title and its line at its foot, at most one eyebrow above the title and none where the title already says it. The words stand on the left edge of what is read next: a room with a rail beside its column (a list of voyages, a profile) lays its head's row out as its own, an empty box holding the rail open, from the same numbers | `.page__hero--overlay` (every overlay hero), Reverie's opening (`.reverie > .reverie__dye`), the Bestiary's door (its words on the column, its height two fifths on a wide screen so the door stays one screen: the owner's I008); `room-head-column` on Palette's head; the archive's flex row (`_archive.scss`) is the same rule for the profile's shell |
| Onward links | `onward-links` | Spaced-capital links over hairlines, in a wrapping row; no arrow after one | `.photobook-colophon__onward`, `.colour-next`, `.site-colophon__links` |
| Gloss | class `blockquote.gloss` (`content/page/`) | A heading's translation, set beneath it in two lines as an inscription is: the first small and widely spaced, the Latin-script one the `lede` in brass. Written `> 中文 *English*` then `{: .gloss}` | a post whose chapters are named in another language |
| Colour code | `_includes/colour-code.html` (`.colour-code`) | A hex named in a line of prose, a dot of the exact colour before it | posts |
| Quotation | element `blockquote` (`_base.scss`) | Words quoted from elsewhere: set in on both sides, a one-pixel brass hairline at the left, the Latin in CMU Serif italic (the fourth face's one job), the Chinese in Kai where the device has it. No box | every page's `>` in Markdown |
| Quiet panel | class `.notice` and its old colour names (`_notices.scss`) | A note set apart: a hairline frame on a ground a little lighter than the page, ivory words, brass links. No colour, no shadow | posts, About |
| Contents fold | `.toc__toggle` (`_navigation.scss`, `toc-scroll-spy.js`) | Below a wide window a post's contents are one framed row, its label and how many parts; a press opens the list | a post with headings |

## Controls

| Piece | Mixin / class | For | Used by |
|---|---|---|---|
| Pill | `pill` | Glass with a chevron or mark and a label, in a control's corners of 10 px (0009, pick 2; Q17; the name is kept from when it was a pill): the way back, a menu | `.photobook-lightbox__back`, `.palette-page__menu` |
| Brass focus | `brass-focus` | The keyboard's mark: a brass ring set off the edge, `:focus-visible` only. Set once on every control by `:focus-visible` in `_base.scss`; a control adjusts it (an inset offset in a clipped bar, the fable's brass on parchment) and never replaces it | everything that takes focus |
| Round tool | `round-tool` | A full-screen viewer's tools, top right: slideshow, specs, picture only, the way to the book. A 40 px square of glass in a control's corners of 10 px (0009, pick 2; Q17; the name is kept from when it was a disc) | `.photobook-lightbox__tool`, `.colour-drift__tool` |
| Quiet icon button | `icon-button-quiet($size)` | A bare mark in the label's ink; under the pointer a soft fill in a control's corners of 10 px (0012) | `.palette-voyages__fold`, `.palette-rail__step`, the menu bar's search and overflow buttons |
| Segmented toggle | class `.photobook-sheet__order` | Two or three exclusive choices in spaced capitals (Sequence / Colour) | the book's sheet, the palette page |
| Tooltip | `data-tip` (+ `data-tip-side`), `assets/js/photobook/tip.js` | Naming an icon control after a pause; pointer only | masthead ‹, lightbox, colophon, rail |
| Palette strip | class `.palette-strip` | A palette as a thin bar with its hex codes | specs panel, colophon |
| Colour mark | `vat()` (`assets/js/colour/vat.js`) / a flat dot | **The rule (the owner, 2026-12-02):** a round, blurred vat stands for a set of colours (a voyage's or a photograph's palette); a flat dot stands for one exact colour (a hex). Never the other way round | Palette's rail, list and cards (vats); Reverie's Nearby and Drift's colour (dots) |
| Tag | `tag` (+ `tag-lit`) | One look for every tag: ink, a one-pixel line, no fill and no colour, a small rectangle's 6 px corners (2026-12-02); under the pointer it only brightens (0009). Its emoji in its own span, hidden from a screen reader, then the bare name | the specimen page; a post's and a voyage's tags (`_includes/tag-list.html`); search results (`lunr-store.js`); the tag pages' line, "All" first, as many as fit, then "+N" unfolding the rest beneath it (`_includes/tag-page.html`, `tag-page.js`; the owner's pick A, 2026-12-02) |
| Line icon | `line-icon($size)` | Every interface mark (a chevron, a cross, a viewer's tool, the search mark) drawn at `$icon-line` (1.5 px, the owner, 2026-12-02) whatever its drawing's scale (`vector-effect: non-scaling-stroke`) | the pill, the round tool, the quiet icon button, the masthead's ‹ and search, the Photobook's dial, the map's tools |
| Type mark | class `.search-result__type` (`_search.scss`), marks in `lunr-store.js` (`searchTypeMarks`) | A page's type where types mix: its mark (Phosphor, bold, 16 px, so a 1.5 px line) and its word in the type's colour (`--type-post`, `--type-voyage`, `--type-fable`, `--type-portfolio`, `--type-other`, in `_tokens.scss`; darker on the Bestiary's paper), a hairline in it, no fill, a small rectangle's 6 px corners (the owner, 2026-12-02, I009). The marks live in `_data/type_marks.yml` | search results, in colour; Home's Recent Updates, in the word's ink (`.wn-kind`) |
| Text button | `text-button($quiet)` (+ `text-button-lit`, `-pressed`, `-unavailable`) | A button with words: a rounded rectangle of 10 px, solid (a glass-white fill) or quiet (none until the pointer); never a pill (0009, pick 2), save a word in spaced capitals beside a mark, which is the worded pill | the specimen page; the chrome's buttons as they move onto it (stage 2) |
| Worded pill | `worded-pill` | A control that carries its word in spaced capitals beside a mark: a pill, its ends rounded because the word is in it. A panel's one action takes `var(--control)` and the brass | the quote panel's Share (`.quote-share__share`), and the same pill at a phone's foot that opens it (`.quote-share__tool.is-docked`), on the panel's glass |
| Switch | `switch` | On or off, as a worded pill with a small track and knob before its word; `role="switch"` and `aria-checked` say which, the track turns brass when on. The panel's switches are this piece | the quote panel's Cover (`.quote-share__cover`) |

## Surfaces

| Piece | Mixin | For | Used by |
|---|---|---|---|
| Bar glass | `glass-bar` | The darkened glass controls sit in over a photograph | the Photobook's dial and switch |
| Paper card | `paper-card` | The Bestiary's paper as a surface: its ground, a hairline in its first ink, a lighter line of paper inside, no shadow and no blur; reads `--fable-ink` and `--fable-ground` | the menu bar, search panel and subscribe slip on Bestiary pages; the door's notes |
| Card | `card($large)` (+ `card-lifted`) | A picture that is a way in: corners of 10 px, or 18 px where it is the scene; a short shadow at rest; under the pointer and focus it lifts as one object in 0.3 s; still where motion is off (0009) | the specimen page; Home's cards in stage 4 |
| Surface relief | `surface-relief` | A flat colour field given a surface: wall or canvas relief under a raking light (a still SVG tile, soft light) | Reverie's opening, a colour's lightbox frame, Drift's colour |
| Wash | `wash` (+ `wash-layer($duration, $grow)`) | A room lit by a picture's colour, crossfading layer to layer (`assets/js/photobook/wash.js`) | the lightbox, the palette page's room, Drift's room; the Bestiary door's hero (a cover over the painting, 0.6 s, still) |
| Dye hero | class `.page__hero-media--dye` (`_components.scss`) + `assets/js/colour/dye-hero.js` | A hero with no photograph of its own: a palette's dye vat poured across the overlay hero's whole width, in place of its picture, with the title and line on it as on any hero. A script calls `dyeHero(media, palette, { seed })`, and again with another palette to lay the new dye over the last through the wash's crossfade (at once with motion off). A page with no script of its own writes the palette on the media, `data-dye='[["#hex", share], …]'` (and `data-dye-seed`), and loads the module: poured once, still. Without WebGL, the still every vat falls back to | QSD's Palette (the door's frame's colours, then each voyage's); CV and Terms, poured from About's hero picture (stage 14) |
| Specs band | `photobook-specs-band($columns, $padding)` | A frame's specs as a low band across a width, in three columns: the place and the camera; the figures with the film strip; the settings, flowing into as many columns as fit | the lightbox, beneath the print; a frame's plate in a post's column |
| Colour shade | `colour-shade` (a `::before`) | The shade at a colour field's foot, as deep as its colour needs (`--shade`) for ivory words, measured up from the foot | a colour field (`colour-field`); Home's What's New scrim |
| Plate | class `.colour-plate` (`pages/colour/`) | A piece of a colour page set in a post: a card on a card's short shadow, as wide as the column, its head naming the page (onward link), its foot a small hint. A frame's plate (`.frame-plate`) holds one print over its specs, the lightbox's own (`assets/js/photobook/specs.js`), as a band where the column is wide (`photobook-specs-band`, `_components.scss`) | the colour figures in a post (`_includes/colour-figure.html`, `assets/js/colour/figures.js`) |
| Folded frames | class `.colour-frames` (`pages/colour/`), a native `<details>` | A voyage's frames in a post: folded, a contact strip of small prints over their palette bars; opened on a press, the palette page's cards | the frames figure (`assets/js/colour/figures.js`) |

## Marks

| Piece | Mixin | For | Used by |
|---|---|---|---|
| Ornament | `ornament` | A lozenge on a brass rule, drawn on an `<hr>`, only between passages of prose (0009, picks 8 and 9) | the specimen page; a post's `---` in stage 6 |

Every piece is drawn in every state on the specimen page (`_specimen/`, built by
`npm run visual:build` only and shot by the UI check, section by section), so a change to a piece
shows there before any page adopts it.

## The way back

The masthead's ‹ stands only inside a section (the owner, 2026-12-02): a voyage's part, a voyage's
palette, Reverie, Drift, a fable, the Bestiary's map. A section's own door (Palette's index, the
Bestiary's, Posts, Voyage) has none; the browser's Back serves there. On a narrow screen the bar keeps
the room the page belongs to in sight and lets the others go into the overflow menu first
(`jquery.greedy-navigation.js`).

Palette's Voyages control is a spaced-capital label with a fold button beside the list on a wide
screen and a glass pill (`pill`) on a phone, where the list folds away: a difference the owner kept
(2026-12-02).

## Inks and glass

On `:root`, in `_sass/_tokens.scss`: `--ink`, `--ink-2`, `--ink-3` and `--line`; `--glass` and
`--glass-edge`; a control's fill, `--control` and `--control-hover`. Every page uses these names; the
Photobook's old aliases are gone. The sun's gold (`--photobook-gold`) stays the book's own.

## Scales

In `_sass/_variables.scss`, as [0002](../_plan/decisions/0002-one-control-vocabulary.md) amended by
[0009](../_plan/decisions/0009-how-much.md). A new value takes a step; a literal is a step not yet named.

<!-- scales:begin (made by scripts/components-scales.mjs: edit the steps, not this table) -->
| Scale | Steps |
|---|---|
| Corners | `$radius-soft` `10px` a control, a card, a panel (0009, pick 2) · `$radius-none` `0` a print (0009, pair 1) · `$radius-hair` `3px` (0002) · `$radius-picture` `8px` a picture inside an article (0009, pick 7) · `$radius-large` `18px` a card that is the scene (0009, pick 1) · `$radius-small` `6px` a small rectangle under 32 px tall (a tag, a type mark, the site's small buttons; the e-mail's own look keeps its own) (the owner, 2026-12-02) · `$radius-pill` `999px` (0002) · `$radius-round` `50%` dots and discs, never a control (0002; 0012) |
| Words | `$type-label` `max(0.62rem, 11px)` spaced capitals (an eyebrow, a frame's number, a spec's name), never under 11 px · `$type-small` `max(0.72rem, 12px)` the small print (a caption under a print, a value in the specs, a note) · `$type-text` `0.9rem` a control's words (a pill, a tag, a text button), a date, a table, a card's line · `$type-body` `1rem` words at rest outside a post · `$type-prose` `1.125rem` a post's text · `$type-heading` `1.3rem` a small heading, a card's title, an h3 · `$type-section` `1.5rem` an h1 and an h2 · `$type-display-l` `2.75rem` only as the top of a fluid size · `$type-title` `clamp(1.45rem, 1.1rem + 1.25vw, $type-display-l)` every page's title · `$type-lede` `clamp(1.02rem, 1.34vw, 1.34rem)` the line under a title · `$type-lede-phone` `clamp(0.9rem, 3.15vw, 1.04rem)` the line under a title, on a phone · `$tracking-caps` `0.22em` spaced capitals (a label, an onward link, a button in capitals) · `$tracking-caption` `0.18em` a caption's capitals · `$tracking-small` `0.06em` the small print's spacing, with $type-small |
| Durations | `$duration-fast` `0.15s` (0002) · `$duration-base` `0.3s` a hover, a card's lift (0009, pick 5) · `$duration-slow` `0.6s` a print developing, a panel moving (0002) · `$duration-arrive` `0.7s` words arriving (0009, pick 6) · `$duration-cover` `1s` the wide cover's words, on $cubic-bezier-smooth (0002, narrowed by 0009) · `$duration-scene` `1.1s` a room's light, an opening, and over (0002) |
| Fills | `--control-hover` `rgba(255, 255, 255, 0.16)` a glass control under the pointer (the round tool, the pill, the text button) · `--control-soft` `rgba(255, 255, 255, 0.1)` a bare control under the pointer (the menu's rooms, the quiet icon button, search) |
| Shadows | `$shadow-rest` `0 6px 18px rgba(0, 0, 0, 0.45)` a card at rest (0009, pick 3) · `$shadow-lifted` `0 14px 32px rgba(0, 0, 0, 0.5)` a card under the pointer (0009, the lead's) |
| Glass | `$glass-blur` `blur(14px) saturate(1.2)` the default glass (0009, pick 11) · `$glass-blur-thin` `blur(6px)` a small mark over a picture or code (0009, pick 11) |
| Lines | `$icon-line` `1.5px` a chevron, a cross, a viewer's tool, the search mark (the owner, 2026-12-02) |
| Depth | `$z-base` `1` (0002) · `$z-sticky` `20` (0002) · `$z-masthead` `40` (0002) · `$z-overlay` `60` (0002) · `$z-modal` `100` (0002) · `$z-tip` `1000` (0002) |
<!-- scales:end -->

The table is written from the steps' own comments in `_sass/_variables.scss` and `_sass/_tokens.scss`
(`node scripts/components-scales.mjs`; the gate's "Catalogue's scales" fails when they part). Beside it:

- `check-vocabulary-ratchet.py` refuses a new corner, curve, blur, focus ring, layer or spaced capital
  written by hand.
- 0002's `control` glass depth (12px) is folded into `$glass-blur`: the masthead's two buttons, the round
  tool and the hover tip are on it. The Photobook's bar and panel (18px, 24px) are inherited as built.

## Motion

- **Two curves.** `$cubic-bezier-standard` and `$cubic-bezier-smooth` in Sass. Scripts read them as
  `--ease-standard` and `--ease-smooth` from `:root` (`_tokens.scss`). Don't write a `cubic-bezier(…)`
  in a script. The wide cover's words fade in on `$cubic-bezier-smooth`. Older rules still hold
  others (`$cubic-bezier-settle` through `$transition-settle` (0002), `$nav-shell-ease`, bare
  `ease`, literals); C04 brings them onto these.
- **Page changes.** The page fades out and in over 0.3 s, its content over 0.4 s, both on the
  standard curve; the masthead goes with the page, unnamed, so its glass keeps blurring what is under it (`_view-transitions.scss`). The palette page's
  voyage-to-voyage change goes out over 0.3 s on the standard curve and comes in over 0.4 s on the
  smooth one (`assets/js/colour/palette.js`).
- **Content arriving.** The `reveal-on-scroll` / `is-visible` classes (`_scroll-animations.scss`,
  `assets/js/scroll-animations.js`). With `arrives`, a page's blocks of text take the owner's
  amounts (0009, pick 6): up from 28 px over 0.7 s, the rise on the smooth curve, those that come
  into view together 0.12 s apart. Without it, as on Palette's frames, a 12 px fade-up.
- **Endings.** `colophon.html` (`.site-colophon`, `content/page/_ending.scss`) ends every page that scrolls, Home included (in its last panel): a one-pixel rule, the house's hairline mark in brass, the page's sign-off as a label (front matter `signoff:`, else "Presented by QSD."; a book's is "Shot by QSD."), then the sections, Subscribe, RSS and Terms. A viewer that does not scroll sets `colophon: false` (Drift). Nothing else signs a page off.
- **Stillness.** Every motion stops under `prefers-reduced-motion` and `html.motion-off`.

## Signatures kept in their page

- **The illuminated initial** (the Bestiary's): a fable's story opens on its first letter two lines deep, Playfair bold in the fable's own brass, English only (`_sass/pages/bestiary/`, `.fable__text`). Not grammar: no other page has one.
- **The screenplay frame** (The Projector's): a quoted page of a film script typed in Courier Prime inside a hairline, the attribution set into its top edge, speakers, directions and lines each at their own indent (`_sass/content/_screenplay.scss`, `figure.screenplay`). Not grammar: no other page has one.
- **The Projector's logo** (that post's): its letters as an inline svg, coming on left to right as the block arrives (`_sass/content/_screenplay.scss`, `.projector-logo`). Not grammar.
