# Which visible pieces are the site's language, and which are one page's own?

**Asked:** 2026-12-04 · **Status:** open · **Stage:** 2

## Why it was asked

The owner, 2026-12-03 (`requests/2026-12-03-notice-two-scenarios-1-a-general-language.md`, now in
`PRINCIPLES.md`, The look): "notice two scenarios: 1. a general language of the site, we should have a
general design language that unify the visuals, and create familiarity to the user. this refers to
the font usage, size, default animation length and style (e.g. on link text); 2. specific elements
should exist as it serves the special functionality, this might be the masthead, the bestiary map,
such one-off stuffs." On 2026-12-04 they asked for an inventory sorting every visible piece that way
(`requests/2026-12-04-go-with-1-and-4-plus-the.md`, part 1). On 2026-12-02 they asked the same of
"the button / menu / link items. Especially the consistency from palette / reverie / bestiary. Also
the display of tags" (`requests/2026-12-02-use-taste-ui-skill-to-check-ui.md`), and agreed to seven
fixes, six of them still open (`requests/2026-12-02-yeah-i-agree-with-you-on-1.md`: #2 one icon rule,
#3 one hover fill, #5 one page head, #6 tag prototypes and card corners, #7 a guard on type and
spacing literals, #9 the theme's leftovers).

This is a study without prototypes: a reading of the code against the record, so the fixes are
batched once and a signature is never "fixed" by mistake.

## The tests

1. **The language moves onto the scale; a signature keeps what serves its function** (the owner,
   2026-12-03: "Any sweep tags each value first: the language moves onto the scale; a signature keeps
   what serves its function (its labels keep 11 px)").
2. **The five lines** ([0012](../decisions/0012-two-voices-one-behaviour.md)): a name in the serif,
   every other word on a control Barlow; a figure Didot; under the pointer a control answers in place;
   what is on is a one-pixel brass hairline; 10 px corners (6 px for a small rectangle), "An icon is a
   hairline in ink", focus the brass ring. With the later words: "Every link of words ... draws a
   one-pixel line from the left" (2026-11-29); "A row of a table answers as a room of the menu does,
   with a soft, still fill" (2026-11-30).
3. **Simplify, unify, name well** (2026-12-03): "A size or a space belongs to the thing that holds the
   words ... Inherited theme patches are undone at their root rather than patched again."

## How it was read

The source only (`_sass/`, `_layouts/`, `_includes/`, the pages and their scripts), against
`_sass/_components.scss`, the scales in `_sass/_variables.scss` and `_sass/_tokens.scss`, and the
owner's calls in `PRINCIPLES.md`, 0009, 0012, 0013 and the requests. Line numbers are as of master at
`d2abb46`. While it was read, the same day's part 4 (uncommitted then) lifted the treatise's three
labels and the map's count and attribution to 11 px: rows 11 and 19 below, and five of batch C's seven
labels, leave with that change once it is merged. The word card's origin was not among them.

Not drift, whatever the value: anything the owner kept or excepted. Those are the Photobook "as built,
but for the brass focus ring and no label under 11 px" (0013: "The book's own marks and motion are
signatures"); Home's first screen, its board of six tiles and its word (0013, Kept); the cover cards'
gradual rise and one shadow (2026-11-28, 11-29); the word card's own look and 2 px edge (2026-11-28,
12-03); the author's column, its card, lift and coloured marks (2026-11-29); the switch's filled "on"
chip (0012); Palette's Voyages pill on a phone (2026-12-02); the page-type marks in colour in search
(2026-12-02); the contents title in Playfair (`requests/2026-11-29-the-on-this-page-design-is-bad.md`,
later than 0012's Barlow); the Bestiary's paper variants (2026-12-01, "an alternate reality"); glass,
which the owner left out of the seven ("Not 4 (glass)").

Verdicts: **ok** uses the shared piece; **drift** should be the language but is set locally (the
differing value named); **signature** a one-off that serves one page's function.

## The inventory

### Words

| Piece | Where | Kind | Verdict |
|---|---|---|---|
| Eyebrow (spaced-capital label) | Book, colour pages, search, ending, Home, map, Bestiary notes, contents, a post's column date | grammar | **ok**: `eyebrow` in 29 rules (`_sass/**`), 11 px floor, `$tracking-caps` |
| A book's own labels (dial name, frame count, specs, film) | Photobook | signature | **signature** (0013, kept): their 0.2em and 0.18em (`pages/photobook/_bar.scss:203`, `_lightbox.scss:211`) are the book's |
| A date | A post's column (`chrome/_sidebar.scss:110-114`, eyebrow) and a post's, a book's and a voyage in parts' foot (`content/page/_meta.scss:18-27`) | grammar | **drift**: the foot's date is Barlow `$type-text`, sentence case, 0.04em, at 0.65 opacity; 0012's table sets "a label, a caption, a date" as `eyebrow`. One datum in two looks on the same page |
| Word card's "origin" label | A post's word, Home's board | signature (the word card) | **drift** on the floor only: `0.65rem` (`content/_archive.scss:425`), `wn(0.65rem)` (`pages/home/_updates.scss:93`): 10.4 px under 768 px, against "never under 11 px", which the owner keeps for signatures too |
| Section headings at a post's foot ("You might also enjoy", "A Random Word") | Every post with them (`_layouts/single.html:80, 93`) | grammar | **drift**: capitals at `$type-prose` with no tracking (`content/page/_meta.scss:100-104`); 0013 makes a small heading of a section Didot, as "Elsewhere" is. Already a stage 6 task |
| Display title | Hero pages, book cover, colour heads | grammar | **ok** in value, **drift** in form: the hero restates `display-title` (`content/page/_hero.scss:174-181`: `$type-title`, 1, 0.015em) instead of including it; only the book cover (`pages/photobook/_cover.scss:61`) and `colour-head` (`pages/colour/_shell.scss:7`) include it. Invisible today; the owner's #5 |
| A fable's title on its parchment | Every fable (`pages/bestiary/_fable.scss:141`) | unclaimed | see Unclaimed: `clamp(2.1rem, 4vw, 3rem)`, about 51 px at 1440 against every other title's 36.7 px |
| Lede (line under a title) | Heroes, colour pages, tags, 404, proclamation | grammar | **ok** in value; the hero restates it (`content/page/_hero.scss:162-172`) and adds 0.015em the piece lacks |
| Body text | Posts (`content/page/_text.scss:13-25`), About (`pages/_about.scss:45, 62`) | grammar | **ok**: on the ladder |
| A post's own title line | Posts with a written h1 (`content/page/_reading.scss:89`) | grammar | **ok**, but `2rem` is a step the ladder lacks (2026-12-03 change, intended): see batch E |
| Caption, credit | Under a print (book), a hero's credit | grammar / book | **ok** (0012: credit in the serif) |
| Quotation, gloss, quiet panel | Posts, About | grammar | **ok**: the `blockquote`, `.gloss` and `.notice` pieces |
| Theme's centred box | Two posts (Day One, 打工日记) | leftover | **drift**: `.paragraph-center-wrapper` (`content/page/_meta.scss:38-55`), 1em corners and `#24242424` ground, where the quiet panel (`.notice`) is the piece |
| Gradient type | A few posts (`.macaron`, `base/_utilities.scss:412-418`) | unclaimed | see Unclaimed |
| Empty line of a colour page | Palette, Reverie, Drift without script, or before colours are read (`pages/colour/_shell.scss:27-31`) | grammar | **drift**: Didot italic; 0013: "No Didot italic line is left" |
| Atlas popup's voyage name | Voyage's map (`pages/_map.scss:221`) | grammar inside a signature | **drift**: CMU italic 17px; 0013 gives CMU one job, quotation, and a name is Playfair. Already a stage 4 task |

### Controls and links

| Piece | Where | Kind | Verdict |
|---|---|---|---|
| A link in a page's text | Prose everywhere | grammar | **ok**: `prose-link`, and `link-line` on every class-less link (`base/_base.scss:61`) |
| A link of words with a class | Pager title, author's links, Palette's rail list, the book's order, fable notes, colour source | grammar | **ok**: each takes `link-line` (12 rules) |
| Palette's "Palette" label link | A voyage's palette (`pages/colour/_palette.scss:250-253`) | grammar | **drift**: classed, so no line; it answers by colour only |
| Reverie card's place link | Reverie, colour figures (`pages/colour/_palette.scss:597-598`) | grammar | **drift** (small): its `transition: color` replaces the line's own, so the line snaps in instead of drawing over 0.3 s |
| The Bestiary door's notes' links | The door (`pages/bestiary/_door.scss:304-305`) | grammar on paper | **drift**: a border that darkens; the fable's own notes draw the line (`_fable.scss:270`) |
| Onward links | Ending, book, colour pages, fable, About, tags | grammar | **ok**: `onward-links` in 11 rules |
| Previous and next | Every post's foot (`chrome/_navigation.scss:30-113`) | grammar | **ok** in words; **drift** in its chevrons: a mask of `assets/css/images/chevron-left.svg` (stroke 3 in 24, at 1em) draws about 2.1 px, against `$icon-line` 1.5 px |
| The way back (‹) | Masthead (`chrome/_masthead.scss:254-268`) | grammar | **ok**: `line-icon(16px)`, `--control-soft` |
| Pill | Lightbox's way back, Palette's Voyages (phone) | grammar | **ok**: `pill`; it reads `--photobook-button-hover` (`_components.scss:235`), an alias `_docs/components.md` says is gone |
| Round tool | Lightbox, Drift, map | grammar | **ok**: `round-tool`; same alias (`_components.scss:258, 264`); the map sets it darker over tiles (`pages/_map.scss:28-29`) |
| Quiet icon button | Menu, search, subscribe close, Palette's fold and steps | grammar | **ok** |
| Palette's rail steps (‹ ›) | A voyage's palette (`pages/colour/_palette.scss:384-386`, `assets/js/colour/palette.js:285-287`) | grammar | **drift**: text glyphs in Barlow at `$type-heading`, where every other chevron is a hairline (`line-icon`) |
| Interface icons drawn by `_includes/icon.html` | The date on a post (`_layouts/single.html:41`, `_includes/page__dates.html:3, 11`), a voyage in parts (`_layouts/gallery.html:114`), the contents title (`single.html:47`), "A Random Word" (`:80`), "You might also enjoy" (`:93`), the Atlas heading (`_includes/voyage-atlas.html:8`), Reverie's word (`_pages/reverie.html:41`), the map's warning (`_includes/map.html:42`) | grammar | **drift**: filled solid glyphs (`.icon { fill: currentColor }`, `base/_utilities.scss:156-159`); 0012 line 5, "An icon is a hairline in ink", at 1.5 px. The author's links (2026-11-29) and the page-type marks (2026-12-02) are the owner's exceptions |
| Text button | `.btn`, map's tags and popup | grammar | **ok**: `text-button`; the popup's is shrunk to `0.82rem` (`pages/_map.scss:268`) against the piece's `$type-text`: **drift**, small, in stage 4's map controls |
| Tag | A post's and a book's tags, search results, tag pages | grammar | **ok**: `tag` (`content/page/_meta.scss:78`, `pages/_tags.scss:51`), one look. What the owner finds wanting is the tag pages' design (stage 10, `work/r030`), not the piece |
| Page-type mark | Search results; Home's updates | grammar | **ok** (the owner's, 2026-12-02); its shape still comes from the theme's `type-badge-shell` (batch E) |
| 中 / EN switch | Every page in two languages (`chrome/_bilingual-switch.scss`) | grammar | **drift** under the pointer: `rgba($light-gray, 0.08)` (`:79`) where a bare control takes `--control-soft` (white at 0.1). Its joined shape, 10 px and the filled "on" are the owner's |
| Fable's switch | Every fable (`pages/bestiary/_fable.scss:181-212`) | unclaimed | see Unclaimed |
| Segmented toggle | The book's sheet, Palette's order | grammar | **ok** |
| Contents (folded row, table beside) | Posts | grammar | **ok**: Playfair title (owner, 2026-11-29); rows fill with `--control-soft` |
| Menu bar | Every page | signature (masthead) | **signature**: the owner names the masthead as a one-off; its rooms, fills and edges are on the scale |
| Search panel | Every page | grammar | **ok**, but its field and results ease over `0.24s` (`chrome/_search.scss:113, 168`), off the scale (batch E) |
| Subscribe slip's button | Every post | grammar | **ok**: the owner's model card (0012) |
| A table's rows | Posts with tables (`content/_tables.scss:47-49`) | grammar | **drift**: a cell fills with solid `$obsidian-gray` in 0.1 s; a row of a table takes the soft, still fill (2026-11-30), `--control-soft` in 0.3 s |
| Palette's index rows | Palette's door (`pages/colour/_palette.scss:300-304`) | grammar | **drift**: a fill of white at 0.05; the owner, 2026-11-29: Palette's list of voyages answers "with the line, not a fill" ("retire the background change"), as the rail list beside a voyage's palette already does (`:204-209`) |
| Bestiary index rows | The door (`pages/bestiary/_door.scss:111-135`) | grammar on paper | **ok**: a table row, `--control-soft` |
| The map's list of tags | Voyage's map (`pages/_map.scss:417-425`) | inside a signature | **drift**: fills at 0.04 and 0.06; stage 4 (Q25, map-tags) replaces them with a pale brass hairline |
| Code copy, a lyric's block | Posts with code; the 404 (`content/_code-copy.scss:35-37`; `base/_utilities.scss:430-432`) | grammar | **drift**, small: their own grey fills under the pointer |
| Focus ring | Everything | grammar | **ok**: one rule (`base/_base.scss:65-67`); adjusted, never replaced (34 rules include `brass-focus`) |

### Surfaces and marks

| Piece | Where | Kind | Verdict |
|---|---|---|---|
| Cover card | Posts, Voyage, tags, a voyage in parts | grammar (owner's exception) | **ok**: 18 px (2026-12-02), one shadow, the gradual rise (2026-11-28) |
| Card | Home's board, the subscribe slip's focus | grammar | **ok**: `card` |
| Colour plate | Colour figures in posts | grammar | **ok**: 18 px, the scene |
| Word card | Posts, Home | signature | **signature** (2026-11-28, 12-03) |
| Subscribe slip | Every post | grammar | see Unclaimed (its 1rem corners) |
| Author's column | Everywhere | owner's exception | **signature** (2026-11-29) |
| A table | Posts (`content/_tables.scss:14`) | grammar | **drift**: 20 px corners (`$radius-soft * 2`); a panel is 10 px. Halving a corner is over the threshold, so shown first (0009, "a table's corner to a card's") |
| Glass | Masthead, pill, specs, search, map, switch | grammar | not judged: the owner left glass out (`blur(4px)` on the switch, `chrome/_bilingual-switch.scss:62`, is noted, not batched) |
| Paper card | The Bestiary's bar, search, slip, notes | Bestiary variant | **ok** |
| Divider | Every page (`base/_base.scss:214-221`) | grammar | **ok** as a line; a post's `---` between passages is still the line, not the ornament (stage 6 holds it) |
| Ornament | The proclamation (`content/_proclamation.scss:166`) | grammar | **ok** |
| The ending (mark, sign-off, links) | Every page that scrolls | grammar | **ok**: `colophon.html`, `onward-links`, eyebrow |
| Dye hero, wash, surface relief, colour shade | Palette, CV, Terms, lightbox, Reverie, Drift, Home's board | grammar | **ok** |
| Colour mark (vat or dot) | Palette, Reverie, Drift | grammar | **ok** (the owner's rule, 2026-12-02) |

### Heads, motion and the one-offs

| Piece | Where | Kind | Verdict |
|---|---|---|---|
| Room head | Overlay heroes, Reverie, Palette, the Bestiary's door | grammar | **ok**: `room-head` (`content/page/_hero.scss:15`, `pages/colour/_reverie.scss:60`), `room-head-column` on Palette |
| Utilities and Ridgway's head | `/utils/`, `/utils/ridgway/` | grammar | **drift** (the owner's #5): `colour-head`, a title and line over no picture, where every other room opens on a room head |
| Hover, generally | Controls | grammar | **ok** where on the two fills; the drift is listed above |
| Card lift | Home's board, cover cards | grammar (owner's exception) | **ok** |
| A picture that grows under the pointer | One post (`.svg-display-center-wrapper`, `base/_utilities.scss:396-410`) | leftover | **drift**: `scale(1.05)`; 0012 line 3, "Nothing moves or grows" |
| A picture filtered under the pointer | One post (`.grey-hover`, `base/_utilities.scss:294-299`) | leftover | **drift**: grayscale to colour over 1.5 s; "never zoomed or filtered on hover" (Photographs) |
| Arrival | Posts (`arrives`), Palette's frames | grammar | **ok**: the owner's amounts with `arrives`; the plain reveal is 12 px over 650 ms (`base/_scroll-animations.scss:11-14`), a literal (batch E) |
| Page change | Every page | grammar | **ok** (`base/_view-transitions.scss`) |
| Chevrons that drift | Home, the ending | grammar | **ok**: `.chevrons` |
| Home's wordmark, monogram, motto, hint, doors | Home | signature | **signature** (0013, kept); the motto in CMU is a motto, CMU's one job |
| Masthead (hide and return, fold to the mark) | Every page | signature | **signature** (the owner, 2026-12-03, by name) |
| The book (dial, switch, sheet, lightbox, specs, sun) | A voyage | signature | **signature** (0013) |
| Reverie's dye and hex; Drift's overture | Reverie, Drift | signature | **signature** (registered) |
| The still map | Voyage, a voyage in parts | signature | **signature** (registered); its labels keep 11 px: legend count `10px` (`pages/_map.scss:455`) and attribution `9px` (`:173`) are **drift** on the floor |
| The Surveyors' Map, the compass rose, the illuminated initial | Bestiary map, door, fable | signature | **signature** (2026-11-30, 12-01; `_docs/components.md`) |
| Screenplay frame, the Projector's logo | The Projector | signature | **signature** (`_docs/components.md`) |
| Proclamation, Nocturne, the Jianfei treatise | One or two posts each | unclaimed | see Unclaimed; the treatise's day labels at `0.56rem`, `0.52rem`, `0.54rem` (`pages/_jianfei-treatise.scss:381, 392, 405`, 8.3 to 9.5 px) are **drift** on the floor |
| Tarot cards | Corners of several pages | signature | **signature**, under review (the owner, 2026-10-01) |
| The cat's bubble | 404, the subscribe slip | signature (in `_components.scss`) | **signature** (the owner's pick, 2026-10-03) |

### Palette, Reverie and the Bestiary, side by side

What the owner asked about on 2026-12-02. The three rooms already share their heads, labels, ways on
and focus; four things still differ.

| | Palette | Reverie | Bestiary |
|---|---|---|---|
| Head | dye hero, `room-head-column` | `room-head` on the dye | the house's hero (2026-12-03) |
| Labels | `eyebrow` | `eyebrow` | `eyebrow` |
| Ways on | `onward-links` | `onward-links` | `onward-links` |
| A list's row under the pointer | the line (rail); **a fill of 0.05 (index)** | dots, a ring | a soft, still fill (a table) |
| A link of words | **"Palette" label: no line** | **place link: the line snaps** | fable notes draw it; **door notes: a border** |
| Step to the next | **‹ › as text** | none | onward words |
| 中 / EN | the house's joined pair | the house's joined pair | **two words, underlined in brass** (Unclaimed) |

## Unclaimed

Neither a shared piece nor a registered signature. Each wants a word, not a quiet fix.

1. **Three post treatments with stylesheets of their own:** the proclamation
   (`content/_proclamation.scss`: Didot capitals spaced 0.12 to 0.5em, its own frame), Nocturne
   (`pages/_nocturne.scss`), the Jianfei treatise (`pages/_jianfei-treatise.scss`: CMU throughout, an
   open call, stage 6). The screenplay and the Projector's logo, of the same kind, are registered in
   `_docs/components.md`; these three are not. Each serves one post's voice, so the lead would
   register them as signatures kept in their page.
2. **The fable's title** (`pages/bestiary/_fable.scss:141`): about 1.4 times every other page's title.
   The ladder of 2026-12-03 kept "signatures' sizes" and left it, but no register names it. Either
   it is the Bestiary's (an alternate reality, 2026-12-01) and is written down, or it takes
   `$type-title`.
3. **The fable's language switch** (`pages/bestiary/_fable.scss:181-212`): two words, the one read
   underlined in brass, the 中 in Song. 0012 kept the switch "a joined pair" because "Connecting the
   two elements indicate they are switchable"; the Bestiary may step away, but "each such piece is a
   named variant in that piece's own styles" (2026-12-01), and this one lives in the fable's partial.
   The owner has seen it (they asked on 2026-12-03 only that 中 come first).
4. **The subscribe slip's corners** (`chrome/_subscribe.scss:58`): 1rem, "matches .word-card" (16 px on
   a phone, 17 px on a desktop), neither a card's 10 nor the scene's 18. The pairing with the word card
   is deliberate and nowhere recorded.
