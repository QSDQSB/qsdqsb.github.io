---
id: 2026-11-29-from-a-tablet-s-width-up-a-voyage
date: 2026-11-29
status: taken
home: fixed in claude/nifty-bell-krh012: the facts stay in the hero's flow at its right (journey parts-facts)
---
a voyage in parts, /voyage/prague/ · From a tablet's width up, a voyage in parts shows its facts' labels (When, Parts, Frames) but their values are cut off: `.page__hero-facts` borrows `.photobook-facts`, which hangs below its box from tablet up (_sass/pages/photobook/_cover.scss, and `left` reads a gutter only a book defines), and the page hero clips it (`overflow: hidden`, _sass/content/page/). Seen at 1440 on /voyage/prague/, both motion settings; a phone is right. No journey looks at them. They come from stage 4's "Q25, parts-intro" (still unticked), which puts them at the right of the opening picture: the fix places them there, not only unclipped (the scout) (session)
