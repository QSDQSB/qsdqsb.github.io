# Stage 15 · The stylesheet in modules

**Status:** done 2026-12-06 (building from 2026-12-03) · **Tier:** 0 throughout. Five tasks change tooling and are done in
a session the owner opens, merged by the owner ([0010](../decisions/0010-the-merge-is-the-yes.md),
[0011](../decisions/0011-unseen-work-merges-itself.md)).

## Goal

Nothing a reader sees: every page stays as it is. For the next session that opens `_sass/`: files of a few
hundred lines in folders that say what they are, one line at each head to load the design, a guard that
refuses a page borrowing from another page, and a linter that catches the faults the house's own checks do
not. Done before the six batches of 2026-11-27 work in these files again; on 2026-12-03 only one open
branch (`work/picks-home-hint`, one file) holds `_sass/` edits, so moving files is cheapest now.

Implements [0015](../decisions/0015-the-stylesheet-in-sass-modules.md), and with it 0003 §1 and §2.
Asked for by the owner, in session, 2026-12-03 (request `2026-12-03-start-the-dart-sass-stage-improve-the`).

## What is already decided

- **[0015](../decisions/0015-the-stylesheet-in-sass-modules.md)**, accepted under delegation: the design
  layer stays where it is behind `_sass/_design.scss`; every other partial goes in `base/`, `chrome/`,
  `content/` or `pages/`; "a page never loads another page; chrome and content never load a page; the
  design layer loads nothing outside itself"; "A value used by more than one rule of one partial, and by
  no other file, is a private member"; "A conversion that nothing overrides is a mechanism that changes
  nothing, and is not made"; Stylelint by what it finds, Lightning CSS only if a trial earns it, no
  Prettier. Its §7 says what proves each step.
- **[0003](../decisions/0003-stylesheet-organisation.md)**: "Everything here is tier 0: no reader sees a
  difference". §2: "Same rules in the same order, so the output is byte-identical. Before splitting,
  confirm every guard walks subfolders". Consequences: "Step 2 changes file paths: update
  `_docs/components.md`, `_docs/layouts.md` and the Repo Map in `CLAUDE.md` in the same change." Deferred:
  page bundles, "if the first-page stylesheet is still over 200 KB raw, do it".
- **[0001](../decisions/0001-who-decides-what.md)**: tier 0 is "refactors, tooling, docs" where "No reader
  sees a difference"; Claude decides, the reviewer and the full gate check.
- **[0010](../decisions/0010-the-merge-is-the-yes.md)**: "A work run changes the site and never its
  tooling (scripts, tests, packages, settings): a task that needs those is held for a session the owner
  opens." **[0011](../decisions/0011-unseen-work-merges-itself.md)**: what merges itself has "no tooling".
- **`CLAUDE.md`, SCSS Authoring**: "If a value is used in exactly one selector in one file, leave it inline
  at that selector. Promote on the second use, not the first." "`_sass/_responsive-policy.scss` owns all
  breakpoint mixins." "Removing a token means tracing it across all of `_sass/**`." "Pure inlining
  doesn't" need the owner. "No `!important`." **Guards**: "all scoped to changes vs `HEAD`".
- **`PRINCIPLES.md`**, The eye, pick 16, line 3: "A mechanism or a dependency that changes nothing the eye
  sees." The lead's reading, a draft until the owner says otherwise: the line tests what the site ships to a
  reader; a development tool ships nothing, so Stylelint does not fall under it. A sweep that changes
  nothing (0015 §5) does, by its spirit, and is not made.

- **The owner, in session, 2026-12-03**, four answers: the design layer is forwarded in place by
  `_sass/_design.scss` (no `design/` folder); no Prettier; Stylelint with the rules that find real faults,
  and Lightning CSS measured first and adopted only if it earns it; this session takes M01 to M08 as one
  pull request, M09 to M12 after.

## The order of work

Each task is claimable by its key (`s15-m01` and on) and is one commit; M01 to M08 go together as one pull
request (the owner, in session, 2026-12-03). One cause per diff: a step that
should change no byte is never mixed with one that changes the text.

