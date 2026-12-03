---
id: 2026-12-03-flaky-under-load-in-gate-full-every-check
date: 2026-12-03
status: waiting
---
tests/journeys/hero-cat.mjs · Flaky under load: in gate:full (every check in parallel) it failed once with 'after being hidden and shown the cat runs 54 animations at full rate, and its loop has stopped'; alone it passed 3 of 3. It waits on fixed sleeps (lines 18-23, 300/500/400 ms): wait on the loop's own clock instead. (reviewer)
