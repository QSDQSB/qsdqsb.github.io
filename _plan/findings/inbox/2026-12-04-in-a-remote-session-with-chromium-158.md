---
id: 2026-12-04-in-a-remote-session-with-chromium-158
date: 2026-12-04
status: waiting
---
scripts/visual-baseline.mjs, tests/visual/layout/ · In a remote session with Chromium 158 (playwright-core 1.63) the UI check fails on master on 50 readings that no change made: html's font-family reads "Times New Roman" where the readings hold Times, and align-items/justify-content flex-start/flex-end read flow-start/flow-end; and an auto margin on a flex item resolves (.home__whatsnew reads margin 28px 140px 28px where the readings hold the default). The readings were captured in another engine. Normalise the two in the reading (both spellings mean the same box), or pin the engine the readings are taken in, or the check is red in every new session. (session)
