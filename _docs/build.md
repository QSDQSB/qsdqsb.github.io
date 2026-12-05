# Build & Serve

Reference for the build pipeline. Linked from CLAUDE.md; `package.json` is the
source of truth for the scripts themselves — this file explains *why* each one
exists and when to reach for it.

## Commands

```bash
# Canonical local flow — both run the full pipeline:
#   1. npm run photos:fetch       (R2 manifests + _data/photos/*.yml → _data/photo_manifests/)
#   2. npm run geocode            (map data → geojson cache)
#   3. jekyll build/serve         (with RUBYOPT=-E utf-8:utf-8)
npm run build
npm run serve

# Kept as aliases. Since the gallery pipeline left, they run the same steps
# as build/serve; photos:fetch is one HTTP pass and never fails a build.
npm run serve:fast
npm run build:fast

# JS: source is assets/js/_main.js → minified to assets/js/main.min.js
npm run build:js

# Hero depth maps (Lontananza parallax) — AUTHORING-TIME, run locally when a
# hero overlay_image is added/changed, then COMMIT the outputs. Scans
# frontmatter for header.overlay_image and writes one neural depth map per
# image to images/depth/<mirrored-path>.depth.jpg (~25 KB each, tracked in
# git). CI never runs the model; visitors download only the finished JPEG.
# Incremental (mtime); --only <substring> filters; --force regenerates.
npm run generate:depth

# Fonts the site carries, cut to what it sets — AUTHORING-TIME, then COMMIT the
# outputs (font sources stay out of git; each script's head says where from).
npm run fonts:essay                      # Noto Serif SC for the essays' Chinese
npm run fonts:cmu -- --zip cm-unicode.zip  # CMU Serif from CTAN, set to the metrics the site was laid out on

# Tests
npm test
```

## Checks

Each is scoped to changes vs `HEAD` unless its row says otherwise.

