# I005 · Bestiary: a contour atlas of the Dolomites, real and written

**Status:** staged · **Raised:** 2026-11-24 by the owner · **Stage:** [5, Bestiary](../stages/05-bestiary.md)

## In the owner's words

> For example, do you think we should have a character profile - map atlas (but a fantasised version of dolomites , 等高线 curves fictional places intertwined with actual landmarks)?

2026-11-30, on the atlas:

> what's the practicability to construct a detailed Contour line map for dolomites, and being able to include fantasy regions like val di cenere (e.g. some landmarks are real, some are fictional)?
> we don't need to be very detailed or accurate about the contour map, but preferably we draw the whole dolomites region. that comes about the data problem - where to store it ?

2026-11-30, later, after seeing the trial and its zoom test:

> what's the size of this, and then where should we store it (cloudflare)?
> what's the scale of this map? Can it be zoomed in ? Is it smooth enough ?
> it should be a smooth curve, right now it's mostly hard-edges.
> i think if it's lightweighted very acceptable - below 10 MB is all fine.

Then, on the paths:

> we should consider connecting places of interest (e.g. val di cenere and alpe di siusi) with reasonably realistic "paths" (e.g. like trail paths, no need to be following reality, but it should look real)

Then, on what is shown:

> I think the important thing is how to display the proper content. We don't need to display all the counter lines initially, right? We should just be focusing on the important ones. And also, should you do a transition, how to display the counter map gradually? Will there be a cool animation where we can see the lines are being drawn

Then, on its layers:

> the SVG of map and the location mark (places, mountain peaks, landmarks) should be separate. This will enable us to manipulate further on place updates, while remaining the same underlying map.

Then, on the phone preview:

> when zooming out, we should only show fewer lines, rather than the current crowded plot;
>
> also the text should have a background area of the map-background-colour, thus we can make sure text's visibility.
>
> no chinese needed in the text

