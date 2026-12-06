/* ==========================================================================
   Site scripts (vanilla JS — jQuery removed)
   ========================================================================== */

/* ==========================================================================
   Shared event-coalescing helper (Global)
   ========================================================================== */

/**
 * Coalesce rapid repeated calls into a single requestAnimationFrame flush.
 * Returns a gated function: the first call schedules `fn` on the next
 * frame; further calls before that frame are no-ops. `fn` runs with
 * whatever arguments the *last* call before the flush provided.
 *
 * Shared by masthead-intent.js and this file's own search-panel listener,
 * which both repeated this same guard-flag/rAF/reset idiom.
 */
window.QSD = window.QSD || {};
window.QSD.rafGate = function(fn) {
	var scheduled = false;
	return function() {
		var args = arguments;
		if (scheduled) return;
		scheduled = true;
		window.requestAnimationFrame(function() {
			scheduled = false;
			fn.apply(null, args);
		});
	};
};

document.addEventListener("DOMContentLoaded", function(){
  var VIEWPORT_TRAILING_MS = 140;
  var viewportRafScheduled = false;
  var viewportTrailingTimer = null;
  var latestViewportRequest = null;
  var lastViewportSync = null;
  var stickyModeEnabled = null;
  var stickyLastSettledWidth = null;
  var htmlRoot = document.documentElement;

  var toViewportPx = function(value, fallback) {
    if (typeof value === "number" && !isNaN(value) && value > 0) return Math.round(value);
    return Math.round(fallback || 0);
  };

  var readViewport = function() {
    var visualViewport = window.visualViewport;
    var innerWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    var innerHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    return {
      width: toViewportPx(visualViewport && visualViewport.width, innerWidth),
      height: toViewportPx(visualViewport && visualViewport.height, innerHeight)
    };
  };

  var sameViewportSize = function(left, right) {
    if (!left || !right) return false;
    return left.width === right.width && left.height === right.height;
  };

  var dispatchViewportChange = function(source, phase, viewport) {
    var detail = {
      source: source || "viewport",
      phase: phase || "active",
      width: viewport.width,
      height: viewport.height
    };
    var nextSnapshot = {
      width: viewport.width,
      height: viewport.height,
      phase: detail.phase
    };
    if (
      lastViewportSync &&
      lastViewportSync.width === nextSnapshot.width &&
      lastViewportSync.height === nextSnapshot.height &&
      lastViewportSync.phase === nextSnapshot.phase
    ) {
      return;
    }
    lastViewportSync = nextSnapshot;

    window.dispatchEvent(new CustomEvent("qsd:viewport-change", { detail: detail }));
  };

  // Sticky sidebar (position: sticky is natively supported — no polyfill needed)
  var stickySideBar = function(options){
    options = options || {};
    var phase = options.phase || "active";
    var viewport = options.viewport || readViewport();
    var settled = phase === "settled";
    var sidebarBtn = document.querySelector(".author__urls-wrapper button");
    var show = !sidebarBtn ? viewport.width > 1024 : getComputedStyle(sidebarBtn).display === "none";

    var authorUrls = document.querySelector(".author__urls");
    if (!authorUrls) return;

    if (show !== stickyModeEnabled) {
      stickyModeEnabled = show;
      authorUrls.style.display = show ? "" : "none";
    } else if (show) {
      authorUrls.style.display = "";
    } else {
      authorUrls.style.display = "none";
    }

    if (settled) {
      stickyLastSettledWidth = viewport.width;
    }
  };

  var runViewportSync = function(payload) {
    payload = payload || {};
    var source = payload.source || "viewport";
    var phase = payload.phase || "active";
    var viewport = payload.viewport || readViewport();
    var force = !!payload.force;

    if (phase === "active") {
      htmlRoot.classList.add("is-resizing");
    } else {
      htmlRoot.classList.remove("is-resizing");
    }

    if (
      !force &&
      phase === "active" &&
      lastViewportSync &&
      sameViewportSize(lastViewportSync, viewport) &&
      lastViewportSync.phase === "active"
    ) {
      return;
    }

    stickySideBar({ phase: phase, viewport: viewport });
    dispatchViewportChange(source, phase, viewport);
  };

  var scheduleViewportSync = function(source) {
    latestViewportRequest = {
      source: source || "resize",
      viewport: readViewport()
    };

    if (!viewportRafScheduled) {
      viewportRafScheduled = true;
      window.requestAnimationFrame(function() {
        viewportRafScheduled = false;
        var request = latestViewportRequest || { source: source || "resize", viewport: readViewport() };
        runViewportSync({
          source: request.source,
          phase: "active",
          viewport: request.viewport
        });
      });
    }

    window.clearTimeout(viewportTrailingTimer);
    viewportTrailingTimer = window.setTimeout(function() {
      var settledRequest = latestViewportRequest || { source: source || "resize", viewport: readViewport() };
      runViewportSync({
        source: settledRequest.source,
        phase: "settled",
        viewport: settledRequest.viewport
      });
    }, VIEWPORT_TRAILING_MS);
  };

  window.addEventListener("resize", function() {
    scheduleViewportSync("resize");
  }, { passive: true });

  window.addEventListener("orientationchange", function() {
    scheduleViewportSync("orientationchange");
  }, { passive: true });

  if (window.visualViewport && window.visualViewport.addEventListener) {
    window.visualViewport.addEventListener("resize", function() {
      scheduleViewportSync("visualViewport.resize");
    }, { passive: true });
  }

  runViewportSync({
    source: "init",
    phase: "settled",
    viewport: readViewport(),
    force: true
  });

  // Follow menu drop down
  var authorToggleBtn = document.querySelector(".author__urls-wrapper button");
  if (authorToggleBtn) {
    authorToggleBtn.addEventListener("click", function() {
      var authorUrls = document.querySelector(".author__urls");
      if (authorUrls) {
        var isHidden = getComputedStyle(authorUrls).display === "none";
        authorUrls.style.display = isHidden ? "" : "none";
      }
      authorToggleBtn.classList.toggle("open");
    });
  }

  // Search panel
  var searchPanel = document.querySelector(".search-content");
  var searchToggle = document.querySelector(".search__toggle");
  var searchInput = document.querySelector("input#search");
  var searchSuggestions = document.getElementById("search-suggestions");
  var searchSuggestionCache = null;
  var searchBlurTimer = null;

  var normalizeSearchSuggestionValue = function(value) {
    return String(value || "").trim().toLowerCase();
  };

  var escapeSearchHtml = function(value) {
    return String(value || "").replace(/[&<>"']/g, function(character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[character];
    });
  };

  var cancelSearchBlurTimer = function() {
    if (searchBlurTimer) {
      clearTimeout(searchBlurTimer);
      searchBlurTimer = null;
    }
  };

  // The tags a reader may narrow to, as they type the start of one: a page's title is not offered, as
  // the results already hold it, and ↓ and Enter open it.
  var buildSearchSuggestionCache = function() {
    var tags = [];
    var seenTags = {};
    var add = function(tag) {
      var tagLabel = String(tag || "").trim();
      var bare = tagLabel.replace(/^[^\p{L}\p{N}]+/u, "");
      var normalizedTag = normalizeSearchSuggestionValue(bare);
      if (!normalizedTag || seenTags[normalizedTag]) return;
      seenTags[normalizedTag] = true;
      tags.push({ label: tagLabel, normalized: normalizedTag });
    };
    if (Array.isArray(window.store)) {
      window.store.forEach(function(entry) {
        if (!entry) return;
        (Array.isArray(entry.tags) ? entry.tags : (entry.tags ? [entry.tags] : [])).forEach(add);
      });
    }
    return tags;
  };

  var getSearchSuggestionCache = function() {
    if (!searchSuggestionCache) {
      searchSuggestionCache = buildSearchSuggestionCache();
    }
    return searchSuggestionCache;
  };

  var filterSearchSuggestions = function(query) {
    var normalizedQuery = normalizeSearchSuggestionValue(query);
    if (!normalizedQuery) return [];
    return getSearchSuggestionCache().filter(function(item) {
      return item.normalized.indexOf(normalizedQuery) >= 0 && !(window.searchHasTag && window.searchHasTag(item.label));
    }).sort(function(left, right) {
      var l = left.normalized.indexOf(normalizedQuery);
      var r = right.normalized.indexOf(normalizedQuery);
      if ((l === 0) !== (r === 0)) return l === 0 ? -1 : 1;
      return l - r || left.label.length - right.label.length || left.label.localeCompare(right.label);
    }).slice(0, 4);
  };

  var hideSearchSuggestions = function() {
    if (!searchSuggestions) return;
    searchSuggestions.classList.remove("is--visible");
    searchSuggestions.hidden = true;
    searchSuggestions.innerHTML = "";
  };

  var renderSearchSuggestions = function(query) {
    if (!searchSuggestions) return;

    var matches = filterSearchSuggestions(query);
    if (!matches.length) {
      hideSearchSuggestions();
      return;
    }

    searchSuggestions.innerHTML = matches.map(function(item) {
      return (
        '<button type="button" class="search-suggestion is-tag" data-search-suggestion="' + escapeSearchHtml(item.label) + '">' +
          // As every tag is drawn: the emoji for the eye, apart from the name.
          '<span aria-hidden="true">' + escapeSearchHtml(Array.from(item.label)[0] || "") + '\uFE0F</span>' +
          escapeSearchHtml(Array.from(item.label).slice(1).join("").replace(/\uFE0F/g, "").trim()) +
        '</button>'
      );
    }).join("");
    searchSuggestions.hidden = false;
    searchSuggestions.classList.add("is--visible");
  };

  // What the reader was searching, kept for the length of their visit: Back from a page opened from the
  // results brings the panel again as they left it (lunr-en.js narrows by what it holds).
  var SEARCH_MEMO = "qsd-search";
  window.searchRemember = function(patch) {
    try {
      var memo = JSON.parse(sessionStorage.getItem(SEARCH_MEMO) || "{}");
      Object.keys(patch).forEach(function(key) { memo[key] = patch[key]; });
      sessionStorage.setItem(SEARCH_MEMO, JSON.stringify(memo));
    } catch (error) { /* storage refused (a private window): nothing is kept */ }
  };

  var updateSearchPanelPosition = function() {
    if (!searchPanel) return;

    var mastheadMenu = document.querySelector(".masthead__menu");
    if (!mastheadMenu) return;

    var menuBounds = mastheadMenu.getBoundingClientRect();
    var panelTop = Math.max(menuBounds.bottom, 0);
    searchPanel.style.setProperty("--search-panel-top", panelTop + "px");
  };

  // Search's own scripts (lunr, the whole-site store, the results' renderer:
  // _includes/search/lunr-search-scripts.html) are fetched when the panel is first
  // opened, or the pointer first comes to its button: most readers never open it.
  // They run in order; the renderer, last, takes whatever has been typed by then.
  var searchScripts = null;
  var loadSearchScripts = function() {
    if (searchScripts) return searchScripts;
    var held = document.getElementById("search-scripts");
    var urls = [];
    try { urls = JSON.parse(held.textContent); } catch (error) { urls = []; }
    if (!urls.length) return (searchScripts = Promise.resolve());

    var results = document.getElementById("results");
    var live = document.getElementById("results-live");
    var wait = null;
    if (results && !results.childElementCount && held.dataset.wait) {
      wait = document.createElement("p");
      wait.className = "results__status";
      wait.textContent = held.dataset.wait;
      results.appendChild(wait);
      if (live) live.textContent = held.dataset.wait;
    }
    searchScripts = Promise.all(urls.map(function(url) {
      return new Promise(function(resolve, reject) {
        var script = document.createElement("script");
        script.src = url;
        script.async = false; // fetched together, run in this order
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    })).then(function() {
      // The suggestions are drawn from the store, which has only now arrived.
      searchSuggestionCache = null;
      if (searchPanel.classList.contains("is--visible") && document.activeElement === searchInput) {
        renderSearchSuggestions(searchInput.value);
      }
    });
    // A fetch that failed is tried again at the next opening, or the next thing typed;
    // until then nothing says search is on its way.
    searchScripts.catch(function() {
      searchScripts = null;
      if (wait && wait.parentNode) wait.parentNode.removeChild(wait);
      if (live) live.textContent = "";
    });
    return searchScripts;
  };

  // Brought back by Back (restoring), the panel opens with its results and leaves focus where it is:
  // a phone's keyboard does not rise over what the reader came back to.
  var openSearchPanel = function(restoring) {
    if (!searchPanel || !searchInput) return;

    loadSearchScripts();
    cancelSearchBlurTimer();
    updateSearchPanelPosition();
    searchPanel.classList.add("is--visible");
    searchPanel.setAttribute("aria-hidden", "false");
    searchToggle.setAttribute("aria-expanded", "true");
    searchToggle.classList.add("is-active");
    searchInput.setAttribute("tabindex", "0");
    // Where it was open: Back brings it again on that page only.
    window.searchRemember({ open: true, at: location.pathname + location.search });

    window.requestAnimationFrame(function() {
      if (restoring !== true) {
        searchInput.focus();
        renderSearchSuggestions(searchInput.value);
      }
      searchInput.dispatchEvent(new Event("input"));
    });
  };

  var closeSearchPanel = function() {
    if (!searchPanel) return;

    cancelSearchBlurTimer();
    hideSearchSuggestions();
    searchPanel.classList.remove("is--visible");
    searchPanel.setAttribute("aria-hidden", "true");
    searchToggle.setAttribute("aria-expanded", "false");
    searchToggle.classList.remove("is-active");
    searchInput.setAttribute("tabindex", "-1");
    window.searchRemember({ open: false });
  };

  if (searchPanel && searchToggle && searchInput) {
    searchPanel.id = "site-search-panel";
    searchPanel.setAttribute("role", "region");
    searchPanel.setAttribute("aria-label", "Site search");
    searchPanel.setAttribute("aria-hidden", "true");

    searchToggle.setAttribute("aria-controls", "site-search-panel");
    searchToggle.setAttribute("aria-expanded", "false");
    searchToggle.addEventListener("pointerenter", loadSearchScripts, { once: true });
    searchToggle.addEventListener("focus", loadSearchScripts, { once: true });

    searchToggle.addEventListener("click", function(event) {
      event.preventDefault();
      if (searchPanel.classList.contains("is--visible")) {
        closeSearchPanel();
      } else {
        openSearchPanel();
      }
    });

    searchInput.addEventListener("input", function() {
      loadSearchScripts();
      cancelSearchBlurTimer();
      renderSearchSuggestions(this.value);
    });

    searchInput.addEventListener("focus", function() {
      cancelSearchBlurTimer();
      renderSearchSuggestions(this.value);
    });

    // Suggestions fold once focus has left both the input and the suggestions: a
    // keyboard reader tabbing from the input onto a suggestion keeps it.
    var foldSuggestionsOnLeave = function(event) {
      var next = event.relatedTarget;
      if (next && (next === searchInput || (searchSuggestions && searchSuggestions.contains(next)))) return;
      cancelSearchBlurTimer();
      searchBlurTimer = window.setTimeout(function() {
        hideSearchSuggestions();
      }, 140);
    };
    searchInput.addEventListener("blur", foldSuggestionsOnLeave);

    // Enter (a phone keyboard's Go) goes to the results: onto the first one, or, with none yet, onto the
    // list itself, which folds a phone's keyboard as leaving the field did, without dropping focus.
    searchInput.addEventListener("keydown", function(event) {
      if (event.key !== "Enter") return;
      event.preventDefault();
      var firstResult = document.querySelector("#results .search-result__link");
      var results = document.getElementById("results");
      if (firstResult) {
        firstResult.focus();
      } else if (results) {
        results.focus({ preventScroll: true });
      }
    });

    // Shift+Tab from the panel's first control goes back to the button that opened it: the panel stands
    // after the footer, which would otherwise be next.
    searchPanel.addEventListener("keydown", function(event) {
      if (event.key !== "Tab" || !event.shiftKey) return;
      var first = searchPanel.querySelector(".search-filter, #search");
      if (document.activeElement !== first) return;
      event.preventDefault();
      searchToggle.focus();
    });

    // ↓ and ↑ walk from the field through the tags offered and on through the results; ↑ from the
    // first comes back to the field.
    searchPanel.addEventListener("keydown", function(event) {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      var stops = Array.prototype.slice.call(searchPanel.querySelectorAll(".search-suggestion, #results .search-result__link"));
      var at = document.activeElement === searchInput ? -1 : stops.indexOf(document.activeElement);
      if (at === -1 && document.activeElement !== searchInput) return;
      var next = at + (event.key === "ArrowDown" ? 1 : -1);
      if (next >= stops.length) return;
      event.preventDefault();
      (next < 0 ? searchInput : stops[next]).focus();
    });

    if (searchSuggestions) {
      searchSuggestions.addEventListener("focusout", foldSuggestionsOnLeave);

      searchSuggestions.addEventListener("mousedown", function(event) {
        if (event.target.closest(".search-suggestion")) {
          event.preventDefault();
        }
      });

      // A tag picked narrows the results to it (lunr-en.js); the reader goes on typing in the field.
      searchSuggestions.addEventListener("click", function(event) {
        var btn = event.target.closest(".search-suggestion");
        if (!btn || !window.searchNarrowToTag) return;
        hideSearchSuggestions();
        window.searchNarrowToTag(btn.dataset.searchSuggestion);
        searchInput.focus({ preventScroll: true });
      });
    }

    // Focus that leaves for the page behind (Tab past the last result, Shift+Tab before the field) closes
    // the panel: nothing hidden under it is ever the one focused. A click on the panel's own ground
    // takes focus nowhere and keeps it open.
    var closeWhenFocusLeaves = function(event) {
      var next = event.relatedTarget;
      if (!next || searchPanel.contains(next) || searchToggle.contains(next)) return;
      if (searchPanel.classList.contains("is--visible")) closeSearchPanel();
    };
    searchPanel.addEventListener("focusout", closeWhenFocusLeaves);
    searchToggle.addEventListener("focusout", closeWhenFocusLeaves);

    // "/" opens search from anywhere a reader is not already typing.
    document.addEventListener("keydown", function(event) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return;
      var target = event.target;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (searchPanel.classList.contains("is--visible")) return;
      event.preventDefault();
      openSearchPanel();
    });

    // Back to a page the reader left from the results: the panel as they left it.
    var restoreSearch = function() {
      var memo = null;
      try { memo = JSON.parse(sessionStorage.getItem(SEARCH_MEMO) || "null"); } catch (error) { memo = null; }
      if (!memo || !memo.open || memo.at !== location.pathname + location.search || searchPanel.classList.contains("is--visible")) return;
      searchInput.value = memo.q || "";
      window.searchRestore = memo;
      openSearchPanel(true);
    };
    var navigation = window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (navigation && navigation.type === "back_forward") restoreSearch();
    window.addEventListener("pageshow", function(event) { if (event.persisted) restoreSearch(); });

    var gatedUpdateSearchPanelPosition = window.QSD.rafGate(updateSearchPanelPosition);
    var syncSearchPanelAfterViewportChange = function(event) {
      if (searchPanel.classList.contains("is--visible")) {
        var phase = event && event.detail ? event.detail.phase : "active";
        if (phase === "active") {
          gatedUpdateSearchPanelPosition();
          return;
        }
        updateSearchPanelPosition();
      }
    };

    window.addEventListener("scroll", syncSearchPanelAfterViewportChange, { passive: true });
    window.addEventListener("qsd:viewport-change", syncSearchPanelAfterViewportChange, { passive: true });

    document.addEventListener("mousedown", function(event) {
      if (
        searchPanel.classList.contains("is--visible") &&
        !event.target.closest(".search-content, .search__toggle")
      ) {
        closeSearchPanel();
      }
    });

    document.addEventListener("keydown", function(event) {
      if (event.key === "Escape" && searchPanel.classList.contains("is--visible")) {
        // Spent here: a page that also answers Escape (Drift's way back) checks defaultPrevented.
        event.preventDefault();
        closeSearchPanel();
        searchToggle.focus();
      }
    });
  }

});
/* In-page links glide to their section for a reader who has not asked for stillness. Either way they
   do what a plain link does: the address names the section, Back returns from it, and focus goes
   with the reader, so the next Tab starts from where they landed. */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
      if (e.defaultPrevented) return;

      // The contents list's links are plain links: the browser takes them. So are a tag page's tags:
      // a tag's list opens by :target, which only the browser's own navigation sets (pushState does not).
      if (this.closest('.toc') || this.closest('.toc__menu') || this.closest('.tag-page__tags')) return;

      // By id, not by selector: a footnote's id (fn:1) is no selector.
      const id = decodeURIComponent(this.getAttribute('href').slice(1));
      const target = id && document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      // A page that snaps (Home's panels) lets go of its snapping for the glide and takes it back once
      // the page is still: a snap can stop a long glide at the first panel it passes (Safari), and the
      // way back to the top from the colophon then stops short of the top (the owner, 2026-12-04).
      const root = document.documentElement;
      const glide = !window.QSD.motionOff();
      // It is taken back when the glide arrives, when it ends (or the reader takes over), or after three
      // seconds; not at a pause, for a long glide pauses midway while the page draws.
      // A second press during a glide finds snapping already let go: the first press's watch brings it back.
      if (glide && getComputedStyle(root).scrollSnapType.indexOf('mandatory') !== -1) {
          const dest = Math.min(Math.max(0, target.getBoundingClientRect().top + window.scrollY), root.scrollHeight - window.innerHeight);
          let late, moved = false;
          const arrived = () => { moved = true; if (Math.abs(window.scrollY - dest) < 2) done(); };
          // An end counts once the glide has moved: one left over from an earlier scroll does not.
          const ended = () => { if (moved) done(); };
          const done = () => {
              clearTimeout(late);
              window.removeEventListener('scroll', arrived);
              window.removeEventListener('scrollend', ended);
              root.style.scrollSnapType = '';
          };
          root.style.scrollSnapType = 'none';
          window.addEventListener('scroll', arrived, { passive: true });
          window.addEventListener('scrollend', ended);
          late = setTimeout(done, 3000);
      }
      target.scrollIntoView({
          behavior: glide ? 'smooth' : 'auto',
          block: 'start',
          inline: 'nearest'
      });
      // The address holds the id percent-encoded; compared decoded, or 卷 pushes again on every click.
      var here = '';
      try { here = decodeURIComponent(window.location.hash.slice(1)); } catch (err) { here = window.location.hash.slice(1); }
      if (here !== id) history.pushState(history.state, '', this.getAttribute('href'));
      // A heading takes focus by script only; a link or a button that is the target keeps its place in the Tab order.
      if (target.tabIndex < 0) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
  });
});
// An address that arrives with a #section glides to it, then the page scrolls plainly: scripts that
// place the reader (the Photobook holding its place, Home's return to the top) must not glide.
if (!window.QSD.motionOff()) document.documentElement.style.scrollBehavior = 'smooth';
setTimeout(() => {
  document.documentElement.style.scrollBehavior = 'auto';
}, 1000);

/* Random-jump tarot links (random voyage / random in-page anchor) — one
   shared handler driven by data attributes, instead of each Liquid partial
   (random_voyage.html, random_voyage_anchor.html) carrying its own
   duplicated inline <script>. */
document.querySelectorAll('[data-random-jump]').forEach(function(link) {
  var targets;
  try {
    targets = JSON.parse(link.getAttribute('data-random-jump-targets') || '[]');
  } catch (e) {
    targets = [];
  }
  if (!targets.length) return;

  link.addEventListener('click', function(event) {
    event.preventDefault();
    var pick = targets[Math.floor(Math.random() * targets.length)];

    if (link.getAttribute('data-random-jump-mode') === 'scroll') {
      // By id, not by selector: an id that starts with a digit is no selector.
      var target = document.getElementById(pick.slice(1));
      if (!target) return;
      var top = target.getBoundingClientRect().top + window.scrollY - 50;
      window.scrollTo({ top: top, behavior: window.QSD.motionOff() ? 'auto' : 'smooth' });
    } else {
      window.location.href = pick;
    }
  });
});
