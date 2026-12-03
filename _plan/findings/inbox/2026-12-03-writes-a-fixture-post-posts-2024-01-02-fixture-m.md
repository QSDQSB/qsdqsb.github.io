---
id: 2026-12-03-writes-a-fixture-post-posts-2024-01-02-fixture-m
date: 2026-12-03
status: waiting
---
tests/check-frontmatter.test.js · Writes a fixture post (_posts/2024-01-02-fixture.md) into the real folder while the icon test lists _posts and reads each file; run side by side, the icon test can open the fixture after it is deleted (ENOENT) and the gate fails once. Write fixtures to a temp copy, or run the two in sequence. (session)