## Scope

- [x] M01 · Done 2026-12-03: `check-responsive-policy.sh` prunes `_sass/vendor` and reads every folder below
      `_sass/`; a probe in `_sass/probe/` failed it, one in `_sass/vendor/` did not, the tree passes. As first
      written: Every guard walks `_sass/`'s folders; `_sass/vendor/` stays exempt. Read 2026-12-03: only
      `scripts/check-responsive-policy.sh` stops at the top (`find _sass -maxdepth 1`). The house-style,
      `!important`, vocabulary and single-use checks already walk with `rglob`; the edit hook's
      `case *_sass/*.scss` matches nested paths; `check-new-components.sh` takes any path. **Done when** a
      throwaway `_sass/probe/_probe.scss` holding `@media (` fails the check, `_sass/vendor/` is not read,
      the tree passes, and the probe is gone; fast gate. Releases the hold on stage 2's split (that hold
      asked for this, in a session with the owner). Tooling: held for a session the owner opens.
- [x] M02 · Done 2026-12-03: 34 partials and `main.scss` load `design`; the compiled stylesheet hashes the
      same (389,684 bytes, 65,604 compressed). As first written: `_sass/_design.scss` forwards `variables`, `tokens`, `mixins`, `responsive-policy`,
      `components`, in that order; every partial's head loads it with `@use "design" as *;` in place of
      its own list of the five (built-ins such as `sass:color` and the three borrowings M06 removes stay);
      `main.scss` loads `design` where it loaded the five. A name defined twice is hidden in the index,
      never renamed in this step. **Done when** `_site/assets/css/main.css` hashes the same before and
      after (0015 §7), and `gate:full` passes. Site only.
- [x] M03 · Done 2026-12-03: 32 partials in `base/`, `chrome/`, `content/` and `pages/` (the Photobook and
      colour stylesheets wait at the top for M04 and M05, so they move once); 147 paths rewritten outside the
      decisions, the changelog, the studies and the 2026-10-01 audit, plus two built in code
      (`essay-font.py`, `tests/map-atlas-ui.test.js`); the hash is the same; `work/picks-home-hint` holds
      `_home.scss` and takes master after the merge. As first written: Every other partial moved into its folder, as 0015 §2 lists, by `git mv` alone: no rule
      edited, `main.scss`'s `@use` lines changed to the new paths in the same order. In the same change:
      `_docs/components.md`, `_docs/layouts.md`, the files in `_plan/features/` that name a moved file,
      open stage tasks that cite a moved file (`_sass/content/_page.scss:208` in stage 2's C09 and the like), the
      skills and agents under `.claude/` that name one, `scripts/essay-font.py`'s path to the Chinese face,
      and `CLAUDE.md`'s Repo Map (the main session's edit). First, see that no open branch holds `_sass/`
      edits beyond `work/picks-home-hint`; merge master into that one afterwards (git follows renames).
      **Done when** the hash is the same, `node scripts/check-plan.mjs` is clean, and a search for the old
      paths outside `_plan/changelog/`, `_plan/studies/` and closed tasks finds nothing. Tooling: held for
      a session the owner opens.
- [x] M04 · Done 2026-12-03: `_sass/pages/photobook/` holds `_shell`, `_cover`, `_bar`, `_book`, `_sheet`,
      `_colophon`, `_lightbox`, `_specs`, `_phones`, `_motion` (consecutive runs of the old file, so the
      phones' and motion's rules stay in one part each, in their place) and `_shared` (`photobook-edge-print`,
      used by three parts; emits nothing), loaded in order by `_index.scss`; the longest is 397 lines; the hash
      is the same. Four plan notes that cited old line numbers now name the part. As first written: `_photobook.scss` split into `_sass/pages/photobook/`: `_cover`, `_bar`, `_book`, `_sheet`,
      `_colophon`, `_lightbox`, `_specs`, loaded in order by its `_index.scss` (0003 §2). Each part loads
      `design` and nothing else outside its folder. Same rules in the same order: where a part is not one
      run of the old file, the run stays in order (a part in two files, or the run with its neighbour),
      never moved to make a part tidy. `_docs/components.md` and the feature files follow. Waits on M01 and
      M03. **Done when** the hash is the same. Site only.
