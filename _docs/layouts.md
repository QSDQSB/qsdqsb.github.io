# Layouts & Gallery System

Reference for the 12 layouts in `_layouts/`. Linked from CLAUDE.md; read this
when touching a layout, the Photobook, or the hero.

The two with real behaviour are `gallery.html` and the page hero overlay.
Everything else is a thin wrapper.

## `gallery.html` — a router

Mutually exclusive. The branch is decided by frontmatter:

| Condition | Mode | What renders |
|---|---|---|
| `page.subgalleries == true` | **Index of parts** | Hero, sub-voyage cards via `_includes/archive-single.html`, the atlas. |
| Otherwise (default) | **Photobook** | `_includes/photobook.html`, built from the gallery's manifest. |

Index-of-parts children are discovered by path-substring match on the parent
voyage basename — the `frontmatter-contract-enforcer` skill owns the alignment
rules.

Map block (`_includes/map.html`) is included after the part cards for any
voyage with `subgalleries: true` — the layout passes
`dataset="voyage-<basename>"` and the renderer loads the auto-derived
`assets/maps/voyage-<basename>.geojson` (one feature per child, atlas renderer
+ tag legend + editorial popups), through the same Leaflet + `map.js` engine as
the global atlas.

### The Photobook

`_includes/photobook.html` assembles `_includes/photobook/`: `cover`,
`filmbar`, `book`, `frame`, `sun`, `colophon`, `lightbox`, `end` (the voyage's
other parts — up to 3 siblings sampled from `gallery_name`'s first segment —
then random voyages, tags, sign-off). Styles: `_sass/pages/photobook/`. Script:
`assets/js/photobook/` ES modules (`index.js`, `book.js`, `dial.js`, `glow.js`,
`lightbox.js`, `rows.mjs`), loaded only on these pages; every frame is plain
HTML without it.

Data contract — no files on disk, only the manifest:

- Liquid reads `site.data.photo_manifests[<gallery_name, / → _>]`, the merged
  manifest `npm run photos:fetch` writes before every build.
- The book's layer is worked out there by `scripts/photos/lib/book.mjs`: rows
  (spread / pair / three; a portrait never takes a spread), cover frame (the
  authored cover's photo, else the first featured landscape, else the first
  landscape), colophon (films, lenses, hours),
  and per photo the place (`_data/photo_locations/<gallery>.yml`, else the
  caption), the light (sun phrase + glyph), glow colours, placeholder, film,
  and the lightbox record.
- The row rule lives once, in `assets/js/photobook/rows.mjs`, so the film
  filter re-lays the page by the same rule the build used.
- Images: `https://img.qsdqsb.com/t/<hash>/<width>.<webp|avif|jpg>`, with
  srcset.
