# I012 · A share card with the specs, for palette, reverie and voyage

**Status:** raw · **Raised:** 2026-12-04 by the owner · **Stage:** none yet

## In the owner's words

> Should we bring a share button to allow shareable image generation for palette / reverie / voyage? The basic idea follows from what's displayed in in the naming of light; The generated image should be CONTAIN the specs. We can attach the ownership qsdqsb.com , breadcrumb, metadata, etc. thoughts?

## Verdict

## Made explicit

**New, or a widening?** A widening, and two thirds of it is already answered. The voyage part was
built from this file on 2026-12-04 and 2026-12-05: Share in the lightbox, `assets/js/share.js`, a
frame's card drawn in the reader's browser (`assets/js/photobook/card.js`), feature `share`, journeys
`share` and `share-saved`; the same kit then drew a post's words (`quote-share.js`). What is left,
palette and Reverie, is the ground of [I001](I001-a-palette-shareable-as-an-image.md) and
[stage 8](../stages/08-palette-as-image.md) (a palette as an image, sent by readers, a photograph
allowed: the owner, 2026-10-01), widened to Reverie. And the frame card's ten rounds have settled
most of what stage 8's study was planned to find: the codes go on the card (round 4), the address
leads the path and the mark signs it (round 5), the card stands in the lightbox's room on its glass
(rounds 7 to 10), it is drawn in the reader's browser and handed over by one module, drawn ahead so
Safari counts the tap. So this file is shaped as the rest of I012: a card for a palette and a card
for a colour, from the pieces the frame card already has. Whether that retires stage 8's study is
question 5.

**The sentence, read every way it honestly can be.** The readings taken are the lead's.

- **"a share button"**: a control on each page; one control for the whole site (the masthead); a
  key; a long press. Taken: one quiet icon button on each page, with the share glyph every trigger
  already uses and the tooltip "Share", as the owner took for the lightbox on 2026-12-04 (the record
  below says why the masthead and a long press were turned away then; both reasons hold here).
- **"shareable image generation"**: an image made in the reader's browser at the tap; made at build
  and stored (as `scripts/generate-cover-og.mjs` makes link previews, or `scripts/letter-card.mjs`
  captures the essay's Reverie card for a letter in a headless browser); a screenshot the reader
  takes. Taken: in the reader's browser, by `card.js`, as the frame card is. Made at build cannot
  serve Reverie: any of 16.7 million colours may be asked for, and the atlas alone holds 713
  photographs' colours.
- **"palette"**: a voyage's palette (the page's "QSD's Palette for Rigi"); a single frame's palette
  (its strip); the index of every voyage. Taken: a voyage's, as I001 took it. A frame's palette is
  already on the frame's card, with its codes.
- **"reverie"**: one colour's Reverie (its dye, its hex, its name in Ridgway, the colours nearby,
  the photographs that hold it); the word card on the page; a print opened from Reverie. Taken: the
  colour. Reverie already shows the colour as a frame of the lightbox (`reverie.js`: a painted frame,
  `slug: 'colour'`, its name the hex, its place the Ridgway name, its city "In 14 photographs"), and
  that is where the card begins. A print opened on Reverie is the third reading, and the smallest
  shape: today it has no Share, because the dialog only gets its path on a voyage's page
  (`_includes/photobook/lightbox.html`, `data-crumbs` needs `page.gallery_name`).
- **"voyage"**: a frame of a voyage (built); the voyage itself, its cover, title and line with its
  palette (the card the owner picked for a voyage's letter on 2026-10-17, R008, which
  `letter-card.mjs` draws); a voyage page's palette. The owner read it as a frame ("Let's start with
  image share only for voyage photograph"), and it is built. Whether a voyage also wants its own
  card is question 6.