| Script | npm | Guards against |
|---|---|---|
| `check-frontmatter.js` | `check:frontmatter` | Broken collection contracts — missing keys, `gallery_name` unknown to the photo pipeline, bad `map:` shapes, misplaced sub-voyages |
| `check-gallery-integrity.js` | `check:gallery` | `gallery_name` with no processed manifest (empty Photobook), orphan galleries under `photos/` |
| `check-single-use-variables.py` | — | Single-use entries in `_variables.scss` |
| `check-house-style.py` | `check:house-style` | Generic-AI register in prose and code |
| `check-js-sync.py` | `check:js-sync` | `main.min.js` shipping stale |
| `check-important-ratchet.py` | `check:important` | Any `!important` growth — the stylesheet uses none |
| `check-vocabulary-ratchet.py` | `check:vocabulary` | A new literal radius, curve, blur, hand-made focus ring, z-index or spaced-capital letter-spacing, or a curve that overshoots: counts against HEAD that may only fall (0002's guard) |
| `components-scales.mjs --check` | `check:scales` | `_docs/components.md`'s Scales table parting from the scales: it is written from each step's comment in `_variables.scss` / `_tokens.scss` (`node scripts/components-scales.mjs`) |
| `check-responsive-policy.sh` | `check:responsive-policy` | Raw breakpoints outside `_responsive-policy.scss` |
| `check-sass-layers.mjs` | `check:layers` | A partial loading another page, or a layer above its own: a page loads the design layer (`_design.scss`), its own folder and lower layers (base → chrome/content → pages), never another page (0015 §3). `--self-test` plants each breach |
| `check-stylelint.sh` | `check:stylelint` | Faults the house's own checks do not see (the gate lints the whole tree, whose backlog is nil; bare, the SCSS changed against HEAD): a duplicated property that is no fallback, a shorthand that undoes the longhand before it, an unknown property, unit, pseudo-class or at-rule, an invalid hex, a font stack with no generic family, a mixin defined twice, a Sass global function Dart Sass 3 drops. The rules sit in `package.json`'s `stylelint` key; each was kept because what it found was a fault |
| `check-seo-descriptions.py` | `check:seo` | Pages with no real meta description |
| `check-image-privacy.mjs` | `check:image-privacy` | A committed picture whose EXIF says where it was taken (every tracked picture, not only changes: the backlog is nil): `images/` is served as committed, and a GPS position can name a home (fifteen did until 2026-10-10) |
| `check-mobile-overflow.mjs` | `check:mobile-overflow` | A page wider than an iPhone in Safari's engine (WebKit at 390 and 320 px) — Chromium, and so the UI check, forgives what Safari does not. Needs a served site and `npx playwright install webkit` |
| `check-new-components.sh` | — | A new component family styled in a page's partial instead of reusing `_components.scss` (a nudge, never a failure) |
| `check-journeys.mjs` | `check:journeys` | A reader's route that no longer works: a print that does not open, a search that finds nothing, a Back that leaves the page. Walks the built site in Chromium; each journey is a file in `tests/journeys/` |
| `check-served-files.mjs` | `check:served` | A file at the repository's root that the build serves and no reader is meant to open (`CLAUDE.md` was live until 2026-10-02): every root entry is named in `exclude:` or meant for readers. Reads the built site |
| `check-internal-links.mjs` | `check:links` | A link inside the site that lands nowhere, on an old address in `_redirects`, or on a folder without its closing slash: every internal `href` in the built site resolves to a page in one step. Reads the built site |
| `check-plan.mjs` | `check:plan` | A plan that has stopped being true: a stage off the roadmap, a dead link, a feature naming a file that is gone, a change readers get with no changelog line |
| `essay-font.py --check` | `check:essay-font` | A Chinese character in an essay (`body_class: essay`) that the shipped subset of Noto Serif SC lacks: it would show in the device's sans among the Song. `npm run fonts:essay` cuts the subset again |
| `gate.sh` | `gate`, `gate:full` | Everything above in one pass with one verdict. Every check runs at once. `--full` adds the build, the UI check (layout, pieces, motion-off), journeys, the served-files check and iPhone overflow. CI runs the fast gate on every push (`.github/workflows/gate.yml`) |

Flags worth knowing: `npm run check:important -- --list`, `npm run check:journeys -- --base <url>`, `python3 scripts/check-single-use-variables.py --all`, `python3 scripts/check-house-style.py --all` (the whole tree; bare, the changes).

## The gate

```bash
npm run gate         # every static check above, at once, one verdict, a few seconds
npm run gate:full    # + build, UI check (with motion-off), journeys, iPhone overflow, at once
```

`scripts/gate.sh` is what a change passes before the owner sees it; the
`site-reviewer` agent runs it first. `--full` builds `_site/`, so stop the dev
server before it. On a machine where Ruby comes from a login profile, run it as
`bash -lc 'npm run gate:full'`. → `_plan/decisions/0001-who-decides-what.md`.

```bash
node scripts/plan.mjs finding "<where>" "<what>"    # the plan's routine edits: finding, take, idea, ask, answer, log, published
npm run hub:page                                   # the owner's command centre, from _plan/ → design/hub/hub.html
node scripts/choice-page.mjs design/choices/<id>/choice.json   # a choice, shot and assembled
```

Most of these also run automatically via hooks — see the Guards section in
CLAUDE.md.

## The UI check

```bash
npm run visual:build        # _site/ with the specimen page (_config_visual.yml layered on)
npm run visual:diff         # read every page again, exit 1 on any divergence (about 5 s)
npm run visual:capture      # rewrite the baseline: --only <page or piece ids> for what was meant to change
npm run visual:shoot        # every page whole, with its photographs, to look at (the Sunday scout)
```

A unit test of the layout and the shared pieces, in text, blind to content
(`scripts/visual-baseline.mjs`). Every page of its list (one of each kind the
site has) is loaded once at 1440×900 and 390×844, several at once, under
`?motion=off`, with the page's clock fixed and run forward, `Math.random`
seeded, every photograph answered with a flat tone, and the faces only a Mac
has (Didot, Monaco, Songti) set aside, so a Mac and a Linux session read the
same. Nothing comes from R2. On that load it reads:

- **Layout.** The page's ground (`html`, `body`); each structural element's
  left edge, width, whether it shows, and its box as the style resolves it
  (flow, margins, paddings, gap, type, colour, corners, shadow), keyed by its
  last steps of classes. An element holding words, and the first `p`, `h2`,
  `h3`, `a`, `blockquote`, `li`, `code`, `figure`, `strong` and `em` of the
  prose or of a run of plain tags, are read by their style alone, never their
  extent. Heights are not read, an element only some content brings is not
  judged, and which picture a page shows, or a colour it dyes inline, is the
  content's: so new words, posts, voyages and photographs change nothing. A
  page that loses a fifth of its elements fails: Jekyll renders a broken
  contract as an empty shell.
- **Pieces.** The parts whose content belongs to the design: the specimen's
  pieces in every state (`_specimen/`), the colophon and the search panel on
  the specimen page, the masthead on About. Every element and `::before`/`::after`
  in them, its box from the piece's corner and its resolved style across a
  fixed list of about sixty properties (type, colour, borders, shadows,
  gradients, transforms, filters, stacking, clipping, sizing limits, flex and
  grid). Fixed on purpose: a browser that adds properties would otherwise move
  every reading with nothing on the site changed. A property worth guarding is
  one more word in `PIECE_STYLE` and one re-capture; the browser itself only
  changes when `package-lock.json` does.
- **Motion-off.** Every element whose computed style still carries a running
  animation or a live transition; the list must be empty. That is the
  guarantee the motion kill switches used to make with `!important`: the
  universal `html.motion-off *` floor is (0,1,1), and any motion rule written
  with more specificity owns a `html.motion-off` counterpart beside it in its
  component file.

Each reading is a file, `tests/visual/layout/<page>--<width>.json` (one per
reading, so two branches never meet in one: decision 0014), one element a
line, and a divergence names the element and what moved or changed.

What it does not judge, on purpose: a swapped image, an SVG's drawing, a
canvas or WebGL frame, a font file. What it cannot judge, by being blind to
content: any element's height, the extent of words, the second and later
elements of a kind (the first stands for all, as the stylesheet styles them
alike), and one element gone where the rest of the page stands (a contents
list, a pager): that is the journeys' to see. A new shared piece goes on the specimen
page, so it is read in every state. Re-capture only after a change meant to
be seen, only the ids it meant to change, and commit the rewritten files.
A change a reader sees still arrives with before-and-after shots of its pages
(`visual:shoot`).

## Rake shim

`bundle exec rake build` and `bundle exec rake serve` still work — they
delegate to the corresponding `npm run …` scripts (compatibility shim in
`Rakefile`). The old `generate_thumbnails` task is gone. New code / docs
should call `npm run` directly.

## Photographs are not in the repo

Photographs live in R2 and reach the page from `img.qsdqsb.com`. The build
only fetches their manifests (`npm run photos:fetch`) and merges them with the
committed captions; the Photobook's rows, cover, colophon and per-photo layer
are worked out at that step by `scripts/photos/lib/book.mjs`, and each voyage's
authored `cover:` is resolved into `_data/photo_manifests/_covers.json`. `npm run
covers` then cuts their 1200 × 630 link previews (`images/og/`, gitignored). The sitemap's
image entries come from the same manifests (the 1920 px JPEG, titled with the
place). The old `gallery/` tree is retired and no thumbnails are generated;
`gallery/`, `images/thumbnails/gallery/` and `_data/gallery_meta/` stay in
`.gitignore` so a stale copy never comes back. → `_docs/photos-pipeline.md`.

## Slash commands

`/build`, `/serve`, `/geocode`, `/responsive-audit`, `/style-check`,
`/content-check`, `/js-sync`, `/check-vars`, `/house-style`, `/commit`;
the plan's: `/hub`, `/stage`, `/idea`, `/choose`, `/finding`, `/hub-daily`.

## Ruby on Cloudflare

`.ruby-version` names **3.4.4**, the Ruby that Cloudflare Pages' v3 build image carries ready-made.
Naming any other version makes every deploy compile it from source (about three minutes). Ruby 3.4
no longer ships `csv`, `base64`, `bigdecimal`, `logger` and `ostruct` as default gems, so the
Gemfile names them. When Cloudflare moves its default, move `.ruby-version` with it.
