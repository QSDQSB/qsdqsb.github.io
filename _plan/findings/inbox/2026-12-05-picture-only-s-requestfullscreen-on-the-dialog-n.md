---
id: 2026-12-05-picture-only-s-requestfullscreen-on-the-dialog-n
date: 2026-12-05
status: waiting
---
assets/js/photobook/lightbox.js bare() · Picture only's requestFullscreen on the <dialog> never succeeds: Chrome ('Dialog elements are invalid') and WebKit ('Cannot request fullscreen on a <dialog> element') both refuse it, so the fullscreen branch and the fullscreenchange handler are dead code. Also: is-idle is re-added by the wake timer after the lightbox closes. (session)
