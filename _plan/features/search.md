---
feature: Search
where: The magnifier, every page
code: `_includes/search/search_form.html` `_sass/chrome/_search.scss` `assets/js/lunr/lunr-en.js` `assets/js/lunr/lunr-store.js` `assets/js/_main.js`
journey: `search` `search-corners` `search-phone`
notes: Its scripts and store load when the panel is first opened (`_includes/search/lunr-search-scripts.html`). Every word that carries meaning must be found (as written, its stem, a word's start, one letter off from five letters); with none holding them all, those holding some, said so; a title holding the query whole comes first. Chinese is not in the index: it is looked for as written in the store's text (title, tags, line, text, in that order of weight), a run of three or more falling back to its character pairs; the passage shown is the sentence holding most of the words asked, the rarer word breaking ties. A hex is a row to Reverie at that colour; a voyage's photographed places are indexed and a place found is a link under its voyage to that photograph (I004 shapes 1 and 2). A tag on a result, or offered as the reader types (tags only, no titles), narrows the results to the pages carrying it, shown as a pill in the field, Backspace taking it back; a row of kinds with counts narrows to one. The whole row opens its page; ↓/↑ walk field, tags offered and results; "/" opens it; focus leaving for the page closes it; Back from a result brings it again as left. In the site's grammar (Q24, search-panel): glass of 14 px on one dense fill, 10 px corners, a Barlow field ringed in brass, plain words ("Search", "No results."); each result's type its Phosphor mark and word in the type's colour (I009). Audit S03, S04, X09, X10.
order: 30
---

