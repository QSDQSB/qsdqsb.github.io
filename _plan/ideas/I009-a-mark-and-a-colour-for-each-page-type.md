# I009 · A mark and a colour for each page type

**Status:** staged · **Raised:** 2026-12-02 by the owner · **Stage:** none yet

## In the owner's words

> I think we should assign the logo and colour for each page type (posts/voyage etc). It was the design and somehow retired. This increases identifiability and enhance search efficiency for users

## Verdict

**Pursue.** As B, in search results. The marks came out with the lead's reading of "no block of colour" (DESIGN-LANGUAGE, Refused: "The lead's reading carries that to the type badges"), which no pair of the owner's drew. Colour that encodes a page's type is meaning, not decoration; kept to the mark and its word, with a hairline and no fill, it passes the owner's first test. The owner picked B from three mockups in the real pages (2026-12-02).

## Made explicit

- "logo": a small mark per type, the old ones kept in spirit (Post a cup, Voyage a cable car, Fable a feather, Portfolio a plane where no hairline helicopter exists, Other the cat), redrawn as hairlines at the site's 1.5 px line.
- "colour": one muted hue per type from the house's families: oxblood (Post), verdigris (Voyage), smoke-violet (Fable), lapis (Portfolio), ink (Other).
- "identifiability and search efficiency": where types mix in one list. Search results first; Home's Recent Updates and search's quick suggestions also mix them.
- "it was the design and somehow retired": the search badges were tinted (orange, green, blue fills) until 2026-11-28 (a327740), when the shell's stage made them ink.

## Shapes it could take

- A: the mark, in ink (shape alone).
- B: the mark and its word in the type's colour, a hairline in it, no fill.
- C: B with a faint 12% tint of the colour (closest to the retired design).
Where: search results; search's suggestions; Home's Recent Updates; a page's own head.

## What it changes

| Where | Today | With the idea | How much |
|---|---|---|---|
| Search results | The type's word in ink, in a 10 px frame | The type's mark and word in its colour, a hairline in it, no fill, 6 px corners | small: one label per result |
| `_tokens.scss` | No type hues | `--type-post`, `--type-voyage`, `--type-fable`, `--type-portfolio`, `--type-other`; darker on the Bestiary's paper | small: five tokens |
| Home's Recent Updates | A quiet label with a filled icon | The type's mark and word in the word's ink, no box, no colour; the Reverie card without a type word (the owner, 2026-12-02) | small |
| Search's suggestions, a page's head | Their quiet labels | Unchanged (not picked) | none |

## Can it be delivered

| What must be true | How it was tried | Result |
|---|---|---|
| Each hue reads on the panel's dark ground | Contrast against #141416, and with white behind the glass (the challenger's measure) | proved: 6.4 to 8.1:1, 5.4:1 at worst |
| Each hue reads on the Bestiary's paper panel | Darker family values against the three paper grounds in use | proved: 5.6 to 7.8:1 |
| The marks are hairlines at the site's line | Phosphor bold at 16 px against `$icon-line` | proved: a 1.5 px line |
| The look holds in the real pages | Mocked up in search ("light") and Home at 1440 and 390 px, then built; journey `search` checks each mark and name | proved in Chromium; WebKit open (not installed here) |

## Does it fit

The owner's test 1 refuses a saturated block of colour in the interface: B has no block, only coloured line and word, at low saturation. Brass stays the one accent: no type takes brass. Icons are hairline (pair 17): the marks are drawn at the site's line.

## For and against

**For**
- A reader tells a voyage from a post at a glance among mixed results.
- The marks keep the site's whimsy (the cup, the cat) in the house's line.

**Against**
- Four hues join brass in the interface: a door for colour to creep into other pieces. Kept to the type mark, and named as tokens, so any new use shows.
- A result now carries a coloured mark, its word and inked tags with emoji: some crowding.

## Challenged

By: the site-reviewer, 2026-12-02 (it did not shape the idea).

- **Changed:** the record said the opposite of the build (DESIGN-LANGUAGE's "tags and icons in ink" and "everything pressable has 10 px corners", no 6 px step in 0009); all three amended.
- **Changed:** the MIT notice was incomplete; Phosphor's notice is in full in `lunr-store.js`.
- **Changed:** comments said the two type badges share one look; rewritten.
- **Changed:** `subscribe-mail__onward` is under 32 px tall at 3 px; the step's definition now names the site's small buttons, the e-mail keeps its own look.
- **Stands:** a future, darker fable ground could take voyage or portfolio below 4.5:1, since `bestiary-room.py` checks only the inks. A limit to keep in mind.
- **Stands:** four hues beside brass, and some crowding in a result. The owner's: picked B with the mockups in hand.
- **Stands:** on a fable page a Post is marked in the page's own oxblood, the colour of a story's place. The owner's.

## Questions for the owner

Answered 2026-12-02: B; search results only; the marks as listed. Open for later: Home's Recent Updates and search's suggestions still show the type their old quiet way.

## Next

Built on PR #165 with the small rectangles' 6 px corner.
