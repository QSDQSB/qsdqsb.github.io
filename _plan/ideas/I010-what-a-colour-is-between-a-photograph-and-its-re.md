# I010 · What a colour is, between a photograph and its Reverie

**Status:** raw · **Raised:** 2026-12-03 by the owner · **Stage:** none yet

## In the owner's words

> There is an inconsistency: Photo A is decomposed to 5 colours A_1 to A_5, but if we click into the colour A_5 and go to the reverie for A_5, because reverie on A_5 fetches the image with overall colour closest to A_5, sometimes A won't appear. Adding the photo as the first seems like a lazy fix; reverie should have more potential from its idea. Think from a product level: what are we trying to deliver, and if we decompose a photo to 5 colours, when should the individual colour work, and when should the photo be seen as a whole. The five-colour is an inaccurate summary of the photo: the real photo consists of millions of colours; we use 5 because we can only display clear distinctive colours as a representation. Should reverie be able to base on both an RGB (the dot, image agnostic or free to choose from the closest image) and an image (then do we still have the dot, how does it go to the UI, how to click a reverie from an image, and how are we reverieing against)? Should we retire the match from the 24-colour decomposition, and then how to keep it low-cost and speedy? What about having 5-colour-plus-weight encoded as the url: hex+integer-percentage is not complicated to work with and it anchors an image. Keep it open and add to the idea for now.

## Verdict

None yet. **Kept open by the owner** (2026-12-03: "keep it open and add to the idea for now"). Every
shape and question below is an open question, gathered in one conversation, not yet challenged or
judged.

## Made explicit

**What happens today.** "A colour" means three different things on the site:
- **on a photograph's strip**, a handful of averages over areas of the picture, chosen to be distinct
  to the eye (the signature, `sig`);
- **in Reverie's matching**, the picture's 24 dots, each standing for a 24th of it
  (`scripts/photos/lib/dots.mjs`);
- **in Reverie's title**, one exact hex.

Reverie's opening keeps the photograph it was reached from only if its dots hold the colour
(`assets/js/colour/reverie-parts.js:34`, `holding()` at a 24th); otherwise it opens on another
photograph. Measured 2026-12-03 over 684 photographs and 2,799 strip colours: **53% of strip clicks
drop their own photograph**. By the colour's share of its picture: under 8%, 94%; 8 to 15%, 77%;
15 to 30%, 50%; 30% and over, 19%. An average often lies between the dots: a sky's gradient averages
to a blue no single dot is near, and an accent is about one dot's worth.

**The owner's premises.**
- The photograph is millions of colours. The five are a summary for the eye; the 24 dots are a
  summary too.
- The fix is to be thought from the product, not patched: when a colour works alone, and when the
  photograph is a whole.

**A reading (open): summaries are for showing; matching asks the photograph.** Under it, three
scales, each with the mark the owner's rule already gives it (2026-12-02, "a round blurred vat for a
set of colours, a flat dot for one exact colour"):

| Scale | What it is | Mark |
|---|---|---|
| A point | one exact rgb | a flat dot |
| A voice | one strip patch: all the pixels the strip rounded to it, its real range of shades | a small vat |
| A chord | the whole photograph, all its voices | the photograph's vat |

A colour's percentage belongs to a pair (this colour in this photograph), never to the colour alone:
an rgb has none until it is measured in a picture.

## Shapes it could take

Each is an open question.

1. **The click is the provenance.** The photograph a colour was clicked on always opens its Reverie,
   first and ringed. Code only. *The owner called it a lazy fix; kept here for completeness, not to
   be pursued as it stands.*
2. **The voice.** A strip patch leads to a Reverie keyed on that voice:
   - the field is poured from the voice's own shades;
   - the large hex is its centre;
   - the row of dots shows its shades;
   - another photograph holds it by how much of its real colours lie within the voice's range.

   The photograph holds its own voice by construction, not by exception.
