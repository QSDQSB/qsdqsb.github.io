# Content Contracts

Defines frontmatter and behavior contracts for touched files.

## Enforcement Mode

- Strict on touched files.
- Legacy untouched files are not globally retrofitted by default.

## Collection Contracts

### `_posts`
Required keys:
- `title`
- `date`

Strongly expected keys:
- `tags`
- `header`

Defaults are provided by `_config.yml` (`layout: single`, `toc`, `related`, etc.).

No `permalink` and no `redirect_from`: a post's address is its filename after the date (`/posts/:slug/`), and an old address is a line of `_redirects`.

### `_pages`
Required keys:
- `title`

Conditional keys:
- `layout` for non-default pages
- `permalink` for routable pages

`map_dataset` has no effect in `_pages` or `_voyage` — `_layouts/gallery.html` no longer reads it, and there's no other layout wired to `_includes/map.html`'s `page.map_dataset` fallback. The one live user, `_portfolio/voyage.html`, is a one-off page under its own `_portfolio` collection, not `_pages` or `_voyage`.

### `_voyage`
Required keys:
- `title`
- `date`
- `header`

At least one of:
- `gallery_name` (gallery-backed voyage)
- `subgalleries: true` (subvoyage enumerator mode, also auto-derives an atlas)

### `_subvoyage`
Required keys:
- `title`
- `date`
- `header`

Typically required for gallery routing:
- `gallery_name`

## Map/Gallery-Specific Contracts

- If `map_dataset` exists, the page must be render-compatible with map include usage.
- If `gallery_name` exists, it must be known to the photo pipeline (`_data/photos/<name>.yml` or a fetched `_data/photo_manifests/` entry), with processed photos.
- If `subgalleries: true`, parent/sub-collection relation must resolve cleanly.

## Related Checks

- `CT-001` required frontmatter keys
- `CT-002` conditional key compatibility
- `CT-003` map/galleries contract consistency
