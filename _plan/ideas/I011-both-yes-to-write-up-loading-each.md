# I011 · Each page loads only its own stylesheet

**Status:** dropped · **Raised:** 2026-12-03 by the owner · **Stage:** none yet

## In the owner's words

> both yes [to: write up loading each page's stylesheet only on that page as a stage-9 proposal (A04, page bundles), built, with before/after numbers]

## Verdict

**Pursue, turned.** Measure first, plumb later. On copies of a built post and of Home, time four
versions on a throttled phone: as today; Font Awesome cut to the icons used; page sheets; both. Build
page sheets only if they paint a post a tenth of a second sooner than the Font Awesome cut alone does.
Today both versions look the same, so the simpler one wins until a phone says otherwise. If the
measurement shows no gain, I would park it, which is what the reviewer advised.

**Waits on:** question 1. The plumbing, if the numbers earn it, also waits on stage 15's M10 and on
the design layer emitting nothing but its tokens (finding `2026-12-03-said-to-emit-only-mixins-0003-1`).

**The owner:** drop · 2026-12-03 · None: one stylesheet. Cut Font Awesome (S08), keep one stylesheet, close A04 (the owner in session, 2026-12-03).

## Made explicit

**The sentence.** The owner was asked, in session on 2026-12-03, "Shall I write up loading each page's
stylesheet only on that page as a stage-9 proposal?", with "built, with before/after numbers"
attached. The answer was "both yes".

- **"both yes"**: yes to two things. Either (a) write it up, and also build it; or (b) write it up,
  and let it arrive built, with numbers, before it is judged. Taken: (b). The yes is to seeing it built
  and measured. It is not a yes to keeping it whatever the numbers say, and it does not waive pick 16.
  Turned after the challenge: "built" first means built by hand on copies of built pages, which are
  enough to give the numbers. The plumbing comes only if they earn it.
- **"each page's stylesheet"**: a sheet for every address (hundreds of files), or a sheet for each
  *kind* of page (a voyage's book, the colour rooms, Home, a fable, the map, the treatise). Taken: each
  kind. One sheet per address would repeat the shared rules in every file and throw away the cache.
- **"only on that page"**: the rules for other kinds of page do not reach it. Read three ways: (1)
  every page loads a shared sheet, plus its own kind's sheet, both in the `<head>`; (2) a script adds a
  kind's sheet after the page has loaded; (3) the rules a page needs for its first screen are written
  into the page itself, and the rest comes later. Taken: (1). Reading (2) shows the page unstyled until
  the second sheet arrives, which breaks the architecture's "Static first". Reading (3) is a second
  mechanism on top of the first, measured by nobody yet.
- **"stage-9 proposal (A04, page bundles)"**: the plan already names it. Stage 9's line: "A04 · Page
  bundles: a base stylesheet and one per kind of page (marked Fix). After stage 2. Decided by the size
  stage 15's M11 measures: 0003's bar is 200 KB raw."
- **"before/after numbers"**: every stylesheet that blocks the first paint, raw and compressed, for each
  kind of page. Today that is two sheets: `main.css` (389 KB raw, about 65 KB compressed) and
  `fontawesome.min.css` (73 KB raw, about 21 KB, loaded on every page by `_includes/head/custom.html:76`
  for about fifteen icons). Added by the lead: first paint on a throttled phone, measured by hand in a
  visible browser as [0004](../decisions/0004-budgets-that-only-fall.md) asks of timings. Bytes alone do
  not show whether the eye notices anything.

**Who it is for.** A reader on a phone, arriving cold on a post, Home or a fable (most often from a link
someone sent them). A reader already on the site gains almost nothing: the sheet is cached for four
hours (live headers, 2026-12-03: `cache-control: public, max-age=14400, must-revalidate`, served over
HTTP/2 with brotli, 64.6 KB on the wire). Also the next session that adds a kind of page: its rules stop
reaching every reader.

**Its parts**, each a thing that would have to exist, if it is built:

1. A shared sheet: the design layer's tokens, `base/`, `chrome/`, `content/`, the shared pieces' rule
   blocks (row 5), and the small page partials (About, tags, Nocturne, the royal letter, the screenplay).
2. A sheet for each heavy kind (the Photobook, the colour rooms, Home, the Bestiary, the treatise, the
   map): an entry file in `assets/css/` that `@use`s one page folder. Jekyll compiles any `.scss` there
   that has front matter.
3. The frame (motion-off, print) after every page rule. Row 1 found that page rules out-rank motion-off
   when they come after it. So the frame goes at the foot of the shared sheet and again at the foot of
   each page sheet (a few hundred bytes each). A third blocking file is the alternative.
4. Which sheets a page loads, read from what the page already carries, with no new key: a word of its
   `body_class` that names a sheet (`photobook`, `colour-page`, `bestiary`, `jianfei-treatise`,
   `nocturne`), its layout (`home`), and for a post on `single` with a live colour figure, its own
   rendered content (row 6). `_includes/head.html` reads these where the one `<link>` stands now.
5. The rules that cross kinds, moved into the shared sheet first. One is known: `.photobook-facts`
   (`pages/photobook/_cover.scss:72`, `_phones.scss`) is also drawn by a voyage in parts
   (`_layouts/gallery.html:70`, whose `body_class` is empty), which `content/_archive.scss:134` relies
   on. Row 3 finds the rest, from built markup.
6. Proof that no page's resolved style changed: the UI check's 27 pages at both widths, plus readings for
   the kinds it does not read today (row 2).

**What it assumes that may not be true.**

- That the kinds separate cleanly. Front matter says they mostly do. The one cross-kind class found
  (`.photobook-facts`) says it is not certain, and the layer guard cannot prove it: the guard reads
  `@use`, not which markup a folder's selectors match.
- That the design layer emits only tokens. It does not (row 5, failed): `_components.scss` writes
  `.chevrons`, the `qsd-cat` rules and three `@keyframes`, which every page sheet would emit again.
- That 200 KB raw is the right bar. It was set under delegation (0003), not by the owner. Raw bytes are
  not what travels.
- That page sheets are the best way to fewer blocking bytes. Cutting Font Awesome (stage 9's S08)
  removes about 21 KB compressed from every page, with no key, no order to keep and no check. Page
  sheets (shape B) remove about 30 KB from a post.

**What it does not ask for.** No change a reader sees. No new tool or dependency. No inlined first-screen
CSS. No change to the scripts (that is S17, its neighbour in stage 9). No change to the photographs.

## Shapes it could take

**0 · Measure before plumbing (taken; the reviewer's turn).** Hand-edit copies of a built post and of
Home with row 7's compiled sheets, with and without Font Awesome. Time first paint on a throttled phone
(row 8). It costs an hour, needs nothing committed, and answers whether any shape is worth building.

**A · The book alone.** One more sheet, made from the Photobook and the colour rooms (about 121 KB raw,
about 21 KB compressed), loaded where `body_class` holds `photobook`. As first written it fails: a
voyage in parts has an empty `body_class`, yet draws `.photobook-facts`, and would lose its facts. It
works only once that rule has moved to the shared sheet.

**B · A shared sheet and one per heavy kind (the build, if 0 earns it).** Photobook, colour, Home,
Bestiary, treatise, map. The small partials stay shared. A plain post loads about 186 KB raw, about
35 KB compressed (the session's sum of row 7), against 389 KB and 65 KB today. Font Awesome comes on
top in both cases, until S08. A voyage loads about 41 KB, a colour room about 51 KB (book and colour).
It costs six entry files, the frame repeated at each foot, a loop in `_includes/head.html` that reads
`body_class` and layout, the shared pieces' rule blocks moved out of the design layer, the cross-kind
rules moved to shared, and a check that a page is never missing a sheet it needs.

**C · B, then the long tail.** The royal letter and the screenplay leave the shared sheet for the posts
that use them (a post falls to about 30 KB). Every sheet gets a fingerprinted name and a long, immutable
cache (finding `2026-12-03-the-stylesheet-s-address-carries-no-fingerprint`). Only after B.

## What it changes

Weighed for shape B, the largest still in play. Shape 0 changes nothing in the repository. A differs in
having one sheet, the cross-kind rule and one condition.

| Part of the site | Today | With this idea | Size |
|---|---|---|---|
| Pages and what a reader sees | One look | The same look; the UI check must say so for every page | none |
| Addresses | `/assets/css/main.css`, `/assets/css/fontawesome.min.css` | Also `/assets/css/<kind>.css`, six of them. They are served files under `assets/`, so `check:served` is untouched | small |
| `_includes/head.html` | One `<link rel="stylesheet">` for `main.css` (line 33) | A short loop: one link for each `body_class` word or layout that names a sheet, plus the figure post | small |
| `_config.yml` defaults | `layout` per collection; only `_bestiary` sets `body_class` (lines 161 to 164) | Unchanged. The pages that need a sheet already carry its word in `body_class` (the six colour-shell pages, the treatise, Nocturne) or have it from their layout | none |
| `assets/css/main.scss` | 37 `@use` lines, with pages interleaved among content | Design tokens, base, chrome, content, the small pages, the shared pieces' rules, the frame. The six heavy folders move to their own entry files | small |
| `_sass/` | Folders by layer (0015) | The rule blocks in `_components.scss` move below the pages, so `design` emits only tokens. `.photobook-facts` and any other rule row 3 finds crossing kinds moves to the shared layer. Order as M10 leaves it | medium |
| Shared pieces (`_components.scss`, `_docs/components.md`) | Mixins and three rule blocks in one file | The rule blocks emitted from one place in the shared sheet, so no page sheet repeats them; the catalogue says where | small |
| Checks | The UI check reads 27 pages at two widths | Readings added before the split for Drift, the map, the treatise, Nocturne, `/utils/`, a tag page, the figure post, *The Projector*, *War Declaration to Boredom*. A check that no built page lacks a sheet its markup needs, including states that scripts add and that no journey reaches. Not a medium job: a large one | large |
| Layer guard (`check-sass-layers.mjs`) | Reads `@use` | Also: every heavy page folder is loaded by exactly one entry. It cannot prove markup separation; that is the check above | small |
| Budgets (0004, stage 9) | "`main.css`, raw: 288 KB", checker not yet written | One budget per sheet, and the blocking total per kind, Font Awesome included | small |
| The build and its weight | About 86 KB compressed blocking every first paint (main 65, Font Awesome 21) | A post about 56 KB (35 + 21), or about 35 KB after S08. A visit that sees every kind pays about the same in total, slightly more for compressing in pieces. The design layer is compiled once per entry, which adds well under a second | medium |
| Cloudflare's build | Jekyll 4.4 and Dart Sass | The same. No new dependency | none |
| Photographs, R2, manifests, privacy | Untouched | Untouched | none |
| Other stages | Stage 9's A04 waits on stage 15's M11 number | A04 *is* this. It waits on M10 and the design-layer finding. S08 (Font Awesome) comes first and is half the measurement. S17 (scripts by layout) can read the same `body_class` words | small |
| Docs | ARCHITECTURE: "One stylesheet, eleven global scripts" | That line; `_docs/build.md`, `_docs/layouts.md`; `CLAUDE.md`'s SCSS Authoring: a heavy page partial goes in its sheet (the main session's edit) | small |
| Upkeep | A new page partial goes into `main.scss` | It goes into a sheet, and its pages carry the word. If one is missed, the new check fails | small |

## Can it be delivered

| What must be true | How it was tried | Result |
|---|---|---|
| 1. With the stylesheet in 0003's order of layers (M10), loading it as a shared sheet plus page sheets changes no resolved style. The UI check's 54 readings stay identical, motion-off included | | **Open**: partly proved 2026-12-03, in one file standing in for the split (a single file cannot show what a separate page sheet re-emits: see row 5): every page-only partial (`pages/*`, `content/proclamation`, `content/screenplay`) moved to the end of `main.scss`, then `visual:build` and `visual:diff`. First run: layout and type identical on all pages, but 10 loads "still moving under motion-off" (Home, Reverie, Palette, the two tag pages): page rules then out-rank `_motion-off.scss`. Second run, the frame (`motion-off`, `print`) moved after the page partials: "UI clean: 54 readings of 42 page loads, nothing moving under motion-off". So the order is shared sheet, page sheet(s), then the frame as a third file (or the frame repeated at the foot of each page sheet). Not yet tried in separate files. |
| 2. The pages the UI check does not read resolve the same: Drift, the map, the treatise, Nocturne, `/utils/`, a tag page, *In the Naming of Light* (live figures), *The Projector* (screenplay), *War Declaration to Boredom* (proclamation). Readings are captured on the one sheet, then compared on the split | | **Open**: tried only if shape 0 earns the build. Readings for these pages are added to the UI check on the one sheet first, then compared on the split. Moving motion-off after the treatise (which has its own motion-off block, `pages/_jianfei-treatise.scss`), proclamation and screenplay is untested until then |
| 3. The kinds separate. For each built page, the page folders whose selectors match its markup are whole folders, and few: a list of page to folders, with any page that needs a folder no layout would give it | | **Open, partly read** 2026-12-03 from front matter, not markup: `body_class` shows the colour rooms take `photobook colour-page` (two folders: book and colour); one post includes `colour-figure.html` (book and colour); one post a royal letter, one the screenplay, two Nocturne. A markup-level matching of selectors to built pages needs `_site/`, which a session cannot read here: it goes with the build of shape B. The challenge found one crossing already: `.photobook-facts` on a voyage in parts (`_layouts/gallery.html:70`, empty `body_class`). |
| 4. A rule left out of a page's sheets matches nothing on that page, including what scripts add: the lightbox open, the sheet open, the search panel, the colour figure drawn. Tested with `querySelectorAll` on each built page after its journeys have run | | **Open**: with the build, in Chromium against a served site. States no journey reaches are its known limit |
| 5. A page sheet compiled on its own emits no `:root` block, or none that reverts a value. The tokens' block is emitted once per entry under Sass modules | | **Failed**, 2026-12-03 (corrected after the challenge): the grep looked only for `:root`. `@use "design"` compiled alone also emits `.chevrons`, the `qsd-cat` rules and three `@keyframes` from `_components.scss`; re-emitted after the shared sheet, `.chevrons` would out-rank `.site-colophon__up` (same specificity, `content/_page.scss`) and the colophon's way up would grow to 24×36 px on every page with a page sheet. Met only if the design layer emits nothing but the tokens (those rule blocks moved below the pages). As first written: no partial outside `_tokens.scss` writes a `:root` block, and rules on `html` lose to `:root` already in one file, so a repeated tokens block reverts nothing. Each page sheet that loads `design` repeats it: 2,425 bytes raw, 969 compressed (compiled alone). Avoidable with a token-free index for page entries. |
| 6. The layout can tell a post holds a live figure without a front-matter key (`content contains 'colour-figure'` in the layout, which sees the rendered content) | | **Open**: with the build. If it fails, the one post carries `body_class: colour-figures`, as the treatise and Nocturne already carry theirs |
| 7. The saving: bytes before first paint, raw and compressed, for a post, Home, a voyage, a fable, the map and a colour room, before and after; and the total for a visit that sees each kind once | | **Proved** for bytes, compile only, 2026-12-03 (Dart Sass 1.108, compressed; deflate level 9, not brotli): today one sheet, 389.0 KB raw / 64.9 KB. Shared sheet (everything but the page-only partials) 159.8 / 30.1. Page sheets, each with its tokens block: Photobook 63.7 / 11.4, colour 57.7 / 9.3, Home 30.3 / 6.6, Bestiary 28.4 / 6.1, treatise 28.8 / 5.6, map 17.9 / 3.6, royal letter 11.8 / 2.7, screenplay 9.6 / 1.9, tags 6.7 / 2.0, About 5.8 / 1.9, Nocturne 3.9 / 1.3. So a plain post 30 KB before first paint (from 65), a voyage about 41, a colour room about 51, Home about 37. On the wire (brotli) all smaller; the per-kind totals for a visit are still to sum. Read after the challenge: 30 KB is shape C's post; shape B keeps the small partials shared (about 186 KB raw / 35 KB), and Font Awesome (73 KB raw, about 21 KB) blocks every page besides. |
| 8. A throttled phone paints sooner: first contentful paint on a post and on Home, median of five, at the Slow 4G profile, in four versions (as today; Font Awesome cut; page sheets; both), on hand-edited copies of built pages, measured by hand in a visible browser (0004) | | **Open**: shape 0, the next step. It needs a visible browser, and the hand-edited pages are made from row 7's compiled sheets |
| 9. Cloudflare's build compiles the new entries from a clean archive (`git archive`, then `npm run build`), and `check:mobile-overflow` in WebKit is unchanged | | **Open**: with the build |
| 10. The design layer can emit nothing but its tokens: `_components.scss`'s rule blocks moved below the pages, with the compiled one-sheet hash unchanged or the UI check clean | | **Open**: finding `2026-12-03-said-to-emit-only-mixins-0003-1`, worth doing whatever this idea's fate (0003 §1 said the layer emits only mixins) |

Rows 8 and 3 now carry the most risk. If 8 shows no gain beyond the Font Awesome cut, nothing is built.
If 3 shows tangled kinds, B shrinks to A or nothing. Rows 1 and 5 are met by known moves (the frame at
each foot, the design layer emitting only tokens), and each is re-run on separate files if the build
goes ahead.

## Does it fit

| Against | Verdict | Why |
|---|---|---|
| PRINCIPLES, The eye, pick 16, line 3: "A mechanism or a dependency that changes nothing the eye sees." | conflicts, as said | By design the two versions look identical. Unless a phone shows them arriving at different times, this is exactly the mechanism the line turns away. The owner's "both yes" agreed to building it with numbers, not to waiving the line (corrected after the challenge, which was right) |
| PRINCIPLES, pair 5, the owner's note: "When similar visually, choose the simpler one with less dependency and complexity" | conflicts, as said | One sheet is simpler than seven, plus a repeated frame, a loop in the head and a check. The simpler one wins unless the numbers part them |
| PRINCIPLES, How the owner likes to be asked: "Reuse the site's own mechanism before writing a parallel one." | fits, as turned | Sheets chosen by the `body_class` and layout that pages already carry, not by a new key. Jekyll already compiles any `.scss` entry |
| [0003](../decisions/0003-stylesheet-organisation.md), Deferred: "if the first-page stylesheet is still over 200 KB raw, do it." | fits, and weakly | 389 KB raw on 2026-12-03, up from 288 KB. But the bar is the lead's, set under delegation, and it counts raw bytes of one sheet. The other half of its reasoning still holds: "its saving shrinks once step 3 lands and the stylesheet is cached after the first page" |
| [0015](../decisions/0015-the-stylesheet-in-sass-modules.md) §3: "a page never loads another page" | helps, does not suffice | The guard reads `@use`. It says nothing of markup: `.photobook-facts` crosses kinds while passing the guard |
| [0004](../decisions/0004-budgets-that-only-fall.md): "Not a performance score… measured by hand, in a visible browser" | fits | Row 8 is that measurement, written into the stage, not gated |
| ARCHITECTURE, "Static first. Every page is HTML from Jekyll." | fits, as read | Every sheet is in the `<head>`. Reading 2 (a sheet added by script) is not taken |
| Design language | fits | No pattern, no piece of the grammar, no signature: plumbing, tier 0 under [0001](../decisions/0001-who-decides-what.md) |
| Responsive policy (`CLAUDE.md`) | fits | Desktop and phone load the same sheets |
| Studies and ideas tried | none bear | No study or idea has weighed loading |

**Fits if turned:** as said, it conflicts with pick 16 and pair 5. Turned, it is measured first on
hand-made pages, with Font Awesome's cut as the simpler rival, and built only if a throttled phone
paints sooner by a margin the question sets.

## For and against

**For**
- A cold post would block on about 35 KB of stylesheet rather than 65, Font Awesome aside (row 7, compile only).
- Each new heavy kind (the Bestiary 28 KB, the treatise 29 KB, both since 0003) stops reaching every reader.
- 0003 set a bar for this, 200 KB raw; the sheet has since grown from 288 to 389 KB.
- Shape 0 costs an hour and commits nothing: the numbers the owner asked for, before any plumbing.
- No new tool: Jekyll compiles each entry, and Cloudflare's build is unchanged.

**Against**
- The two versions look identical by design: pick 16 and pair 5 turn it away unless a phone shows a difference.
- Cutting Font Awesome (S08) saves about as much on a post, with no key, no order between files and no check.
- Built, it needs the design layer emptied of rules, the cross-kind rules found from markup, and the frame repeated: risky, and largely unseen by the UI check.
- The bytes move; they do not vanish. A post-to-voyage reader pays for the Photobook's sheet on the voyage, which delays that page.
- A missed page is half-styled until a reader finds it, and catching misses is a large new check.

## Challenged

By: the site reviewer, 2026-12-03. Thirteen claims held. Eight did not, and each is corrected: "50
`@use` lines" is 37; only `_bestiary` sets `body_class` in `_config.yml`; a `styles:` key in the
defaults covered only the easy kinds; "without a rule being edited" is wrong (`.photobook-facts`); the
frame was put in the shared sheet against row 1; row 7's "post 30 KB" was shape C's number (B is about
35 KB), and the second blocking sheet was left uncounted.

- **Changed:** (1) A page sheet re-emits `.chevrons`, `qsd-cat` and three `@keyframes` from
  `_components.scss`, and `.chevrons` then beats `.site-colophon__up`, so the colophon's way up breaks
  on every page with a page sheet. Row 5 is failed. Part 1 and the "What it changes" table now move the
  rule blocks out of the design layer first, and row 10 holds that move, filed as its own finding. Row 1
  is re-run on separate files before any build.
- **Changed:** (2) Kinds do not follow layouts; a per-page key is what the upkeep row warns against; the
  missing-sheet check is large, not medium. The `styles:` key is gone: sheets are read from the
  `body_class` and layout that pages already carry (part 4). Row 3 is read from built markup before a
  shape is chosen. The check is sized large, and its limit (states no journey reaches) is named in row 4.
- **Changed:** (3) Pick 16 and pair 5 conflict in full, and "both yes" did not waive them; question 1
  was too broad. Fit now reads "conflicts, as said". The verdict measures on hand-made pages before any
  plumbing (shape 0). Question 1 is scoped to this idea and asks what margin earns the build.
- **Changed:** (4) Font Awesome blocks about 21 KB more on every page, and cutting it saves about as much
  as B on a post, with no key, order or check. Row 7's reading counts every blocking sheet. Row 8
  measures four versions with the Font Awesome cut as the rival, and B is built only if it adds a margin
  beyond that cut. S08 comes first in stage 9 either way.
- **Changed:** (5, first half) The frame's place was unresolved. It now goes at the foot of the shared
  sheet and of each page sheet (part 3), costed at a few hundred bytes each.
- **Stands:** (5, second half) Moving motion-off after the treatise (its own block,
  `pages/_jianfei-treatise.scss:454`), proclamation and screenplay may change pages no one reads. That
  stays unproved until row 2 is run. It is the build's to settle, not the owner's to weigh.
- **Answered:** the reviewer's verdict, Park, measure on hand-made pages first, cut Font Awesome first.
  This verdict takes that sequence. It says Pursue, turned only because the next step, the measurement,
  is cheap and is what the owner's "both yes" asked for. If it shows no margin, the verdict becomes Park.

## Questions for the owner

### 1 · What gain on a phone earns page sheets their extra machinery?
- **A (recommended):** A post paints 0.1 s sooner at Slow 4G than with Font Awesome cut alone.
- **B:** Any measured gain beyond the Font Awesome cut.
- **C:** None: cut Font Awesome, keep one sheet, close A04.

Why: the versions look identical, so pick 16 leaves only a number to part them; a tenth of a second is
about where a delay starts to be felt.

## Next

A measurement (shape 0): rows 8 and 7 on hand-edited copies of a built post and of Home, in four versions,
in a visible browser. The numbers go to the owner beside question 1. In stage 9, S08 (Font Awesome) is
taken first whatever the result.