3. **Reverie as a musing** (its word card: "a state of pleasant, dreamlike musing"):
   - *The opening as formation:* the field pours as the photograph's whole vat, then draws together
     into the one voice.
   - *Each print with its chord:* its strip, with this colour marked. Crosses "Matches are shown
     bare".
   - *"Seen with":* the colours that most often sound beside this one, each a way into its own
     Reverie. A wander by colour, where Drift wanders by photograph.
   - *Wild:* light up where the colour lives in the photograph, as a darkroom dodge. Near the
     composition overlay the owner declined (2026-11-20).
4. **The card as the key to the colour pages.**
   - A patch on the strip (the composition) leads to Reverie.
   - The card's small vat (the mood, not clickable today) leads to Drift from that photograph.
   - A whole photograph has no single colour, so it takes no hex and no dot, and its page is Drift.
5. **An honest strip.** Each patch snaps to a real sample. *Against:* it loses the sky's average,
   rewrites every palette in R2, and goes against "the bar is the composition".
6. **A patch as a range.** Reverie keyed on a cluster. *Against:* it crosses "a flat dot for one
   exact colour" and redraws a page kept "as today".
7. **Two doors only.** Patches lose their links: the strip and vat lead to Drift, only exact colours
   lead to Reverie. *Against:* it removes the most natural click and bends "book → palette page →
   Reverie".

**Matching and its cost (open).**
- *Dots demoted, not retired.* They keep pooling (a voyage's, a month's colours) and the instant
  live test for one exact colour.
- *Voices matched offline,* in the photo pipeline where the pixels are, cached by content hash as
  Drift's kindred list is (`_kindred.json`). Only the lists ship: about 30 photograph indexes per
  patch, roughly 170 KB raw for today's 2,800 patches (an estimate), split per voyage if needed.
- *A finer stored reading:* either a compact colour histogram per photograph or each patch's range.
  A few hundred bytes per photograph (an estimate).
- *Whole against whole:* earth mover's distance, already used by Drift (`atlas.mjs`, `kindredOf`) on
  the palette summary. It could move to the finer reading.

**Addresses (open).**

| Page keyed on | Address |
|---|---|
| one exact colour | `?c=hex` |
| a voice | `?c=hex&from=photo` (the voice follows from the two) |
| a photograph's mood | Drift `?from=photo` (exists) |
| a mood with no single photograph | `?mix=hex.pct-…` (new): a voyage's palette, a month's, a made mix |

The owner's proposal, five colours with their shares as the address anchoring an image:
- *For:* the address is the question; it is stable and shareable.
- *Against:* it is the summary the premises call inaccurate, so matching on it is summary against
  summary again. It is not unique (two photographs can round to the same mix), it goes stale when
  the pipeline's summary improves, and the photograph id is shorter and exact.

## Can it be delivered

- **Proved:** the 53% drop (measured 2026-12-03; throwaway script, not committed).
- **Proved:** every strip patch has dots of its own. All 563 patches of a fifth of the photographs
  have at least one, 5.8 on average.
- **Proved:** matching on any dot of a voice is far too loose: matches per colour go from 41 to 182
  on average.
- **Open:** a share-weighted overlap that reads as true. It needs built examples (an accent patch and
  a sky gradient, today beside the voice).
- **Open:** a finer reading from the pipeline. It needs a pipeline step and an R2 write, the owner's
  go.

## Challenged

Not yet by the site reviewer. A Fable 5.2 consultant read the problem on 2026-12-03, without the
other shapes shown to it, and recommended shape 1 as code only; the owner judged it too small.

## Questions for the owner

All open.
1. From a strip, is Reverie's colour a point or a voice?
2. Reverie's prints: bare, or each with its strip and this colour marked?
3. Should the card's small vat be a door to Drift?
4. A finer reading in the pipeline (an R2 write): wanted, and when?
5. `?mix=` addresses for a mood with no single photograph: wanted?
6. "Seen with" companions as Reverie's way on?

## Next

When the owner reopens it: settle question 1, then prototype the voice against today for an accent
patch and a sky gradient.