- **"follows from what's displayed in the naming of light"**: the essay's colour figures (`figures.js`:
  a palette with its blocks and vat, a colour's Reverie card, a frame with its specs), each on a
  plate whose head names the page it is a piece of; the essay's argument, naming a colour; the
  essay's last frame, DSCF5789 over its specs. Taken: the figures. The plate's head that names its
  page is what the card's path already does (QSDQSB.COM / PALETTE / RIGI); the essay's frame figure
  is what the frame card already is.
- **"CONTAIN the specs"**: what the page shows, as data. For a palette: each colour's code and share,
  the accent marked, the voyage and its trip, how many frames it was pooled from. For a colour: its
  hex, its Ridgway name, the colours nearby with their codes, how many photographs hold it, the one
  it was found in and its voyage. Not clock times (PRINCIPLES, Photographs) and nothing a frame's
  camera record holds. I001's turn (no numbers on the image) is overtaken by these words and by
  round 4 of the frame card ("Small HEX code should appear"); taken as the owner's word, not settled
  silently, and named in "Does it fit".
- **"ownership qsdqsb.com, breadcrumb"**: printed on the card. Done once already: the path led by
  the address and the mark with SHOT BY QSD (round 5: "The third is way better").
- **"metadata"**: printed facts (taken: the specs above); or data inside the file (a copyright field
  in the JPEG); or the file's name and the share's title. A canvas writes no metadata, and the apps a
  card goes to (Instagram, WeChat, Messages' previews) strip what a file carries, so what is printed
  is what survives. The name and title follow the frame card: `QSD-Palette-Rigi.jpg`, "QSD's Palette for Rigi". Data inside the file is not taken; it would be a few lines, and is worth nothing
  once an app has stripped it.
- **"thoughts?"**: a request for an opinion. The verdict is it.

**Who it is for.** The person the card is sent to, who has never seen the site: the card has to
stand alone. Then the reader who sends it, and the owner, who may post his own from the same button.

**Its parts**, each a thing that would have to exist:

- a card for a colour: Reverie's painted frame drawn by `frameCard`, the dye where the photograph
  goes, its specs on the glass beneath;
- a card for a palette: a voyage's palette made a painted frame the same way (its dye, as the
  Palette's hero pours it), the colours and their codes as its specs, the round vat beside them;
- one Share button in a voyage's head on Palette and one in Reverie's head;
- the card drawn ahead of the tap, kept for the last few: today that logic lives in the lightbox
  (`cardOf`, `ready`, `cardless`), and a second and third trigger means it moves into `share.js`;
- Share in Reverie's lightbox, for a print opened there and for the colour frame itself;
- two journeys, the feature row, a changelog line.

**What it assumes that may not be true.** That anyone wants to send a palette or a colour (nothing
measures it: the site counts visits, not taps). That the dye drawn into a picture that leaves reads as
this site's and keeps its mist (the hero shows it full width on the page; it has never left in a
file). That a card with no photograph on it holds a stranger's eye. That the 55 voyage palettes are
right enough to send (I001: one had been looked at; the page has since been in front of the owner
for two months).

**What it is not asking for.** A link preview per palette or colour (F038: every palette and Reverie
link previews the same lake; that needs an address a crawler can see for each voyage). A composer or
anything the reader edits. A file fit to print. The index of every palette. Drift, Ridgway's plates.
A portrait card (round 9: "Vertical shots are awkward"; a dye has no orientation of its own, so the
card is landscape).

### The conversation of 2026-12-04, as recorded then

Moved here from "Questions for the owner" and "Next" on 2026-12-06, word for word, so the questions
below are the ones still open.

Asked in the conversation of 2026-12-04, with sample cards (scratchpad renders, nothing on the site):

1. May a single photograph leave on a card? **The owner:** "Let's start with image share only for voyage photograph." So the frame's card first; palette and Reverie wait.
2. Hex codes on palette and Reverie cards? Not reached: those cards wait (answer 1).
3. Landscape or portrait? **The owner:** "landscape photo remain landscape - it should be a narrowed squeeze area for the metadata." The lead had proposed turning the card against the frame (a landscape frame in a 4:5 card, specs beneath); the owner chose the card keeping the frame's own shape, the specs in a narrow band. Portrait frames not yet discussed.

