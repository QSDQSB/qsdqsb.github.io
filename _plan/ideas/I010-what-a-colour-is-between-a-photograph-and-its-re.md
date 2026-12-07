# I010 · What a colour is, between a photograph and its Reverie

**Status:** shaped · **Raised:** 2026-12-03 by the owner · **Stage:** none yet

## In the owner's words

> There is an inconsistency: Photo A is decomposed to 5 colours A_1 to A_5, but if we click into the colour A_5 and go to the reverie for A_5, because reverie on A_5 fetches the image with overall colour closest to A_5, sometimes A won't appear. Adding the photo as the first seems like a lazy fix; reverie should have more potential from its idea. Think from a product level: what are we trying to deliver, and if we decompose a photo to 5 colours, when should the individual colour work, and when should the photo be seen as a whole. The five-colour is an inaccurate summary of the photo: the real photo consists of millions of colours; we use 5 because we can only display clear distinctive colours as a representation. Should reverie be able to base on both an RGB (the dot, image agnostic or free to choose from the closest image) and an image (then do we still have the dot, how does it go to the UI, how to click a reverie from an image, and how are we reverieing against)? Should we retire the match from the 24-colour decomposition, and then how to keep it low-cost and speedy? What about having 5-colour-plus-weight encoded as the url: hex+integer-percentage is not complicated to work with and it anchors an image. Keep it open and add to the idea for now.

## Verdict

**Pursue, turned.** Build V′, the patch then the point: a strip click opens a Reverie about the
patch, its photograph first by construction, then today's point matches under a plain line, so
nothing today shows is lost; the dye is the photograph's own with the patch's shades in the clicked
colour's place. It decides because the owner's own reason ("a photo is linked to a palette, not just
the individual colours") is kept without the cost the reviewer measured in patch-only V (fewer
photographs in 81% of clicks). P is right instead if a hex must mean one thing wherever it is
reached; a dye that reads flat or a page that feels doubled on the choice's pictures would change
this.

**Waits on:** the owner's pick on the choice page (P, V′ or today); a standing line that a strip
click is about its patch, beside "keyed on the colour", if V′ is picked; the per-photograph budget
of `colour-atlas.json` raised in the open (decision 0004); a check in Safari's engine and on a phone.

## The owner's answers (2026-12-07)

- **From a strip, is Reverie's colour a point or a voice?** "I don't know. Hex sets up the
  image-agnostic framework and clear tone for each rgb. However a photo is linked to a palette, not
  just the individual colours, so I have no clue. We should try both prototypes"
- **If Reverie is about a patch, should the page show it is a range?** "In the dye only": the hero
  dye is poured from the patch's own shades; the large hex and the flat dot stay as they are.
- **Where does a reader go from a photograph as a whole?** "A mix address": `?mix=hex.pct-…`, a
  Reverie for a set of colours with their shares, usable also for a voyage's or a month's mix.
- **4 · When a voice finds only its own photograph, what does Reverie add?** A: "the nearest point
  matches below it, said plainly".
- **5 · From a mix page, where does a reader go on?** Skipped by the owner: it stays open, and no
  prototype assumes an answer.

## Made explicit

**What happens today.** "A colour" means three things on the site:
- **on a photograph's strip**, a handful of averages over areas of the picture, chosen to be distinct
  to the eye (the signature, `sig`);
- **in Reverie's matching**, the picture's 24 dots, each standing for a 24th of it
  (`scripts/photos/lib/dots.mjs`; `holding()` in `assets/js/colour/cards.js`, within 0.025 OKLab);
- **in Reverie's title**, one exact hex.

Reverie keeps the photograph it was reached from only if its dots hold the colour (`opening()` in
`assets/js/colour/reverie-parts.js`, at a 24th); otherwise it opens on another. Measured 2026-12-03:
53% of strip clicks drop their own photograph; re-measured 2026-12-07 over 713 photographs: their own
photograph holds 47% of 2,931 strip colours. An average often lies between the dots: a sky's gradient
averages to a blue no single dot is near.

**What is already there that the file once asked for.** Every photograph's manifest stores a
32-colour k-means `palette` with shares (`paletteOf`, `scripts/photos/lib/palette.mjs`), and
`emd` in the same file compares two such sets. That is the "finer reading": no pipeline step and no
R2 write are needed to try a voice. The browser does not get it today: `colour-atlas.json`
(`atlasOf`, `scripts/photos/lib/atlas.mjs`) ships each frame's strip, signature and dots only.

**Three scales**, each with the mark the owner's rule gives it (2026-12-02: "a round blurred vat for
a set of colours (a palette), a flat dot for one exact colour (a hex)"):