- [x] M05 · Done 2026-12-03: `_sass/pages/colour/` holds `_shell`, `_palette`, `_drift`, `_reverie`, `_utils`
      (the /utils/ pages, Ridgway's among them), `_figures` (a post's column), `_motion` and `_shared`
      (`colour-field`, used by Drift and Reverie; emits nothing), loaded by `_index.scss`; the hash is the
      same. `_palette` stays 618 lines: it has no seam to cut on yet. As first written: `_colour.scss` split into `_sass/pages/colour/`: `_palette`, `_reverie`, `_drift`, `_ridgway`,
      `_shared`, the same way. Waits on M01 and M03. **Done when** the hash is the same. Site only.
- [x] M06 · Done 2026-12-03, before the splits so they cut no borrowing: `photobook-inks` in `_mixins.scss`,
      `photobook-specs-band` and `colour-shade` in `_components.scss` and the catalogue; no page loads another;
      the hash is the same. As first written: The three borrowed mixins moved to the design layer: `photobook-inks` (used by archive and
      colour) and `photobook-specs-band` (colour) from the Photobook, `colour-shade` (Home) from the colour
      pages; to `_components.scss` if a piece, entered in `_docs/components.md`, or to `_mixins.scss` if
      plumbing (0015 §3). The borrowers' `@use "photobook"` and `@use "colour"` lines go.
      `jianfei-treatise`'s `@use "utilities"` loads a lower layer, and stays. **Done when** the hash is the
      same (a mixin emits nothing where it is defined, and `main.scss` already loads both pages before any
      borrower) and no file loads a file of its own layer outside its folder. Site only.
