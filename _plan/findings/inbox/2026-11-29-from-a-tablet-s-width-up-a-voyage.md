---
id: 2026-11-29-from-a-tablet-s-width-up-a-voyage
date: 2026-11-29
status: waiting
---
a voyage in parts, /voyage/prague/ · From a tablet's width up, a voyage in parts shows its facts' labels (When, Parts, Frames) but their values are cut off: `.page__hero-facts` borrows `.photobook-facts`, which hangs below its box from tablet up (_sass/_photobook.scss:184-189, and `left` reads a gutter only a book defines), and the page hero clips it (`overflow: hidden`, _sass/_page.scss:527). Seen at 1440 on /voyage/prague/, both motion settings; a phone is right. No journey looks at them (scout) (the scout) (session)
