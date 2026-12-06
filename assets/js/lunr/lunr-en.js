---
layout: none
---

var SEARCH_DEBOUNCE_MS = 40; // a query takes well under a millisecond: the wait is only for a word being typed
var SEARCH_MIN_LATIN_LENGTH = 2;
var SEARCH_MIN_HAN_LENGTH = 1;
var SEARCH_MAX_RENDERED_RESULTS = 30;
var SEARCH_HAN_PATTERN = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;
var SEARCH_HAN_RUN_PATTERN = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+/g;

// Building the index is one pass over the whole-site store (87 entries, about 60 ms
// on a laptop on 2026-10-02, several times that on a phone, and it grows with the
// site). In one go, on the first query, it held the page while the reader was
// typing. This script arrives when the search panel is first opened
// (assets/js/_main.js), and the index is built from then, a few entries at a time
// with the page given its turn between; a query typed meanwhile is answered when
// it is ready (searchWhenReady). Never at page load: the Home hero's morph runs on
// the main thread, and the build lands behind the search panel, out of its view.
var idx = null;
var searchWhenReady = null;
(function buildSearchIndex() {
  var SLICE_MS = 8;
  // As lunr() sets a builder up, less the trimmer (it cuts a word at its first letter outside A–Z:
  // "café"). Chinese is not in the index: it has no spaces to cut words at, and is looked for as
  // written, in the store's own text (searchHanHits).
  var builder = new lunr.Builder();
  builder.pipeline.add(lunr.stopWordFilter, lunr.stemmer);
  builder.searchPipeline.add(lunr.stemmer);
  builder.field('title', { boost: 16 })
  builder.field('search_keywords', { boost: 14 })
  builder.field('tags', { boost: 11 })
  builder.field('excerpt', { boost: 8 })
  builder.field('categories', { boost: 6 })
  builder.field('content_excerpt', { boost: 4 })
  builder.field('places', { boost: 12 })
  builder.ref('id')

  var at = 0;
  var slice = function () {
    var began = Date.now();
    for (; at < store.length && Date.now() - began < SLICE_MS; at++) {
      var rawTags = store[at].tags;
      var indexTags = Array.isArray(rawTags)
        ? rawTags.map(function(t) { return String(t || '').replace(/^[^\p{L}]+/u, ''); }).join(' ')
        : String(rawTags || '').replace(/^[^\p{L}]+/u, '');
      builder.add({
        title: searchWithoutHan(store[at].title),
        excerpt: searchWithoutHan(store[at].excerpt),
        content_excerpt: searchWithoutHan(store[at].content_excerpt),
        categories: store[at].categories,
        tags: searchWithoutHan(indexTags),
        search_keywords: searchWithoutHan(store[at].search_keywords),
        places: (store[at].places || []).map(function(place) { return place[0] + ' ' + place[1]; }).join(' '),
        id: at
      })
    }
    if (at < store.length) { window.setTimeout(slice, 0); return; }
    idx = builder.build();
    if (searchWhenReady) { var run = searchWhenReady; searchWhenReady = null; run(); }
  };
  slice();
}());

function searchHasHanText(value) {
  return SEARCH_HAN_PATTERN.test(String(value || ""));
}

function searchExtractHanRuns(value) {
  return String(value || "").match(SEARCH_HAN_RUN_PATTERN) || [];
}

function searchWithoutHan(value) {
  return String(value || "").replace(SEARCH_HAN_RUN_PATTERN, " ");
}

// Where Chinese is looked for in a page, best first: its title, its tags, its line (and keywords),
// its text. A run found in the title, tags or line counts once there; in the text, each time it
// occurs, up to ten.
var SEARCH_HAN_WEIGHTS = [60, 40, 25, 3];
function searchHanFields(entry) {
  if (!entry.han_fields) {
    entry.han_fields = [
      String(entry.title || ""),
      searchTagsOf(entry).join(" "),
      String(entry.excerpt || "") + " " + String(entry.search_keywords || ""),
      String(entry.content_excerpt || "")
    ];
  }
  return entry.han_fields;
}