| Scale | What it is | Mark |
|---|---|---|
| A point | one exact rgb | a flat dot |
| A voice | one strip patch: the palette's shades nearest it (within 0.06), with their shares | the flat dot for its hex; its range in the dye only (the owner, 2026-12-07) |
| A mix | a set of colours with shares: a photograph's, a voyage's, a month's, a made one | a round vat |

A colour's percentage belongs to a pair (this colour in this photograph), never to the colour alone.

**A patch is a range, measured.** The mean distance of a patch's shades from its centre: median
0.032 OKLab, p90 0.041, wider than Reverie's "same colour" (0.025). This is why the point reading
drops photographs: it asks a range to be a point.

**Who it is for.** A reader who clicks a colour on a photograph and expects the page to be about what
they clicked; and anyone sent a Reverie address.

**What it does not ask for.** It does not ask to change the strip, the dots, Drift, or how a hex
reached from search or typed by hand behaves.

## Shapes it could take

Three are live. The owner asked for P and V to be built side by side; M is shared by both. V was
turned to V′ after the challenge (below).

- **P · Point.** The hex stays image-agnostic, matched against dots as today. The photograph a reader
  came from appears honestly: first when it holds the colour, and otherwise as provenance ("found
  in", beside the field), not pinned among the matches as if it held it. Code only, in
  `reverie-parts.js`. Keeps "Reverie is keyed on the colour" whole.
- **V′ · The patch, then the point.** A strip click opens Reverie keyed on the patch, on the address it already uses
  (`?c=hex&from=gallery/slug`): the voice follows from the two. Matches are other photographs whose
  strip patches lie within about 3 ΔE of it (exact EMD over their shades, `assets/js/colour/emd.js`,
  shared with M), its own photograph first by construction; then today's point matches under a
  plain line, up to the page's 30, so a click that works today loses nothing (the owner's question 4,
  2026-12-07, carried to every click). The dye is the photograph's own (`focus(f.sig, hex)`) with the
  patch's shades in the clicked colour's place; the large hex and its dot are unchanged. An address
  with `from` and no `c` (the colophon's door, Drift's "Open in Reverie") opens the patch of the
  colour it chooses, so a reload shows the same page. A hex with no `from` (search, typed) stays a
  point. Fifteen patches have no shades within reach and behave as today.
- *V, the patch alone,* was the first form: patch matches only. The reviewer measured it returning
  fewer photographs than today in 81% of clicks; it is folded into V′.
- **M · Mix.** `?mix=hex.pct-…`: a Reverie for a set of colours with shares, reached from a frame
  card's small vat (not a door today) and good for a voyage's or a month's mix. Shared by P and V′.
  Matched on signatures with the same exact EMD; tried only on a photograph's own mix.
  It has no way on yet: question 5 stays open.

**Tried and failed (2026-12-07), so not shapes any more.**
- *Snap the clicked hex to the patch's realest own dot.* The hex moves median 0.048 OKLab (p90
  0.134; 48% over 0.05, plainly another colour), and still only 74% of photographs hold it: a
  gradient has no dominant shade.
- *Match a voice against whole palettes.* Too loose: within 3 ΔE, median 40 photographs, p90 167,
  and its own photograph only 83% of the time.
- *A voice held when any of its shades covers a 24th of another photograph.* Median 128 matches.

