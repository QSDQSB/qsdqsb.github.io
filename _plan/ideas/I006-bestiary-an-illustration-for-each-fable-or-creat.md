# I006 · Bestiary: an illustration for each fable or creature

**Status:** raw · **Raised:** 2026-11-24 by the owner · **Stage:** none yet

## In the owner's words

> What about vector art for each character or simple but interesting illustration for each story? (can you connect to https://app.quiver.ai ?)

Then, the same day, with three references (a storybook picture of the orange cat, an ink-and-wash
sketch of Sassolungo over Alpe di Siusi, a dark oil of the herdsman's camp with the plate on its
stone):

> What we want is just a scalable design language for the arts

## Verdict

None yet. **Paused by the owner** (2026-12-06: "pause I006 for now", for another session). The first pass below is shaped; the trial, the challenge and the questions wait for that session.

## Made explicit

Not one picture, nor vector art as such: a language that every fable's art is made in, so the
Bestiary reads as one book however many fables it holds. The lead's draft, with the three references
set in the built pages: [the study](../studies/2026-11-24-bestiary-plates.md). Quiver's API (text to
SVG) was found and not used; it needs a key, and the study's medium is not vector.

**What has happened since the sentence (read 2026-12-06).** Every fable already has its picture: The
Pineapple Crown, The Milk Plate and the door each carry a painting (`images/bestiary/`, committed "for
now", the owner, 2026-11-24), generated with ChatGPT ("not that precious per se", the owner,
2026-12-01). And the pages no longer show those paintings as they are. Since 2026-12-01 the hero on the
door and on every fable is the painting **printed in one ink onto the map's paper**
(`scripts/bestiary-plate.mjs`, multiplied in `_sass/pages/bestiary/_fable.scss`); the painting's colour
reaches a reader only on the door's index, as a mount at most 6rem wide. The study was written for a
dark page and argued for the dark oil because it "falls into the page at its foot". The Bestiary is
paper now ("Paper, always", 2026-12-01), so that argument is void, and the language has to be
rewritten for what a reader actually sees: **a print on paper**. This shaping builds on the study and
corrects it there.

**How the words were read.**

- **"Vector art"**: a medium (SVG, drawn in paths), or loosely "a clean drawn picture". Taken as
  the medium, because the owner named a vector tool (Quiver) in the same breath, and because the
  owner's later round on creature marks (2026-11-30, in chat; not yet in `PRINCIPLES.md`) asked for
  exactly that: "a sigil, a living totem of the valley's people, simple, as if struck on a local
  coin", one ink, no Mandarin.
