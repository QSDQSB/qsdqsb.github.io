# Principles

What the site is, and the calls the owner has already made. Every design decision is tested against
this page. It changes only on the owner's word; a session that disagrees with a line here raises it
in [`QUEUE.md`](QUEUE.md) and does not work around it.

Dated lines are the owner's own calls, gathered on 2026-10-01 from earlier sessions' notes so they
stop living in one machine's memory. Where two calls conflict, the later date wins.

## The direction

The owner's taste, from references given 2026-06-16 (Leica and Fujifilm cameras, il Bisonte leather,
Baroque architecture, the Prague astronomical clock, the Asamkirche, Patrick Clair's title
sequences, the Dolomites). Principles to extract, never motifs to copy.

- **Chiaroscuro.** One warm light out of deep shadow. Reveal by illumination, not by fade. Black is
  the canvas.
- **Honest mechanism.** Interactions feel like a precision instrument: tactile, detented,
  deliberate. Nothing arbitrary.
- **Surfaces carry time.** Patina, grain, aged gilt. Texture over flat digital fills.
- **Disciplined intensity.** Spare layout and a muted palette, with the richness concentrated in
  light, material and craft.
- **Gravity and slowness.** Unhurried, weighted motion. Romantic and melancholic, never bouncy.
- **Formation.** The signature gesture is something becoming: a print developing, light arriving.
- **Palette.** Near-black ground, aged brass as the metal, bone and ivory type, one flush of warm
  colour. No neon.

## What makes the site itself

A first reading from the 2026-10-01 audit. **Draft: the owner has not yet corrected it.** How these are
expressed, piece by piece, is in [`DESIGN-LANGUAGE.md`](DESIGN-LANGUAGE.md).

1. **The photograph is the light source.** Rooms take the colour of the picture in view: the
   Photobook's glow, the lightbox wash, Reverie's dye, Drift.
2. **The camera's own vocabulary is the interface.** A film dial, frames, lenses, films, a contact
   sheet, a colophon, the hours, the specs.
3. **A voice with irony and gravity, in two languages.** The copy is as much the identity as
   anything visual. See the `sound-like-qsd` and `house-style` skills.
4. **A private heraldry.** The hexagon monogram, the house sigil, tarot cards, emblem rules, word
   cards. Whimsy as accents.
5. **Things hidden for the curious.** Tarot corners, the corner mark, the chip that stirs the dye.
6. **Colour as a subject in its own right.** Palette, Reverie, Drift, Ridgway's names.

What it shows: photographs (very well, inside a book), a colour study (original, hard to find),
writing (least well), and the person (Home strongly, About weakly).

## Standing calls

### The look
- Dark editorial boutique: premium, minimal, classy, informative. Not skeuomorphic, and not an
  AI-generated showpiece.
- Playfair Display bold for titles, on every page, a voyage's included (2026-09-25; kept on
  2026-10-01, The eye, round 2, pick 14). Barlow for UI, places and labels. Didot for figures and for hex codes; Playfair's digits read badly (2026-09-28). Since 2026-11-27 (Q24): a small hex code is Barlow, and Didot is also the face of a small heading.
- A voyage's line (its excerpt) is Playfair regular, upright, wherever it stands: on its cards, on
  its Photobook cover, on a letter's card (2026-10-17: "the excerpt of the voyage page should be the
  $serif class, regular not italic. E.g. to align with the voyage cards"). For a voyage this
  replaces pair 7's "Italic, serif, didone font for poetic and storytelling text (like Voyage)"; the
  shared Didot italic lede stays on other heroes, and What's-new keeps its line as built. Its card titles are Playfair bold too, and only the Reverie's hex is Didot (2026-10-17).
- A post's line (its excerpt) is Playfair regular, upright too, on its cover and on its card (2026-11-22:
  "change all post's excerpt to be serif (playfair display) non-italic, instead of the current didot
  italic"). The Didot italic lede now stays on pages only.
