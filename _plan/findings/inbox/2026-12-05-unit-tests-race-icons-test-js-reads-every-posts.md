---
id: 2026-12-05-unit-tests-race-icons-test-js-reads-every-posts
date: 2026-12-05
status: waiting
---
tests/icons.test.js, tests/check-frontmatter.test.js · Unit tests race: icons.test.js reads every _posts file while check-frontmatter.test.js writes and deletes _posts/fixture-undated.md, so the gate fails at random with ENOENT (seen 2026-12-05 in gate:full; passes alone). The masthead-overflow journey also fails under gate:full now and then (twice on 2026-12-05) and passes alone, three runs of three. (session)