function searchHanScore(entry, run) {
  var fields = searchHanFields(entry);
  var score = 0;
  for (var field = 0; field < 3; field++) {
    if (fields[field].indexOf(run) >= 0) score += SEARCH_HAN_WEIGHTS[field];
  }
  var times = 0;
  for (var at = fields[3].indexOf(run); at >= 0 && times < 10; at = fields[3].indexOf(run, at + run.length)) times++;
  return score + times * SEARCH_HAN_WEIGHTS[3];
}

// The pages holding a run of Chinese as written. Where none does, a run of three characters or more
// (a phrase, as a reader would put it: 巴伐利亚国王) is found in the pages holding at least two thirds
// of its pairs of characters, ranked low, by how many.
function searchHanHits(run) {
  var hits = [];
  store.forEach(function(entry, ref) {
    var score = searchHanScore(entry, run);
    if (score) hits.push({ ref: String(ref), score: score });
  });
  if (hits.length || run.length < 3) return hits;
  var pairs = [];
  for (var index = 0; index < run.length - 1; index++) {
    if (pairs.indexOf(run.slice(index, index + 2)) < 0) pairs.push(run.slice(index, index + 2));
  }
  var needed = Math.ceil(pairs.length * 2 / 3);
  store.forEach(function(entry, ref) {
    var all = searchHanFields(entry).join(" ");
    var held = pairs.filter(function(pair) { return all.indexOf(pair) >= 0; }).length;
    if (held >= needed) hits.push({ ref: String(ref), score: held });
  });
  return hits;
}