5. **Gradient type** (`.macaron`, `base/_utilities.scss:412-418`) in a few posts: the eye's second
   test refuses "type that is a gradient". It is an author's choice in old posts, so the owner's.
6. **The book's print brightens under the pointer** (`filter: brightness(1.06)`,
   `pages/photobook/_book.scss:108`). The book is kept as built (0013), and the owner's own line says
   prints are "never zoomed or filtered on hover". Two of the owner's calls disagree.

## The drift, ranked by what a reader sees

| # | Drift | Seen by | Batch |
|---|---|---|---|
| 1 | Filled glyphs beside the date, the contents, the post-foot headings, the Atlas, Reverie's word | Every post (twice), every book's end, a voyage in parts, Voyage, Reverie | A |
| 2 | The date in two looks | Every post, every book's end | C |
| 3 | Post-foot headings in undressed capitals | Every post with a word or related posts | C |
| 4 | Pager chevrons at about 2.1 px | Every post's foot | A |
| 5 | Word card's origin at 10.4 px on a phone | Posts with a word; Home's board | C |
| 6 | Palette's index rows fill instead of drawing the line | Palette's door | B |
| 7 | Palette's rail steps as text glyphs | Every voyage's palette | A |
| 8 | 中 / EN hover fill | Every page in two languages, under a pointer | B |
| 9 | A table's 20 px corners and solid hover | Posts with tables | D (corners), B (hover) |
| 10 | Atlas popup's name in CMU italic | Voyage's map, under the pointer | C (stage 4) |
| 11 | Map legend count 10 px, attribution 9 px | Voyage's map | C (stage 4) |
| 12 | Utilities and Ridgway open on a bare head | `/utils/`, `/utils/ridgway/` | D |
| 13 | Bestiary door's notes' links | The door, below the map | B |
| 14 | "Palette" label link; Reverie place link's snap | A voyage's palette; Reverie | B |
| 15 | Code copy and lyric block fills | Posts with code; the 404 | B |
| 16 | The popup's button at 0.82rem | Voyage's map | B (stage 4) |
| 17 | Colour pages' empty line in Didot italic | Without script, or before colours are read | C |
| 18 | One post's grown picture, one's filtered picture, two posts' theme box | Three old posts | E |
| 19 | The treatise's day labels under 11 px | One post | C |
| 20 | Hero restating title and line; literals off the scale; surfaceless corners | Nobody (invisible) | D, E |

