---
id: 2026-12-07-masthead-overflow-fails-inside-gate-full-no-over
date: 2026-12-07
status: waiting
---
Journeys flake under gate:full's parallel load and pass alone with --only (seen 2026-12-07: masthead-overflow, "no overflow button on About" at 400 px; cat-cheer, "no cat raised its cup after subscribing"). Likely a read taken before fonts or a fold settle under load.
