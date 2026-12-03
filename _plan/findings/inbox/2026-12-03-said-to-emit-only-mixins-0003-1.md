---
id: 2026-12-03-said-to-emit-only-mixins-0003-1
date: 2026-12-03
status: taken
home: moot: one stylesheet (I011 dropped, the owner 2026-12-03); a single entry emits the design layer's rules once
---
_sass/_components.scss · Said to emit only mixins (0003 §1), it writes .chevrons, the qsd-cat rules and three @keyframes: any second stylesheet entry that loads the design layer re-emits them after the first, where .chevrons out-ranks .site-colophon__up (I011's challenge, objection 1). Move those rule blocks to base/ so the design layer emits only the tokens; stage 15. (reviewer)