## Five batches

**A · One icon rule** (the owner's #2). Every interface icon a hairline at `$icon-line`, or gone:
`_includes/icon.html`'s filled glyphs at the places in row 1 (and `.icon` in
`base/_utilities.scss:156-159`); the pager's chevrons onto `line-icon` (`chrome/_navigation.scss:86-113`);
Palette's rail steps as drawn chevrons (`pages/colour/_palette.scss:384-386`, `palette.js:285-287`).
The author's links and the page-type marks stay as the owner made them. **Claude's**: it brings
surfaces into line with 0012 line 5 and the 1.5 px pick, tier 1, shown before and after. Stage 6
already holds the post-foot part (R15, R22). A glyph that goes rather than being redrawn is shown in
the pull request, and the merge decides it.

**B · One hover fill, one link line** (the owner's #3). Two fills and nothing else:
`--control-soft` for a bare control and a table row, `--control-hover` for glass. Palette's index rows
draw the line (`pages/colour/_palette.scss:300-306`); the switch's hover (`chrome/_bilingual-switch.scss:77-80`);
a table cell's fill and timing (`content/_tables.scss:47-49`); the code copy and lyric fills; the door's
notes' links (`pages/bestiary/_door.scss:304-305`); the "Palette" label link
(`pages/colour/_palette.scss:250-253`); the place link's transition (`:597-598`); the shared pieces
read `--control` and `--control-hover`, not the book's aliases (`_components.scss:235, 258, 264`), the
map's darker tool named as its own. The map's tags and popup button ride stage 4. **Claude's**: each
brings a surface to an accepted call (0012 line 3; 2026-11-29; 2026-11-30), under the threshold, tier
1, shown.

**C · Labels at 11 px, and each face its job** (overlaps the owner's part 4, "five labels under the
11 px floor": the code has seven). The word card's origin (`content/_archive.scss:425`,
`pages/home/_updates.scss:93`), the map's count and attribution (`pages/_map.scss:455, 173`, stage 4),
the treatise's three (`pages/_jianfei-treatise.scss:381, 392, 405`); the foot's date as `eyebrow`
(`content/page/_meta.scss:18-27`); the post-foot headings in Didot (`content/page/_meta.scss:100-104`,
stage 6); the empty line Playfair upright (`pages/colour/_shell.scss:29`); the popup's name Playfair
(`pages/_map.scss:221`, stage 4). **Claude's** to build: each is the owner's own rule (the floor,
0012's table, 0013). The date and the headings change size by more than the threshold, so they arrive
as pictures and the merge is the yes.

**D · One page head, and the corners left** (the owner's #5 and #6). The hero includes
`display-title` and `lede` rather than restating them (`content/page/_hero.scss:162-181`; tier 0, but
for the line's 0.015em, which one of the two keeps is shown). Then versions for the owner: Utilities
and Ridgway on a room head beside today's bare head; the fable's title at `$type-title` beside its own;
the table's corners at 10 px beside 20 (`content/_tables.scss:14`); the subscribe slip at a card's
corner beside the word card's 1rem. **The owner's**: each is a new look or over the threshold. The tag
prototypes of #6 are stage 10's (`work/r030`); the tag piece itself has no drift, and the cover cards'
corners were settled on 2026-12-02.

**E · Literals, leftovers, and a guard** (the owner's #7 and #9). Unseen: the cover card's title in
`em` to `rem` at the same size (`content/_archive.scss:241`; "rem for type", 2026-12-03); durations
off the scale in shared pieces (`chrome/_search.scss:113, 168`; `content/_tables.scss:47`; the plain
reveal's 650 ms; `.toc` on the theme's one-second settle, `chrome/_navigation.scss:428`, and `.page` on its
half-second one, `content/page/_single.scss:140`); corners on things with no surface (`content/page/_single.scss:153, 159`,
`chrome/_bilingual-switch.scss:12`); `type-badge-shell` (`_mixins.scss:142-158`), whose one user
overrides four of its lines (`chrome/_search.scss:207-216`), folded into the type mark; `.btn`'s
modifiers nothing styles (`_layouts/single.html:68`, `_includes/page__hero.html:87`). Seen, and shown:
the grown picture, the filtered picture, the theme box onto the quiet panel (row 18). Then the guard:
the vocabulary ratchet (`scripts/check-vocabulary-ratchet.py`) counts literal font sizes,
letter-spacings and durations against HEAD, with this study's signatures as the files it leaves
alone, and the post's 2rem title line becomes a step or is named. **Claude's**: tier 0, the three old
posts tier 1 with pictures. The script is outside `_plan/`: the main session writes it.

| The owner's item (2026-12-02) | Batch |
|---|---|
| #2 one icon rule | A |
| #3 one hover fill | B |
| #5 one page head (versions) | D |
| #6 tag prototypes and the cover cards' corners | D (corners left: the table, the slip); the tags are stage 10's |
| #7 a guard on type and spacing literals | E |
| #9 the theme's leftovers | E |

## What the code could not settle

- **The Photobook's brightening print** (Unclaimed 6): the owner's "as built" and "never filtered on
  hover" disagree.
- **"You might also enjoy"'s heading**: the owner asked on 2026-11-28 to "bring back the previous
  layout"; whether that took the heading's look back too is not in the request. Stage 6 reads it as
  Didot; the pictures will tell.
- **The fable's switch and title** (Unclaimed 2, 3): a Bestiary variant or drift is the owner's word.
- **Glass**: the switch's 4 px, the search panel's and the map's thicker glass are off the scale, and
  the owner set glass aside ("Not 4").

## The record behind the code

Written down here so the next session does not trust it: `DESIGN-LANGUAGE.md` still says the headings
are coloured ("Not yet built", section 1; they are white, `base/_base.scss:78-83`), and that no page
uses the card, the tag or the text button (section 7; the tag is on every post, the card on Home's
board, the text button on `.btn` and the map). `_docs/components.md` lists two users of the eyebrow
(it has 29) and says the book's aliases are gone (the shared pieces read them).

## What was learned

Most of the site already speaks one language: the labels, the ways on, the focus ring, the heads of the
three colour rooms and the Bestiary, the tags and the cards are the shared pieces. What is left is
small and concentrated in four kinds (icons, a few hover fills, the 11 px floor and the faces' jobs)
and in the theme's leftovers. The pages the owner named, Palette, Reverie and the Bestiary, differ in
four places, all listed.

## What it led to

Five batches, A to E, waiting to be put into stages: A, B, C and E are Claude's to build behind the
gate; D arrives as versions for the owner. Nothing built yet.