**Set aside earlier.** "The photograph first and ringed" (the owner: "a lazy fix"; P differs by not
calling it a match); "an honest strip" (rewrites every palette in R2, against "the bar is the
composition"); "two doors only" (removes the most natural click). Still open as later turns, not
prototyped now: each print with its strip and this colour marked (crosses "Matches are shown bare");
"Seen with", the colours that sound beside this one.

## What it changes

Weighed for V′ with M, the largest in play. P alone touches only the Reverie row (small) and the
post figures (small).

| Part of the site | Today | With this idea | Size |
|---|---|---|---|
| Reverie (`_pages/reverie.html`, `reverie.js`, `reverie-parts.js`) | Keyed on one hex; `opening()` swaps the photograph when its dots do not hold it | V′: with `from`, patch matches first, then today's point matches under a line; the dye takes the patch's shades; P: a provenance line; M: a second way in | medium |
| Addresses | `?c=hex`, `?c=hex&from=…` (`reverieOf`, `cards.js`); `reverie.js` writes `from` into every address it opens | V′ gives `from` a meaning, no new address; `?from=` alone opens the chosen colour's patch, the same on reload; M adds `?mix=` | small |
| The colophon's door and Drift's "Open in Reverie" (`drift.js`) | Open Reverie with `from`; 315 of 713 reload to a different photograph on master (filed as a finding) | V′: they open the patch, and a reload keeps it | small |
| Palette's frame card (`cards.js`) | The strip leads to Reverie; the small vat is not a door | M: the vat leads to `?mix=` | small |
| Colour figures in a post (`figures.js`) | Share Reverie's rules through `reverie-parts.js`; the small vat is still | Follow Reverie by the same code; M makes the figure's small vat a link too | small |
| Shared pieces (`vat.js`, the flat dot, `_components.scss`) | The vat pours up to five colours; the dot marks a hex | Reused, no new piece; with five strip colours the vat's five-colour limit merges the two closest others | none |
| Shared script | Drift's EMD in `scripts/photos/lib/palette.mjs` (build side) | `assets/js/colour/emd.js`, the exact EMD once, for V′ and M | small |
| Data (`colour-atlas.json`, `atlasOf`) | Strip, signature, 24 dots per frame | Each patch's shades (`vo`), about 141 B a photograph raw, some 19% over the 735 B per photograph decision 0004 set; that budget must be raised in the open, and has no checker yet (filed as a finding) | medium |
| Photo pipeline and R2 | The 32-colour palette is already in every manifest | Untouched: no new step, no R2 write | none |
| Weight before first paint | Colour data loads only on the colour pages | Unchanged elsewhere; the colour pages' atlas grows | small |
| Search's hex row, Home's Reverie picks, Drift's matching | A hex is a point; picks use dots; Drift wanders by photograph | Untouched: a hex without `from` stays a point | none |
| Pictures and privacy | No place or face data in colours | Unchanged | none |
| Other stages | Stage 11 (colour pages), stage 08 (a palette as an image) | M is a ready address for a shared palette (08); the pick lands in 11 | small |
| Upkeep | Journeys `reverie`, `reverie-unheld`, `palette-card`, `post-figures` | Those re-walked; new journeys for a strip click, a reload with `?from=`, and `?mix=`; the tolerance to keep honest | small |

## Can it be delivered

Trials of 2026-12-07 read the stored manifests of all 713 photographs (`_data/photo_manifests/`)
with throwaway scripts, not committed; no R2 write. The reviewer re-ran them over all 2,931 clicks
and corrected two figures (today's median, the share with no other patch).

| What must be true | How it was tried | Result |
|---|---|---|
| (V′) What the patch finds reads to the eye as the clicked colour | Built; four cases on the choice page: a Kyoto accent, a Stoos sky, Bled (works today), Budapest (no other patch) | open: the owner judges the choice's pictures |
| (V′) Nothing today shows is lost | Patch matches, then today's point matches, against today's counts in the four cases | proved: Kyoto 6/0, Stoos 17/13 (30 of 35), Bled 17/13 (30 of 38), Budapest 1/3 |
| (V) The patch alone gives as many photographs as today | Reviewer, all 2,931 clicks | failed: fewer than today in 81%; medians 15 against 28; 38 to 20 among clicks that work today |
| (V′) Its own photograph comes first | Same run | proved: always, but for 15 patches with no shades, which behave as today |
| (V′) Patch against patch finds others | EMD on palette shades, all strip patches | proved: within 3 ΔE median 15; 6.0% find no other |
| (V′) A reload shows the same page | `?from=` alone, reopened, in the prototype | proved: the same photographs |
| (V′) The dye stays a misty vat | Built: the photograph's own colours with the patch's shades in place | proved for an accent; open for a sky, where the range shows faintly, judged on the pictures |
| (V′) The shades exist without a pipeline step | Read the manifests' `palette` | proved: in every manifest |
| (V′) Fast enough | Timed in Node | proved in Node: first gather 16.5 ms, median 1.5 ms after; open on a phone, to be timed there |
| (V′) Works in Safari | Not run | open: `npm run check:mobile-overflow` and a WebKit walk before the pull request |
| (V′) Light enough to ship | Measured on the prototype's atlas | proved: about 141 B a photograph raw, a raise of some 19% to put in the open |
| (P) Snapping the hex to the patch's realest dot keeps the colour | Moved each strip hex to its patch's largest own dot | failed: moves median 0.048 (p90 0.134), and only 74% then hold it |
| (V) A patch can be matched against whole palettes | EMD on B's colours near the centre | failed: within 3 ΔE median 40, p90 167; own photograph 83% |
| (P) Today's point rule leaves a usable set | `holding()` at today's code (least 0.05) | proved: median 28 |
| (P) The photograph can be shown as provenance without being called a match | Built | proved: a provenance line, the count true ("QSD reveries in 1 photograph") |
| (M) A mix finds photographs that read as that mix | Built on a photograph's own mix | proved for a photograph's mix; open for a voyage's and a made mix, untried |

## Does it fit

| Against | Verdict | Why |
|---|---|---|
| "Reverie is keyed on the colour; the photograph is only provenance." | P fits; V′ strains | V′ keys a strip click on the photograph's patch. It keeps the hex as the title, today's point matches below, and a bare hex a point, but the photograph is no longer only provenance |
| "Matches are shown bare." | fits | No shape puts the strip on the prints |
| "A round blurred vat for a set of colours (a palette), a flat dot for one exact colour (a hex)." | fits | V keeps the dot and puts the range in the dye only (the owner, 2026-12-07); M is a set, so a vat |
| "The chain is book → palette page → Reverie." | fits | Every shape keeps it; M adds a second door from the same card |
| "Each photo card keeps its small vat: the bar is the composition, the vat is the mood." | fits | M gives the mood its own page; the strip is untouched |
| "A colour no photograph holds shows the most adjacent match. It never shows nothing." | fits | V′ always carries today's point matches below the patch's; P keeps `closest()` |
| "Reverie's field at two thirds, its code large and its name small, its nearby colours as dots" (as today) | fits | No shape redraws the page |
| "The vat is misty: a watercolour with no edges." | fits | V′'s dye is the photograph's own vat with the patch's shades in place; the first V's near-flat field was dropped after the challenge |
| The design language: "Reverie's dye and hex: the colour leads; the photograph is provenance" | P fits; V′ strains | The same line as the principle; no new piece in any shape, and no new signature |
| What was tried: the composition overlay declined (2026-11-20) | fits | No shape draws where a colour lives in the picture |

**Fits if turned:** P fits as it stands; V′ needs the owner to say a strip click is about the patch
(a new line beside "keyed on the colour"); M fits.

## For and against

**For**
- A strip click gives a page about what was clicked, its photograph first by construction (V′).
- Nothing today shows is lost: the point matches follow the patch's (V′).
- Nothing new is stored in R2: the palettes exist; one exact EMD is shared.
- A reload and a shared address reopen the same page, which master does not do today.
- `?mix=` gives a photograph, a voyage and a month one address, and a shareable palette (stage 08).

**Against**
- V′ strains a standing call: "the photograph is only provenance".
- One address, two behaviours: `?c=hex` and `?c=hex&from=…` match differently.
- About 141 B more a photograph, 19% over decision 0004's budget, raised in the open.
- In a sky the dye's range shows only faintly; the vat's five colours may merge the photograph's others.
- Two kinds of match on one page (patch, then point) to keep honest, where today there is one.

## Challenged

By: the site reviewer, 2026-12-07.
- **Changed:** the choice showed only cases that flatter V; patch-only V gave fewer photographs than today in 81% of clicks. V became V′ (patch, then today's point matches), and the choice shows four cases, two that work today or find no other patch.
- **Changed:** P's shot and V's said a wrong count. Both counts are now true.
- **Changed:** one address, two behaviours: `reverie.js` writes `from` into every address, so a `?from=` Reverie reopened as a patch. In V′, `?from=` alone opens the chosen colour's patch, the same on reload; the colophon's door and Drift's "Open in Reverie" are in "What it changes".
- **Stands:** `?c=hex` and `?c=hex&from=…` still match differently; the owner should weigh it.
- **Changed:** V's dye was a near-flat field against "the vat is misty". V′ pours the photograph's own colours with the patch's shades in place.
- **Stands:** in a sky the range shows only faintly, and with five strip colours the vat's limit merges the two closest others (Stoos's beige drops out).
- **Changed:** M had a second EMD. One exact EMD, `assets/js/colour/emd.js`, now serves both.
- **Stands:** M is tried only on a photograph's own mix; a voyage's and a made mix are open.
- **Changed:** M makes the post figure's small vat a link too. Added to "What it changes".
- **Stands:** the patches' shades add about 141 B a photograph, some 19% over decision 0004's budget, which has no checker (filed as a finding). Raised in the open if V′ is built.
- **Changed:** today's median is 28, not 37 to 39; no other patch 6.0%, not 5%; own photograph first but for 15 patches. Corrected above.
- **Stands:** nobody has run it in Safari or timed it on a phone.

## Questions for the owner

### 5 · From a mix page, where does a reader go on?
- **A (recommended):** Into each colour's Reverie, by its dot.
- **B:** Into Drift from the closest photograph.

Why: a mix is new, and its way on is a taste call no principle settles. Skipped once (2026-12-07):
open, and the prototypes assume neither.

## Next

The owner's pick on the choice page (https://claude.ai/artifact/PV1VNXu9QS6zwqnRyNCk8V): P, V′
(recommended) or today. Picked V′ or P, the build goes to stage 11 with a WebKit walk, a phone
timing and, for V′, the budget raised in the open.
