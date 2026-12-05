---
id: 2026-12-05-the-arrival-journey-waits-fixed-times-1-5
date: 2026-12-05
status: waiting
---
tests/journeys/arrival.mjs · The arrival journey waits fixed times (1.5 s, 0.4 s, 0.9 s) and failed once in each batch of nine on 2026-12-05 while passing alone every time: a busy runner starves it. Wait on the state it reads, not the clock. (session)
