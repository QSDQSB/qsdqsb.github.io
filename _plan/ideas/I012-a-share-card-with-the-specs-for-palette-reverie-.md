# I012 · A share card with the specs, for palette, reverie and voyage

**Status:** raw · **Raised:** 2026-12-04 by the owner · **Stage:** none yet

## In the owner's words

> Should we bring a share button to allow shareable image generation for palette / reverie / voyage? The basic idea follows from what's displayed in in the naming of light; The generated image should be CONTAIN the specs. We can attach the ownership qsdqsb.com , breadcrumb, metadata, etc. thoughts?

## Verdict

## Made explicit

## Shapes it could take

## What it changes

## Can it be delivered

## Does it fit

## For and against

## Challenged

## Questions for the owner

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

## Next

Built on the owner's "Yeah do it" (request 2026-12-04-yeah-do-it-the-owner-on): the Share tool (C) in the lightbox, `assets/js/share.js`, and the frame's card drawn in a canvas to the approved layouts (landscape band, round 8; portrait column, round 9; the lightbox's wash, round 10), feature `share`, journey `share`. Two things for the owner in the pull request: the portrait column was built as drawn in round 9, which the owner had not yet answered; and on a phone the fourth tool takes room from the back button's label ("London" reads "Lond…" at 390 px, only the arrow at 320 px). Palette and Reverie cards, and a passage of a post, wait.
