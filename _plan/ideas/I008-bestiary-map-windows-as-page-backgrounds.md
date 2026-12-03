# I008 · Bestiary map windows as page backgrounds

**Status:** staged · **Raised:** 2026-11-30 by the owner · **Stage:** [5, Bestiary](../stages/05-bestiary.md)

## In the owner's words

> also, part of the map should become the background of bestiary page and the main content, we should design a whole mechanism to modulate this .if that makes sense.

Said while I005's atlas was being built ([I005](I005-bestiary-creature-profiles-and-a-fantasised-cont.md);
[the study](../studies/2026-11-30-bestiary-atlas.md), where the owner picked B, the whole window in the
door's dusk, for the map's own page).

Then, the same day:

> you should build prototype to blend the map in the background . Preferably an overall dolomites map in the main bestiary pages. For separate stories, zoom in to the surrounding of where the story happens. Build prototype of different brainstorming implementations

This answers question 1 (the door and every fable). Three prototypes are being built side by side, each in its own worktree: 1 the ground beneath (still, faded out of the text column), 2 the travelling window (the door's map flies to the story's place), 3 plate into ground (the cover dissolves into its place's map; nothing under the text). Questions 2 and 3 are what the pictures will answer.

Then, 2026-12-01:

> the bestiary part should remain this ancient vibe, thus no need for dark mode theme. The bestiary part should be immersive in its vibe.

So the map is drawn on paper wherever it appears. There is no dusk or dark ground, no light-on-dark relief, and no dark chrome around it. This replaces the "door's dusk" in B. The three prototypes were told the same day.

Later the same day:

> readability is important as well. Do not "over-age" the map at the sacrifice of visibility.

> the map as background can cover the text area as well - we just need the main text to bring a mask of translucent background to make it not interfere readability.

So the map may lie under the whole page, at every width. The running text and title sit on a translucent veil of the page's paper, with no card. Running text must keep 7:1 at its worst pixel. That answers question 2 (where the map lies on a fable). All three prototypes are being rebuilt to it.

Then, after the review page:

> please redesign how it behaves under the whole background. Travelling window sounds good - the nwe can also redesign the card-view of the bestiary stories. Right now we only kept the card as it's already there. If we have a better design that fits the bestiary visual language, we can switch to that. Please think of the deliverables.

The travelling window is picked (question 3: the map travels). Options 1 and 3 are stopped. The door's cards are open again: their own choice is next, built on the travelling window.

Three doors were built (A, the map is the door, cards at their places; B, storybook plates; C, an index of
plates). Then the owner designed the door:

> i would say we retire the card view of the story (or make it an optional card-view to show all the stories); each story can be a red circle on the map, with connecting line (like your (2) and the billingual name to it (in two lines)) , what do you think ?

> agree. but let's still use the number. e.g. 01. Pineapple Crown "菠萝王冠" this helps the reading order

So the door is the map plate. Each story is an oxblood ring, a hairline, and two lines: "00. The Pineapple
Crown" above, its Chinese title in Song below. Pointing at a story shows its cover as a plate beside the
map. All the stories sit beneath as small square plates, and those plates are the phone's list. The
site's numbers (from 00) are kept; the owner's "01" was an example, and they were told.

Then, on localhost, looking at C at a wide window:

> too many layer of backgrounds. What if we remove the original backgrounds under the text? Let Text directly sits on the map. So in this order: First layer: text and contents; no background. Second layer: map, let's give it opacity 25%; third layer: at bottom, the original background (the paper-like colour, the water colour can go if it's resource heavy )? The index makes sense.

So there are three layers on every Bestiary page: words with nothing behind them, the map at 25%, and
plain paper. The veil, the watercolour wash and the vat dye go. The list under the door's map is C's
index, in place of the square plates (read so; the owner may correct it).

Then:

> drop A and B. Focus on C's design.

The door is C, the index of plates: the list, the open map, the large plate, and the ring and path when a
story is pointed at. Built on the three layers. The rings-and-names door (D) is stopped.

Then:

> i think we don't need a separate image to display the selected story (for the index). What we can do instead is to change the hero's picture, if it's easily doable. Then the second step is to bring back the site's conventional hero layout - Dolomiti Errata Bestiary and excerpt should go to the overlay hero image's place.

The large plate goes. Pointing at a row crossfades the door's hero to that story's cover, using the site's
own crossfade. The door takes the site's shared overlay hero, with its title and line on the picture.