- No manifest, or no processed photos → the page renders an empty Photobook
  ("still on their way"). `check:frontmatter` and `check:gallery` catch it.
  The lists that lead to a book (`/voyage/`, an index of parts, the book's closing
  cards, Home's Recent Updates) leave such a voyage out, through
  `_includes/photobook-ready.html`; its URL still works. A voyage of parts is listed
  while any part has photos. A build that holds no processed photos at all (a
  failed `photos:fetch`) filters nothing, so the lists never empty on a bad fetch.

**Voyage covers.** A voyage's cover is one of its photographs and a focal
point (`cover:` in its YAML; `_docs/photos-pipeline.md` → *The voyage cover*).
`_includes/voyage-cover.html` resolves it for a page (`vc`), and every place a
voyage cover is drawn reads it there: `photobook/cover.html` (a `<picture>`,
AVIF to 1920 then the 2880 WebP; `--pos-wide` → `--pos-portrait` as the box
narrows, `_sass/pages/photobook/`), `page__hero.html` (`.page__hero-media--cover`,
2880 / 1920 WebP, `_sass/content/page/`), `archive-single.html` (the 1280 tier and
`--bg-pos`), `home/whats-new.html` and `seo.html` (the 1200 × 630 link
preview, `og:image` and `twitter:image`). `head.html` preconnects to the photo
host on such a page and preloads a hero's background. The cover also turns the
overlay hero on (`page__hero.html`), as `header.overlay_image` does for posts
and pages; only Venice, with no processed gallery, still uses that key.

**Card covers.** `archive-single.html defer_cover=true` parks a card's cover in
`--bg-later`; `assets/js/card-covers.js` sets `--bg-img` as the card comes within
800 px of the screen. `/voyage/`, the index of parts and the closing cards use it.
Automated renderers (`QSD_MOTION_OFF`: crawlers, the visual baselines) get every
cover at once, and without JS `.no-js .card` reads `--bg-later` directly.

**The controls** (`filmbar.html`, `dial.js`, the bar section of `book.js`): a
film dial and a Book/Sheet switch of the same height, mounted on the seam of
cover and book (their centre on the cover's lower edge).

- The dial: a glass disc, a red index above; at rest a dot per film (white for
  ALL), in hand (hover on a real pointer, keyboard focus, a finger turning it,
  a first tap, the first-visit hint) the films' letters (`filmCode()` in
  `book.mjs`) and the setting named underneath. Click, drag with detents, or
  arrow keys. On touch the first tap only opens it. No dial for one film.
- Over the book both step away; scrolling up about 24 px calls them back
  drawn in to 58 px (`is-stuck` / `is-summoned`). While a film is chosen the
  corner keeps the dial's index over that film's colour (`.photobook-bar__mark`).
- A film change re-lays the book where the reader is: the frame they were at
  keeps its place on screen, or the nearest kept frame after it takes that
  place (`placeOf` / `holdPlace` in `book.js`); with the cover in view nothing
  scrolls. Staying frames move, others dissolve (view transition; crossfade
  without the API; nothing with motion off); the filtered book is headed by
  the film's edge print (`.photobook-book__film`). Book ⇄ Sheet jumps to the top.
- The first-visit hint turns the dial ~10° and back once per voyage
  (`localStorage` `qsd.dial.hinted:<path>`).
- The switch has a third stop, the full-screen corners: **Screening**, the book
  full screen as a slideshow from the first frame of the current filter
  (`lightbox.js` `screen()`); a tap, click or Esc ends it where it started.
  Book or Sheet is remembered (`localStorage` `photobook-view`).
- **The way back** is the masthead's ‹ before the logo (`_includes/photobook.html`
  passes `back_url` / `back_label` to `masthead.html`, cached per destination):
  a part's to its voyage, a voyage's to all voyages. Nothing sits on the cover.

**Lightbox keyboard:** arrows = navigate, Space / S = slideshow, I = specs,
F = bare print, Z (or double-click) = loupe, pinch (trackpad or two fingers) = zoom 1–4×, two-finger sideways swipe = next/previous, swipe down on a phone = close; closing morphs the print back into the book, and a print the pointer rests on is prefetched, Esc = back out
(loupe, then bare, then close).

## Page hero overlay (`_includes/page__hero.html`)

Active when `has-overlay-hero` is on the body (set from
`page.header.overlay_color` / `overlay_image`). Renders `.page__hero--overlay`
with the core copy/media shell: title/excerpt hierarchy, optional CTA, optional
caption.

### Depth parallax (Lontananza)

When `images/depth/<mirror>.depth.jpg` exists for the hero's `overlay_image`
(produced by `npm run generate:depth`, committed), the include emits
`data-depth-*` attributes and `assets/js/hero-depth-parallax.js` upgrades the
hero to a WebGL canvas that leans the photograph around its neural depth map
(pointer-driven, idle "breath" drift when the pointer rests). A voyage cover's
map belongs to its photo, `images/depth/photos/<gallery>/<slug>.depth.jpg`, the
whole frame; `data-depth-centre` keeps the cover's focus central in the canvas,
as the static background's position does.

