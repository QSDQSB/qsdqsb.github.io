/**
 * A tag page's line of tags (_includes/tag-page.html): fitted to one line, the open tag marked and
 * kept in it. "All" stands first and always; then as many tags as fit, fullest first; when they do not
 * all fit, "+N" takes the last place and unfolds the rest right under the line (the same pieces),
 * folding again when a tag is chosen, on Escape, or on a press elsewhere. The open tag is always in the
 * line: if it would be folded, it takes the place of the last that fits. The address opens a tag's
 * list by itself (:target, _sass/pages/_tags.scss), so choosing, Back and Forward are the browser's own; with
 * no tag in the address, "All" is open. The corner's tarot card gives way while the tags are under it.
 */
const nav = document.querySelector('.tag-page__tags');
const line = nav?.querySelector('ol');
const fold = nav?.querySelector('.tag-page__fold');
const more = nav?.querySelector('.tag-page__more');
const toggle = more?.querySelector('button');

const asked = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return location.hash.slice(1); } };

if (nav && line && fold && more && toggle) {
  const items = [...line.children].filter((li) => li !== more); // "All", then the fullest first
  const rows = items.map((li) => li.querySelector('a'));
  const openRow = () => rows.find((row) => row.getAttribute('href') === `#${asked()}`) || rows[0];

  const unfold = (on) => {
    fold.hidden = !on;
    toggle.setAttribute('aria-expanded', String(on));
  };

  // Every tag back in the line in its order, measured, then those that do not fit moved under it.
  const fit = () => {
    const open = openRow();
    nav.classList.add('is-measuring'); // every tag at its whole width, the open one too
    items.forEach((li) => line.insertBefore(li, more));
    more.hidden = false;
    toggle.textContent = `+${items.length - 1}`; // as wide as it can be
    const gap = parseFloat(getComputedStyle(line).columnGap) || 0;
    const room = line.clientWidth;
    const width = items.map((li) => li.getBoundingClientRect().width);
    const all = width.reduce((sum, w) => sum + w, 0) + gap * (width.length - 1);
    let shown = items.map((_, i) => i);
    if (all > room) {
      const budget = room - more.getBoundingClientRect().width - gap;
      const openAt = rows.indexOf(open);
      shown = [0];
      let used = width[0];
      if (openAt > 0) { shown.push(openAt); used += gap + width[openAt]; }
      for (let i = 1; i < items.length; i += 1) {
        if (i === openAt) continue;
        if (used + gap + width[i] > budget) break;
        shown.push(i);
        used += gap + width[i];
      }
    }
    nav.classList.remove('is-measuring');
    const folded = items.filter((_, i) => !shown.includes(i));
    folded.forEach((li) => fold.append(li));
    more.hidden = folded.length === 0;
    toggle.textContent = `+${folded.length}`;
    toggle.setAttribute('aria-label', `${folded.length} more tags`);
    if (!folded.length) unfold(false);
  };

  const mark = () => {
    const open = openRow();
    rows.forEach((row) => (row === open ? row.setAttribute('aria-current', 'true') : row.removeAttribute('aria-current')));
  };

  let chosen = null; // a tag chosen from under the line, to keep the keyboard's place once it moves up
  toggle.addEventListener('click', () => unfold(fold.hidden));
  fold.addEventListener('click', (event) => {
    const row = event.target.closest('a');
    if (!row) return;
    chosen = row;
    unfold(false); // before the browser scrolls to the list, so the list is where it will stay
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || fold.hidden) return;
    const inside = nav.contains(document.activeElement);
    unfold(false);
    if (inside) toggle.focus();
  });
  document.addEventListener('pointerdown', (event) => {
    if (!fold.hidden && !nav.contains(event.target)) unfold(false);
  });
  window.addEventListener('hashchange', () => {
    unfold(false);
    mark();
    fit();
    if (chosen) { chosen.focus({ preventScroll: true }); chosen = null; }
  });

  nav.classList.add('is-fitted');
  mark();
  fit();
  let width = line.clientWidth;
  new ResizeObserver(() => { if (line.clientWidth !== width) { width = line.clientWidth; fit(); } }).observe(line);
  document.fonts.ready.then(fit); // Barlow arriving changes every tag's width
}

// The corner's tarot card waits unseen, above everything, over the page's foot: while the tags pass
// beneath it, it takes no click, so a click on a tag is the tag's.
const card = document.querySelector('.floating_tarot_card_container:not(.floating_tarot_card_container--right)');
if (card && nav) {
  let queued = false;
  const giveWay = () => {
    queued = false;
    const c = card.getBoundingClientRect(), t = nav.getBoundingClientRect();
    card.classList.toggle('is-giving-way', t.bottom > c.top && t.top < c.bottom && t.right > c.left && t.left < c.right);
  };
  window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(giveWay); } }, { passive: true });
  window.addEventListener('resize', giveWay);
  giveWay();
}
