# Can Recent Updates fill the screen it is given, at every width, and arrive less like one block?

**Asked:** 2026-12-04 · **Status:** open · **Stage:** 13 (Home)

## Why it was asked

The owner, 2026-12-04: "review the design of recent updates thoroughly, see if we can achieve for
something more dynamic and more adaptive on mobile/on laptop/on large screen."

Read as: the board for readers who come back for what is new, in the house's dark editorial
language; a redesign that keeps what was kept, so the arrangement and the shapes stay as they are
and only how they meet each screen changes. In the terms of the design-taste skill: variance as it
stands, motion one step up, density as it stands. The skill's own defaults (sans display, no
em-dash, React) give way to the house (CLAUDE.md, PRINCIPLES, DESIGN-LANGUAGE).

## The tests

- Kept (0013, Q25): six tiles in five shapes; the small drawing and the kind over a title; the word
  that intrigues QSD, a grey box; on a phone, six full cards in a column. Nothing below removes a
  tile, adds one or changes the phone's column.
- Kept (PRINCIPLES 2026-11-28): the cards rise and grow under the pointer. Not touched.
- No box scrolls inside a panel (the owner, 2026-12-02).
- Motion: words arrive from 28 px over 0.7 s, one after another, 0.12 s apart; nothing springs;
  formation ("a print develops over its placeholder"); every motion still under reduced motion and
  `html.motion-off`; the photograph never moves under the pointer (0009, DESIGN-LANGUAGE §5).
- Responsive policy: any desktop/phone difference in geometry is the owner's to confirm.

## What was measured (the board as built, `master` after #177)

| Screen | Board | What a reader meets |
|---|---|---|
| 390 phone | 358 × 1130, six cards 160 to 212 px tall | Six bars of nearly one height: the feature is 48 px taller than the rest, the newest thing reads as one of six. Card 4's words float mid-card while the others stand at the foot |
| 820 tablet | one column, 738 wide | Six full-width bars; card 4 keeps 16:9 and is 415 px tall beside 180 px neighbours. A tablet is laid out as a stretched phone |
| 1024 × 768 | 793 wide of 1024 | Card 3's title runs out of its card (`War Declaration…`, 124 px tall card) |
| 1280 × 720 | **709 wide of 1280**, 286 px of empty ground each side | The board's width is set by the screen's height (so it fits one screen), and on a short wide laptop that makes it narrow: cards 2 and 3 are 166 × 110, card 3's title clipped. A long word makes the bottom row 444 px against card 4's 182 |
| 1440 × 900 | 1024 wide | Sound |
| 1920 × 1080 | 1339 wide | Sound; the small cards' titles are still 20.7 px, as on a phone |
| 2560 × 1440 | capped at 1600, 480 px each side | Titles stop growing at 1920 (small 20.7, feature 48.6): the board scales, its words do not |

And the motion: the board arrives as one block (`.reveal`, 26 px, together), while the five doors
below it take turns. The richer piece has the plainer arrival.

## What was tried

Sketches as stylesheets laid over the built page, shot in Chromium at each width (pictures sent
2026-12-04, `review-1` to `review-6`). Each is a sketch for the owner to see, not a built change.

**1. Fill the screen (laptop and up).** The arrangement exactly as kept, but the board takes the
wide measure (to 1760 px) and its rows share the screen's height
(`min-height: clamp(26rem, 100svh − the panel's ways up and on, 62vw)`), instead of each tile
holding a fixed shape. The tiles' shapes follow the screen: wider on a wide laptop, taller on a
large one. At 1280 × 720 the board is 1152 wide and whole on one screen; at 1024 × 768 card 3's
title fits; the long word that pushed the board past the screen today makes the bottom row taller
and the top rows give up the height, and the board still stands on one screen. Five shapes, six
tiles, one arrangement.

**1b. Fill the width (rejected).** The board at the wide measure, its height following its width.
It reads well but at 1280 × 720 the board is 671 tall and the bottom row falls below the screen:
the short laptop, the most common screen, loses the whole board at a glance. Drawn and set aside.

**2. Titles sized by the board.** One container (`.home__whatsnew`), every title and the hex sized
in `cqi` of the board's width (small titles 1.8, the feature 3.6, card 4 2.8, the word 2.2), each
clamped between today's phone size and a large-screen ceiling. The hierarchy holds at every width:
the feature always about twice a small card, on a phone as on a 2560 screen. Sizing each title by
its own tile was tried first and inverted the hierarchy on a phone (St Moritz larger than The
Projector), so it is the board, not the tile.

**3. A tablet in two columns (600 to 900 px).** The feature full width at 16:9 with its excerpt,
cards 2 and 3 side by side at 4:3, the Reverie full width at 3:1, then card 4 beside the word. The
same six tiles; the board 1233 tall where it was 1455, and no 415 px banner.

**4. A phone's rhythm (same six full cards, one column).** The feature 4:3 with its line under the
title, cards 2, 3 and 4 at 16:9, the Reverie 5:2, card 4's words at the foot like the others. The
newest thing reads as the newest; the column is 1250 tall where it was 1130.

**5. The board arrives tile by tile.** In reading order, 0.12 s apart, each rising 28 px over
0.7 s (0009's amounts, the doors' grammar), and each photograph developing as it lands: dark and
soft, then itself, over 1.1 s (formation). The Reverie already pours its dye; the word arrives
last. On a phone, where nothing hovers, this is the board's one motion. Still under reduced motion
and motion off, as the doors are; the delays drop once settled so the pointer is answered at once.

## What it would change, and who decides

| | Tier | Touches what was kept? |
|---|---|---|
| 1. Fill the screen | 2: the owner's | The arrangement and the shapes' count stay; each tile's exact proportion now follows the screen. The owner kept "six tiles in five shapes", not five fixed ratios, but that reading is theirs to confirm |
| 2. Titles by the board | 2: visible | No |
| 3. Tablet in two columns | 2: visible, and a desktop/phone divergence | No: the kept column is the phone's |
| 4. Phone rhythm | 2: visible | Six full cards in a column stay; their heights change |
| 5. Arrival in turn | 2: visible motion | No; it brings the board to the doors' grammar |

Card 4's centred words (asked 2026-12-04) fold into 4 on a phone; on a laptop they are still the
open question of anchoring at the foot.

## What was learned

A board that keeps fixed ratios must choose between filling the width and fitting the screen, and
today it fits the screen by narrowing. Letting the rows share the screen's height keeps both. Type
on a board is sized by the board, never by the tile, or the hierarchy inverts where tiles stack.

## What it led to

Waiting on the owner: which of 1 to 5 to build. Built, each arrives as a pull request with its
pictures at 390, 820, 1280 × 720, 1920 and 2560, the UI check re-captured for Home, and
`tests/journeys/home-board.mjs` extended (the board whole on one screen from 1024 × 768 up, the
feature's title the largest at every width).