The static `background-image` remains underneath as loading state and universal
fallback — no WebGL, `prefers-reduced-motion`, `?motion=off`, or any load
failure leaves today's static hero. The canvas replicates `overlay_filter`
in-shader so text contrast is unchanged, and slots between the media's
`::before` seam-blur and `::after` scrim (explicit z-indices preserve the
dissolve sandwich).

Optional per-page `header` keys, all on the 0–100 prototyping scale:

```yaml
header:
  overlay_image: cover/venice-3v1.jpg
  depth_parallax: false   # opt out entirely (default: on when a depth map exists)
  depth_amp: 60           # lean amplitude, default 60
  depth_focus: 75         # depth value that stays pinned, default 75 (near field)
  overlay_position: "15% 70%"  # where the photograph is held when the hero or a card crops it
                               # (a CSS background-position; default centre). For a subject that
                               # sits off centre, or that the title would otherwise cover on a phone
```

The home hero (`_layouts/home.html`) runs a second variant of the same module:
a `.home__hero-depth` wrapper re-applies the glass frost recipe (blur, radial
mask, slow zoom) over the canvas and uses `data-depth-motion="spring"` —
underdamped spring motion (overshoot + settle) instead of the smooth damped
lean, amp 90, dpr capped at 1 (retina is wasted under 7px blur). Its photo is
hardcoded in the layout, so the generator lists it in `EXTRA_SOURCES`.

> A Swiper-carousel variant of this hero, gated behind a `page.swipers`
> frontmatter key, lived alongside this for a while but was never set by any
> content — it and its supporting JS/CSS/vendor bundle were removed as dead
> code. If a multi-slide hero is needed again, build it fresh against the
> current single-slide markup rather than reviving the old branch.

### Opening scene

Excerpt reveal / opening scene is runtime-driven by
`assets/js/overlay-opening-scene.js`, which:

- Toggles `overlay-opening-*` body classes.
- Emits the `qsd:overlay-opening` event with `start`, `finish`, `cancel` phases.
- `assets/js/masthead-intent.js` listens to that event and adjusts nav
  visibility/lock.

Reduced-motion users (`prefers-reduced-motion`) bypass the animated opening
flow. `?motion=off` also kills it — see the motion-switch notes for the
screenshot workflow.

## Other layouts

