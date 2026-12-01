# How should the Bestiary's map open: as a plate on a page of the book, or as the whole window drawing itself?

**Asked:** 2026-11-30 · **Status:** open · **Stage:** 5

## Why it was asked

The owner raised a contour map of the Dolomites, real and written, for the Bestiary (I005, in their
words: "a fantasised version of dolomites, 等高线 curves fictional places intertwined with actual
landmarks"), and decided to pursue it on 2026-11-30 with four answers: Val di Cenere carved so no named
summit is lowered (1 A), the drawn map in git (2 B), a place's position kept in the bestiary's
repository and on the site (3, "both"), and the site under Croda Rossa d'Ampezzo (4 A). The same day
they asked for "a smooth curve", for "only the important ones" first, for "a cool animation where we
can see the lines are being drawn", and for the map and the marks as separate layers.

The map itself is now proved. What is not settled is the part a reader meets: where the map lives and
how it is reached, how it sits between the door's dusk and the fables' parchment, whether the drawing
plays and for how long (a new motion: the language allows the cinematic "only where it is the point"),
and what a phone does with it. Those are tier 2 and have two defensible answers, so they arrive as
prototypes ([0005](../decisions/0005-choices-arrive-as-prototypes.md)).

## The tests

1. "**Immersive without losing direction.**" (`PRINCIPLES.md`, Finding the way.) On a 390 px phone a
   place a fable names can be read and pressed, and leads to its fable. This is I005's row 12, open, on
   which the verdict turns: "If a place name cannot be read and pressed at 390 px, I would Park it."
2. "Short and purposeful by default; cinematic only where it is the point." (`PRINCIPLES.md`, Motion.)
   With the eye's fifth test: "An effect that draws the eye to itself" (`DESIGN-LANGUAGE.md`).
3. "Reuse the site's own mechanism before writing a parallel one." (`PRINCIPLES.md`.) With "Few
   things, with room" (The eye, pair 16).

## What was tried

**The map, before the choice.** Every row is in
[I005, "Can it be delivered"](../ideas/I005-bestiary-creature-profiles-and-a-fantasised-cont.md#can-it-be-delivered).

| What | Row | Result |
|---|---|---|
| Val di Cenere reads as terrain when carved | 1 | Proved; at Popera it lowered a named summit, so a site was searched for |
| A site lowering no named summit | 2, 14 | Proved: under Croda Rossa (46.649 N, 12.147 E), its path from Cortina by Passo Tre Croci, 5.3 h, leaving at 74° |
| A real valley fits the canon as written | 3 | Failed: hence the carve |
| The whole region in smooth curves under the owner's 10 MB | 4 | Proved; the owner chose the ~60 m sheet ("60m works") |
| It draws fast enough to zoom in WebKit | 6 | Proved for the overview; a single rich sheet failed, so detail comes as a second layer |
| The source fetched and never kept; its licence | 7, 10 | Proved; a Copernicus DEM credit line is due |
| A redraw costs little history in git | 8 | Proved: 2 KB a redraw |
| The generator in the site's own Node | 9 | Proved, within metres of GDAL; in `scripts/atlas/`, uncommitted until the owner calls the direction final |
| Paths that look walked | 13 | Proved |
| Only the important lines first, the drawing at 60 fps | 15 | Proved in Chromium and WebKit at 1440 and 390, once drawn on a canvas; as an SVG animation WebKit managed 5 to 10 fps |
| The map and the marks apart | 16 | Proved: a place added to `places.json` alone, both map files unchanged |

The trial page that shows all of it (parchment, sepia, oxblood for what is written, the drawing over
about seven seconds) was published privately for the owner's phone. It is a page on its own, outside
the site: no masthead, its own zoom, no fold.

**The choice.** Framed on 2026-11-30 in `design/choices/bestiary-atlas/choice.json`, which holds each
option's full specification for a prototyper. Both use the same map, marks, words (a draft for the
owner: "The Surveyors' Map", 测量员的地图, from The Pineapple Crown's "When surveyors came to draw the
map, the cat had no place on it") and the same way in, a card after the fables on the door. They differ
in everything a reader meets after it:

- **A · A plate in the book.** `/bestiary/map/` as a parchment page of the Bestiary: the name as a
  fable's title stands, then the map in the voyage map's own frame (Leaflet, the fold, the tools, a
  wheel that scrolls the page), then the legend, the credit and a short list of the places a fable
  names, each a link. The drawing plays once as the map comes into view, about 3.4 s. On a phone, the
  voyage map's fold unchanged: a still preview, a tap to unfold it across the screen, then fingers.
- **B · The whole window, drawn in light.** `/bestiary/map/` as the map alone, fixed to the window in
  the door's dusk, ivory lines and brass for what is written, in the viewer's grammar: tools top right,
  the name and legend as a caption at the foot, the masthead's chevron the way back. The drawing is the
  page's opening, the trial's timings, about 6.8 s; any touch finishes it. On a phone the map is the
  screen at once, opened on the places a fable names; no preview, no unfolding.

**Recommended: B.** The map is the page's whole point, so it earns the whole window and its drawing as
the opening; on a phone the reader is in the map at once.

That is a turn from I005's verdict, which put the map in the voyage map's frame and fold. The verdict
was written before the owner asked for the drawing and for the important lines first, and the trial
since shows the cost of the fold on this page: on Voyage the map is one section among covers, and the
fold keeps a finger scrolling past it; here the map is all there is, and the fold puts a tap between the
reader and the only thing on the page. A stays on the table because it is the safer answer to test 1
(the list of places works whatever the map does) and keeps the still map's rule word for word; B
departs from "a wheel over it scrolls the page", since it has no page to scroll, and makes a new kind of
map page that the owner registers or refuses.

| Test | A | B |
|---|---|---|
| 1. Read and pressed at 390 | Yes, twice over: the unfolded map, and the list beneath it | On the map only: names in HTML at a fixed size, 44 px targets; to be proved in WebKit and on an iPhone |
| 2. Cinematic only where it is the point | A short drawing in a page that is also words: a scene's length | The drawing is the page's opening, on a page that is only the map |
| 3. Reuse; few things | The frame and fold reused unchanged; a page with more on it | Leaflet and the tools reused, the fold left out; one thing on the page |

## What was learned

Not yet. Written when the owner picks, with what they said.

## What it led to

**The owner picked B, the whole window, on 2026-11-30** ("B, whole window"), after both prototypes were built and judged (labelled side by side). It is built further with what the trial gained after the framing (rows 15–17 of I005, and the relief, plate edge, label kinds, legend with a chequered scale, neat line and compass rose), adapted to the dusk, and with the trial's own zoom in place of `L.svgOverlay` (B stuttered in WebKit at deep zoom). Rhumb lines were tried and taken out ("Take them out"). Nothing is committed until the owner says the direction is final.

Not yet. The pick goes into stage 5 as the atlas's section, built through `npm run gate:full` and the
site reviewer; `scripts/atlas/` and the generated files are committed only then, on the owner's word
that the direction is final.