// A word as the index holds it: no emoji or mark at either edge. A tag picked from the suggestions
// comes with its emoji ("🐮Ox"), which the index strips from tags (lunr-store), so as typed it found
// nothing (R017).
function searchBareWord(word) {
  return String(word || "").trim().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

function searchEscapeRegExp(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function searchCollectHighlightTerms(query) {
  var seen = {};
  var terms = [];
  var latinTerms = searchWithoutHan(query)
    .toLowerCase()
    .split(lunr.tokenizer.separator)
    .map(searchBareWord)
    .filter(Boolean);

  latinTerms.forEach(function(term) {
    if (term.length < SEARCH_MIN_LATIN_LENGTH || searchHasHanText(term) || seen[term]) return;
    seen[term] = true;
    terms.push(term);
  });

  searchExtractHanRuns(query).forEach(function(run) {
    if (run && !seen[run]) {
      seen[run] = true;
      terms.push(run);
    }
  });

  return terms.sort(function(left, right) {
    return right.length - left.length;
  });
}

// The passage a result was found by, as written (searchHighlightText escapes it): the sentence in
// its text around the first word asked for, cut to about `limit` characters, each cut marked. A
// result found only by its title, its line or its tags has no such passage, and shows none: the
// opening of a page says nothing of why it was found.
function searchContextSnippet(text, terms, limit) {
  var value = String(text || "").replace(/\s+/g, " ").trim();
  if (!value || !terms.length) return "";
  var at = -1;
  var length = 0;
  // Chosen by a word that carries meaning: "of" in "naming of light" chose any sentence with "of".
  var meant = terms.filter(function(term) {
    return searchHasHanText(term) || !!lunr.stopWordFilter(new lunr.Token(term.toLowerCase()));
  });
  // Of the sentences holding one, the one that holds the most of them; between equals, the one found
  // by the rarer word, then the earliest: for "QSD 战争", the sentence about the war, not the first of
  // many that name QSD.
  var chosen = meant.length ? meant : terms;
  var lower = value.toLowerCase();
  var best = -1;
  var bestRarity = Infinity;
  chosen.forEach(function(term) {
    var rarity = lower.split(term.toLowerCase()).length - 1;
    var pattern = searchHasHanText(term)
      ? new RegExp(searchEscapeRegExp(term), "g")
      : new RegExp("(^|[^\\p{L}\\p{N}])" + searchEscapeRegExp(term), "giu");
    var match;
    for (var seen = 0; seen < 20 && (match = pattern.exec(value)); seen++) {
      var index = match.index + (searchHasHanText(term) ? 0 : match[1].length);
      var from = index; // back to the sentence's start, by hand: a pattern anchored at the end is slow on a long text
      while (from > 0 && !/[.!?。！？]/.test(lower.charAt(from - 1))) from--;
      var to = index;
      while (to < lower.length && !/[.!?。！？]/.test(lower.charAt(to))) to++;
      var sentence = lower.slice(from, to);
      var held = chosen.filter(function(other) { return sentence.indexOf(other.toLowerCase()) >= 0; }).length;
      if (held > best || (held === best && (rarity < bestRarity || (rarity === bestRarity && index < at)))) {
        best = held; bestRarity = rarity; at = index; length = term.length;
      }
      if (!match[0]) pattern.lastIndex++;
    }
  });
  if (at < 0) return "";

  // The sentence it sits in.
  var start = 0;
  var stop = value.length;
  var before = value.slice(0, at);
  var ended = before.match(/.*[.!?。！？]\s*/);
  if (ended) start = ended[0].length;
  var after = value.slice(at + length).search(/[.!?。！？]/);
  if (after >= 0) stop = at + length + after + 1;
  // A sentence ending inside a quotation keeps its close.
  while (stop < value.length && /["'”’」』）)]/.test(value.charAt(stop))) stop++;

  // A long sentence begins near the word, so that two lines on a phone still hold it; then it is
  // cut, at a space where there is one, about `limit` characters on.
  // Widths count a Han character as two Latin letters, as it sets.
  var width = function(a, b) {
    var text = value.slice(a, b);
    return text.length + (text.match(SEARCH_HAN_RUN_PATTERN) || []).join("").length;
  };
  if (width(start, stop) > 90 && width(start, at) > 40) {
    var from = at;
    while (from > start && width(from, at) < 40) from--;
    var space = value.lastIndexOf(" ", from);
    if (space > from - 20) from = space + 1;
    start = Math.max(start, from);
  }
  if (stop - start > limit) {
    var to = start + limit;
    var end = value.lastIndexOf(" ", to);
    if (end > at + length) to = end;
    stop = to;
  }

  var passage = value.slice(start, stop).trim();
  var open = start > 0 && !/[.!?。！？]\s*$/.test(value.slice(0, start)) ? "…" : "";
  var close = stop < value.length && !/[.!?。！？]["'”’」』）)]*$/.test(passage) ? "…" : "";
  return open + passage + close;
}

// Every word asked for marked in one pass over the text as written, then escaped. Marking one word at
// a time over markup already marked put a later word inside an earlier mark ("light" in
// class="search-highlight"), a Han bigram inside another's, a word inside an entity. A Latin word is
// marked only where a word begins, as it was found: "ox" in Oxford, never in "box".
function searchHighlightText(text, terms) {
  var raw = String(text || "");
  if (!raw) return "";
  var words = (Array.isArray(terms) ? terms : []).filter(Boolean).map(searchEscapeRegExp);
  if (!words.length) return searchEscapeHtml(raw);
  // The word's start is tested by hand: a lookbehind does not compile in Safari before 16.4.
  var pattern = new RegExp(words.join("|"), "giu");
  var out = "";
  var last = 0;
  var match;
  while ((match = pattern.exec(raw))) {
    if (!match[0]) { pattern.lastIndex++; continue; }
    if (match.index > 0 && !searchHasHanText(match[0]) && searchIsWordChar(raw.charAt(match.index - 1))) {
      pattern.lastIndex = match.index + 1;
      continue;
    }
    out += searchEscapeHtml(raw.slice(last, match.index)) + '<mark class="search-highlight">' + searchEscapeHtml(match[0]) + '</mark>';
    last = match.index + match[0].length;
  }
  return out + searchEscapeHtml(raw.slice(last));
}

function searchIsWordChar(character) {
  return /[\p{L}\p{N}]/u.test(character || "");
}

// Whether `word` begins a word somewhere in `text`.
function searchStartsAWord(text, word) {
  var lower = String(text || "").toLowerCase();
  for (var at = lower.indexOf(word); at >= 0; at = lower.indexOf(word, at + 1)) {
    if (at === 0 || !searchIsWordChar(lower.charAt(at - 1))) return true;
  }
  return false;
}

// What the results say of themselves (a status, or how many were found), said
// to a screen reader in #results-live: the results are not themselves a live region.
function searchAnnounce(text) {
  var live = document.getElementById('results-live');
  if (live) live.textContent = text;
}

function searchRenderStatus(resultdiv, statusText) {
  resultdiv.innerHTML = '';
  resultdiv.insertAdjacentHTML('beforeend', '<p class="results__status">' + searchEscapeHtml(statusText) + '</p>');
  searchAnnounce(statusText);
}

function searchRenderResultsFound(resultdiv, totalCount, renderedCount) {
  var foundText = totalCount + (totalCount === 1 ? ' result' : ' results');
  if (totalCount > renderedCount) {
    foundText += ' · the first ' + renderedCount + ' shown';
  }
  resultdiv.insertAdjacentHTML('afterbegin', '<p class="results__found">' + searchEscapeHtml(foundText) + '</p>');
  searchAnnounce(foundText);
}


// The places in a voyage whose names hold every word asked for (each where a word begins), as links
// that open the first photograph taken there. Found by its city alone, a voyage is itself the answer.
function searchPlacesFound(entry, words, terms) {
  if (!entry.places || !words.length) return "";
  var title = String(entry.title || "").toLowerCase();
  var found = entry.places.filter(function(place) {
    var name = String(place[0] || "");
    return name.toLowerCase() !== title && words.every(function(word) { return searchStartsAWord(name, word); });
  }).slice(0, 3);
  if (!found.length) return "";
  return '<p class="search-result__places"><span class="visually-hidden">Photographs at </span>' + found.map(function(place) {
    return '<a href="' + searchEscapeHtml(entry.url + '#' + place[2]) + '">' + searchHighlightText(place[0], terms) + '</a>';
  }).join('<span aria-hidden="true"> · </span>') + '</p>';
}

// A colour asked for by its hex: Reverie, which finds the photographs nearest it.
function searchHexRow(query) {
  var hex = (query.match(/^#?([0-9a-f]{6})$/i) || [])[1];
  if (!hex) return "";
  hex = hex.toLowerCase();
  return '<div class="list__item"><article class="archive__item">' +
    '<div class="search-result__header"><div class="search-result__heading"><h2 class="archive__item-title">' +
      '<a class="search-result__link" href="{{ "/reverie/" | relative_url }}?c=' + hex + '"><span class="search-result__dot" style="background:#' + hex + '" aria-hidden="true"></span>#' + hex.toUpperCase() + ' in Reverie</a>' +
    '</h2></div></div>' +
    '<p class="archive__item-excerpt">The photographs nearest this colour.</p>' +
  '</article></div>';
}

// The kinds a result can be, in the order the row of kinds names them (searchGetResultTypeMeta).
var SEARCH_KINDS = [["post", "Posts"], ["voyage", "Voyages"], ["fable", "Fables"], ["portfolio", "Portfolio"], ["other", "Other"]];

// What a query finds, best first. Every word that carries meaning must be found in a page (a word is
// found as written, as its stem, as the start of a longer word, or, from five letters, one letter
// off); where no page holds them all, the pages that hold some are given, said to be so. A page
// whose title holds the query whole, stop words and all ("What Cannot Be Said", every word of which
// the index drops), comes first.
function searchMatch(query) {
  // Chinese is set apart first, so that "QSD战争" is looked for as "qsd" and "战争".
  var latin = searchWithoutHan(query).split(lunr.tokenizer.separator).map(searchBareWord).filter(function(word) {
    return word.length >= SEARCH_MIN_LATIN_LENGTH;
  });
  var runs = searchExtractHanRuns(query);
  if (!latin.length && !runs.length) return { refs: [], partial: false }; // an emoji, a mark: nothing to look for
  var meant = latin.filter(function(word) { return !!lunr.stopWordFilter(new lunr.Token(word)); });

  var sets = meant.map(function(word) {
    return idx.query(function(q) {
      q.term(word, { boost: 100 });
      q.term(word, { usePipeline: false, wildcard: lunr.Query.wildcard.TRAILING, boost: 10 });
      if (word.length >= 5) q.term(word, { usePipeline: false, editDistance: 1, boost: 1 });
    });
  });
  runs.forEach(function(run) { sets.push(searchHanHits(run)); });

  var scores = {};
  var held = {};
  sets.forEach(function(hits) {
    hits.forEach(function(hit) {
      scores[hit.ref] = (scores[hit.ref] || 0) + hit.score;
      held[hit.ref] = (held[hit.ref] || 0) + 1;
    });
  });
  var every = Object.keys(scores).filter(function(ref) { return held[ref] === sets.length; });
  var partial = !every.length && Object.keys(scores).length > 0;
  if (every.length) {
    var kept = {};
    every.forEach(function(ref) { kept[ref] = scores[ref]; });
    scores = kept;
  } else {
    Object.keys(scores).forEach(function(ref) { scores[ref] += held[ref] * 1000; });
  }

  var phrase = query.replace(/\s+/g, " ").trim();
  var titled = {};
  store.forEach(function(entry, ref) {
    var title = String(entry.title || "").toLowerCase();
    var at = title.indexOf(phrase);
    if (at < 0 || (at > 0 && !searchHasHanText(phrase) && /[\p{L}\p{N}]/u.test(title.charAt(at - 1)))) return;
    titled[ref] = true;
    scores[ref] = (scores[ref] || 0) + (title === phrase ? 3e6 : at === 0 ? 2e6 : 1e6);
  });
  // The whole query in a title outranks pages that hold only some of its words: those go.
  if (partial && Object.keys(titled).length) {
    Object.keys(scores).forEach(function(ref) { if (!titled[ref]) delete scores[ref]; });
    partial = false;
  }

  return {
    refs: Object.keys(scores).sort(function(a, b) { return scores[b] - scores[a]; }),
    partial: partial
  };
}

(function() {
  var searchInput = document.querySelector('input#search');
  if (!searchInput) return;
  var resultdiv = document.getElementById('results');
  var filtersDiv = document.getElementById('search-filters');
  var kindsDiv = document.getElementById('search-kinds');
  var panel = document.querySelector('.search-content');

  // What narrows the results: the tags a page must carry, and one kind. Back to a page left from a
  // result brings them again with the words (window.searchRestore, assets/js/_main.js).
  var narrow = { tags: [], type: "" };
  var restore = window.searchRestore;
  if (restore && restore.q === searchInput.value) {
    narrow.tags = Array.isArray(restore.tags) ? restore.tags : [];
    narrow.type = restore.type || "";
  }

  var tagNames = {};
  store.forEach(function(entry) {
    entry.tag_keys = searchTagsOf(entry).map(function(tag) {
      var key = searchTagKey(tag);
      if (key && !tagNames[key]) tagNames[key] = tag;
      return key;
    });
  });

  var carriesTags = function(entry) {
    return narrow.tags.every(function(key) { return entry.tag_keys.indexOf(key) >= 0; });
  };

  var renderFilters = function() {
    if (!filtersDiv) return;
    filtersDiv.innerHTML = narrow.tags.map(function(key) {
      var name = String(tagNames[key] || key);
      var bare = Array.from(name).slice(1).join("").replace(/\uFE0F/g, "").trim() || name;
      return '<button type="button" class="search-filter" data-search-untag="' + searchEscapeHtml(key) + '" aria-label="' + searchEscapeHtml('Stop narrowing to ' + bare) + '">' +
        '<span aria-hidden="true">' + searchEscapeHtml(Array.from(name)[0] || "") + '\uFE0F' + searchEscapeHtml(bare) + '</span>' +
        '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"/></svg>' +
      '</button>';
    }).join("");
    filtersDiv.hidden = !narrow.tags.length;
  };

  var renderKinds = function(counts, total) {
    if (!kindsDiv) return;
    var present = SEARCH_KINDS.filter(function(kind) { return counts[kind[0]]; }).length;
    if (present < 2 && !narrow.type) { // one kind only: the row would say it twice
      kindsDiv.hidden = true;
      kindsDiv.innerHTML = "";
      return;
    }
    var button = function(type, label, count) {
      return '<button type="button" class="search-kind" data-search-type="' + type + '" aria-pressed="' + (narrow.type === type) + '">' +
        searchEscapeHtml(label) + ' <span class="search-kind__count">' + count + '</span></button>';
    };
    kindsDiv.innerHTML = button("", "All", total) + SEARCH_KINDS.filter(function(kind) {
      return counts[kind[0]] || narrow.type === kind[0];
    }).map(function(kind) { return button(kind[0], kind[1], counts[kind[0]] || 0); }).join("");
    kindsDiv.hidden = false;
  };

  var remember = function() {
    if (window.searchRemember) window.searchRemember({ q: searchInput.value, tags: narrow.tags, type: narrow.type });
  };

  var runSearch = function(rawQuery) {
    var normalizedQuery = String(rawQuery || "").trim().toLowerCase();
    var hasHan = searchHasHanText(normalizedQuery);
    var compactQueryLength = normalizedQuery.replace(/\s+/g, "").length;
    var hasWords = !!normalizedQuery &&
      (hasHan ? compactQueryLength >= SEARCH_MIN_HAN_LENGTH : compactQueryLength >= SEARCH_MIN_LATIN_LENGTH);

    remember();
    renderFilters();

    // Nothing asked yet: only the field.
    if (!hasWords && !narrow.tags.length) {
      resultdiv.innerHTML = '';
      renderKinds({}, 0);
      searchAnnounce('');
      return;
    }

    // The index is still being built (it began when the panel opened): say so, and
    // answer whatever stands in the field once it is ready.
    if (!idx) {
      searchRenderStatus(resultdiv, '{{ site.data.ui-text[site.locale].search_indexing | default: "Preparing search…" }}');
      searchWhenReady = function () { runSearch(searchInput.value); };
      return;
    }

    var hexRow = narrow.tags.length ? "" : searchHexRow(normalizedQuery);
    if (hexRow) {
      renderKinds({}, 0);
      resultdiv.innerHTML = hexRow;
      searchRenderResultsFound(resultdiv, 1, 1);
      return;
    }

    var found = hasWords ? searchMatch(normalizedQuery) : { refs: store.map(function(entry, ref) { return String(ref); }), partial: false };
    var pool = found.refs.filter(function(ref) { return store[ref] && carriesTags(store[ref]); });
    var counts = {};
    pool.forEach(function(ref) { var type = store[ref].result_type.className; counts[type] = (counts[type] || 0) + 1; });
    var shown = narrow.type ? pool.filter(function(ref) { return store[ref].result_type.className === narrow.type; }) : pool;
    renderKinds(counts, pool.length);

    if (!shown.length) {
      searchRenderStatus(resultdiv, '{{ site.data.ui-text[site.locale].search_no_results | default: "No results found." }}');
      return;
    }

    var highlightTerms = hasWords ? searchCollectHighlightTerms(normalizedQuery) : [];
    var placeWords = hasWords ? normalizedQuery.split(lunr.tokenizer.separator).map(searchBareWord).filter(function(word) {
      return word.length >= SEARCH_MIN_LATIN_LENGTH && !searchHasHanText(word) && !!lunr.stopWordFilter(new lunr.Token(word));
    }) : [];
    var renderedResults = shown.slice(0, SEARCH_MAX_RENDERED_RESULTS);

    resultdiv.innerHTML = '';
    for (var itemIndex = 0; itemIndex < renderedResults.length; itemIndex++) {
      var entry = store[renderedResults[itemIndex]];

      var safeUrl = searchEscapeHtml(entry.url || "#");
      var excerptContent = searchTrimExcerpt(searchGetDisplayExcerpt(entry), 20) || "";
      var excerptMarkup = excerptContent
        ? '<p class="archive__item-excerpt" itemprop="description">' + searchHighlightText(excerptContent, highlightTerms) + '</p>'
        : '';
      var resultType = entry.result_type;
      var resultTypeLabel = searchEscapeHtml(resultType.label || "Other");
      var resultTypeClass = String(resultType.className || "other").replace(/[^a-z0-9_-]/gi, "").toLowerCase();
      // The type's mark and word, in the type's colour (lunr-store.js, searchTypeMarks; _search.scss).
      var typeMark = (typeof searchTypeMarks !== "undefined" && searchTypeMarks[resultTypeClass]) || "";
      var typeMarkup = '<span class="search-result__type search-result__type--' + resultTypeClass + '" title="' + resultTypeLabel + '" aria-label="' + resultTypeLabel + '">' +
        (typeMark ? '<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">' + typeMark + '</svg>' : '') +
        '<span class="search-result__type-label">' + resultTypeLabel + '</span>' +
      '</span>';
      // Shown only where it says more than the result's own line.
      var snapshotText = searchContextSnippet(entry.content_excerpt, highlightTerms, 170);
      var snapshotPlain = snapshotText.replace(/…/g, "").trim().toLowerCase();
      if (snapshotPlain && excerptContent.toLowerCase().indexOf(snapshotPlain) >= 0) snapshotText = "";
      var snapshotMarkup = snapshotText
        ? '<p class="search-result__snapshot" itemprop="abstract">' + searchHighlightText(snapshotText, highlightTerms) + '</p>'
        : '';

      // The whole row opens the page (its title's link covers it, _search.scss); its tags, above
      // that cover, narrow the results instead.
      resultdiv.insertAdjacentHTML('beforeend',
        '<div class="list__item">'+
          '<article class="archive__item" itemscope itemtype="https://schema.org/CreativeWork">'+
            '<div class="search-result__header">'+
              '<div class="search-result__heading">'+
                '<h2 class="archive__item-title" itemprop="headline">'+
                  '<a class="search-result__link" href="' + safeUrl + '" rel="permalink">' + searchHighlightText(entry.title || "", highlightTerms) + '</a>'+
                '</h2>'+
                typeMarkup+
              '</div>'+
            '</div>'+
            excerptMarkup+
            searchPlacesFound(entry, placeWords, highlightTerms)+
            snapshotMarkup+
            searchRenderTags(entry, narrow.tags)+
          '</article>'+
        '</div>');
    }
    if (found.partial) {
      var someText = shown.length + (shown.length === 1 ? ' result' : ' results') + ' with some of the words';
      resultdiv.insertAdjacentHTML('afterbegin', '<p class="results__found">' + searchEscapeHtml(someText) + '</p>');
      searchAnnounce(someText);
    } else {
      searchRenderResultsFound(resultdiv, shown.length, renderedResults.length);
    }
  };

  var searchDebounceTimer = null;
  var scheduleSearch = function(query) {
    if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
    searchDebounceTimer = window.setTimeout(function() { runSearch(query); }, SEARCH_DEBOUNCE_MS);
  };
  var runNow = function() {
    if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
    runSearch(searchInput.value);
  };

  var addTag = function(key) {
    if (key && narrow.tags.indexOf(key) < 0) narrow.tags.push(key);
  };
  var dropTag = function(key) {
    narrow.tags = narrow.tags.filter(function(tag) { return tag !== key; });
  };

  // A tag picked from the suggestions narrows to it; what was typed to find it goes.
  window.searchNarrowToTag = function(label) {
    addTag(searchTagKey(label));
    searchInput.value = "";
    runNow();
  };
  window.searchHasTag = function(label) { return narrow.tags.indexOf(searchTagKey(label)) >= 0; };

  searchInput.addEventListener('input', function () {
    scheduleSearch(this.value);
  });

  // Backspace in an empty field takes back the last tag, as it would the last letter.
  searchInput.addEventListener('keydown', function(event) {
    if (event.key === 'Backspace' && !searchInput.value && narrow.tags.length) {
      narrow.tags.pop();
      runNow();
    }
  });

  // Focus stays with the reader as the controls are drawn again: on the same kind, or, for a tag that
  // has gone, in the field (from the keyboard only: a tap there would raise a phone's keyboard).
  if (panel) panel.addEventListener('click', function(event) {
    var tag = event.target.closest('[data-search-tag]');
    var untag = event.target.closest('[data-search-untag]');
    var kind = event.target.closest('[data-search-type]');
    if (!tag && !untag && !kind) return;
    event.preventDefault();
    if (tag) {
      var key = tag.dataset.searchTag;
      if (narrow.tags.indexOf(key) >= 0) dropTag(key); else addTag(key);
    } else if (untag) {
      dropTag(untag.dataset.searchUntag);
    } else {
      narrow.type = kind.dataset.searchType;
    }
    runNow();
    if (kind) {
      var again = kindsDiv && kindsDiv.querySelector('[data-search-type="' + narrow.type + '"]');
      if (again) again.focus({ preventScroll: true });
    } else if (event.detail === 0) {
      searchInput.focus({ preventScroll: true });
    }
  });

  runSearch(searchInput.value);
}());