- `default.html` — base wrapper (masthead, search, scripts).
- `single.html` — post/page view with sidebar + TOC.
  A page of words (`body.layout--single`: a post, and About, Terms, the CV and the 404 on `single.html`) has one article style and one width: the article (`.page__article`, its text and what follows it) is at most 54rem, and nothing inside it has a width of its own. A page that is not words is on another layout (Subscribe on `archive.html`, as the list pages).
  From 1536 px it is one spread on the window's centre line: profile, text and contents list side
  by side, either side of the article the same width, the title (the article's `.page__head`, standing on the band above) on the text's left edge at every width;
  from 1920 px the post's root size steps up with the window (19, 21, 23 px), so the whole spread
  grows and the line still holds its measure (`_sass/content/page/_reading.scss`, "POST READING MODE"; the owner's
  pick, Q12, 2026-10-02). Other pages keep the 17 px root on those windows.
  `body_class: essay` sets a post to the owner's standing calls for a reading page ahead of
  their site-wide build: brass links on a hairline, white chapter titles, air at chapter breaks,
  one rhythm for pictures (`_sass/content/page/_reading.scss`, "ESSAY"). `blockquote.gloss` and the colour
  figures are in `_docs/components.md`.
  A post's own title line (a `#` heading above its chapters) is set a step above them, ragged left;
  `title_align: center` centres it (over Latin prose, on the prose's measure). The nocturne posts
  use it.
  Wherever the Latin is Playfair (every post, by default), Chinese is a Song face behind it
  (`$global-font-family`): the device's Songti on a Mac, else a subset of Noto Serif SC the site
  carries (`assets/fonts/NotoSerifSC/`, about 410 KB for the characters the site's text uses; OFL).
  After writing or changing Chinese text run `npm run fonts:essay` (needs
  fonttools and the font's source, see `scripts/essay-font.py`); the gate fails if a character
  is missing from the subset.
- `bestiary.html` — the Bestiary's door (`/bestiary/`, `_pages/bestiary.md`), one screen on a wide window,
  on the fables' paper (`room:` in the front matter: the ground and inks, written into the page by
  `_includes/fable-room.html`, which also carries the plate filter). Three layers: the paper, the map and the
  words. The map is one fixed layer behind the page (`_includes/map-window.html`,
  `assets/js/bestiary/map-window.js`, from the atlas files in `assets/bestiary/atlas/` and the places in
  `_data/bestiary_atlas.yml`): the whole region, framed on its `map_window.core`, at a quarter's strength, its
  relief and its names drawn in, every fable's place ringed in oxblood with its number. The hero is the
  house's (`page__hero.html`), its painting printed as a plate: a monochrome of the page's warm ink, multiplied
  onto the map, its ink thinning to nothing toward the hero's foot, the name and line where every hero sets
  them. Beneath, the index of plates (`door.js`): a row for every fable in `_bestiary/`, by `number`, its
  cover on a paper mount; pointing at a row shows its cover in the hero (the site's crossfade) and grows its
  ring. The index closes with the map, The Dolomites, a compass rose on its mount (`_includes/compass-rose.svg`);
  pointing at it grows every ring. On a phone the page scrolls: hero, map, index.
- `bestiary-map.html` — The Dolomites, the Bestiary's map (`/bestiary/map/`, `_pages/bestiary-map.md`): the window as a
  printed plate on the fables' paper, nothing to scroll. Its title in the head margin; the map inside a
  double neat line with a degree border that follows the view; the imprint, scale and key at its foot; the
  rose on the sheet. Drag, pinch, scroll or the keys to move and zoom (`assets/js/bestiary/atlas.js`); a
  fable's place, ringed and numbered as on the door, leads to it. The same atlas files as the door, loaded
  through `assets/js/bestiary/geo.js`.
- `fable.html` — a fable (`_bestiary/*.md`, the collection's default): on its own paper and inks
  (`room:`, written by `python3 scripts/bestiary-room.py` from the cover in the git-ignored
  `photos/bestiary/`, every ink checked against the ground; `--check` re-checks), its cover in the house hero
  (`page__hero.html bare=true`, `header.overlay_image` and `overlay_position`) printed as the door's plate, and
  the map behind the whole page: the ground round its place (`map_window: { at, span_km }`), edge to edge at
  the same strength everywhere, its paths in oxblood, faded out across the reading column. Arriving from
  another Bestiary page, the map travels from that page's window to this one's. On the paper the title, its
  Chinese title, the two texts behind the switch (Playfair, and 宋体 for the Chinese) and the way on. Every
  fable and the map page carry the masthead's way back to the door (`masthead_back_url`, set for the
  collection in `_config.yml`). The text is brought in from QSDQSB/dolomite-errata-bestiary by
  `node scripts/bestiary-import.mjs` (never the design notes). A new story: `--new "NN. Title"`, finish the
  front matter, run it again, then `bestiary-room.py` and `npm run fonts:essay`. Styles:
  `_sass/pages/bestiary/`.
- `splash.html` — hero/landing.
- `archive.html`, `archive-taxonomy.html` — tag/category archives.
- `search.html`, `compress.html` — specialised.

## When editing layouts

1. Layout/include changes that affect visible structure trigger the
   `responsive-layout-auditor` skill — validate desktop *and* mobile-small.
2. Style changes embedded in layouts must still respect the SCSS authoring
   rules (`css-token-steward` skill).
3. Cross-check `_data/navigation.yml` and `_data/tag_colours.yml` if the layout
   consumes them — drift between layout assumptions and data shape silently
   breaks rendering.