Then:

> for the index, i think what makes sense - the bestiary page IS the hero + map (at least in laptop). page doesnt' need to be scrollable. The index can scroll if there are more articles coming up. hovering on the index 1. changes the hero image; 2. highlight the corresponding red circle where the index belongs ( the underlying map should be an overall dolomites' region, it's ok if we have some outlier places outside the region's reach. We should just make sure the map can be indicative in standard browser aspect ratio + size). Clear?

On a laptop, the door is one screen: the hero above, and the whole region's map fitted below with a red
circle for every story. The index sits on the map and scrolls inside itself. Hovering a row swaps the hero
and highlights its circle. A phone scrolls as normal.

Then: "we can draw the place names on the background map", so names are drawn into the still map layer.
And, on a crop from Bressanone to Civetta and Ortisei to Lago di Centro Cadore: "the cover page should
contain the dolomites core region". The door's map is framed on about 46.35–46.73°N, 11.55–12.45°E.
Then: "also no need to show the paths in the index". The door draws no paths; hovering a row swaps the hero
and highlights its circle, nothing more.

Then, asked whether the dark menu bar should turn to paper on the Bestiary's pages:

> yes the general idea is to encourage a vibe of "alt reality" in bestiary

The Bestiary is an alternate reality inside the site. It may step away from the site's dark chrome on
purpose: its masthead is paper with ink letters, built as a named variant in the masthead's own styles.
This answers stage 05's open call, "the masthead pill over the pale pages".

The covers are 1672 px wide, so on a laptop screen the hero shows them enlarged. Asked for larger exports, the owner said there are none. So they stay as they are, with no upscaling, which would invent brushwork. New covers should be exported at 2880 px wide or more.

Then the owner corrected the premise: "These arts are ChatGPT ai generated so they are not that precious per se". The covers are generated, not hand-painted. So an AI upscale to 2880 px is fine, and a monochrome treatment is judged on looks alone.

The hero, after comparisons:
- **The join:** the picture dissolves into the map along one soft, irregular edge shared by every picture, with no blank band.
- **The title:** flat, with no shadow or box.
- **Monochrome** ("It can be lighter, more aligned with the colour of map"): lighter, printed in the map's ink on its paper, with the title in that ink.
- **Decision: monochrome**, on the door and every fable. The colour path is removed.

