---
id: 2026-12-05-the-cat-cheer-journey-failed-in-the-mac-s
date: 2026-12-05
status: waiting
---
tests/journeys/cat-cheer.mjs · The cat-cheer journey failed in the Mac's gate:full on 2026-12-05 ("no cat raised its cup after subscribing") and passed alone there, and three times alone and in the whole batch of 57 here: it waits 10 s for the cheer's animation after a 1.2 s fixed pause, so a busy run starves it. Like arrival, wait on the state it reads, not the clock. (session)