Then, 2026-12-01, after asking what keeps it from reading as a 19th-century piece: the curves stay ("the
current curve works. We meant the layout, the edge filling, the background, etc."), readability comes
first ("Do not 'over-age' the map at the sacrifice of visibility"). Three edges were built, the sheet on
vellum, edge to edge, and a printed plate (a paper margin with the title, a graduated border that follows
the view, the scale, key and imprint beneath, the map always filling the neat line):

> for edge, Plate works the best.

The plate is the map's edge; the other two are not carried into the site.

**Split, 2026-11-30.** This file now holds the atlas. The character profiles are their own idea, shaped
in a separate session; nothing below speaks for them.

## Verdict

**Pursue, turned.** Build the surveyor's sheet on its own page. It is the whole region in smooth contours,
in the voyage map's own frame: folded to a still preview on a phone, zoomable once unfolded. The real
ground is in one hand; the written places and the paths between them are in another. Nothing is added to
the fables' pages. It is light (265 KB of the 10 MB you allowed, and 2 KB of history for each new place),
and the bestiary calls itself "a persistent map". The turn comes from the canon and the phone: Val di
Cenere is carved where you place it, with no named peak lowered, and the phone is prototyped first. If a
place name cannot be read and pressed at 390 px, I would Park it until the book has five places.

**Waits on:** the phone prototype in WebKit and on an iPhone (row 12).

**The owner:** pursue · 2026-11-30 · pursue. Answers: 1 A (carved, no named summit lowered); 2 B (the map in git); 3 both (canon in the bestiary repository, the site the showcase); 4 A: Croda Rossa; the 60 m sheet; paths between places; the map and the marks as separate layers; only the important lines first, with a drawing reveal.

## Made explicit

**How the words were read.**

- **"Map atlas".** Three readings: one map of the region; a book of maps (the region, then a closer
  sheet for each place); or a map to pan and zoom, as the voyage atlas is. The owner's later "Can it be
  zoomed in?" settles part of it. Taken: **one sheet of the whole region that can be zoomed, with
  closer detail only where a written place lies.** This is an atlas in the old sense (a plate and its
  details), held in the frame the site already uses for its other map.
- **"A fantasised version of dolomites".** Either the real ground with invented places added, or the
  relief itself re-imagined. The owner's words of 2026-11-30 settle it: "some landmarks are real, some
  are fictional". Taken: **the real ground, surveyed, with the invented places written into it.** This is
  the bestiary's own rule: real geography, fictional inhabitants.
- **"等高线 curves", and "it should be a smooth curve".** Contours are the drawing itself, the only thing
  on the sheet, drawn as smooth curves rather than broken segments. Hillshade, colour bands and painted
  relief are left out.
- **"Fictional places intertwined with actual landmarks".** A pin would sit beside the landmarks;
  "intertwined" asks for more. Taken: **a written place is in the lines.** It is carved into the terrain
  before the contours are drawn, so its walls are contours like any other. Carving was proved (row 1),
  and so was its cost to real ground (also row 1).
- **"Detailed" beside "we don't need to be very detailed or accurate", and "below 10 MB is all fine".**
  Read together: the whole region at a coarse interval (100 m) and light, with detail only where a fable
  is. The 10 MB is the owner's ceiling on size. It is not an answer on storage, and size is not what
  limits this: drawing time is (row 6). A real peak is still labelled where it really stands.
- **"The whole Dolomites region".** The Dolomites are nine separate groups, not one massif. The trial
  took one rectangle, lon 10.75–12.85, lat 45.95–46.85 (Brenta to the Friulian Dolomites, Bressanone to
  Belluno), about 160 × 100 km. Taken as the region, with everything inside it drawn too.
- **"What's the scale of this map?"** From the trial: across a 1440 px page, 1 px ≈ 115 m (about
  1:450,000). On a 390 px phone, 1 px ≈ 410 m. The smooth sheet holds its shape to about 4× zoom
  (about 1:100,000). Past that, detail must come from a second level: the insets, 50 m contours at about
  1:40,000.
- **"Where to store it (cloudflare)".** The owner's question, and it has three answers, one for each
  layer of data. The owner settled the drawn sheet on 2026-11-30: in git (question 2, B). The layers are
  weighed under "What it changes".
- **"Connecting places of interest... with reasonably realistic "paths"... no need to be following
  reality, but it should look real".** Which places: the ones a fable names and a walker could reach,
  today Cortina, Val di Cenere and Alpe di Siusi (Sassolungo is a peak seen from the meadow, not a place
  to arrive at). Which paths: the YAML lists the pairs of places to link, and the generator finds each
  path over the carved ground, costed by walking time, so it keeps to valley floors and crosses at
  saddles as a real trail does. The paths form one network, so where two share ground they are one
  trail. They are invented, so they are drawn in the written hand (a dashed oxblood line), never the
  surveyor's. Like a place, a path writes canon. The path from Cortina is the record's own route ("two
  named mountain passes and one unnamed one", a scree ridge), so drawing it names those passes, and the
  walk has to come to "a climb of at least four hours".

**Who it is for.** A reader of the Bestiary first. The fables are separate stories, and the map shows
that they share one world. The bestiary says this of itself: "The Dolomites are a persistent map... Val
di Cenere exists after it is written. It does not dissolve. The next story's creature may live three
valleys away" (`locations/environments/ENVIRONMENTS.md`). The owner second, as the bestiary's author: a
map is where a new story's place is checked against the old ones.

**The turn that makes it the Bestiary's own.** The anchor story has a map in it: "When surveyors came
to draw the map, the cat had no place on it, but it sat on the map, its paw pressing down on the
scale" (The Pineapple Crown; 「测量员来画地图时，地图上没有它的位置」). The atlas can be **that map**.
The ground is drawn in the surveyor's hand. A written place is set in another hand, the way a name
"appears in two or three archives, never officially adopted, never officially abandoned". The trial
already did this: real names in roman type, written places in oxblood italic, "what is written, not
surveyed". No creature is drawn on it, because the cat had no place on it either.

**Its parts.**

1. A fetch script. It brings the elevation model from its public bucket into a folder git ignores,
   checks it against pinned checksums, and keeps nothing.
2. A generator, in Node: crop, smooth, carve each written place, draw the contours, simplify, then write
   smooth curves to SVG, one contour per line in a fixed order. It runs by hand when a place is added,
   as `generate:depth` does, and never inside `npm run build`.
3. An authored layer in `_data/`: each place with its names in both languages, whether it is real or
   written, its position, its fable, and for a written place the carve (floor, walls, axis, the sealed
   end).
4. The drawn sheet: an SVG of contours alone, the light curved version (0.70 MB, 265 KB gzipped).
5. The labels as a layer over the sheet in the page's own faces (0012: a name in the serif), so they
   switch with 中 / EN and can be searched, and moving a label redraws nothing.
6. The second level: an inset for each written place (8 × 5 km, 50 m contours, 30 KB). It appears when
   the reader zooms in where that place lies, along with the place's track and stream, traced from the
   carved ground.
7. The frame: the voyage map's own (`assets/js/map.js`, Leaflet). On a desktop it is awake under the
   pointer while a wheel still scrolls the page; on a phone it is a still preview that a tap unfolds to
   the whole screen, where fingers zoom. The sheet is an image laid in Leaflet's plain (non-geographic)
   frame instead of map tiles.
8. A page of its own, reached from the door. How it is reached is drawn in the study, because the door
   has "no words" by the owner's call.
9. Each named written place leads to its fable or fables.
10. A credit line for Copernicus DEM, which its licence asks for.
11. A row in the Bestiary's feature file, a journey and a baseline.
12. The paths: the pairs of places in the YAML, found as one network by walking time over the carved
    ground, and written as smooth curves in a small layer of their own over the sheet. Adding or
    restyling a path redraws no contour.

**What it assumes, which may not be true.**

- That the owner, as the bestiary's author, wants written places to have a position. The bestiary
  says "We always prefer details missing rather than filling imprecise facts that kill creativity",
  and once a place is drawn it is canon: "once a landmark is written, it is canon and cannot be
  contradicted". Val di Cenere's file gives no position, only a route: northeast from Cortina, "two
  named mountain passes and one unnamed one", a scree ridge. It names neither pass.
- That the book has enough places to make a region worth drawing. On the site today there are two
  fables. They name one written place (Val di Cenere) and two real ones (Alpe di Siusi, a plateau, and
  Sassolungo), plus Cortina, where the route begins. On about 16,000 km² that is four marks. The trial
  plate needed sixteen peak marks and six towns before it read as the Dolomites.
- That a place name on the sheet can be read and pressed on a phone once the sheet is unfolded and
  zoomed. This is untried (row 12).
- That a carve can be placed without lowering a named summit. The trial's Popera carve lowered one
  (row 1). Row 2 searched 297 sites and found none clear of every name. One site lowers no named peak
  but lies due north of Cortina, where the record says "head northeast". The other lies northeast and
  lowers a minor tower by 42 m. The choice between them is question 4.
- That an invented path over real ground is never taken for a real one. At 1:450,000 nobody hikes by the
  sheet. In an inset at about 1:40,000, though, a dashed line over real contours looks like a trail on a
  hiking map. The written hand, the legend ("what is written, not surveyed") and the credit line all say
  otherwise; a walker who reads none of them is the risk.

**What it is not asking for.** A map to hike by; accuracy; a second voyage atlas, or any change to the
one on `/voyage/`; creatures on the map; places from fables not yet on the site; anything on a fable's
own page.

## Shapes it could take

1. **The still sheet** (the smallest). One `<img>` of the whole region on its own page, in smooth
   contours, with no zoom. It costs least to build. It fails the phone, though: unfolding a still image
   at 390 px gains about 9%, and the hairlines stay hairlines. It also answers "Can it be zoomed in?"
   with no.
2. **The sheet in the still map's frame** (the shape weighed below). Shape 1 inside the voyage map's
   Leaflet frame, with the same fold, the same tools and the same unfolding on a phone. It zooms to about
   4×, and where a written place lies its inset comes in as the second level. The paths the YAML names
   run between the places as one network, in the written hand. It lives on its own page only. Each new
   fable adds a line of YAML, a redraw and an inset. This answers the owner's zoom
   question with a mechanism the site already has, rather than building a second one.
3. **The atlas to explore.** Shape 2 with layers for real and written places, a panel for each place,
   and the whole region tiled at 50 m for deep zoom. Large. It turns the sheet into an instrument, and it
   runs against "Few things, with room" and "An effect that draws the eye to itself". Set aside unless
   the book reaches dozens of places.

**Small invented features as symbols** (a boulder, a collapsed waypost), from the session's proposal.
They belong only in the insets, under the plates' rules 5 and 6 (`studies/2026-11-24-bestiary-plates.md`):
nothing a file does not hold, and never the fable's last image. The Milk Plate's grey stone may be
marked as a stone, never as the bare stone of the third summer.

## What it changes

Weighed for shape 2. Shape 1 drops Leaflet and the insets; shape 3 adds the layers, the panel and a
pyramid of tiles.

| Part of the site | Today | With this idea | Size |
|---|---|---|---|
| Pages and addresses | `/bestiary/` (the door: `_pages/bestiary.md`, `_layouts/bestiary.html`, a card for every fable, "no words on the door") and `/bestiary/<title>/` (`_layouts/fable.html`) | A new page, `/bestiary/atlas/` or similar, on `layout: default` as the door is. A way in from the door: a card among the cards, or another way, shown in the study. **The fables' pages are untouched:** "The record is gone from the page" (05-bestiary.md) | medium |
| The name | "The Atlas" is the voyage map's heading on `/voyage/` and on a voyage in parts (FEATURES, "Map and atlas"; stage 4, Q24) | The Bestiary's map needs another name on its page (the study proposes one); "atlas" stays the plan's word | small |
| The map's code | `assets/js/map.js` is Leaflet over a tile layer (`L.tileLayer`, line 333), with the fold in `makeFoldable` (line 217) and `setUnfolded` (lines 230–255), and the unfolded rules in `_sass/pages/_map.scss` (lines 101–128). Leaflet loads only where `map_dataset` or `subgalleries` is set (`_includes/head/custom.html:116`) | `map.js` learns a second kind of map: a sheet laid over a plain frame (Leaflet's own `CRS.Simple` and `imageOverlay`) with its insets at a zoom, and labels from the YAML. The fold, the tools, the unfolding and the Escape key are reused unchanged. The head's gate admits the new page | medium |
| Shared pieces (`_sass/_components.scss`, `_docs/components.md`) | Nothing draws contours. The still map is a registered signature | The sheet is a **signature** (no second page would need it), drawn in the room's inks. It uses no new shared piece | small |
| The Bestiary's styles | `_sass/pages/_bestiary.scss`, 354 lines: the door, the rooms, the parchment, the inks from `room:` | A block for the sheet: the contours in `--ink-2`, every fifth one heavier; real names in Barlow spaced capitals; written names in the oxblood italic and the paths as a dashed line in the same oxblood, taken from the house palette and contrast-checked on the parchment | small |
| Scripts | `scripts/bestiary-import.mjs` (text), `scripts/bestiary-room.py` (colours), `scripts/generate-hero-depth-maps.mjs` (an authoring step outside the build) | A fetch script and a generator, in Node (row 9): contours, carve and paths. The trial's Python and GDAL in a scratchpad environment would rot between runs that happen once per fable. Question 3 was answered "both", so `bestiary-import.mjs` also reads each written place's position, and its paths, from the place's file in the bestiary's repository, and the site's copy never drifts from the canon | medium |
| Data, R2 and the photo pipeline | `_data/` holds the authored photo layer. R2 holds photographs and is meant to hold the plates ("The plates live in R2, never git", the owner, 2026-11-24; committed under `images/bestiary/` for now because the session's key could not write) | `_data/bestiary_atlas.yml`, a few KB: the places, their carves and the pairs a path links. **In git** (question 2, B): the generator; the sheet (0.74 MB, one contour per line in a fixed order, about 1,720 lines); its insets; the path layer. The elevation model (30.4 MB) sits in a git-ignored folder and is fetched again when needed. Nothing goes in R2; manifests and `photos:fetch` are untouched | small |
| The build and its weight | No contour data. `npm run build` must never redraw anything tracked (F069) | Build time: none. Before first paint: none, because Leaflet loads deferred and the sheet comes below the hero. On demand: the sheet, 265 KB gzipped (0.70 MB); each inset, 11 KB gzipped; the path layer, a few KB; Leaflet, about 180 KB of script and CSS by the head's own comment, already cached for a reader who has opened Voyage. Well under the owner's 10 MB. Drawing time is the limit: WebKit draws the light sheet in 316 ms and redraws it at 3× zoom in 99 ms (row 6) | small |
| The repository's history | The 2026-11-22 purge removed 1.35 GB of baseline PNGs | Question 2 was answered B (git). The sheet packs to 267 KB once; a redraw that adds a place cost 2 KB, a 31-line diff (row 8). Thousands of such redraws would not reach the purge's scale | small |
| The pictures and privacy | `check-image-privacy.mjs` reads EXIF in committed raster pictures | No photograph and no EXIF. An elevation model shows no homes; the towns labelled are public | none |
| Licence | No third-party geodata on the Bestiary. The voyage map credits its tiles | A Copernicus DEM credit line on the page (row 10), beside a legend that says the written places and the paths are written, not surveyed | small |
| Other stages and open calls | Stage 5 is building (two fables). Its open tasks are a fable's illuminated initial (Q25, stage 14) and baselines for the door and a fable (F102). The queue is empty | The atlas joins stage 5 as a section. It blocks no open call. The bestiary's repository is touched: Val di Cenere gains a position, and its paths gain a route, both canon, kept in the place's file (questions 1, 3 and 4) | medium |
| Upkeep | Journeys `bestiary`, `atlas`, `atlas-phone`; a feature file for the Bestiary | A new journey `bestiary-atlas`: the sheet loads, a written place leads to its fable, the path layer is drawn, on a phone the preview unfolds, zooms and closes. Baselines at both widths. The labels are read from the YAML at build, so only a carve can fall out of step with the sheet, and a carve changes only when the generator runs. No new check | small |

**Where the data lives** (the owner's question, weighed against the session's proposal and the reviewer's challenge):

- **The elevation model goes nowhere: not in git, not in R2.** It is public, it is the same file every
  time it is fetched, and it is 30 MB. Its tile names and checksums go in the fetch script, so a changed
  source is caught before anything is drawn from it. If the bucket moves, the drawn sheet is the
  surviving copy until another source is found.
- **The authored layer and the generator go in git.** They are what a person writes, a few KB, and with
  them the sheet can be drawn again from nothing.
- **The drawn sheet, its insets and the paths go in git** (the owner, question 2, B). Row 8 settles the
  cost the reviewer raised. Written one contour per line in a fixed order, the sheet packs to 267 KB once,
  and a redraw that adds a place costs 2 KB and reads as a 31-line diff. The conditions: that order,
  under 1 MB, never redrawn by the build. By the owner's own answer, this one drawing departs from "The
  plates live in R2, never git": a plate is a painting, and the sheet is text a script draws.
- **Placing invented places: carve, but only where the real ground loses no named summit.** Labelling a
  real unnamed valley failed for Val di Cenere as written (row 3). A later place whose canon fits real
  ground is labelled, not carved. Row 2 found no site clear of every name; the choice between the two
  best is question 4.

## Can it be delivered

Rows 1 and 3 to 7 and row 10 are the session's measurements of 2026-11-30 (`atlas-trial-2026-11-30.md`
in its notes; the plates in its scratchpad, `out/trial.png`, `out/trial-curves.png`,
`out/zoom-rich.png`). The second half of row 1 is the site reviewer's, measured the same day. Rows 2, 8 and 13 come from the
session's later runs that day (`out/trial-trails.png`, `out/trailzoom.png`).

| What must be true | How it was tried | Result |
|---|---|---|
| 1. Val di Cenere can be put into real ground so that it reads as terrain, not as a pin | `tools/sculpt.py`: an E–W trough carved into the Popera group at 46.623 N, 12.375 E. Floor 1800 m falling 50 m westward, walls to about 2500–2600 m, sealed at the west, a scree mouth at the east, blended out over 1.5 km. Its cost, measured by the reviewer (`dem_90` against `dem_90_carved`): 12.3 km² changed, up to 1,115 m cut away and 3.6 km² raised more than 100 m; Popera's 3,013 m summit (46.6245 N, 12.3869 E) drops to 2,874 m, and another point from 2,857 m to 2,694 m | **proved** that it reads (one more cirque at 100 m; distinct beside the untouched ground at 50 m). At Popera, it lowers a named summit |
| 2. There is a site, northeast of Cortina, where the carve lowers no named summit | `tools/carve_search.py`: the carve tried at 297 centres 3–22 km north and east of Cortina (450 m steps, ground high enough for 800 m walls), each checked against the 529 named peaks OpenStreetMap holds there (an Overpass query) and against unnamed summits in the model. A peak counts as lowered if its cell drops more than 20 m. No site lowers nothing at all within 20 m of every name; ranked by names lowered: **46.649 N, 12.147 E** (north side of Croda Rossa d'Ampezzo, 12 km from Cortina) lowers no named peak and no other summit, the nearest named feature a cirque 740 m off, but lies almost due north of Cortina where the record says "head northeast"; **46.644 N, 12.318 E** (by the Tre Cime, 18 km NE) lowers one minor tower, Torre di Toblin's west summit, by 42 m, and does lie northeast | **proved**: a site exists. Which of the two is canon is the owner's call |
| 3. Or a real, unnamed valley already fits the canon as written | `tools/find_valley.py` on the 90 m model, 3–22 km NE of Cortina, looking for an E–W floor at 1550–2050 m with walls on both sides and a sealed west end. Walls of 500 m or more on both sides: 0 cells. Of 400 m or more: one site, Val di Landro, which is named and has a road | **failed** for the canon as written. A 30 m search was not run |
| 4. The whole region, in smooth curves, fits the owner's budget | Catmull-Rom curves written as SVG cubic Béziers (`tools/render_lib.py`) on the 90 m grid smoothed before contouring. Light (σ 2.5 px, simplified 130 m): 0.70 MB, 265 KB gzipped. Rich (σ 1.0, 40 m): 2.15 MB, 0.79 MB. Rich at 50 m intervals: up to 5.48 MB. The first straight-line trial was 0.74 MB, 218 KB | **proved**: every version is under 10 MB; the light one is a fortieth of it. The smoothing rounds the towers, though Sassolungo still reads as its hook Then, the owner: "i think the contour should be more accurate and curved. Right now it has too many scatter-point-caused-straight-edges." Redrawn (`tools/render_v2.py`, `tools/bezier_fit.py`): Copernicus GLO-30 (30 m, read straight from the bucket for the region, 48.6 MB kept locally) plus the carve, lightly smoothed; each dense contour smoothed along its length and Bézier curves **fitted** to it within an error (Schneider's method), so no straight chords. Smoothed ~90 m, error 20 m: 2.43 MB, 0.88 MB gzipped, 121,000 curves. ~60 m / 15 m: 3.27 MB, 1.15 MB. ~30 m / 10 m: 5.31 MB, 1.76 MB (accurate but busy). **Proved**: accurate and curved under 10 MB (out/zoom-v2b.png, out/trial-v2.png). The owner chose the ~60 m version: "60m works" (2026-11-30) |
| 5. A written place's close detail costs little | An inset with curves, 8 × 5 km, 50 m contours: 30–32 KB, 11–12 KB gzipped | **proved** |
| 6. The sheet draws quickly enough to zoom in a browser | Playwright, the sheet as an `<img>` with its strokes inlined, on the M3 Pro. WebKit first paint at 1440 px @2x, then redrawn at 3× zoom: light 316 / 99 ms; rich 728 / 1281 ms; rich at 50 m 1389 / 602 ms. At 390 px @3x: 49 / 123, 79 / 319, 124 / 1078 ms. Chromium under 240 ms for all | **proved** for the light sheet on this Mac. **Failed** for a single rich sheet in WebKit, so detail comes from a second level (the insets), not a heavier sheet. On an iPhone: open, measured on a device once a page exists The fitted 30 m sheets, WebKit at 1440 @2x first paint / 3× redraw: 2.43 MB 532 / 67 ms, 3.27 MB 716 / 91 ms, 5.31 MB 998 / 118 ms (390 @3x: 83 / 221, 106 / 321, 135 / 471 ms) |
| 7. The source data can be fetched and never kept | Copernicus GLO-90, the six 1° tiles of the region, 30.4 MB, downloaded from the public AWS bucket. The whole pipeline runs in about 10 s | **proved**. That the bucket stays put is open, and checksums in the fetch script catch a change |
| 8. Committing the sheet costs little history on a redraw | `tools/gitcost.py` in a throwaway repository in the scratchpad: the light sheet written one contour per line in a fixed order (sorted by height and first point; 1,720 lines, 0.74 MB), committed, then redrawn with a second written place carved in, committed, `git gc --aggressive` after each | **proved**: one version packs to 267 KB; the redraw added 2 KB, and its diff was 15 lines in, 16 out |
| 9. The generator, carve and paths included, runs in the site's own Node | Rewritten on the owner's word ("Yes, rewrite it", 2026-11-30) in `scratchpad/atlasgen/` (about 500 lines; three pure-JavaScript libraries: `geotiff`, `proj4`, `d3-contour`): the ground read from the Copernicus bucket by window and reprojected to UTM 32N at 30 m (cached locally), the carve, the smoothing, d3-contour with the border stretches cut, Schneider Bézier fitting in runs of 64 points, the Tobler path network. Checked: the ground against GDAL's, median 0.5 m, 95% within 2.1 m (after finding and fixing a half-pixel shift: the tiles are pixel-is-point); the heavy lines against the Python trial's, measured to the line, median 4.6 m, 95% within 13 m, 99.9% within 30 m, both ways (the curve fit allows 15 m each side); 3,700 lines against 3,681; paths 12.3 h and 1.62 + 3.72 h against 12.0 and 1.6 + 3.7; the atlas page on the Node files in Chromium and WebKit, marks exactly at GDAL's positions. A full redraw: 15.6 s (7 s more the first time, to fetch the ground), against Python's 3.5 min. Overview 621 KB (224 KB gzipped), detail 2.49 MB (894 KB) | **proved**. Not yet moved into the site's `scripts/` and `package.json`: that waits for the owner's word that the direction is final |
| 10. The data's licence allows a derived drawing on the site | The bucket's readme: "GLO-30 Public and GLO-90 are available on a free basis for the general public under the terms and conditions of the Licence" (the Copernicus DEM licence) | **proved** free, with a credit line due. Its wording is copied from the licence when built |
| 11. The sheet can lie in Leaflet's plain frame, and the inset come in at a zoom, with the voyage map's fold unchanged | Not built | **open**: in the study's prototype |
| 12. On a phone, unfolded and zoomed, a written place's name can be read and pressed, and leads to its fable | Not built. Folded, a 390 px phone shows the sheet at 1 px ≈ 410 m, which is hairlines | **open**: the study's first prototype, at 390 px in WebKit, then on an iPhone. If it fails, the verdict becomes Park |
| 13. Paths between places look walked without copying a real trail | `tools/trails.py`: one least-cost search from Val di Cenere's mouth over the carved 90 m grid, every step costed by Tobler's hiking time, grades over 20° and ground over 2800 m made dear, 16 directions; each place's path cut where it comes within 180 m of an earlier one and tied in, so shared stretches are one trail; simplified 60 m and drawn as Catmull-Rom curves (out/trailzoom.png). Alpe di Siusi to Val di Cenere: 51 km, about 12 h by Tobler. Cortina to Val di Cenere: about 3.9 h, joining the first path for its last stretch. The record says "a climb of at least four hours"; the model was not told | **proved** on the trial: the paths keep to valley floors, cross at saddles, traverse slopes, and run 2 s per network. Small kinks remain where the 60 m simplification meets the curve |
| 14. At the chosen site, the path from Cortina keeps the record's route: leaves northeast, crosses two named passes, an unnamed one and a scree ridge, at least four hours | `tools/row14.py`: the path network from Cortina to each site's mouth, its bearing 2 km out, the OpenStreetMap passes and saddles within 250 m of it, and Tobler's time. North site, direct: 15.7 km, 3.9 h, leaves at 339°, no named pass. North site through Passo Tre Croci (a waypoint in the YAML): 21.2 km, 5.3 h, leaves at 74°, crosses Col Sant'Angelo and Passo Tre Croci. Tre Cime site, direct: 25.5 km, 10.5 h, leaves at 74°, crosses the same two | **proved** for both sites, the north one only with Tre Croci as a waypoint (direct, it **fails**). The unnamed pass and the scree ridge were not checked: no data names them |
| 15. The overview shows only the important lines, detail comes with zoom, and the map can draw itself without stutter | `out/atlas-reveal.html` (built by `tools/reveal2.py`), timed by `tools/reveal-test.mjs` in Playwright. At the overview only the 500 m lines (733 lines, 0.65 MB of the 3.27 MB sheet); the 100 m lines (2,948, 2.6 MB) are kept out of the page until the zoom passes 1.2× and are fully in by 2.5×. The reveal: the 500 m lines draw from the valleys up (each over 1.4 s, staggered over 2.2 s), the labels fade in, then the paths are walked out (about 8 s in all); reduced motion shows the finished map; a gesture finishes it at once. First built as an SVG animation: Chromium 29 fps, **WebKit 5–10 fps** (failed). Rebuilt to draw on a canvas only the stretch added since the last frame, handing over to the SVG for zoom, labels in HTML: **60 fps in Chromium and WebKit at 1440 and 390 px**, one frame over 50 ms in WebKit. Video `out/atlas-reveal.mp4` | **proved** on this Mac. On an iPhone: open. The reveal is a new motion signature (DESIGN-LANGUAGE: cinematic only for an explicit hero or landing), so its length and manner are the owner's call |
| 16. The map and the marks are separate layers: a place is added, moved or renamed without redrawing the map | `tools/split_layers.py` writes four files: `contours-overview.svg` (500 m lines, 645 KB) and `contours-detail.svg` (100 m lines, 2.58 MB), each carrying where it sits on the earth (`data-crs="EPSG:32632"`, its corner and unit); `places.json` (name, Chinese name only where the bestiary's own files give one, kind, lat/lon, a written place's fable); `paths.json` (lat/lon). The page (`out/atlas/index.html`) projects lat/lon itself (transverse Mercator, 20 lines). `tools/layers-test.mjs`, Chromium and WebKit, served over HTTP: every mark within 0.04 m of GDAL's projection; Piz Boè added to `places.json` alone appears at GDAL's position; both map files byte-identical before and after; the detail file fetched only after the first zoom | **proved**. A carved place is the exception: moving Val di Cenere re-carves the ground and redraws the map; its mark and names still live in `places.json` |
| 17. Fewer lines far out, labels that always read, none overlapping | The generator marks the 1000 m lines (`class="k"`, 329 of the 732 heavy lines). The page picks lines by metres of ground per screen pixel: over 220 m/px only the 1000 m lines (a phone at the whole region, 423 m/px), up to 90 m/px all 500 m lines (a desktop at the whole region, 115 m/px), below 90 the 100 m lines fade in; the reveal draws only what that scale shows. Every label on a patch of the map's ground; no Chinese; labels thinned in priority (written, then places a fable names, then towns, then peaks; far out, peaks step back), and a label that does not fit whole on screen is not shown. `tools/lod-test.mjs`, Chromium and WebKit at 390 and 1440: 60 fps; 0 overlaps at every view; on a phone the whole region shows Val di Cenere, Sassolungo and three towns | **proved** on this Mac; the preview republished for the owner's phone |

## Does it fit

| Against | Verdict | Why |
|---|---|---|
| The look: "Dark editorial boutique: premium, minimal, classy, informative. Not skeuomorphic, and not an AI-generated showpiece." | strains | An "old map" is the easiest pastiche there is: aged paper, a compass rose, a cartouche. The trial plate avoids all of it. Turned: drawn in the room's inks, with no ornament that pretends the sheet is old |
| "Few things, with room" (pair 16, score 1); the eye's test, line 4: "Crowding: many things where few would do" | strains | The trial needed sixteen peak marks and six towns before it read as the Dolomites, but naming only what the fables name leaves four marks. Turned: the surveyor names the great groups once each, in small spaced capitals, and the fables' places stand in the other hand. The lines carry the drawing; the names stay few. The paths add lines too, so there is one network, only between places a fable names |
| The eye's test, lines 1, 2, 3, 5 | fits | No block of colour (the oxblood is ink); no glow; the carve and the zoom both change what the eye sees; a still sheet that only zooms on request draws no eye to an effect |
| The Bestiary's calls (the owner, 2026-11-24): "A fable opens as a story"; "The record is gone from the page and the place from the door's cards"; "no words on the door" | fits | On its own page only. Nothing on a fable's page, nothing under a title, no words added to the door. How the door leads to it is shown in the study |
| The still map: "The map never takes the scroll: a wheel over it scrolls the page, and on a phone it is a still preview that a tap unfolds to the whole screen" (DESIGN-LANGUAGE, signatures) | fits | The voyage map's frame is reused whole, and so is the phone behaviour the owner settled for maps (Q24/Q25: "a tap that unfolds the map"). It adds no new difference between desktop and phone |
| "Reuse the site's own mechanism before writing a parallel one" (How the owner likes to be asked) | fits | One map mechanism, extended to lay a sheet instead of tiles |
| Grammar and signatures: "would a second page ever need this? ... If no, it is a signature... creating one is the owner's call" (the lead's reading, version 1) | fits | A signature, so the owner's call, arriving as prototypes (0005). It takes the grammar's inks; Playfair for a name; Barlow for the legend in spaced capitals ("A caption is in small capitals, spaced", pair 8, score 1) |
| The direction: "Surfaces carry time"; "Formation" | fits | Ink on parchment carries time without faking it. A sheet drawn line by line as it arrives is left out: "do not overdesign" (pair 13) |
| The bestiary's canon: "once a landmark is written, it is canon and cannot be contradicted"; "We always prefer details missing rather than filling imprecise facts that kill creativity" | strains | Drawing Val di Cenere fixes a position the stories leave open, and a carve bends real ground: at Popera it takes 139 m off a 3,013 m summit. Turned: placed by the owner (question 1, A: no named summit lowered; the site is question 4) and kept in both places (question 3). The paths write canon too: the route from Cortina names its passes, and must come to "at least four hours" (row 14) |
| The plates study (the lead's draft): "Where the canon is silent (the cat's eyes, Val di Cenere's shape), the plate stays silent too" | strains | The landscape record states the valley's proportions (floor 1800 m, walls 800 m, E–W, a 40-minute walk, a sealed west end), so the carve invents only the outline and the position. A symbol obeys the plates' rules 5 and 6 |
| Hard rules: "Writes to R2... never anyone's call but the owner's, each time"; "Committing image bytes... never"; the owner's "The plates live in R2, never git" | fits | The owner chose git for the sheet (question 2, B): text a script draws, not a picture's bytes. The plates stay as the owner set them |
| What was tried: the voyage atlas (stage 4, Q24); the composition overlay declined on 2026-11-20 ("not necessary, little information") | fits | The voyage atlas's mechanism is reused and its page untouched. The declined overlay drew lines over photographs; this draws terrain, with no photograph under it |

**Fits if turned**: as the surveyor's sheet on its own page, in the still map's frame. Drawn in the room's
inks with no antique dress; few names; the paths in the written hand; nothing on the fables' pages; Val di
Cenere placed by the owner and carved where no named peak falls.

## For and against

**For**
- The bestiary says it of itself: "The Dolomites are a persistent map." This draws it.
- Light: 265 KB gzipped of the 10 MB you allowed; a new place costs 2 KB of history.
- The paths make the places one country: Cortina to Val di Cenere walks in about four hours, as the record says.
- Its turn is in the canon: the surveyors' map on which "the cat had no place".
- One mechanism: the voyage map's fold and zoom, reused, not a second map.

**Against**
- It fixes canon the bestiary left open ("prefer details missing"): the valley's site, and the passes its path crosses.
- Invented paths over real ground: in a close inset, a dashed line looks like a trail a walker could follow.
- One written place on 16,000 km²: until the book grows, the sheet is mostly the real ground.
- On a phone it is hairlines until unfolded and zoomed, and that is not yet proved readable.
- New upkeep: a Node generator (contours, carve, paths) run once per fable, and a new mode in the map's code.

## Challenged

By: the site reviewer, 2026-11-30. It checked 22 claims; six did not hold.

- **Changed:** the fold's lines were given as "125–223". They are `makeFoldable` at `map.js:217` and `setUnfolded` at 230–255; the table says so.
- **Changed:** "seventeen peaks" was sixteen peak marks in the trial, and Alpe di Siusi is a plateau. Both are corrected.
- **Changed:** the licence row was stale. The session's later notes read it: GLO-90 is free under the Copernicus DEM licence, with a credit line due. Row 10 is proved.
- **Changed:** the browser timings were missing. Row 6 now gives them, both for the light sheet and for the rich one.
- **Changed:** question 1 said "only Popera fits the route as written". The canon names neither pass; Tre Croci and Monte Croce di Comelico were the session's reading, and Cristallo fits too. Question 1 is rewritten.
- **Changed:** "Next" put a sheet below the door's cards, against "no words on the door". The map is on its own page only, and the study shows only how the door leads to it.
- **Changed:** O1, a still image unfolded on a phone gains about 9%. Shape 2 now uses the voyage map's whole mechanism, where fingers zoom once it is unfolded, with the insets as the second level. The still image is shape 1, named as failing the phone.
- **Answered:** O1, that a phone-only answer is a new difference between desktop and phone. The fold is the owner's settled behaviour for the site's maps (Q24/Q25), reused unchanged, so it adds no new difference.
- **Stands:** O1, that no one has yet read and pressed a place name at 390 px. Row 12 is open, it is the study's first prototype, and the verdict becomes Park if it fails.
- **Changed:** O2, that the carve lowers a real named summit. Row 1 now gives the reviewer's measurement. Question 1 states that Cristallo fits as well as Popera, recommends a carve sited where no named summit falls (row 2, to be searched), and offers naming over real ground with nothing carved as an equal option.
- **Stands:** O2, that any carve writes canon the author left open. That is the owner's call as the bestiary's author, and question 1 puts it to them.
- **Changed:** O3, that an inset at a fable's foot puts the place back on pages the owner cleared. It is dropped. The insets live only on the atlas, as its second level.
- **Stands:** O3, that the book is too small for the sheet: one written place and three real ones. The surveyor's few group names make the sheet read as the Dolomites, but not as the Bestiary, until more fables bring places. The owner may prefer to wait; the verdict says what would make me Park it.
- **Changed:** O4, that the case for git rested on an unmeasured row and left out the owner's "The plates live in R2, never git". Question 2 now recommends R2 and quotes that line. Git is option B, with one contour per line in a fixed order as its condition, and row 8 is tried only if B is chosen.
- **Changed:** O5, that GDAL in a scratchpad environment would rot between runs. The generator, carve included, is to be written in Node (row 9), with GDAL only if that fails. The carve waits on question 1 anyway.

## Questions for the owner

### 1 · Where does Val di Cenere lie?
- **A (recommended):** Carved northeast of Cortina, sited so no named summit is lowered.
- **B:** Carved into the Popera group, near Monte Paterno; its 3,013 m summit drops to 2,874 m.
- **C:** Named over the real ground, with no valley carved.

Why: the canon names no pass, so Cristallo and Popera both fit its route; whatever is drawn becomes canon, and a carve should not cut a real summit.

**The owner, 2026-11-30:** "1. A" (carved northeast of Cortina, sited so no named summit is lowered).

### 2 · Where does the drawn map live?
- **A (recommended):** In R2 beside the plates; each redraw goes up on your QSD.
- **B:** In git, as text under 1 MB, one contour per line.

Why: you said "The plates live in R2, never git"; the raw data is never kept, and git keeps the places and the generator, so the map can always be drawn again.

**The owner, 2026-11-30:** "2. B" (in git, as text, one contour per line).

### 3 · Where is a written place's position kept?
- **A (recommended):** In the bestiary's repository, in the place's file, imported like the text.
- **B:** On this site only, in the atlas's data file.

Why: the bestiary holds the canon; a position kept only here could be contradicted by the next story without anyone noticing.

**The owner, 2026-11-30:** "3. both. qsdqsb.com/bestiary is the showcase for bestiary." Read: the bestiary's repository keeps the position as canon, in the place's file; the site keeps it too, in the atlas's data, as the showcase's copy, imported like the text.

### 4 · Which site is Val di Cenere?
- **A (recommended):** North of Cortina, under Croda Rossa d'Ampezzo; no peak is lowered.
- **B:** Northeast, by the Tre Cime; Torre di Toblin's west summit drops 42 m.

Why: A keeps your answer 1 to the letter and stays clear of the Tre Cime beside Monte Paterno, if its path can still leave Cortina northeast (row 14); B keeps "head northeast" but lowers a tower.

**The owner, 2026-11-30:** "A: Croda Rossa". Val di Cenere lies on the north side of Croda Rossa d'Ampezzo (46.649 N, 12.147 E); its path from Cortina goes by Passo Tre Croci (row 14).

## Next

The owner picked B, the whole window, on 2026-11-30 (the study, [How should the Bestiary's map open](../studies/2026-11-30-bestiary-atlas.md)). B is built further in its worktree with the trial's improvements and its own zoom, then through `npm run gate:full` and the site reviewer; nothing is committed until the owner says the direction is final.
