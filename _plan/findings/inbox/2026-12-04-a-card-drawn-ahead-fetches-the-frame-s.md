---
id: 2026-12-04-a-card-drawn-ahead-fetches-the-frame-s
date: 2026-12-04
status: waiting
---
assets/js/photobook/card.js, lightbox.js (Share) · A card drawn ahead fetches the frame's 1280 rendition a second time with CORS (the photo host varies on Origin, so the lightbox's no-CORS copy is never reused): about 93 KB for each frame looked at for a second where a share sheet exists. Draw from the lightbox's own copy, or fetch the lightbox's prints with CORS so one copy serves both (cors.json allows the site and its previews, not the journeys' port). (reviewer)