- The line under a hero's title is Playfair regular, upright, on every page: Posts, Voyage and the
  other pages as on a single post or voyage (2026-11-27: "we don't need a separate didot-italic
  excerpt for meta-page like post/voyage, it should be consistent to independent hero-overlay image
  layout, which uses playfair display"). This ends the Didot italic lede on heroes; the colour
  pages' line under their title is not a hero's and was not asked. (Asked the same day, Q24:
  Playfair upright there too. See "Settled on the sheets".)
- The cover cards of posts and voyages rise and grow, gradually, under the pointer, as they did before
  the still cover (2026-11-28: "we should bring back the voyage / post card transition when they are
  hovered (enlarged gradually), it was quite pleasing"). This replaces 0009's "the wide cover does
  nothing under the pointer" and the still cover of Q24; Home's update cards rise the same way. The
  intriguing word keeps its own card ("we should maintain the previous style of intruiging-card").
- What follows a post keeps its earlier shape where the owner asked (2026-11-28): You Might Also Enjoy
  is four covers at the content's full width ("bring back the previous layout of 'YOU MIGHT ALSO
  ENJOY'"), and beside the text the contents are the framed table, a hairline under each row ("can
  we just revert to the previous design - the table?"), folding to one row only above the text.
- A thing to press is a button, a card, or a link of words that draws its line (2026-11-29: "The
  clickables should either be a button, a card, or there should be underline animation or
  indication"; "hovering animation for underlines, from left to right"). Every link of words, the
  prose's included, draws a one-pixel line from the left under the pointer and the keyboard, in 0.3 s
  (`link-line`, `_components.scss`); a line it keeps at rest stays beneath. This replaces "a soft,
  still fill" for the controls it covered: the author's links and Palette's list of voyages answer
  with the line, not a fill ("change from changing background colour to the underline"; "retire the
  background change"). A row of a table answers as a room of the menu does, with a soft, still fill:
  the contents beside a post (2026-11-30: "this is a list (tabular) structure, similar to the
  masthead"), its entries in Barlow.
- The author's links keep their marks in their own colours (2026-11-29: "coloured icon is intentional
  in author-profiles"): the one exception to icons in ink.
- Every page's sign-off ("Presented by QSD.") leads back to the top, the chevrons rising over it under
  the pointer, and each of Home's screens names the one above and below it with the chevrons, where a
  thin line fell before (2026-11-29).
- Two voices, by rule ([decisions/0012](decisions/0012-two-voices-one-behaviour.md), 2026-11-27, picked
  on Q20 and Q22): a name is set in the serif (the site, a room in the menu, a title, an author and a
  work) and every other word on a control is Barlow; a number meant to be seen is Didot; under the
  pointer a control answers in place and nothing moves or grows; what is current or on is a one-pixel
  brass hairline; everything pressable has 10 px corners (save a control that carries its word in spaced capitals beside a mark: a pill, the owner, 2026-12-05: "curved edge, because we include the text in the button", and of the switch, "this should be our panel for switches"), an icon is a hairline in ink, and keyboard
  focus is the brass ring. On the menu: "it's to be consistent with the site's name. Barlow is to thin
  and we have a hovering menu bar, not good contrast for readability". On the 中 / EN switch:
  "Connecting the two elements indicate they are switchable."
- Gold belongs to the sun alone in the specs. Weather marks are monotone ink. Films carry their own
  hue as small ticks and dots.
- Quiet by default: detail on hover or in hand. One control per job.

- 2026-12-03 · **A general language, and one-off elements beside it.** "notice two scenarios: 1. a
  general language of the site, we should have a general design language that unify the visuals, and
  create familiarity to the user. this refers to the font usage, size, default animation length and
  style (e.g. on link text); 2. specific elements should exist as it serves the special functionality,
  this might be the masthead, the bestiary map, such one-off stuffs." Any sweep tags each value first:
  the language moves onto the scale; a signature keeps what serves its function (its labels keep 11 px).
- 2026-12-03 · **Type: option A, smaller on a desktop.** Of the two ladders, A (nine steps): "Let's go
  A, I also think the default setup in the site is a bit too large. We shouldnt' further grow h2. We
  might even shrink 1-2px for the baseline text." Confirmed with the taste skill: the desktop root
  goes from 18 to 17 px (the phone's 16 stays), h2 does not grow, and a post's and About's text is held
  to about 68 characters a line, since smaller words in the same column only make the lines longer.
  **Revised 2026-12-04:** the 68-character line is withdrawn. "Let's remove the charater limit", after
  asking why a post's first paragraph did not cover the article's width and why the limit was kept (it
  was the session's addition, never asked for). A post's prose runs the column's full width again
  (`$post-measure`, about 44 Chinese glyphs); the rest of option A stands.
  **And the column, the same day:** "Why would content be capped and centred ???" first read as
  removing it; then "we should have a cap, but it should act on the overall container of the article
  wrapper, instead of different blocks use different weird cap", "per block cap is REALLY STUPID", and
  "A consistent logic should be SIMPLIFYING the site". The cap stays, in rem, on one box: the article
  (`.page__article`, its text and its ending, 54rem), with no width of its own on anything inside it.
  The wide-window spread (Q12) stays, the title on the text's edge (and every page of words sets it one way, 2026-12-05).
- 2026-12-03 · **Units by job** (adopted on the session's proposal): rem for type and spacing;
  `clamp(rem, vw, rem)` for display sizes only, never a bare `vw`; em for what scales with its own text
  (an icon, letter-spacing, a pill's padding, a correction for Han beside Latin); unitless line-height;
  ch for the reading measure; px for hairlines, the 11 px floor, radii, shadows and breakpoints; `svh`
  after a `vh` fallback for anything as tall as the screen (`dvh` only where it must follow the
  address bar). The root stays in two steps, not fluid.
- 2026-12-03 · **The masthead's edge and the word card's at 2 px.** "The masthead menu border is very thin
  and the right side of border can't be displayed nicely. Should we enhance to 1px or 2px? The same goes
  for intriguing words." From a sheet at 1x of 1 px as now, 1 px stronger, and 2 px: 2 px, in the colours
  they had. The bar's edge follows it when it folds to the mark, so the mark keeps its right side.
- 2026-12-03 · **Simplify, unify, name well.** On the profile's place set smaller than its links
  (the theme sized every sidebar line small, then sized the links back up on the link): "that's
  precisely the reason why we should proceed simplication, unification, and good naming convention."
  A size or a space belongs to the thing that holds the words, and what sits inside inherits it; a
  link differs from its text by its colour and its line, never its size. Inherited theme patches are
  undone at their root rather than patched again, and a name says what a thing is or does.

### Settled on the sheets (2026-11-27, Q24 and Q25)

After three audits of the whole site the owner answered 84 calls on two sheets. The record, with
what each pick replaces, is [decisions/0013](decisions/0013-what-the-sheets-settled.md); the picks
themselves are in [`QUEUE.md`](QUEUE.md), Answered. Where a line here meets an older one on this
page, this is the later word.

**Kept as it stands. Each was drawn beside an alternative and the owner picked "as today": it is not
re-proposed.**
- Home: the first screen (name, figure, motto, a blurred picture); the figure, one of three by
  chance; the welcome on the whole screen, then a jump; the one large picture beside the rooms; six
  tiles in five shapes, and six full cards on a phone; the small drawing and the kind over a card's
  title; the word that intrigues QSD on the board.
- Posts: the index opens with a fixed picture, then one column of wide covers; on a phone a post's
  words stand on its picture.
- Voyage: how the page opens; the wall of covers as one unbroken run; the size of a part's covers.
- Inside a voyage: a full-width print edge to edge; names under full-width prints only; pairs and
  threes as a strip to swipe on a phone; the contact sheet; the colophon's colours; the phone
  lightbox with its specs up. The book "as built", but for "the brass focus ring and no label under
  11 px".
- Colour pages: Palette's two lists side by side, and its bars; no doors from Palette to Reverie,
  Drift and Ridgway; a voyage's round vat at the right of its blocks ("The ball is the visual
  language for palette"); Reverie's field at two thirds, its code large and its name small, its
  nearby colours as dots; Drift on a phone.
- The shell: a hero of two thirds on a desktop; the menu away when a page opens; the tarot cards
  unseen until found; the subscribe card open until closed; three whole past letters; the 404; the
  portrait column beside the page, everywhere.
- Left for later, on the owner's word: Portfolio unlinked ("Worry about this later"); the reading
  page's column ("wait for stage 6"). The map's markers keep their colours, "on the map alone".

**What changes, in the owner's words where they left a note.**
- Faces. Home's name keeps Didot and loses its gradient. Small headings of a section or a card stay
  Didot; the year on Posts is Didot; small hex codes are Barlow. The Didot italic line is "Playfair
  upright everywhere", the colour pages' included. A fourth face, CMU, is kept "as the voice of a
  quotation". Chinese is "Songti wherever the Latin is a serif": "We should adjust the content fonts
  such that Chinese text in the articles use SongTi by default , especially on mobile. Right now
  it's customised in some pages and it's not ideal."
- Brass: "Both, each with a job": the pale for lines and rings, the warm for a thing switched on.
- No arrow after a way on.
- A post: its contents folded to one row on a phone and a plain list at the side; one look for its
  headings; the gap between paragraphs kept and the lines closer; both edges straight, words
  broken; a quotation set in ("There should be a style to indicate it's the quote"); a note as a
  quiet panel; after the last sentence, the same pieces on one width.
- Inside a voyage: full-width prints are "The ones you mark"; the cover's figures move down beside
  the dial; an opened print hangs at eye level; the rail's marks take each frame's colour; a
  voyage's note is an afterword ("We should use the same style as standard post content"); after
  the colophon, Elsewhere as two covers with the sign-off last ("this aligns with the post's
  logic", which replaces the order asked for on 2026-10-17). On a phone's cover, four facts: "we
  should have darker mask on the area to ensure readability" (Q24; how that sits with the figures
  leaving the cover, Q25, is asked before it is built: stage 12).
- Voyage and the map: a voyage in parts states a single voyage's facts; its map opens close, each
  part named; the map is awake from the start and stands after the covers; a marker shows a label
  ("It should be able to hover and display"); on a phone a strip of words at the foot and a tap
  that unfolds the map; one slim list of tags; a wide cover's words fade in, in place. A voyage in
  parts' facts, and Home's counts below, are the two counts at a door the owner has picked:
  "Doorways withhold" stands for every other.
- Home: "Welcome, new, rooms"; each room's number "what the room holds"; and "we should have clear
  indications (animation) such that user is hinted to scroll down. Right now it's a thin moving
  line which isn't clear."
- Colour pages: Palette's head is a hero made of the dye: "we add the reverie like dry vat as the
  hero display, and when we switch voyages on palette we switch the background smoothly. The dry
  vat ball should remain." The small label over a voyage's palette reads "Palette". A frame's card
  is a print with its colour strip, "with dry vat ball". Ridgway's plates as the book sets them.
- The shell: one ending ("One small mark, the line, the links"); on a phone a hero of half the
  screen; the page begins in the hero's fade; CV and Terms both as a post ("We should set the
  default hero overlay. It should be the dry vat of the QSD about page hero picture"); a fable
  opens on an illuminated initial; the search panel brought into line where it stands; About,
  "Every word kept, set in the site's grammar".

### The eye (2026-10-01, from the pairs)

What the design language is for, in the owner's words: "Most of the design aesthetics we established
should be inherited. Let's focus on the ambiguous part. The idea of the design language is not to
constrain the layout or ideas, but to have a mimicking QSD aesthetics that can kill bad designs that
are cheap, overly fancy for no good reasons."

Two rounds, the same day. In round 1 the owner scored seventeen pairs, each drawn two ways: 1 is A,
clearly; 5 is B, clearly; 3 is either. In round 2 the owner picked one of two to four strengths of
the same thing, sixteen times. The record, with what each drew, is
[the study](studies/2026-10-01-the-qsd-aesthetic.md).

How to read a line. The score or the pick, and the words in quotation marks, are the owner's, and
nothing else is. A 1 or a 5 is clear. A 2 or a 4 is a leaning, and is written as one. A 3 makes no
rule. A round 1 score answers the pair as it was drawn: which of the two, never how much. The
amounts are round 2's, further down. A sentence that opens "The lead's reading" is not the owner's
until they confirm it.

**Round 1: which**

**Colour**
- **Tags are ink only**, not each its own colour (pair 4, score 5). "Crowded saturated colour blocks
  are distracting visually. I prefer a consistent secondary layout for the functionality buttons, it
  can change colour when hovered, if distinguishing colour is required."
- **An accent is always brass**, not taken from the photograph (pair 5, score 1). "When similar
  visually, choose the simpler one with less dependency and complexity". The lead's reading: the pair
  drew the mark on a selected filter. The room's light (the glow, the wash, the dye) still comes from
  the photograph; that is the room, not an accent.
- **A heading that wants attention is white, with a brass eyebrow**, not a gradient with a glow (pair
  6, score 1). No note. The lead's reading: the pair set the house beside something loud. It turns
  away gradient type and glow; it does not re-ink the eyebrow, which is built in the second ink.
- **Icons are hairline, in ink**, not filled, each in a colour (pair 17, score 1). "Again, saturated
  pure colour blocks are distracting".
- **Over a photograph, glass and not a solid plate** (pair 10, score 1). "Again, pure-colour block
  distracts readers". The lead's reading: the pair asked glass or solid, not whether a plate belongs
  there. "No opaque plates, chips or panels over the image" (Cards) stands.

**Shape**
- **A print has square corners** (pair 1, score 1). "Rounded Rectangle is for card-like elements. We
  sometimes use rounded rectangle for pictures in the middle of article to make it more smooth".
- **A control leans rounded, not square** (pair 2, score 2). "Doesn't have to be pills, rounded
  rectangle is fine".
- How a block of words is held, on the ground under a rule or in a card (pair 3, score 3): either. No
  rule.

**Type**
- The voice of a title, serif italic or sans capitals (pair 7, score 3): either, by purpose. "Both
  have their usecase. Italic, serif, didone font for poetic and storytelling text (like Voyage);
  Barlow for easy readability (like Utils)". The note gives each face a purpose. It does not move a
  title off Playfair Display bold: asked of a voyage's title in round 2, the owner kept it (pick 14).
- **A caption is in small capitals, spaced**, not serif italic (pair 8, score 1). "Easier to read".
- The voice of a number, serif figures or sans tabular (pair 9, score 3): either. No rule. Didot for
  figures (The look, 2026-09-28) stands where it is built.

**Depth and motion**
- **A card leans raised off the page**, not flat under a rule (pair 11, score 4). "doesnt have to glow".
- **Under the pointer a card lifts and grows**; it does not merely brighten (pair 12, score 5). No
  note. This meets "no hover lift" (Cards, 2026-09-26): see below.
- **Words lean towards a slower arrival, from below, one line after another**, not a quarter second
  almost in place (pair 13, score 4). "Prefer B, but do not overdesign".

**Words, ornament and air**
- How the interface speaks, plain or with a voice (pair 14, score 3): "I prefer a combination. Clarity
  when needed. For example: "34 frames; Nothing here but dust and echoes. ONWARD"".
- **Between two passages, a brass ornament**, not a hairline (pair 15, score 5). No note.
- **Few things, with room**, not many in rows (pair 16, score 1). No note.

**Round 2: how much**

A pick is the option as it was drawn and labelled; the options it was chosen from are in brackets.
The same amounts as a scale to build from, with the single values the lead chose inside a range the
owner gave, are [decisions/0009](decisions/0009-how-much.md).

1. **A card's corners are 10 px** (pick B, of 4 px, 10 px and 18 px). "B or C depend on the
   scenario". C is 18 px.
2. **A control is a rounded rectangle of 10 px** (pick B, of a rounded rectangle of 4 px, one of 10
   px, and "A pill, and a round tool"). No note.
3. **At rest a card stands just off the page, on a short shadow** (pick B, of a hairline and no
   shadow, a short shadow, and a deep shadow). No note.
4. **Under the pointer a card lifts between 3 and 6 px and grows to between 1.012 and 1.025**: pick
   A (3 px and 1.012), with the note "Between A and B"; B is 6 px and 1.025. (Chosen of those two;
   10 px and 1.05 with a spring; and as built, 4 px and 1.03 over a second.) The one value a session
   builds, 4 px and 1.018, is the lead's, not the owner's ([decisions/0009](decisions/0009-how-much.md)).
5. **A lift takes 0.3 s** (pick A, of 0.3 s, 0.6 s, and "A full second, as built"). No note.
   *An exception by the owner's word of 2026-11-28*: the cover cards of posts and voyages and Home's
   update cards take the old gradual rise instead, 1.03 and a quarter em up with a layered shadow, over a
   second on the covers and half a second on Home's cards ("it was quite pleasing"). Every other card keeps 4 and 5.
   *The shadow brought into line by the owner on 2026-11-29* ("One shadow everywhere"): those cards rise
   as above on the one card shadow, at rest and lifted.
6. **Words arrive over 0.7 s, from 28 px below, one line after another, and settle** (pick B, of as
   built, which is half a second, 12 px, together; this; and the same with a spring at the end). No
   note.
7. **A picture inside an article has corners of 8 px** (pick B, of square, 8 px and 16 px). No note.
8. **The ornament is a lozenge on a rule** (pick A, of that, a star on a rule, three points, and a
   short brass rule). No note.
9. **An ornament stands only between passages of prose** (pick A, the nearest of three; the others
   reached under a title, and between groups in the interface). No note.
10. **Under the pointer a tag only brightens** (pick C, of "It turns brass", "It takes its own muted
    colour" and "It only brightens"). No note.
11. **Glass is 14 px of blur** (pick B, of 6 px, 14 px and 26 px). "A B Both OK". A is 6 px.
12. **Nothing springs**: "It arrives and stops" (pick A, over "It goes a little past, and settles
    back"). No note. The pick drew a card. One thing built does spring, the bubbles on Home's hero,
    which belong to a signature: they are not a fault on this line, and are not changed unasked
    (see "Not settled", below).
13. **The wide cover of a voyage does nothing under the pointer**: "Nothing moves, nothing changes"
    (pick A, over "The picture brightens; nothing moves" and "It lifts, as a small card does"). No
    note. *Reversed by the owner on 2026-11-28*: the cover cards of posts and voyages rise and grow
    gradually again (see the line on cover cards above).
14. **A voyage's title stays as built: Playfair, bold, upright** (pick A, over "Italic, lighter"). No
    note.
15. **"The book may speak too, in its empty rooms and ways on"** (pick B, over "The book stays plain
    throughout"). No note.
16. **"What the eye turns away" reads true**: "Use it as the test" (pick A, over close with a note,
    and not yet). The five lines, as the owner was shown them. A design that does any of these is
    sent back before anything else is asked of it:
    - "A saturated block of colour in the interface that is not a photograph."
    - "Glow, and type that is a gradient."
    - "A mechanism or a dependency that changes nothing the eye sees."
    - "Crowding: many things where few would do."
    - "An effect that draws the eye to itself."

**Where these meet an earlier call**

Settled by round 2. The later word is the owner's, asked directly each time:
- **Nothing springs.** "Never bouncy" (The direction) stands. The two drawings the owner preferred in
  round 1 (pairs 12 and 13) overshot, and their labels did not say so. Asked directly, the owner
  chose "It arrives and stops" (pick 12). Nothing new springs; the one built exception is under
  "Not settled".
- **The wide cover does nothing under the pointer.** "No hover lift" (Cards, 2026-09-26) stood (pick
  13) until the owner brought the gradual rise back on 2026-11-28; "The photograph itself never
  animates on hover" stands for the picture's own content, while the cover as a whole now grows and
  re-crops a little under the pointer by that same word. A small card lifts (pair 12;
  picks 4 and 5).
- **A voyage's title stays Playfair Display bold** (The look, 2026-09-25; pick 14). The didone italic
  of pair 7 is for storytelling text, not for the title.
- **The Photobook's words** (2026-09-24: constrained and minimal, no over-explaining, no jokes) are
  amended, for two places: the book may speak in its empty rooms and in its ways on (pick 15), and
  only there. Everywhere else in the book the call of 2026-09-24 stands.
- **A tag takes no colour, even under the pointer.** Pair 4's note allowed one: "it can change colour
  when hovered, if distinguishing colour is required". Asked how, the owner chose "It only brightens"
  over brass and over the tag's own colour (pick 10).
- **Quick and slow.** "Short and purposeful by default" (Motion) and a slower arrival are both the
  owner's now, each with its amount: a card answers in 0.3 s (pick 5); words arrive over 0.7 s (pick
  6).

Not settled by round 2. Each is the lead's reading, not the owner's call. Where a stage builds on
one it says so, and the owner is shown the result ([decisions/0009](decisions/0009-how-much.md), "Not
settled"):
- **A card moves; the photograph in it does not.** Every card drawn in round 2 held a photograph and
  moved as one object. Read as: "never animates on hover" is about the photograph inside its frame
  (no zoom, no shift, no filter), not about the card that carries it.
- **"The one-second cover hover is deliberate"** (Cards). Pick 5 chose 0.3 s for a card's lift over
  "A full second, as built", and pick 13 leaves the wide cover no lift to time. Read as: the second
  stands for what is left of the cover's hover, the words that come under the pointer; no lift takes
  a second.
- **The words a wide cover shows under the pointer** (its line, its date). Pick 13's drawing had
  none. To the letter, "nothing changes" removes them or sets them at rest; "Quiet by default:
  detail on hover or in hand" lets them come. Asked with the refined card (stage 4).
- **"Of a voyage."** Pick 13 named a voyage's cover; the same piece carries a post. Read as: one
  piece, one behaviour.
- **The Photobook's built pill, round tools and glass.** Pick 2 chose a rounded rectangle over "A
  pill, and a round tool"; pick 11 chose 14 px, and the book's bar and panel are 18 and 24. Read
  with the owner's "Most of the design aesthetics we established should be inherited": they stay as
  built, and are shown beside the new amounts before anything is changed.
- **Does a cover take a plate of glass?** Pair 10 and pick 11 both drew a name on a plate over a
  cover. "No opaque plates, chips or panels over the image" (Cards) stands; whether a cover takes a
  glass one has still not been asked. The scrim stays.
- **The bubbles on Home's hero** turn with a spring (`assets/js/qsd-bubbles.js:356`). They belong
  to a signature (the monogram), and pick 12 drew a card. They stay as built, and are not a fault
  against "Nothing springs", until the owner has been shown them beside a still turn.
- **The wide cover at rest: its corners and its shadow.** Picks 1 and 3 drew a small card. The cover
  on `master` is rounded, on a shadow; the branch `gallery/voyage-doors` draws it square and flat.
  Neither is settled; it is chosen with the refined card (stage 4).
- **8 px beside 10 px.** A picture in an article is 8 px (pick 7) and a card 10 px (pick 1): both the
  owner's, and near each other. Whether one step would do for both has not been asked; 8 px is built.
- **Other glass.** Pick 11 drew a name on a plate over a cover. A panel of dense text (search, the
  map's panel) was not drawn: bringing one to 14 px is shown first.

### Photographs
- Photographs are prints: as large as the screen allows, nothing laid over them, never zoomed or
  filtered on hover.
- **Never state clock times.** Dates only.
- The sun diagram is the flagship. Nothing competes with it.

### Doorways (2026-09-26)
- **Doorways withhold.** A page that leads into photographs does not reveal them: no strips,
  previews, counts, film ticks or rails at the door. One magnificent cover and its poetic line.
  Curiosity carries the reader inside; data belongs inside the book.
- What the owner values in a parent page: the huge, vivid card on a large screen. The reader first
  feels each part, then goes in.
- The overview of doors, several at once, stays. A depth walk-through is a moment of entering, not
  the page.
- The bar is extraordinary, not competent layout variants. Catalogue looks, labels beside plates
  and ordering by hour were a definite no.

### Cards
- **A card is a magazine cover.** The photograph is the cover; the title is the cover line. No
  opaque plates, chips or panels over the image.
- **Text contrast is the same over every photograph**, not dependent on the photo: an engineered
  scrim plus a hairline text shadow, assuming the worst lighting.
- The photograph itself never animates on hover.
- **The one-second cover hover is deliberate.** It reads as cinematic; do not shorten it to feel
  snappy. Snappy timings are for utility controls. On 2026-10-01 the owner chose 0.3 s for a card's
  lift, over "A full second, as built", and no lift at all for the wide cover (The eye, round 2,
  picks 5 and 13): what the second still times is under "Not settled by round 2" there.
- Next refinement, on branch `gallery/voyage-doors`: full colour, the poem on phones, no hover lift
  (2026-09-26). Asked again on 2026-10-01, with the wide cover itself drawn: "Nothing moves, nothing
  changes" (The eye, round 2, pick 13). A small card lifts (picks 4 and 5); the wide cover does not.

### The Photobook
- The gallery is **immersive, not storytelling**. Stories and captions in the book are parked; the
  Photobook is English only (2026-09-26).
- The book's words are constrained and minimal: no over-explaining, no jokes (2026-09-24). Amended on
  2026-10-01 for two places: "The book may speak too, in its empty rooms and ways on" (The eye, round
  2, pick 15). Everywhere else in the book the call of 2026-09-24 stands. The words themselves are
  the owner's: a session drafts, the owner keeps or strikes.
- The specs panel stays pinned by default (auto-hide was declined). Specs and sun in the book
  appear on hover only.
- The film filter is a minimal translucent dial; first tap opens on touch. Controls step away over
  the book and return on scroll-up. No labelled pill for the filtered state.
- No hover zoom on prints. The sheet is fixed 16:9 boxes with no colour fill in the gap.
- Book rhythm is spread, pair, three. Openings are pinned by the owner through `order:`.
- Keep the 4096 px tier.

### Colour pages (2026-09-27 to 09-29)
- The chain is book → palette page → Reverie. The palette page stays where it is.
- Reverie is keyed on the colour; the photograph is only provenance. Matches are shown bare.
- The vat is misty: a watercolour with no edges. Each photo card keeps its small vat: the bar is
  the composition, the vat is the mood.
- No glass panel on the palette page; the whole room is frosted. No voyage card there.
- One viewer: full-screen viewers share the lightbox's grammar. Drift is the separate wander.
- `/utils/` is reached by its address alone.
- **Drift is a photograph's colours, never one hex** (2026-12-07): a colour patch on a card's strip
  opens Reverie for that hex; the photograph's vat beside it opens Drift from that photograph, which
  starts on that vat. Reverie's way into Drift is "Drift from" the photograph the colour was found in.
  The owner: "clicking colour bar goes to the reverie of the colour hex, clicking the dry vat of a
  picture goes to […] the palette of the picture", "let's call the latter drift", "doesn't drift
  start from a dry vat not an rgb?"; Reverie's "Drift in this colour" retired at their pick.

### Home
- No full-screen logo or loading gate. The monogram animates inline in the hero (2026-07-19).
- **The monogram loops**: inscribe, stay, dissolve, a beat of dark, carry on. The owner asked for
  the loop on 2026-07-19, reversing an earlier play-once.
- Palette is a door and a masthead item. The CV left the masthead; its way in is at the end of
  About (2026-09-29).

### Finding the way (2026-10-01)
- **Immersive without losing direction.** The masthead hides itself while a page is read and comes
  back when the reader scrolls up: a hint of looking for something. A fix to it keeps that philosophy.
- A minimal, consistent footer across the site, on pages that scroll. Its shape, 2026-11-27 (Q24):
  "One small mark, the line, the links".
- The tarot cards were a fun easter egg; the site has grown heavy and they need a new purpose. The
  wheel of fortune that spins to a random voyage is liked.
- The tag pages, for posts and for voyages, are to be redesigned from scratch.
- 2026-12-01 · **A page one layer down leads back to the page above it from the masthead.** "In all
  second layer component, we should be able to go back to the first layer (bestiary) via the back
  button on the masthead menu, same logic as voyage. This should be a consistent ui rule". A voyage's
  part, a fable and the Bestiary's map each carry the masthead's back chevron (`masthead_back_url`).
- 2026-12-02 · **The chevron only inside a section; a section's own door has none.** Asked whether
  Palette (a room of the menu bar) keeps its ‹ while the Bestiary's door has none: "Only inside a
  section". Palette's index hides it; a voyage's palette, Reverie and Drift keep it. With it, a phone's
  menu bar always shows the room the page belongs to (a fault, fixed the same day).
- 2026-12-02 · Palette's Voyages control may differ by width (a spaced-capital label on a wide screen,
  a glass pill on a phone): "Keep the difference".

### The Bestiary (2026-12-01)
- **Paper, always.** "the bestiary part should remain this ancient vibe, thus no need for dark mode
  theme. The bestiary part should be immersive in its vibe." No dark ground or dark chrome on its pages.
- **An alternate reality inside the site.** On the paper menu bar: "yes the general idea is to encourage
  a vibe of "alt reality" in bestiary". Its pages may step away from the house's dark chrome on purpose;
  each such piece is a named variant in that piece's own styles, and every other page keeps the house look.
- **Readability before age.** "Do not "over-age" the map at the sacrifice of visibility."
- **The covers are material, not originals.** "These arts are ChatGPT ai generated so they are not that
  precious per se": upscaled, toned and cropped freely, and judged on the page.

### Controls (2026-10-01)
- Hover and focus: **smooth but not heavy; aesthetic but not distracting.**
- "Titles should be default white coloured." "Retire the overly colourful H1 to H6 font colour." (in chat)
- Inline code needs no blur.
- On the lightbox's and Drift's keys: "change to not conflicting shortcuts". Read as: a key never takes
  a shortcut the browser owns. Said of those two; taken as the rule for any page's keys unless the owner
  says otherwise.
- A colour no photograph holds shows the most adjacent match. It never shows nothing.
- 2026-12-02 · **A colour has two marks, each with its meaning:** a round blurred vat for a set of
  colours (a palette), a flat dot for one exact colour (a hex). Asked to choose a rule or one form:
  "Write a rule".
- 2026-12-02 · **Picked from prototypes** (pictures against today, in chat): the tag pages' line is
  "fit and fold" (A: framed chips, "All" first, as many as fit, "+N" unfolding the rest beneath it,
  over B, an unframed line with chevrons); a room's head stands "on the reading column" (B: its title
  on the left edge of what is read next, at two thirds as before, one label at most, over A, the
  page's edge; the Bestiary's door keeps its two-fifths head on a wide screen, so it stays one screen
  as I008 asked); every interface mark is drawn at **1.5 px** (over 1.1 and 1.3); a cover card's
  corners are **18 px at every width** (over 10 px and the fluid 10 to 17 px); the viewer's hover label
  and phone sheet take a control's 10 px and its frame preview a picture's 8 px ("Move all three").
- 2026-12-03 · **The Bestiary's door takes the house's hero** (revising the two-fifths head above). "I think
  it should've been unified as well. I don't see a good philosophy to encourage a short hero specifically."
  Of keeping the short head, prototypes, or the house's head with the map scrolling in: the last. The door
  is no longer one screen (I008's "page doesnt' need to be scrollable" gives way); on a wide screen the map
  and its rings lie on the page and come into view beneath the hero, the list beside them.
- 2026-12-02 · **A page's type has a mark and a colour where types mix** (I009): "I think we should
  assign the logo and colour for each page type". Picked from mockups: the mark and its word in the
  type's colour, a hairline in it, **no fill** (B, over ink alone and a faint tint), in **search
  results** only. Post oxblood and a cup, Voyage verdigris and a cable car, Fable smoke-violet and a
  feather, Portfolio lapis and a plane, Other ink and the cat.
- 2026-12-02 · **Home's Recent Updates names a page's type in a plain word**: "The colour and page type
  box shouldn't show in recent updates . Only a word suffices." No box, no colour, no mark there; the
  word as the Reverie card names itself. Then: "Attach the logo as well for page type" (the mark
  search draws, in the word's ink, no colour) and "No need for reverie page type to display".
- 2026-12-02 · **A small rectangle takes 6 px corners** (a tag, a type mark, a small button: anything
  under about 32 px tall): "the tag border radius is too round compare to the length". Picked 6 px over
  3 and 4.
- 2026-12-02 · The comment system, never switched on, is retired ("Retire it"), as sharing was.
- 2026-12-02 · The tag pages keep their titles ("Posts by Tags", "Categorised Voyages"); their links
  may say "Posts by tag" and "Voyages by tag". Asked: "Keep the titles".
- A link inside a page's text is brass, with a hairline underline (Q9, option B, picked from three
  prototypes on the command centre). Blue leaves the text.

### Motion
- Short and purposeful by default; cinematic only where it is the point. Keep the reader's place.
- Every motion stops under `prefers-reduced-motion` and `html.motion-off`.

### How the owner likes to be asked
- A thinking partner with honest opinions, not a menu.
- Calls arrive as short questions with a recommendation.
- New visual directions are reviewed as a design first (Figma, or real pages with desktop and phone
  screenshots) before they are built.
- Reuse the site's own mechanism before writing a parallel one.
- 2026-10-01 · The owner decides, hears and brainstorms; Claude verifies. "User should make important
  decisions, hear Claude's well discussed proposal and ideas, brainstorm with Claude. Claude should
  have the essential automatic process to make sure the idea is justifiable and deliverable instead of
  wasting user's time to verify and amend the product quality". How the hub does it (Claude's construction, the owner's to amend) is
  [decisions/0008](decisions/0008-ready-and-done.md).
- 2026-10-01 · What an idea owes before it is decided on: "An idea needs verdict, an idea needs
  brainstorm to get explicit, an idea needs an evaluation of its influence to the existing structure,
  pros and cons".
- 2026-12-03 · A call the session is not sure of comes as a question to tap: "for unconfident decision
  point specifically use ask question for my decision".
- 2026-12-03 · Work the owner names together lands together: "i think you made too many prs. everything
  should be at once". A visible change in it comes with before/after pictures: "UI difference is
  tolerated in this case (e.g. we are advancing the layout), but it should be visibly acceptable and
  aesthetically pleasing, doesn't disturb the content display".
- 2026-10-17 · A pull request's body is a high-level description, "not a heavy-weight line-by-line
  change narrator": a few lines, no list of each photo added, no gallery of its images (the owner,
  merging PR #115). Pictures at both widths still come with a change to the design
  ([decisions/0010](decisions/0010-the-merge-is-the-yes.md)).

## Hard rules

These are never anyone's call but the owner's, each time.

- Writes to R2, and removals from it. Removals: list first, then the owner types `QSD`.
  - 2026-10-10 · The owner, in chat: for the photographs gathered in the Apple Photos album Voyage-of-QSDQSB, "A tap on the command centre" is the go. **Bring them in** stores the destinations under the plan's hash, and `photos:harvest -- go` accepts it for exactly that set and no other; `ingest --go` pushes only the galleries it names. A yes in chat is not this go. Every other write to R2 still asks for the typed `QSD`.
- Merging a pull request; pushing `master`.
  - 2026-10-18 · The owner amended this rule for one class, in chat ("Unseen fixes merge
    themselves"): a work pull request with a clean pixel diff, `gate:full` and the reviewer's PASS,
    and no tooling, merges itself after 24 hours unless the owner comments; up to three open at once,
    on separate files. The conditions and the veto are
    [0011](decisions/0011-unseen-work-merges-itself.md). Every other merge stays the owner's, and so
    does every push of `master`.
  - 2026-10-03 · Opening the pull request for a finished batch is Claude's, with pushing that batch's
    own branch (the owner, in chat: "you should create pr instead of asking me to"). Merging stays
    the owner's, and so does every push of `master`.
  - 2026-10-01 · One standing exception, the owner's (Q10, option A, tapped on the command centre):
    the daily run may push a branch that touches only the plan (`_plan/`). Never `master`, never a
    pull request.
  - The owner's note beside that answer: "Hub can decide PRs but we need carefully crafted rules for
    conditions for an auto PR approval merge to master". It grants nothing yet: merging stays the
    owner's, each time, until those rules are theirs
    ([I002](ideas/I002-rules-for-the-hub-to-approve-and-merge-a-pull-re.md)). For one class they
    are, since 2026-10-18: the first line under this rule.
- Committing image bytes, `photos/`, `_data/photo_manifests/`, keys or `.env`: never.
