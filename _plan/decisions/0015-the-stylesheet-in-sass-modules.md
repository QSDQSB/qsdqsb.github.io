# 0015 · The stylesheet in Sass modules: one design index, layers in folders, a guard

**Status:** Accepted 2026-12-03 under delegation. Everything here is tier 0 by
[0001](0001-who-decides-what.md) (refactors and tooling; no reader sees a difference). The owner asked
for the stage the same day, in session (request `2026-12-03-start-the-dart-sass-stage-improve-the`);
the rules below are the lead's, and the owner amends them here.
**Amends:** [0003](0003-stylesheet-organisation.md) §1 and §2: where the layers and the two giants' parts
live. Its order of layers, its list of parts and its "same rules in the same order" stand.
**Built by:** [stage 15](../stages/15-stylesheet-modules.md).

## Context

Pull request #166 (merged 2026-12-03) moved the build to Jekyll 4.4 and Dart Sass, and every partial now
loads what it uses with `@use`. What that leaves, read on 2026-12-03:

- Forty partials lie flat at the top of `_sass/` (14,923 lines). `_photobook.scss` is 2,034 lines and
  `_colour.scss` 1,458: the split 0003 §2 asked for was held on 2026-11-26 because
  `check-responsive-policy.sh` reads only the top of `_sass/`.
- A partial's head repeats up to five `@use` lines for the same five design files.
- Three files borrow another page's mixins: `_archive.scss` and `_colour.scss` load `_photobook.scss`
  (for `photobook-inks`, `photobook-specs-band`), `_home.scss` loads `_colour.scss` (for `colour-shade`).
  [`ARCHITECTURE.md`](../ARCHITECTURE.md) says a page must not "Define a control another page could use".
  Nothing checks it.
- `check-single-use-variables.py` lists five entries of `_variables.scss` used once or never.
- `_tokens.scss` keeps the Photobook's old ink names as aliases "until their last use has moved over,
  then they go"; 109 uses remain.

## Decision

### 1. The design layer stays where it is, behind one index

`_sass/_design.scss` forwards `variables`, `tokens`, `mixins`, `responsive-policy` and `components`, in
that order. A partial loads the layer with one line, `@use "design" as *;`, and never one of the five by
name. Two forwarded files that define one name are resolved with `hide` in the index.

The five files do not move into a folder. The guards, the hooks, `components-scales.mjs`, the docs and
`CLAUDE.md` name their paths; a folder would change all of those and give nothing the index does not.

### 2. Every other partial lives in its layer's folder

```
_sass/_design.scss + the five           design
_sass/base/                             reset, base, utilities, animations, custom, the Chinese face,
                                        scroll animations, view transitions
_sass/chrome/                           masthead, navigation, search, bilingual switch, subscribe,
                                        sidebar, toc progress
_sass/content/                          page, archive, notices, tables, syntax, code copy, buttons,
                                        forms, proclamation, screenplay
_sass/pages/                            home, about, tags, map, nocturne, jianfei treatise, bestiary
_sass/pages/photobook/                  0003 §2's parts: cover, bar, book, sheet, colophon, lightbox, specs
_sass/pages/colour/                     0003 §2's parts: palette, reverie, drift, ridgway, shared
_sass/_motion-off.scss, _print.scss     the frame: last, as now
```

The list is a draft for the builder: a file whose own header says it is something else goes where it
says. A folder of parts is loaded through its `_index.scss`, which loads the parts in their order.

### 3. What may use what

A file may `@use` the design index, a file in its own folder, and a file of a lower layer. The layers,
lowest first: design; base; chrome and content; pages; the frame. So a page never loads another page;
chrome and content never load a page; the design layer loads nothing outside itself. `main.scss` is
exempt. A mixin that a second file in another folder needs moves to the design layer: to
`_components.scss` if it is a piece (and into `_docs/components.md`), to `_mixins.scss` if it is
plumbing. By the language's own test ("would a second page ever need this?") it is already grammar.

`scripts/check-sass-layers.mjs` decides this, in the fast gate.

### 4. Private members

A value used by more than one rule of one partial, and by no other file, is a private member, `$-name`,
at that partial's head. A value used once stays inline at its rule (`CLAUDE.md`, SCSS Authoring).
`_variables.scss` holds only what two or more files use. Besides tidiness: under `@use … as *`, a
top-level assignment in a partial to a name the index also brings in may reassign the shared value for
every file after it; a private name cannot.

### 5. Custom properties only where something changes them

The aliases go: `--photobook-ink`, `--photobook-ink-2`, `--photobook-ink-3`, `--photobook-line` and
`--photobook-glass` give way to `--ink`, `--ink-2`, `--ink-3`, `--line` and `--glass`, except where some
scope sets one to a value of its own (there it is not an alias). A Sass value becomes a custom property
only when something changes it at run time or per page: a script, or a named variant such as the
Bestiary's paper. A conversion that nothing overrides is a mechanism that changes nothing, and is not
made.

### 6. Tools

- **Stylelint**, with a short rule set picked by what it finds on the tree: a rule stays if its findings
  are faults, and is cut if they are noise. No rule that does what a house ratchet already does
  (`!important`, breakpoints, the vocabulary), no formatting rule. Scoped to files changed against
  `HEAD`, like every guard here.
- **Lightning CSS**, only if a trial shows it earns a build step: at least 5 per cent off the compressed
  stylesheet (the lead's number), or a fault in Safari it mends. Otherwise the numbers are written down
  and it is not added.
- **No Prettier.** The SCSS is laid out by hand and its comments carry the why. A formatter scoped to
  changed files would pour a whole-file reformat into whichever pull request first touches a file (each
  of the six batches); a single reformat would conflict with every branch that holds `_sass/` edits. It
  changes nothing a reader or a session needs. What would bring it back: Stylelint in place, and layout
  drift found in review as a real cost; then one commit, on a day no branch holds `_sass/` edits, listed
  in `.git-blame-ignore-revs`.

### 7. What proves a step

A step that should change no byte of output (the index, the folders, the splits, moving a mixin, private
members, inlining) is proved by the compiled stylesheet: `_site/assets/css/main.css` hashes the same
before and after (the build is compressed with no source map, so no path reaches it). A step that changes
the text but not what the browser resolves (the aliases, the import order, Lightning CSS) is proved by the
UI check (`npm run visual:diff`: same layout, same resolved CSS), the journeys and, where the output's
syntax changes, `check:mobile-overflow` in WebKit.

## Consequences

- Paths change once: `_docs/components.md`, `_docs/layouts.md`, the files in `_plan/features/`, the
  skills and agents that name a partial, the Repo Map in `CLAUDE.md`, `essay-font.py`'s path to the
  Chinese face. After that, the six batches of 2026-11-27 work in files of a few hundred lines.
- A new page partial goes in `pages/` and loads one line of design. A shared mixin cannot hide in a page.
- `CLAUDE.md`'s SCSS Authoring section gains the private-member line and the layer rule; its Guards table
  gains the layer check and Stylelint. Those edits are the main session's.
- Honest limit: the hash proves the compiled output, not the browser. Lightning CSS's output is checked
  in Chromium by the UI check and in WebKit only for overflow.