- [x] M07 · Done 2026-12-03: `scripts/check-sass-layers.mjs` (`check:layers`, in the fast gate, a row in
      `CLAUDE.md`'s Guards and a line in its SCSS Authoring); the tree passes; `--self-test` refuses nine planted
      breaches; run on the tree before M06 it names the archive's and Home's borrowings. As first written: The layer guard: `scripts/check-sass-layers.mjs`, `npm run check:layers`, in `gate.sh`'s fast
      pass. It reads each partial's `@use` lines and applies 0015 §3, naming the file, the line and the
      rule; `--self-test` plants one breach of each rule and expects each refused. A row in `CLAUDE.md`'s
      Guards table (the main session's edit). Waits on M03 and M06, so it reports nothing on its first day.
      **Done when** the self-test passes, the tree passes, and the fast gate runs it. Tooling: held for a
      session the owner opens.
- [x] M08 · Done 2026-12-03: two unused variables deleted, two used once inlined, nine of `_variables.scss`'s
      that one file alone uses moved to its head as `$-name` (`$sans-serif` stays: its shortcut note gives it to
      Home's batch), and the eight values partials kept for themselves made `$-name`; the single-use check is
      clean (82 checked) and the hash is the same. As first written: Private members. `check-single-use-variables.py` lists five today: the two used nowhere
      (`$info-color`, `$link-color-hover`) deleted, the three used once inlined at their use (pure
      inlining, traced across all of `_sass/**` first). Then each top-level variable a partial defines and
      only that partial uses becomes `$-name`, and each entry of `_variables.scss` that one file alone uses,
      more than once, moves to that file as `$-name`. `CLAUDE.md`'s SCSS Authoring and the
      `css-token-steward` skill gain the private-member line (the main session's edit). **Done when** the
      hash is the same and the single-use check reports nothing. Site only.
- [x] M13 · Done 2026-12-03 (the owner, in session: "we should aim to trim and simplify the SCSS"): rules no
      template, post, script or data file names, deleted: `.notice--danger`, `.screen-reader-shortcut`,
      `.page__meta_read_time` and `_date`, `.site-title`, `.site-subtitle`, `.site-logo img`, the Google Maps
      reset and the tarot card's `--fix`. 688 bytes off (389,684 to 388,996; 170 compressed): dead selectors
      are not where the weight is. Kept: `.proclamation--intelligence` (a variant the include offers) and
      `.nocturne-silence` (stage 6's dead-styles task). Proved by the UI check: the bytes change, the
      resolved styles do not.
- [x] M09 · Done 2026-12-03 by `cda6763a` (♻️ Read the shared inks, line and glass in place of the
      Photobook's aliases): no `--photobook-ink`, `-ink-2`, `-ink-3`, `-line` or `-glass` remains in `_sass/`;
      the last outside it, in `scripts/letter-card.mjs`'s overlay, reads `--ink-3` now, and the catalogue's
      line on the aliases goes. As first written: The Photobook's ink aliases retired (0015 §5): the 109 uses in `_sass/` (none in scripts,
      2026-12-03) of `--photobook-ink`, `-ink-2`, `-ink-3`, `-line` and `-glass` take `--ink`, `--ink-2`,
      `--ink-3`, `--line` and `--glass`, and the alias lines go from the Photobook's head. First, find every
      rule that sets one of the five: where a scope gives one a value of its own, it is not an alias there,
      and stays. The Photobook's own properties (`--photobook-gold`, `-night`, `-gutter`, `-button`) are a
      page's, not aliases, and stay. No other Sass value becomes a custom property in this stage. **Done
      when** the UI check is clean and the journeys pass (the hash changes, and should). Site only.
- [x] M10 · Done 2026-12-03: `main.scss` loads design, base (8), chrome (7), content (10), pages (9), then
      `motion-off` and `print`; seventeen files moved one at a time, each followed by the UI check, and every
      one came back clean (motion-off included). The UI check was blind to two clashes the review found by
      comparing every built page's computed styles, old stylesheet against new: with chrome before content, a
      post's prose (`.page__content p`) took the subscribe page's specimen letter (its size, face and margins);
      with the pages last, `.photobook-facts` took a voyage in parts' hero facts (their shade, and on a phone
      their place). Each was mended in place rather than left behind, by one class more on the losing rule
      (`.subscribe-mail …`, `.page__hero--overlay .page__hero-facts`), and the comparison then came back clean.
      Under `?motion=off` only, `html.motion-off *` now also outranks the nav icon's transition, the way the
      switch is meant to point. The raw bytes are the same (377,186); gzip -9 gives 63,470 for 63,377. As
      first written: `main.scss` loads in 0003's order of layers: design, base, chrome, content, pages, the frame.
      **Done when** the UI check is clean, motion-off included. A file whose move changes a resolved value
      stays where it was, with one comment naming the rule it must follow, and the clash is a line in the
      inbox; it is never mended in this step. Site only.
- [x] M11 · Done 2026-12-03, not adopted: under 5 per cent off the compressed file, and no Safari fault to
      mend (numbers in the Log and on stage 9's A04 line). As first written: Measure, then try Lightning CSS. Write the raw and compressed bytes of `main.css` as they stand
      after M10, beside today's, in this file's Log and on stage 9's A04 line (0003: bundles if over 200 KB
      raw). From the scratchpad, without installing: Lightning CSS's minifier on the built file, and again
      with targets for the oldest Safari the site already relies on (read from what the stylesheet uses).
      Adopt only at 5 per cent or more off the compressed file, or for a Safari fault it mends: then a
      development dependency and one post-build step that `npm run build`, the visual build and
      Cloudflare's build all run, proved by the UI check and `check:mobile-overflow`. Otherwise the numbers
      go in the Log and the task closes. Tooling: held for a session the owner opens.
- [x] M12 · Done 2026-12-03: `stylelint`, `stylelint-scss` and `postcss-scss` (Stylelint reads SCSS only through
      a parser it is given) as development dependencies; ten rules in `package.json`'s `stylelint` key;
      `scripts/check-stylelint.sh` (`npm run check:stylelint`, `--all` for the tree) in the fast gate and a row
      in `CLAUDE.md`'s Guards; the tree passes (61 files); a planted `color: red; color: blue;` failed it and
      was taken out. One fault mended, filed for its intent; one rule cut (Log). The build, and Dart Sass
      1.108.2 run alone on `main.scss`, print no deprecation warning. As first written: Stylelint, small. Development dependencies `stylelint` and `stylelint-scss`, not a shared
      config. Candidates: `declaration-block-no-duplicate-properties`,
      `declaration-block-no-shorthand-property-overrides`, `property-no-unknown`, `unit-no-unknown`,
      `color-no-invalid-hex`, `selector-pseudo-class-no-unknown`,
      `font-family-no-missing-generic-family-keyword`, `no-duplicate-selectors`, `scss/at-rule-no-unknown`,
      `scss/no-duplicate-mixins`, `scss/no-global-function-names` (Dart Sass 3 drops the global
      built-ins). Run each on the whole tree first: a rule whose findings are faults stays, the faults
      mended in this change if the UI check stays clean, otherwise each a line in the inbox; a rule whose
      findings are noise is cut and named in the Log. Nothing the house ratchets do, nothing about layout
      or naming. `npm run check:stylelint` on files changed against `HEAD`, in the fast gate; a row in
      `CLAUDE.md`'s Guards table. With it: the build's output holds no Sass deprecation warning, read once
      now; any found are mended here. **Done when** the tree passes, a planted duplicate property fails, and
      the fast gate runs it. Tooling: held for a session the owner opens.
- [x] M14 · Done 2026-12-03 (the owner, in session: "whats the next step for scss improvement"): the three
      largest partials split along their section banners into folders, as M04 and M05 split theirs: each an
      `_index.scss` that loads its parts in the old order and a `_shared.scss` that emits nothing.
      `content/page/`: `_single` 198, `_reading` 214, `_text` 105, `_hero` 353, `_meta` 121, `_ending` 125
      (`_shared`: `$post-measure`, which the reading measure and a post's ending both use, so it is no
      longer private). `pages/home/`: `_hero` 325, `_way-on` 114, `_panels` 123, `_destinations` 143,
      `_updates` 158, `_reveal` 45, `_phones` 76 (`_shared`: the board's `wn()`, which the phones' rules also
      use). `pages/bestiary/`: `_door` 307, `_fable` 271 (the map window stays inside it, in its run),
      `_atlas` 300 (/bestiary/map/) (`_shared`: `bestiary-reading-face`). The compiled stylesheet hashes the
      same (377,172 bytes) before the paths in notes were rewritten (one CSS comment in `_about` names one); `check:layers` passes; the paths in `_docs/`, the templates' and scripts' notes,
      the feature files, the open findings and open stage tasks name the folder, or the part where a note
      names its section. As first written: Split `_sass/content/_page.scss` (about 1,100 lines),
      `_sass/pages/_home.scss` (990) and `_sass/pages/_bestiary.scss` (900) into folders of parts along their
      section banners, same rules in the same order. **Done when** the hash is the same or the UI check is
      clean, and `check:layers` passes. Site only.

**Not in this stage**
- Prettier (0015 §6, and what would bring it back).
- The five design files in a folder of their own (0015 §1).
- Sass values turned into custom properties where nothing overrides them (0015 §5). A variant that needs
  one makes it in its own stage: the Bestiary's paper ([5](05-bestiary.md)), the dye hero
  ([11](11-colour-pages.md)).
- Page bundles: [stage 9](09-weight-and-scale.md), A04, decided by M11's number.

## Which shared pieces it uses

No new look and no new piece. `_components.scss` receives the mixins a second page already uses (M06),
each entered in `_docs/components.md` as it stands; by the language's test ("would a second page ever need
this?") they are grammar already. `_sass/_design.scss` is new plumbing, not a piece.

## What needs the owner

- **Nothing before it starts.** The queue is empty and stays so.
- **Five tasks change tooling** (M01, M03, M07, M11, M12): done in a session the owner opens, and their
  pull requests are merged by the owner. The development dependencies of M11 (if adopted) and M12 are tier
  0 under 0001; that merge is the owner's yes.
- **The lead's reading of pick 16's line 3** (above) is marked as a draft. If the owner reads it to cover
  development tools, M12 and any adoption in M11 drop, and the guards stay the house's own scripts.
- **Prettier was on the request and is left out** (0015 §6). If the owner wants it, they say so, and it is
  one commit on a day no branch holds `_sass/` edits.

## Journeys

None added: no reader's route changes. Every journey in `tests/journeys/` passes at every step, inside
`gate:full`.

## Exit

Every task ticked. Each byte-for-byte step names its matching hash in its pull request. The top of `_sass/`
holds the five design files, `_design.scss`, `_motion-off.scss` and `_print.scss`, and nothing else but the
four folders and `vendor/`. `check:layers` and `check:stylelint` run in the fast gate and find nothing. No
file loads another of its own layer outside its folder; the single-use check reports nothing; no
`--photobook-ink`, `-ink-2`, `-ink-3`, `-line` or `-glass` alias remains. `npm run gate:full` passes and
the site reviewer returns PASS. Each pull request carries a tier 0 changelog line (`check-plan` asks one of
any change under `_sass/`). `_docs/`, `_plan/features/` and `CLAUDE.md` name the new paths.

## Log

- 2026-12-03 · Stage written by the lead, on the owner's request. Stage 2's split task moved here (M04,
  M05) and its hold released by M01.
- 2026-12-03 · M11, measured on the built `main.css` after M10. Before M10 (master): 377,186 bytes raw,
  63,377 gzip -9. After M10: 377,186 raw, 63,470 gzip -9, 48,714 brotli -q 11. Lightning CSS 1.0.0-alpha.72
  (`npx lightningcss-cli`, from the scratchpad, no dependency) with `--minify`: 353,519 raw (6.3 per cent),
  61,402 gzip (3.3 per cent), 47,997 brotli (1.5 per cent). With `--targets "safari >= 16.2, ios_saf >= 16.2"`
  (the oldest Safari the stylesheet relies on: `color-mix()` in 32 plain values; `:has()`, `dvh`/`svh`
  and container queries need less): 353,760 raw, 61,464 gzip (3.2 per cent), 47,943 brotli (1.6 per cent).
  Under the 5 per cent bar on every reading, so no build step; Cloudflare serves brotli, where the gain is
  smallest. Still over 0003's 200 KB raw line; A04 stays closed by the owner's word.
- 2026-12-03 · M12, each candidate run alone on the whole tree. Nothing found, kept as a guard for
  what comes: `property-no-unknown`, `unit-no-unknown`, `color-no-invalid-hex`,
  `selector-pseudo-class-no-unknown`, `font-family-no-missing-generic-family-keyword`,
  `scss/at-rule-no-unknown`, `scss/no-duplicate-mixins`, `scss/no-global-function-names`.
  `declaration-block-no-shorthand-property-overrides`: one finding, a fault: the Photobook lightbox's spec
  line on a phone set `row-gap: 0.3rem` and then `gap: 0.8rem`; the dead longhand deleted (UI check clean),
  its intent an inbox line. `declaration-block-no-duplicate-properties`: eleven findings, all fallbacks
  (`100vh` before `100dvh`, `-webkit-sticky` before `sticky`), so kept with
  `ignore: consecutive-duplicates-with-different-syntaxes`, which passes those and still refuses a plain
  repeat. **Cut**: `no-duplicate-selectors`, fifteen findings, all noise: a selector opened again under a
  later section banner (Home's `.home__hint`, `.wn-card`; the treatise's `body.jianfei-treatise`), or a
  state split inside one block on purpose (`&__label`'s look, then its transition); merging any would move
  rules and is not a fault.
