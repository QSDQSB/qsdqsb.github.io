---
id: 2026-12-07-no-journey-closes-the-lightbox-after-a
date: 2026-12-07
status: waiting
---
tests/journeys · No journey closes the lightbox after a reload, so the Back-to-the-voyage fault could return unseen. Add a journey lightbox-close-reload: open /voyage/london/, click the first print, wait for the hash, reload, wait for the lightbox, set window.__kept = 1, click .photobook-lightbox__back, then expect the lightbox closed, window.__kept still 1 (no reload) and an empty hash. (the scout) (session)