Round 2 drew the narrow band three ways for the owner to pick: matted with two tiers (the six figures and the place; then camera, film and its look), full bleed with the same, and matted with one tier (the place and the six figures only). Each prints the frame at 1200 × 675, stage 8's ceiling.

Round 3, the owner's notes on it: "emphasis the shot by QSD with the logo followed by the qsdqsb.com; right now the layout of text has too ample spacing", then "It should use Barlow (similar to site's footnote by QSD). I prefer A but the extra spacing could be narrower." So: **A** (matted, two tiers), its gaps narrowed, and a signature at its foot as the site's ending sets one: the hexagon mark in brass, "Shot by QSD." in Barlow capitals (the `eyebrow`), a hairline, `qsdqsb.com` in brass; the breadcrumb quieter at the left. Still open: portrait frames; the small capitals' tracking on the card sits under the site's steps and must map to one when built.

Round 4, the owner on round 3's A: "Not good enough. It's a bad layout. I also want the colour palette after the specs, maybe occupy the empty space between the breadcrumb and shot by QSD. Small HEX code should appear as we ensure the pixel allows for enough display. Qsdqsb.com should be merged in to shot by QSD. It can be 'from'". Redrawn on the lightbox's own band beneath a print (`_components.scss` `photobook-specs-band`: place and gear | the six figures | the film and its look, 1 : 2.3 : 1.9, dotted rules between), so the card reuses grammar instead of a layout of its own. The foot holds the breadcrumb, the palette (each colour as wide as its tempered share and never narrower than its code, the code beneath it) and the signature: the mark, "SHOT BY QSD" in the eyebrow's capitals, "from qsdqsb.com" beneath. The colour bar under the print is gone.