A UI rule from the owner, for the whole site: "The map is a second layer component. In all second layer component, we should be able to go back to the first layer (bestiary) via the back button on the masthead menu, same logic as voyage. This should be a consistent ui rule". Every second-layer page (each fable, the Surveyors' Map) carries the masthead's back chevron to its first-layer page, by the same mechanism the voyages use. To be added to PRINCIPLES.md with the pull request.

The owner's final round of calls (2026-12-01), answered as choices:
- **The index thumbnails stay in colour.**
- **The map is "The Dolomites" (多洛米蒂)**, the door's last index entry and its own page at /bestiary/map/. It was "The Surveyors' Map" before.
- **The map page gets the full trial data:** the sheet to Venice, sea, lakes, rivers, all places (about +1.3 MB).
- **The search panel turns to paper** on Bestiary pages.
- **The door keeps its line**, "An errata of creatures." This settles stage 05's open call.
- **On a phone, the title stays in the house hero position.**
- **The door's footer comes back below the fold** on laptops. The first screen stays the hero, the map and the index.
- **The subscribe form goes at the end of each story** ("Finally the subscribe should be under the fables"; asked where, the owner chose the end of each story). It reuses the house form, in a paper variant if needed.
- **A site-wide change:** the masthead menu gets "Subscribe" as its last item, leading to the subscribe page ("Also masthead menu should have a subscribe leading to subscribe page (at the end)").
- **The subscribe card's line** becomes "QSD will email you when something new arrives." ("Use "when something new arrives"").
- **The map credits move into a Notes section below the fold on /bestiary/**, set in Barlow throughout: (1) about the Bestiary, with the fiction note ("animals in dolomites don't speak human language"); (2) the map providers' credits, with OpenStreetMap added. The map and the fables keep only a small "Notes" link to it. The About note keeps the plain first draft and ends by saying the Bestiary is still being written. The owner wrote the Chinese ("…据QSD所知，多洛米蒂的动物并不会说人话。图鉴仍然在撰写阶段。"); a QSD-voiced version was tried and set aside.
- **The credits note is titled "Credit of Map Resources"; the door's list names the map page "Surveyor's Map"**, while the page itself stays "The Dolomites" ("Also the link to map - should still read as "surveyor's map" on the bestiary landing page").
- **OpenStreetMap's credit also sits in the map page's margin**, beside Notes, as its guidelines ask for a map's credit to be near the map (the owner chose the tiny margin credit over credits on every page or Notes only).
- **The background map drifts gently as the page scrolls** ("Should the background map scroll gently when the page scrolls? Yes").
- **A fable ends with the way-on links, then the Notes link, then the subscribe card** ("The subscribe should be under the bestiary and previous / next fable").

## Verdict

**Pursue, turned.** Built as the travelling window: one fixed map layer behind every Bestiary page,
the whole region on the door and the ground round its place on a fable, under the whole page rather
than beside the words (the owner's turn of question 2), travelling between pages (question 3, B) and
drifting gently with the scroll. The door became an index on the map, its hero a one-ink plate printed
onto it. The tables below weigh the idea as it stood before it was built; what was built is in the
stage page and the calls above.

**The owner:** pursue · 2026-12-01 · built over the day's rounds and finalised: "Yes finalise this."

## Made explicit

**How the words were read.**

- **"Part of the map".** Which part, and drawn how. Three readings: a crop of the sheet (a window onto
  the ground); some of its layers only (the contours without names, or the paths alone); or the map's
  manner (contour lines as an ornament, wherever they fall). Taken: **a window**, a crop of the real map
  centred on a real place at a chosen scale, showing chosen layers. A contour pattern placed anywhere
  would be decoration; a window onto the right ground says something about the page.
- **"The background of bestiary page and the main content".** Two readings. (a) The background of the
  Bestiary's page (the door, `/bestiary/`) and of its main content (the fables). (b) The background of
  a page, running under its main content, the column of words included. Taken: **(a) for which pages,
  and (b) left open as a question.** Whether the map runs under the words or only beside them is the
  call the owner's standing calls press hardest on (below), so it is put to the owner (question 2).
- **"Design a whole mechanism to modulate this".** "Modulate": per page, what the window shows and how
  strongly. Taken: **one declaration per page, with defaults**. A page names its window in its front
  matter; a fable that names nothing gets a window centred on its `place:`, which the `_bestiary`
  contract already requires and which both fables' places match in `places.json`. The mechanism is
  one more layer in the room the Bestiary already draws (`_includes/fable-room.html`: the dye, the
  sheet, the faint surface relief), not a system beside it.
- **"If that makes sense"**: the owner asks for judgement, not only for building.

**The parts of a window**, as the session read it to the owner (a reading, not a decision):

- **Where:** a centre (a place's name, looked up in `places.json`; the door takes the whole region).
- **How much ground:** a scale (metres per pixel), which also picks the lines, as the atlas does (row
  17 of I005: only 1000 m lines far out, 500 m lines nearer, the 100 m lines close in).
- **Which layers:** the contours, the paths, the shaded relief (the atlas's `relief.webp` and
  `relief-light.webp`). The name "relief" is taken already: the Bestiary's `.fable-relief` is the house
  surface texture. In the plan, the atlas's layer is "shaded relief".
- **How faint, and in which ink:** taken from the page's own `room:` (its `--fable-ink-3` on a fable,
  ivory on the door), at an opacity that is the page's.
- **No words.** A window carries no names, on any page. "No words on the door" is the owner's, and
  "A fable opens as a story: no creature's name or place under the title"; a window that labelled its
  place would put the record back on the page.

**Who it is for.** The reader who knows the map: in a fable about Val di Cenere, the ground behind the
words is Val di Cenere's, carved walls and all, and it says so to no one who has not looked. It is
"Things hidden for the curious" (`PRINCIPLES.md`, What makes the site itself, a draft). For a reader
who does not know the map, it is a texture, and it has to earn its place as one.

**The readings laid out, as the session gave them:**

1. **The door only.** The whole region, faint, in the door's dusk below the painting's dissolve.
2. **The door and each fable.** The door shows the region; each fable shows its own place.
3. **A transition from the door to a fable.** The door's region closing in on the fable's place as the
   card is opened.

**What it assumes, which may not be true.**

- That a map faint enough to read words over is still visible as a map. The owner held the
  Bestiary's surface relief at 5% opacity after "too strong" three times. At that strength contour
  hairlines may simply vanish. If they do, the window is "a mechanism... that changes nothing the eye
  sees", which is the eye's third test.
- That a crop of the detail lines costs little. By area, a 12 × 8 km window holds about 0.6% of the
  region, so roughly 15 KB of `contours-detail.svg`'s 2.58 MB. That is an estimate, not measured.
- That the atlas's layer files are there to draw from. Today they are in the scratchpad and
  `scripts/atlas/` is uncommitted, until the owner calls I005's direction final.
- That fixed layers stacked with blending scroll smoothly on an iPhone. The room is already a fixed
  canvas plus a fixed soft-light layer, and a third fixed layer costs Safari paint on every scroll.

**What it is not asking for.** Names on a background; a map to use there (no zoom, no tools: the map's
own page has them); a change to the map's own page; anything that moves while the reader reads.

## Shapes it could take

1. **The door's window** (the smallest honest one). The whole region's 1000 m lines (329 lines), in
   ivory at a whisper, laid in the door's watercolour dusk from below the painting's wandering
   dissolve to the foot of the page, behind the cards. Still, no words, nothing on a phone that the
   door does not already show. It takes one more layer in `fable-room.html` for `mode="full"`, and one
   file cut by the atlas's generator. It quietly announces the map, whose card stands after the fables.
2. **A window for every page** (the mechanism; weighed below). Shape 1, and on each fable a window onto
   its place: 100 m lines, perhaps the paths, cut by the generator for that page at its scale. On a
   desktop it lies **where the dye lies**: beside the words, only where the window leaves at least 160
   px each side, in the fable's third ink, the paper under the column left plain (unless question 2 is
   answered B). On a phone, nothing, as the dye is. The declaration is a `map:` key in the front matter,
   every field optional:
   `map: { at: <place, default the page's place:>, scale: <m/px>, layers: [contours, paths, shaded], strength: <0–1> }`.
3. **The window that follows the reader in.** Shape 2, and when a door card is opened, the door's region
   closes in on the fable's place: one move on arrival, in the cross-document view transition the site
   already runs (`_sass/base/_view-transitions.scss`, `@view-transition { navigation: auto; }`), about a
   second, still under reduced motion and `?motion=off`. This is a new motion (a scene) and a new
   signature, and the costliest in WebKit.

**The turn that makes it the Bestiary's own.** The window is the fable's place seen by the surveyor, with
no name on it, as the anchor story's map had no place for the cat. That justifies it only if it shows
the right ground and nothing else.

## What it changes

Weighed before it was built, for shape 2; the room and `room.js` it names are gone, and the window
replaced them. Shape 1 touches only the door and one cut file; shape 3 adds a named view-transition
element on both pages and its motion rules.

| Part of the site | Today | With this idea | Size |
|---|---|---|---|
| Pages and addresses | The door (`_pages/bestiary.md`, `_layouts/bestiary.html`) in its watercolour dusk; the fables (`_layouts/fable.html`) in their dyed rooms; the map's own page, `/bestiary/map/` (I005, built, uncommitted) | The door and every fable gain a window. No address changes; the map's page is untouched | medium |
| The room (`_includes/fable-room.html`, `assets/js/bestiary/room.js`) | Three layers outside `#main`: the dye (a fixed canvas), the sheet, the surface relief (fixed, soft light, opacity 0.05) | A fourth, the window, between the dye and the sheet on a fable and in the wash on the door, read from the page's `map:` or its `place:`. On a fable, masked to the room beside the words; on a phone, absent | medium |
| Styles (`_sass/pages/_bestiary.scss`, 354 lines) | The room's layers and their phone rules | One block for the window: its ink from `room:`, its strength, its mask, its phone rule | small |
| Shared pieces (`_sass/_components.scss`) | — | None. A window is part of the Bestiary's room, a signature's part: no second section of the site would need it | none |
| Scripts | `scripts/atlas/generate.mjs` draws the region; `scripts/bestiary-room.py` writes each fable's `room:` and checks its inks | The generator also cuts each page's window (by its front matter) into a small SVG. `bestiary-room.py` checks the inks against the window's darkest line as well as the ground, so contrast stays the owner's (row 4) | medium |
| Data and front matter | `_bestiary` requires `place:` (`scripts/check-frontmatter.js:44`); `places.json` holds both fables' places | An optional `map:` key on a fable and on the door. `check-frontmatter` warns when `at:` names no place in `places.json`. No new required key | small |
| The build and its weight | No map on the door or the fables | Build time: none (cut at generation). On demand: one small SVG per page, estimated at tens of KB (row 2); the door's 1000 m lines measured as part of the 645 KB overview, to be cut and measured (row 2). Before first paint: none, since the window comes after the hero | small |
| Motion | The door's wash and the fables' rooms are still; pages cross-fade by the site's view transition (0.3 s out, 0.4 s in) | Shapes 1 and 2: none. Shape 3: a move on arrival, about a second | none |
| The pictures and privacy | Covers and plates as they are | A window never reaches into a cover: it starts below the cover's dissolve, as the sheet does. No photograph, no EXIF | none |
| Other stages and open calls | Stage 5: no pixel baseline for the door or a fable yet (F102); a fable's illuminated initial (Q25, stage 14). I005: the layer files and `scripts/atlas/` wait on the owner's word that the direction is final | Waits on I005's files being committed. The door and every fable change visibly, so F102's baselines come first, then the change is shot against them. Built after the illuminated initial, or with it, so a fable's opening is designed once | medium |
| Upkeep | Journey `bestiary` | The journey checks a window on a desktop fable and none on a phone. Windows are redrawn with the map (a carved place moving changes them), and cost history as the map does (2 KB a redraw, I005 row 8) | small |

## Can it be delivered

Built, and tried in Chromium and in WebKit (Safari's engine) at 1440 and 390 px.

| What must be true | How it was tried | Result |
|---|---|---|
| 1. A window can be faint enough to read words beside or over, and still visible as a map | The layer at a quarter of its strength under the words, judged by the owner round after round; the notes' text measured over the map's darkest ground | **proved**: 8.9:1 for the notes at 1440, 12.1:1 at 390; the owner asked for the map under the whole page |
| 2. Each page's window costs little | One sheet of files for every Bestiary page and the map page (overview 729 KB, relief 512 KB), cached once; the 100 m lines (3.0 MB) fetched only where a window is close enough | **proved**: the files are shared, and the door never fetches the 100 m lines |
| 3. A fourth fixed, blended layer scrolls smoothly in Safari | WebKit frame rate on a wheel scroll through a fable, with the drift on | **proved**: 60 fps |
| 4. The words keep their contrast over the window's darkest line | Contrast measured on the door's title over the plate and the notes over the map; the title's two shortfalls (4.06 and 4.11) answered by a lighter plate under it | **proved** |
| 5. A fable's window shows its place, not something mistaken for it | Each fable's window set by its span (22 and 32 km), shot for the owner | **proved**: the owner asked to zoom out a little, and it was |
| 6. The door's region can close in on a fable's place on arrival, in WebKit, without jank | The travel with motion on, by the chevron and by the way-on link | **open**: it travels in Chromium; the phone's memory in WebKit is measured in the pull request's gate |

## Does it fit

| Against | Verdict | Why |
|---|---|---|
| The fables' room: "Beside the words, only where the window leaves at least 160 px each side, a room dyed quietly from that palette by the vat... on a phone, paper edge to edge, no dye" (the owner, 2026-11-24) | fits if turned | A window that lies where the dye lies, beside the words on a desktop and absent on a phone, follows this to the letter. One that runs under the column departs from it, so that is question 2 |
| "The texture is very faint (the owner, 2026-11-24, 'too strong' three times)" | strains | The owner's tolerance for anything behind the words is very low, and a map is more legible structure than a texture. The window has to be at least that faint, which is row 1's risk |
| Reading comfort: sheet three (Q25, 2026-11-27), "64 picks; 36 of them 'as today'", where fixes and reading comfort won over bold redesigns | strains | Lines running behind letters work against reading comfort. Beside the words, the column is unchanged |
| The door: its dusk "a wandering dissolve onto watercolour"; "no words on the door" (the owner, 2026-11-24) | fits if turned | No names in a window, and nothing above the painting's dissolve. It still lays a second texture (engraved lines) over the watercolour, which the eye may read as two treatments (see the eye's fourth test) |
| The eye's test, line 3: "A mechanism or a dependency that changes nothing the eye sees" | strains | At the relief's 5% the window may not be seen at all. If row 1 finds no strength that is both faint enough and visible, the idea fails this line |
| The eye's test, line 4: "Crowding: many things where few would do"; line 5: "An effect that draws the eye to itself" | strains | A fable's room already holds the cover's dye, the sheet and the surface relief. A fourth layer must replace attention elsewhere, not add to it. Still, it draws nothing to itself |
| Motion: "Short and purposeful by default; cinematic only where it is the point"; nothing loops ambiently | fits | Shapes 1 and 2 are still. Shape 3's move is a scene on arrival only, and the owner's call as a new motion |
| "Reuse the site's own mechanism before writing a parallel one" | fits | A layer in the room the Bestiary already draws; the atlas's own layer files and generator; for shape 3, the site's own view transition |
| Grammar and signatures (the lead's reading): a new signature is the owner's call | fits | The window is part of the Bestiary's room, itself a signature, and arrives as prototypes |
| The plates study (the lead's draft), rule 5: "Where the canon is silent... the plate stays silent too" | fits | A window shows only ground the atlas has made canon (I005), with no names and no creatures |
| What was tried: I005, the map's own page in the door's dusk (the owner's pick B) | fits | The map's page stays as picked; a window is a glimpse of it, with no tools |

**Fits if turned**: a still window with no names. It lies where the dye lies on a fable (beside the
words, on a desktop only), and below the dissolve on the door. It is fainter than anything else in the
room, and it is kept only if row 1 finds a strength that is both readable as a map and quiet beside
the words.

## For and against

**For**
- It joins every page to the one world: the ground behind a fable is the ground the fable happened on.
- Hidden for the curious: no names, legible only to a reader who knows the map.
- A small mechanism: one front-matter key with defaults from the required `place:`, one layer in the room.
- It reuses the atlas's own files and generator; a window costs tens of KB, not a map.
- On the door it announces the map, whose card stands after the fables, without a word.

**Against**
- You held the room's texture at 5% after "too strong" three times; a map faint enough may not show at all.
- Lines behind letters cost reading comfort, which won sheet three; beside the words only, it is a margin.
- A fourth layer in a room that already holds the dye, the sheet and the relief.
- It waits on I005's files being committed and on the door's and fables' baselines (F102).
- Alpe di Siusi is a plateau: at 100 m its window may be nearly empty, so the mechanism shows little on half the book.

## Challenged

By: a code review and a whole-change audit (ponytail), two design judges (design-taste-frontend and frontend-design, preserve mode), and the licence pages, 2026-12-01.

- **Changed:** the hero and the map met along a felt edge. The plate now prints in one ink onto the map, its pale ground the map itself, and a luminance profile down the join shows no step.
- **Changed:** the door's title fell short of contrast in two places (4.06 and 4.11). A lighter plate under the title clears both.
- **Changed:** panning the map page in WebKit ran at 13 fps, since it redrew every frame. It now moves one picture during a gesture and redraws at rest: 52 to 59 fps.
- **Changed:** the map page froze for a second as the 100 m lines came back, and when they first arrived. They are kept laid out when hidden and added in small idle pieces.
- **Changed:** the rings' links drifted off their rings as the door scrolled, and after a resize while scrolled the map slipped off its frame. Both now measure the frame as it stands at the top of the page.
- **Changed:** two copies of the map data (8.2 MB) had to be regenerated together. One sheet serves every page now.
- **Changed:** OpenStreetMap asks for its credit near a map, and Copernicus for a modified-data notice. The map page's margin carries OpenStreetMap's credit, and the notes use the modified-data wording.
- **Stands:** the travel's pictures grew with the drift's overhang (40% taller). Row 6 measures them on a phone in WebKit before the merge.

## Questions for the owner

### 1 · Which pages take a map window?
- **A (recommended):** The door and every fable, each on its own ground.
- **B:** The door only.

Why: the point is that each fable stands on its own place; the door alone is decoration.

**The owner, 2026-12-01:** A, the door and every fable ("please redesign how it behaves under the whole background").

### 2 · On a fable, where does the map lie?
- **A (recommended):** Beside the words, where the dye is; the paper under the words stays plain.
- **B:** Under the words too, as faint as the room's texture.

Why: you held the texture at 5% after "too strong" three times; reading comfort won sheet three.

**The owner, 2026-12-01:** turned to B, under the whole page: "the story's map area should cover the entire background. As we have translucent setup in the map, readability is ok."

### 3 · Does the door's map close in on a fable as it opens?
- **A (recommended):** No: each page's window is still.
- **B:** Yes, once on arrival, about a second.

Why: a move on arrival is a new motion and costly in Safari; still windows can be judged first and the move added later.

**The owner, 2026-12-01:** B: "Travelling window sounds good".

## Next

Built, in one pull request with stage 5's notes. The follow-ups are the stage's.
