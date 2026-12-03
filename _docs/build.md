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

```bash
npm run check:responsive-policy   # raw @media / breakpoint usage outside _responsive-policy.scss
npm run check:seo                 # meta-description coverage per page
npm run check:house-style         # generic-AI register in prose + code
npm run check:js-sync             # main.min.js rebuilt from its sources?
npm run check:important           # !important count vs HEAD (ratchet, the stylesheet uses none); `--list`
npm run check:frontmatter         # collection contracts; gallery_name must be known to the photo pipeline
npm run check:gallery             # every gallery_name has a processed manifest; orphans under photos/
python3 scripts/check-single-use-variables.py --all
npm run check:journeys            # the reader routes walked in Chromium against _site/ (or --base <url>)
npm run check:served              # nothing at the repository's root is in _site/ that readers are not meant to open
npm run check:plan                # _plan/ still true: roadmap, links, features, changelog
```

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