Round 5, the owner: "i still think qsdqsb.com text here is ugly and doesn't fit." The fault traced: the signature mixed two registers (spaced capitals over a lowercase sentence in two colours). Three signatures were drawn in one register (Barlow capitals, the eyebrow's tracking, colour alone setting the address apart): S1 one line, "SHOT BY QSD FROM QSDQSB.COM"; S2 stacked, "SHOT BY QSD" over "QSDQSB.COM"; S3 the address leading the breadcrumb as the page's own path, "QSDQSB.COM / VOYAGE / RIGI / DSCF5789", the domain in brass, and the signature only the mark and "SHOT BY QSD". **The owner: "The third is way better."** So the foot is: the path (address first) | the palette and its codes | the mark and "SHOT BY QSD".

Round 6, the owner: "Try portrait". Drawn two ways on Paris DSCF2792 (print 675 × 1200, the same long edge as the landscape card), both built from round 5's pieces: **P1**, the card stays portrait with the specs beneath, the band's groups stacked to the print's width (771 × 1837; taller than 9:16, so Instagram crops it to 4:5 in the feed); **P2**, the specs beside the print, the way `placeSpecs()` sets them for a portrait frame in the lightbox, with the title held at the print's head and the figures, film, palette and foot at its foot (1255 × 1278, near square). Waiting on the owner.

Round 7, the owner: "Does the glassmorphism background (the way voyage photos are displayed with) become effective in the image sharing? It should". So the card now stands in the lightbox's room. The ground is the frame's own picture as the wash (`_components.scss` `@mixin wash`: spread past the edges, blurred, saturate 1.5). The specs sit on the specs panel's glass (`pages/photobook/_specs.scss`: rgba(12,12,16,.62), blur 24px saturate 130%, the glass edge, `$radius-soft`, `$shadow-floating`). One amount differs from the lightbox, and the owner should know: on the card only the ~48px mat shows the room, and that is where the lightbox's vignette is darkest (.72), so the card's vignette is lighter (.32 at the edge) and its brightness .5 instead of .42. Without that the wash cannot be seen. Delivery: drawn in a canvas, the wash is the frame's small placeholder scaled up (already soft, as the lightbox uses it), so no canvas blur filter is needed, and the glass is the same room clipped to the panel under the translucent fill.

Round 8, the owner on round 7: "It shouldn't be external edges. It should be a simple image sticking with the card." So the mat and the room around the print are gone. The photograph runs to the card's edges, and the specs' glass panel is joined to it, beneath a landscape frame (1200 × 948) and beside a portrait one (1195 × 1200), divided from it by the glass edge alone. Behind the glass is nothing but the photograph's own colours, blurred, so round 7's lighter vignette no longer arises. Read as: no margin, the image and the panel one piece; if the owner meant something else, they will say.

Round 9, the owner: "Landscape is very good. Vertical shots are awkward. Check with taste skill". So the landscape card (round 8) stands. The portrait card was checked against `design-taste-frontend` and the faults were these. The glass column read as a web sidebar, not a print: the title at its head and the data at its foot left a dead slab between them. The foot's two lines did not align (the mark at the right, the path at the left), and the path ran past the edge on longer voyages. The column, 44% of the width, competed with the photograph. Nothing in it echoed the landscape band. Redrawn: the column is the landscape band turned on its side, its groups in the band's order (place and gear | the figures | the film and its look | the palette and the foot) on one rhythm from top to bottom. The column is narrower (440 of 1115, so the photograph holds 60%), the figures larger in two columns, the foot flush to the column's left edge, and the address set over the path, as a host over its path, because the column cannot hold the path on one line. Tried on three frames with different loads: Paris (one setting), Vienna and the Dolomites (nine settings, a four-line place name). The alternative, the band beneath, was drawn the same way for comparison: at 675 wide it makes a card of about 0.33, which no feed shows whole. Waiting on the owner.

Round 10, the owner: "I think the panel needs to be darker against bright picture caused glassmorphism glowing". The cause: from round 7 the card's room had been lifted above the lightbox's (brightness .5, no vignette) so that it could be seen in the mat. With the mat gone (round 8) that lift only made the glass glow over a bright frame. The room is now the lightbox's wash exactly: brightness .42 and the `wash` mixin's vignette, with the glass fill unchanged (the specs panel's .62). Measured mean lightness of the panel (0–255): Vienna 46 → 29, the Dolomites 36 → 26, Paris 22 → 19, the Rigi landscape band 25 → 19. A denser glass fill (.74) was tried and kept in reserve: it greys the panel further (Vienna 26) but parts from the glass the site uses.

Asked by the owner, 2026-12-04: "What's the activation logic? Eventually I want to have a generic sharing logic. Later we want to share the post selected text as well, but that's for a later session. One place is to join with the search button - or long press / stable icon somewhere in the voyage view?" The lead's advice, which the owner took ("Yeah do it", the same day):
- **Where:** a fourth tool in the lightbox's top bar, beside Specs, Slideshow and Picture only, with the same quiet icon-button piece and a tooltip. The card is what the lightbox shows (the print and its specs), so it starts where that view is. A key needs choosing: S is taken by the slideshow (`lightbox.js`, beside Space). C ("card") is free; no key at all is also possible.
- **Not the search button:** one control would do two jobs (PRINCIPLES, "One control per job"), and the masthead sits behind the lightbox, which is a dialog.
- **Not an icon on the prints in the book:** PRINCIPLES, "Photographs are prints: … nothing laid over them".
- **Long press only as a second way in, decided with stage 7.** It cannot be found, it has no pointer, keyboard or screen-reader twin, and to take it the site would have to cancel the browser's own sheet, which stage 7 has yet to decide ("Nothing on the site cancels the browser's menu or the long press"). If the owner's stage 7 pick removes "Save to Photos", a long press could hand out the card in its place.
- **Generic:** one module (`share.js`) that takes `{ title, url, file }` and does one thing everywhere: the system sheet with the file where `navigator.canShare({ files })` allows it; the link alone where only `navigator.share` exists; otherwise a download of the file and the link copied. Each kind of thing (a frame now; a palette, a Reverie, a selected passage later) brings its own card maker and its own trigger, and every trigger uses the one share glyph. The link is the frame's own address (`page#slug`, which the lightbox already writes). The card is drawn while the frame settles, so Safari still counts the tap that shares it (I001's finding).

And, as "Next" read then:

Built on the owner's "Yeah do it" (request 2026-12-04-yeah-do-it-the-owner-on): the Share tool (C) in the lightbox, `assets/js/share.js`, and the frame's card drawn in a canvas to the approved layouts (landscape band, round 8; portrait column, round 9; the lightbox's wash, round 10), feature `share`, journey `share`. Two things for the owner in the pull request: the portrait column was built as drawn in round 9, which the owner had not yet answered; and on a phone the fourth tool takes room from the back button's label ("London" reads "Lond…" at 390 px, only the arrow at 320 px). Palette and Reverie cards, and a passage of a post, wait.

## Shapes it could take

1. **Share wherever a print opens.** Reverie's lightbox gets the Share tool a voyage's book has: each
   frame brings its own path (QSDQSB.COM / VOYAGE / <its voyage> / <frame>), since one Reverie holds
   photographs from many voyages. No new card, no new control: the frame card as built. A reader can
   send any print they opened on Reverie; they still cannot send the colour, or a palette. Small:
   the path per frame from the atlas, a few lines in `lightbox.js` and `reverie.js`, the `share`
   journey walked on Reverie.
2. **A card for a colour and a card for a palette, both painted frames (the lead's pick).** Shape 1,
   and `frameCard` learns the painted frame the lightbox already knows (`p.paint`, Reverie's
   colour): the dye where the photograph goes, the specs on the same glass beneath, landscape, 1200
   wide. For a colour: the hex large in Didot over its Ridgway name at the band's head; the colours
   nearby as dots with their codes; "In 14 photographs" and the one it was found in, small, as
   provenance ("the photograph is only provenance"). For a palette: the voyage's title over its trip;
   its colours with their codes and shares, the accent marked; the round vat beside them (the bar the
   composition, the vat the mood); how many frames it holds. The same foot on both: the path led by
   the address (QSDQSB.COM / PALETTE / RIGI; QSDQSB.COM / REVERIE / CE7D99) and the mark. One Share
   button in each page's head; on Reverie the colour frame in the lightbox shares the same card. The
   drawn-ahead logic leaves `lightbox.js` for `share.js`, so three triggers keep one copy of it.
   Medium. What it could grow into: shape 3.
3. **One card for everything the site names.** Shape 2, then a voyage's own card (its cover, title,
   line and palette, as its letter carries it) from the book's cover; Ridgway's plates; and
   `letter-card.mjs` calling the same `frameCard` in its headless browser, so the letter's Reverie
   card and the shared one are one drawing instead of two. Large, and the voyage's own card is
   question 6.

The turn that makes it this site's own: the colour pages already treat a colour as a frame (one
viewer, "full-screen viewers share the lightbox's grammar"), so a colour's card and a palette's card
are frame cards with a dye for a print. Nothing new is drawn for them but what the dye and the codes
need, and the stranger who receives a frame's card and a colour's card sees one house.

## What it changes

Weighed for shape 2. Shape 1 touches only the Reverie, scripts and upkeep rows, each smaller. Shape 3
adds a control at the book's cover and moves the letter's Reverie card onto the canvas drawing; it is
not in play until question 6. Read from the files named, 2026-12-06.

| Part of the site | Today | With this idea | Size |
|---|---|---|---|
| Pages | Share exists only in a voyage's lightbox (`_includes/photobook/lightbox.html`: `data-crumbs` needs `page.gallery_name`) and in a post (`quote-share.js`) | Palette, a voyage's palette (not the index): one Share button in its head. Reverie: one in its head, and the lightbox's Share on every print and on the colour frame. Both at desktop and at a phone's width | small |
| Addresses | `/palette/#rigi`, `/reverie/?c=ce7d99&from=…` | None new. The address shared is the page's own; the card prints it as its path | none |
| Link previews (checked: untouched) | Every palette and Reverie link previews the same lake (`_pages/palette.html`, `_pages/reverie.html` `og_image`; F038) | Unchanged. Where a browser can share only a link, the stranger still sees the lake. Where it can share a file the card goes alone (`share.js`), so this matters only on that path | none |
| Shared pieces | The quiet icon button (`icon-button-quiet`), the line icon, the tooltip (`tip.js`); the share glyph drawn in `lightbox.html`; the card's kit in `card.js` (`Draw`, `inks`, `room`, `load`, `tint`, `BAR`, `MARK` exported for `quote-share.js`; `band`, `palette`, `path`, `sign` private) | Reused: the button, the icon, the tooltip, the glyph. Extended: `card.js` draws a painted frame, and exports what the two makers need. No new piece in `_components.scss`. No new signature: the dye vat and Reverie's dye and hex are drawn by their own code (`vat.js`), not copied | small |
| Scripts | `share.js` is the one way to share; the drawn-ahead card (`cardOf`, `ready`, `cardless`, `CARD_AFTER`) lives in `lightbox.js` | `frameCard` takes `p.paint` (the dye via `vat(…, { shape: 'rect' })` and the round vat drawn into the canvas). The drawn-ahead logic moves to `share.js` and serves the lightbox, Palette and Reverie. A few lines each in `palette.js` and `reverie.js`; Reverie's frames carry their path | medium |
| Data and the photo pipeline | `palettes.json` holds each voyage's colours, shares and accent; the page holds titles and trips; `colour-atlas.json` and `ridgway.json` are on Reverie already | Nothing added, nothing written to R2. A palette card needs no photograph at all (if question 4 is A) | none |
| The build and its weight | Nothing on the colour pages makes a file. `card.js` is fetched only when a card is first drawn | Nothing before first paint: `card.js` is fetched on demand as now, the dye drawn by `vat.js`, already on both pages. On demand: Reverie's provenance print at its smallest rendition (480 px, tens of KB); the card, a JPEG of a few hundred KB in memory, never stored. No build step | small |
| The pictures and privacy | A frame's card hands out any print at 1200 px on its long edge (owner's go, 2026-12-04) | A palette's card hands out no photograph (question 4, A). A colour's card one, small, which a frame's card already hands out larger; shape 1 lets a print opened on Reverie leave as it does from its book. No date, no place, no camera record on either | small |
| Other stages and open calls | Stage 8 plans a study (a 1080 × 1350 sheet made on this Mac); stage 11 is in review on `work/picks-colour` and rearranges Palette's and Reverie's heads; stage 7 is planned; F042 (Intermezzo has no cover) gates a palette sheet with a cover | Stage 8 is widened and re-briefed (question 5). The button's place waits on stage 11's merge. Stage 7 untouched: nothing here is a print. F042 is moot if question 4 is A. Q25's on-page frame card (no codes) is untouched: the card that leaves is not the page | medium |
| Upkeep | Journeys `share`, `share-saved`, `quote-share`, `palette`, `reverie`, `no-webgl`; the inbox asks for an address-only journey (2026-12-05) | Journeys `palette-share` and `reverie-share` (share stubbed, the card's size and name asserted); `no-webgl` asserts a card is still made from the still dye or the button is absent; `share` still passes after the move into `share.js`. The `share` feature row widened, a changelog line. The card reads `palettes.json`'s shares, so a palette re-weighted by a rebuild changes every card sent after it | small |

## Can it be delivered

Nothing here has been run. Each row says how it will be tried; the session or a prototyper runs it,
in a worktree, never committed. Riskiest first.

| What must be true | How it was tried | Result |
|---|---|---|
| The dye and the round vat, drawn into the card's canvas, look as they do on the page: misty, no steps, no rim, in Chromium and in WebKit, and from the 2D still where there is no WebGL | Not yet. A throwaway page on the built site calls `vat(palette, { shape: 'rect', width: 300, height: 169 })` and the round vat at the size the band gives it, draws both into a 1200-wide canvas (smoothing high), and sets the result beside a screenshot of Palette's hero and Reverie's dye for three palettes: one family, contrasts, an accent. Then again with WebGL off | open: the riskiest row. If the upscaled dye steps, draw it at the card's own size and time it |
| A card with no photograph on it reads as this site's and holds a stranger's eye | Cannot be tried by a program. Drawn for three voyages and three colours, set beside a frame's card, for the owner's eye in the pull request | open: the owner judges the pictures |
| Ready inside the tap where the page changes in place (Palette changes voyage, Reverie changes colour, without a load), so Safari opens its sheet | Not yet. The `palette-share` and `reverie-share` journeys stub `share` and `canShare`, change voyage or colour, wait a second, press Share, and assert one JPEG of the expected size handed over; timed with the processor slowed six times in Chromium and WebKit. A real iPhone by hand, once, before the pull request | open |
| One copy of the drawn-ahead logic serves three triggers | Not yet. A spike moves `cardOf`, `ready` and `cardless` into `share.js`; `share`, `share-saved` and `quote-share` must pass unchanged | open |
| The frame card's kit draws a painted frame without a second layout | Not yet. The spike gives `frameCard` a `p.paint` path and draws Reverie's colour frame and a palette made a frame through `band`; counted as the lines added to `card.js` against the lines a separate maker would need | open |
| Every name fits the band | Read by the lead on fetched data (the session runs it again): Ridgway's longest names are 27 characters ("Deep Dull Bluish Violet (1)"), the 55 voyages' palettes hold 3 to 5 colours. The frame card already bounds a name to three lines (36 to 22 px) and cuts every other line with an ellipsis | open: drawn for the longest voyage title with its trip ("Church of Our Lady before Týn", stage 8's note), a five-colour palette with an accent, and the longest Ridgway name |
| Reverie's provenance print can be read by the canvas wherever the card is made | Not yet on Reverie. On a voyage's page it is proved by the frame card (`share` journey, `letIn` for the harness's port); Reverie is the same origin and the same host | open: the `reverie-share` journey, with `letIn` |
| The made file carries no camera record | Not yet. The journey reads the shared file's bytes for EXIF, a place and a time | open |

## Does it fit

| Against | Verdict | Why |
|---|---|---|
| Photographs | Fits | "Photographs are prints: as large as the screen allows, nothing laid over them." A palette's card has none (question 4, A); a colour's has one, small and bare, nothing over it. "Never state clock times": none on either |
| Colour pages | Fits | "Reverie is keyed on the colour; the photograph is only provenance": the colour leads its card. "The bar is the composition, the vat is the mood": a palette's card carries both. "A colour has two marks … a round blurred vat for a set of colours (a palette), a flat dot for one exact colour (a hex)" (2026-12-02): the palette's card takes the vat, the colour's card the dot |
| Colour pages, the mist | Strains | "The vat is misty: a watercolour with no edges." Copied out of WebGL and scaled into a file, the mist may step or show a rim: the first delivery row |
| Colour pages, the room | Strains | "No glass panel on the palette page; the whole room is frosted. No voyage card there." Said of the page; the card's band is the frame card's glass on the dye. The lead's reading: a picture that leaves is not the page. Named to the owner |
| Doorways | Strains | "Catalogue looks, labels beside plates and ordering by hour were a definite no", and "data belongs inside the book". Colours with their codes beside them is near "labels beside plates". It rests on the owner's own words, "The generated image should be CONTAIN the specs", and round 4's "Small HEX code should appear" (2026-12-04), said of a frame's card |
| The look, two voices | Fits | "a number meant to be seen is Didot" ([0012](../decisions/0012-two-voices-one-behaviour.md)): the colour's hex, large. "Small hex codes are Barlow" (Q24): the codes in the band |
| Controls | Fits | "Quiet by default: detail on hover or in hand. One control per job." One button a page, one job; the tooltip "Share" (plain interface copy, the owner in chat, 2026-12-06) |
| Reuse | Fits if turned | "Reuse the site's own mechanism before writing a parallel one." Fits if both cards are frame cards drawn by `card.js`, sent by `share.js`, and the drawn-ahead logic moves out of the lightbox. A Reverie card drawn its own way would be the third drawing of it (the page's, the letter's capture, the canvas): shape 3 makes it two |
| What the eye turns away, 1 | Fits, by the owner's precedent | "A saturated block of colour in the interface that is not a photograph." The dye is not a photograph; the owner put it in Palette's hero ("we add the reverie like dry vat as the hero display"). On the card it is the picture, as on the hero |
| What the eye turns away, 4 | Strains | "Crowding: many things where few would do." Five colours with codes and shares, a vat, a title, a trip, a count, a path and a mark on one band: the frame card took ten rounds partly on this. The band shows what the page shows and no more |
| Design language | Fits | The pattern is the frame card, now drawn for three kinds (a frame, a post's words, and these), so it is grammar in code. No new piece in `_components.scss`; no new signature: the dye vat and Reverie's dye and hex are reused through `vat.js` |
| What was tried | Fits | I001 (pursued): its readings, readers and a photograph allowed, hold; its "no numbers" turn is overtaken by the owner's later words. R008: the owner's voyage card (a letter's magazine cover) stays the letter's, unless question 6 says otherwise. Round 9: portrait awkward, so landscape only |

**Fits if turned**: a colour's card and a palette's card are frame cards with the dye for a print,
drawn by the one kit and sent by the one module, landscape only, the band holding what the page
shows; "voyage" is the frame's card already built.

## For and against

**For**

- The Palette and Reverie are the site's own invention; this sends them where only frames could go.
- Nearly all of it exists: `share.js`, the card's kit, the band, the path, the signature, ten rounds of the owner's eye.
- A palette's card gives no photograph away; a colour's card one, small.
- It ends stage 8's two-month-old study with a built thing, and makes the share module generic in fact.
- The colour is already a frame in Reverie's lightbox, so a stranger sees one house in every card.

**Against**

- Nothing shows a reader wants to send a palette or a colour; the site counts visits, not taps.
- Codes beside colours is near the "labels beside plates" the owner called a definite no; his yes to codes was said of a frame.
- The dye has never left in a file: scaled out of WebGL, the mist may step and read as any gradient.
- Two more controls in heads stage 11 is still rearranging, and two more journeys to keep.
- Reverie's card would be drawn twice (the letter's capture and the canvas) until shape 3 joins them.

## Challenged

## Questions for the owner

### 4 · On a palette's card, what is the picture?

- **A (recommended):** The voyage's dye, as the Palette opens on it; no photograph.
- **B:** The voyage's cover, as on a frame's card, with the palette beneath.

Why: the Palette's own page leads with the dye; the cover already leaves in every frame's card and link preview.

### 5 · Does this replace stage 8's planned study?

- **A (recommended):** Yes: build both cards from the frame card's pieces, in one pull request with pictures.
- **B:** No: run the study first, a tall sheet made on this Mac, with these cards beside it.

Why: the frame card's ten rounds settled what the study was to find: codes on, the room, the path, the mark.

### 6 · Is a frame's card the voyage's share?

- **A (recommended):** Yes; a voyage needs nothing more.
- **B:** Also a voyage's own card (cover, title, line, palette, as its letter has), from the book's cover.

Why: a voyage's cover is a door; its letter already carries that card, and every frame's card names its voyage.

## Next

The trial rows under "Can it be delivered", then the site reviewer's challenge; then, on a Pursue,
straight to [stage 8](../stages/08-palette-as-image.md), re-briefed as a palette and a colour as a
card (questions 1 to 3 were the conversation of 2026-12-04, recorded above).