- **"Each character"**: the creature of each fable (the orange cat, the tabby), or every figure in a
  story (the herdsman, the surveyor). Taken as the creature: a fable is one creature through one
  situation (stage 5, from the bestiary's own `CLAUDE.md`), and the people are never the subject.
- **"Simple but interesting illustration for each story"**: one picture per fable (the cover), or
  pictures through the story (a frontispiece, vignettes, a tailpiece). Taken as one per fable: it is
  what exists, and the owner's second sentence asks for a language, not more pictures.
- **"Or"**: the two are alternatives, or two tiers that both exist. Taken as two tiers, the plate
  (per story) and the mark (per creature), because they answer different sizes and the owner has
  since worked on both (covers on 2026-11-24, marks on 2026-11-30). Whether the second tier exists at
  all is question 1.
- **"Scalable"**: more fables without a design round each (taken), or pictures that scale in pixels
  (vector), or a language that also reaches other pages. The first, because "for the arts" scopes it to
  the Bestiary's art, and the cost that grows with the book is the owner's time per fable.
- **"Design language"**: rules a picture is judged by (taken), or a kit of parts pictures are
  assembled from. Rules, because the owner refused "a combination of simple patterns" for the marks
  (2026-11-30), and a kit is what that was.
- **"Can you connect to Quiver"**: a request to use that service. Answered in the study: found, not
  used (it needs a key, and the plates are not vector). Still open for the mark tier; the owner chose
  hand drawing for the coin round.

**Who it is for.** A reader first: the door's index and each hero read as one book. Then the owner:
a new fable should cost a brief and a generation, judged once, not a round of calls. Then a builder:
a plate that will print flat is refused by a script before anyone looks.

**Its parts**, each a thing that would have to exist:

1. **The language, written for the print**: one hand, the light, the tone a master must hold so its
   print reads, the composition every crop keeps, what canon binds, the refusals. The study's rules
   1 to 9, revised (below).
2. **A brief per fable and a fixed style block**, written so the owner can paste it into ChatGPT (or
   a session can run it), with the first kept plate as the style reference.
3. **A check before a plate is kept**, in the script that already prints it: size, tone floor, the
   crops drawn for the eye.
4. **The masters re-made where they fail**: today The Pineapple Crown (measured below).
5. **Optional, the second tier: a creature's mark**, one SVG per creature in coin logic, in one ink.

**The study's rules, as they stand after the print.**

| Study rule | After 2026-12-01 |
|---|---|
| 1 · One medium, the dark alpine oil | Kept as **one hand** for every plate, for a new reason: a dark, tonal painting prints with a full range (measured below); a bright one prints near-blank. The owner's "two hands (storybook creatures, oil covers)" of 2026-11-24 is honoured by the tiers: the plate is one hand, the creature's own image is the mark's (question 1) |
| 2 · One warm light out of shadow | Kept, and now measurable: it is what gives the print its range |
| 3 · Palette in the site's inks | Shrunk to one line: muted, no saturated block. Colour is seen only on a 6rem mount, so a palette rule would govern almost nothing a reader sees |
| 4 · The creature at the archivist's distance | Kept as written (no face to the viewer, small in its land); the owner has not kept it yet (question 3) |
| 5 · Canon: nothing a file does not hold | Softened to match the owner: the owner kept the goblet and accepted the Milk Plate cover's liberties (2026-11-24). Objects the text names, as named; nothing that answers what the story withholds (question 3) |
| 6 · The situation, never the last image | Kept (question 3) |
| 7 · Composed at 2.4:1 for a 4:3 phone | **Corrected.** The hero is `room-head`: `clamp(24rem, 68svh, 38rem)` tall on a desktop, `50svh` on a phone. At 1920 × 1080 that is about 3:1; at 1440 × 900 about 2.35:1; at 390 × 844 about **0.92:1, nearly square**, not 4:3. The subject must live in a central window about as wide as it is tall, at the master's `overlay_position`; a fable's hero is bare (`page__hero.html bare=true`: the picture alone, its title on the paper below), and only the door's carries a title, in the house hero position, so a door plate keeps that corner quiet; the foot fades into the map by the mask, so a master needs no dark sixth of its own |
| 8 · Plates replace photographs | Moot: there are no photographs on the Bestiary's pages now |
| 9 · How it scales: brief, style block, check, R2 | Kept, with the check given numbers (below) and R2 shown not yet to work end to end (delivery row 6) |

**What it assumes that may not be true.**

- That a generated plate can hold one hand across fables from a brief and a reference. Generators
  drift; this is the riskiest assumption (delivery row 1).
- That tone is the thing that decides whether a print reads. Measured on three plates; three is few.
- That the owner wants the creature drawn at all. The fables withhold it ("Orange cat." "No
  distinguishing features."), and the owner struck the creature's name from under the title.
- That plates can move to R2 when the book grows. The layouts half-take an R2 address today (row 6).

**What it is not asking for.** Vector plates (the plate stays a painting, printed). Pictures inside
the text. A creature profile page (the owner's I005 sentence became the atlas instead). A new look
for the door or a fable: the hero, the print and the index are built and stay as they are.

## Shapes it could take

1. **The plate's rules, and the Crown brought into them** (the smallest honest one). The language
   above, written once beside the script that enforces it; a style block and a brief for each new
   fable; `bestiary-plate.mjs` gains a check that refuses a master under 2880 px or whose print is
   flat, and writes a sheet of the four crops for the eye. The Pineapple Crown is re-toned or
   re-generated until it passes. A reader gets a door whose heroes all read with the same clarity,
   and a seventh fable that looks like the first. Build: a page of rules, some forty lines of script,
   one plate. Grows into shape 2.
2. **Plates and marks.** Shape 1, then one mark per creature: an SVG struck in coin logic (one totem
   animal, still, a few strong planes, a beaded rim, a legend in Latin letters or none), in one ink.
   **The turn that makes it this site's own**: the mark is the fable's ending. The shell's ending is
   "One small mark, the line, the links" (PRINCIPLES, The shell); a fable's ending would carry its
   creature's coin as that small mark, above the way on, struck in the fable's brass, and the same die
   could later ink a rifugio stamp or a ring on the atlas. Build: a drawing round per the owner's
   coin direction (one creature first, prototypes on one page), then a few KB of SVG per creature.
3. **A storybook in pictures.** A frontispiece plate, a vignette at a turn of the story and a
   tailpiece, per fable. The fullest reading of "an illustration for each story". Build: three to five
   generated pictures per fable, each checked, and a place for them in the reading column. Named to be
   weighed and set aside: it crowds the words, spends the endings rule 6 protects, and multiplies the
   one cost that does not scale, a judged picture.

## What it changes

Weighed for shape 2, the largest still in play; shape 1 is the same without the rows marked "(marks)".
Shape 3 would add a large row to pages, weight and upkeep.

| Part of the site | Today | With this idea | Size |
|---|---|---|---|
| Pages and addresses | `/bestiary/` (`_layouts/bestiary.html`), each fable (`_layouts/fable.html`, `/bestiary/<name>/`), the map (`/bestiary/map/`) | No new page or address. (marks) A fable's ending gains its creature's coin above the way on (`fable__onward`) | none; (marks) small |
| The pictures | Three masters, 2880 px wide (the Crown 2880 × 1507, the others 2880 × 1621), in two hands: the door and the Milk Plate dark and tonal, the Crown bright midday plein-air. Each has a colour `.webp`, a `-960`, and a `-print` and `-print-960` from `bestiary-plate.mjs` | The Crown re-toned or re-made to the one hand; every new master made from the brief and the style block at 2880 px or more, one aspect for all | small |
| Shared pieces (`_sass/_components.scss`, `_docs/components.md`) | None used for the plates: the hero is the house's `page__hero` with Bestiary rules in `_sass/pages/bestiary/_fable.scss`; the mount is `.bestiary-row__mount` in `_door.scss`; the compass rose (`_includes/compass-rose.svg`) is the one engraved mark | Untouched by the plates. (marks) A new signature of the Bestiary, not grammar: no second section would strike coins. Drawn as the compass rose is, an include in the fable's ink, styled in `_fable.scss` | none; (marks) small |
| Scripts | `bestiary-plate.mjs` prints each cover (reads `images/bestiary/`); `bestiary-room.py` writes each `room:` from the local, git-ignored `photos/bestiary/` copy; `bestiary-import.mjs` brings the words | `bestiary-plate.mjs` gains the check (size, the print's tonal spread, the crop sheet). The two scripts read two different copies of the same picture; a re-made master must reach both, or `room:` describes an old picture | small |
| Data and the photo pipeline | Plates committed under `images/bestiary/` "for now" (the owner, 2026-11-24), about 0.52 to 0.57 MB per fable across its four files; R2 waits on the owner's `QSD`. The door's mount takes R2's tier when `cover` is a URL; the hero's `data-cover` and `bestiary-plate.mjs` do not (row 6) | Unchanged for two fables. At twenty, about 11 MB of image bytes in git, against "Never commit image bytes": the move to R2, and the print tiers in R2, come before the book grows | medium |
| The build and its weight | A fable's first paint: one print, 95 to 128 KB (`-print-960` 19 to 25 KB on a small screen). The door: one print and a mount per row at the 960 tier (84 and 101 KB), four eager | Plates unchanged in weight. (marks) 2 to 5 KB of SVG per fable, below the fold. The mount's tier is oversized already (filed as a finding, 2026-12-06): at twenty fables about 2 MB of thumbnails | none; (marks) small |
| Privacy | Generated pictures; no person photographed | None | none |
| Other stages and open calls | Stage 5 building; the illuminated initial is built (Q25); I005 and I008 staged in stage 5; the queue is empty | Joins stage 5 as a section. Waits on no open call. (marks) Near the atlas's rings (I005), which could take a creature's coin later; not proposed here | small |
| Upkeep | Journeys `bestiary-door`, `bestiary`, `bestiary-map`; the UI check is blind to images, so a new plate moves no layout file | The check runs with `bestiary-plate.mjs`; a brief is kept per fable. (marks) The fable journey looks for the coin; the UI check reads its box. The language's home: the study now, then a page beside the scripts once kept (`_docs/`), pointed to from the bestiary's `art/README.md` | small |

## Can it be delivered

| What must be true | How it was tried | Result |
|---|---|---|
| A plate made from the style block and a brief, with the Milk Plate as its reference, reads as the same hand as the two kept dark plates: on the door's index and as a print in a fable's hero, at 1440 and 390 | Open. To try: the brief and style block written for The Pineapple Crown; two or three generations (the owner's ChatGPT, or an image model a session can reach), each printed by `bestiary-plate.mjs` in a scratch copy and shot in the built door and fable at both widths beside the kept two | open |
| The print's tonal spread separates a plate that reads from one that prints flat, and a floor can be set on it | Run by the lead on the committed files (read only, sharp's greyscale stats; the session runs it again). Print lightness, standard deviation and the 5th to 95th percentile spread out of 255: the door 18.9 and 57; the Milk Plate 19.2 and 58; **the Pineapple Crown 10.2 and 37**. The bright master prints at about half the range of the dark ones, and looks near-blank. Whether a floor near 15 is right is for the eye, on the trial above | open: the measurement holds; the floor is not yet set |
| The Crown can reach the floor by toning its master (deepening the sky and mid-tones before printing), without regenerating, and still read as itself | Open. To try: a curve on the master in the scratchpad, `bestiary-plate.mjs` run on the copy, the fable's hero shot at 1440 and 390 against today's | open |
| One composition keeps the subject in every crop: the phone's 0.92:1 window, the 3:1 band at 1920, the 3:2 mount, with the title's corner quiet on the door | Open. To try: draw the four crops over each master at its `overlay_position` (a sheet from the script), and over the trial plates | open |
| (marks) A creature's coin reads both at the size it would stand at a fable's ending (about 4 to 6 rem) and as a coin at 200 px, in one ink, in the owner's coin logic | Open. To try: a prototyper draws the orange cat's coin at three sizes on one page, beside the illuminated initial and the compass rose; the owner judges, as the coin round asked | open |
| Plates can move to R2 without breaking a page: a `cover:` URL renders the hero's print, the door's crossfade and the mount | Open, and likely to fail as built: the door's `data-cover` appends `-print.webp` to the URL while the mount takes `/960.webp`, two tier namings, and `bestiary-plate.mjs` skips any cover with `://`, so an R2 plate gets no print. To try: one fable's `cover:` set to an R2 address in a worktree, built, both pages read | open |

## Does it fit

| Against | Verdict | Why |
|---|---|---|
| "Paper, always": "the bestiary part should remain this ancient vibe, thus no need for dark mode theme" (PRINCIPLES, The Bestiary, 2026-12-01) | fits if turned | The study chose the dark oil because it "falls into the page" on a dark ground; that ground is gone. Turned: the language is written for a print on paper, and the dark oil is kept for its tone, which is what prints |
| "The covers are material, not originals": "upscaled, toned and cropped freely, and judged on the page" (2026-12-01) | fits | It makes a language practical: a plate that fails it is re-toned or re-made, with no loss to argue over |
| "Readability before age": "Do not "over-age" the map at the sacrifice of visibility" (2026-12-01) | fits | Said of the map; the tone floor carries it to the plate printed on that map |
| "An alternate reality inside the site" (2026-12-01) | fits | The plates and a coin are the Bestiary's own hand, on its own pages only |
| "Not an AI-generated showpiece" (PRINCIPLES, The look) | strains | The plates are generated, and the Milk Plate's master shows it at full size (a speckled grain, shards on the cat's coat). The print, light and in one ink, hides most of it. The check must include the eye, and a plate that shows its making is finished or refused |
| The owner, 2026-11-24: "two hands (storybook creatures, oil covers)"; "the goblet stays"; the Milk Plate cover's liberties accepted (stage 5) | strains | The study's "one medium" and strict canon go further than the owner did. Turned: one hand per tier (the plate oil, the creature its mark), and canon held as the owner holds it, objects as named and nothing that answers what the story withholds (questions 1 and 3) |
| Creature marks, the owner, 2026-11-30, in chat: a sigil "as if struck on a local coin"; flat cartoon "ugly as hell"; no Mandarin on a mark (not yet in `PRINCIPLES.md`) | fits if turned | "Vector art for each character" fits only as that coin; a drawn character in any other register has been refused four ways |
| What the eye turns away, 1: "A saturated block of colour in the interface that is not a photograph" (DESIGN-LANGUAGE) | fits | A plate is a picture, not the interface; the mount is small and the print is one ink |
| What the eye turns away, 3: "A mechanism … that changes nothing the eye sees" | strains | The study's palette rule governs colour a reader meets only on a 6rem mount. Turned: the palette rule shrinks to one line, and the rules spent on what prints |
| What the eye turns away, 4: "Crowding" | fits; shape 3 conflicts | One plate and, at most, one small coin per fable. Vignettes through the text crowd the words |
| The shell: "One small mark, the line, the links" (PRINCIPLES, The shell) | fits | The coin as a fable's small mark at its ending is this line, given the creature (the lead's reading of where it stands) |
| Signatures (DESIGN-LANGUAGE §9): "A new one is the owner's call … and arrives as a prototype" | fits | The coin would be a new signature of the Bestiary, beside the Surveyors' Map, the compass rose and the illuminated initial (study of 2026-12-04); it comes as prototypes |
| A private heraldry: "The hexagon monogram, the house sigil, tarot cards … Whimsy as accents" (PRINCIPLES, draft) | fits | A creature's coin is heraldry, kept to an accent at the ending |
| The plates study (2026-11-24) | strains | Its medium rests on a dark page; its phone crop is 4:3 where the hero is nearly square; its "replace the photographs" is moot. Its canon, distance and situation rules carry over |
| I005 (atlas) and I008 (map windows) | fits | The plates sit in the hero I008 built; the coin could later mark a ring on I005's atlas. Neither waits on this |

**Fits if turned**: written for the print on paper rather than a dark page; one hand per tier, the
plate in tonal oil and the creature, if drawn at all, as a coin; canon held as the owner holds it.

## For and against

**For**
- The book already shows the fault: the Crown's hero prints at half the others' tonal range.
- A new fable then costs a brief and a generation, not a round of the owner's calls.
- The site already owns the normaliser, the print, so the rules govern only tone, shape and canon.
- The covers are material by the owner's word: re-making one to the rules costs nothing precious.
- The coin answers "vector art for each character" in the form the owner already chose.

**Against**
- A generator may not hold one hand across fables; each plate may need finishing by hand.
- Most colour rules govern a 6rem mount; written large, the language governs what nobody sees.
- Two fables in, any rule about the hand may be wrong by the sixth.
- Plates are committed to git: about 0.55 MB per fable, and R2 does not yet work for them end to end.
- The coin is a new signature and a drawing round the owner has already sent back four times.

## Challenged

## Questions for the owner

### 1 · Does each creature get a drawn mark of its own?
- **A (recommended):** Yes, a coin struck for each, at its fable's ending, after the plates.
- **B:** No; the plate is the only picture, and the creature stays withheld.
- **C:** Yes, a storybook portrait of each, as on 2026-11-24.

Why: the plates work without it; the coin is a new signature, so it is yours to want.

### 2 · Which hand do all the plates share?
- **A (recommended):** The dark tonal oil of the Milk Plate and the door; the Crown re-toned to it.
- **B:** The Crown's bright plein-air; the others re-made to match it.
- **C:** Each fable its own hour and hand, held together by the print alone.

Why: the print evens out colour, not tone; the bright hand prints at half the clarity.

### 3 · How closely does a plate keep to its story?
- **A (recommended):** Objects as named; no face, and never the story's last image.
- **B:** As now: liberties kept wherever the picture is better for them.

Why: you kept the goblet once; the rule is yours to set before it binds every plate.

## Next

The trial (rows 1 to 4 first), then the reviewer's challenge; if pursued, a section of stage 5 that
writes the rules beside `bestiary-plate.mjs` and brings the Crown into them, with the coin as its own
`/choose` round after.
