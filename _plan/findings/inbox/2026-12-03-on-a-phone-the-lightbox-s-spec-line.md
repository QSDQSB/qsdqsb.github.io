---
id: 2026-12-03-on-a-phone-the-lightbox-s-spec-line
date: 2026-12-03
status: waiting
---
_sass/pages/photobook/_phones.scss, .photobook-lightbox__specs-line · On a phone the lightbox's spec line set row-gap: 0.3rem and then gap: 0.8rem in the same rule, so the shorthand undid it and wrapped lines sat 0.8rem apart. Stylelint (M12) found it; the dead row-gap was deleted with no change a reader sees. If the tighter 0.3rem between wrapped lines was meant, putting it back after gap is a visible change, the owner's to see. (session)
