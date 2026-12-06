---
layout: none
---

{%- assign liquid_tag_open = "{" | append: "%" -%}
{%- assign liquid_tag_close = "%" | append: "}" -%}
{%- assign liquid_output_open = "{" | append: "{" -%}
{%- assign liquid_output_close = "}" | append: "}" -%}
var store = [
  {%- assign search_entry_started = false -%}
  {%- for c in site.collections -%}
    {%- assign docs = c.docs | where_exp:'doc','doc.search != false' -%}
    {%- for doc in docs -%}
      {%- capture searchable_content -%}
        {%- assign liquid_tag_chunks = doc.content | split: liquid_tag_open -%}
        {%- for liquid_tag_chunk in liquid_tag_chunks -%}
          {%- assign liquid_tag_stripped = liquid_tag_chunk | split: liquid_tag_close | last -%}
          {%- assign liquid_output_chunks = liquid_tag_stripped | split: liquid_output_open -%}
          {%- for liquid_output_chunk in liquid_output_chunks -%}
            {{ liquid_output_chunk | split: liquid_output_close | last }}
          {%- endfor -%}
        {%- endfor -%}
      {%- endcapture -%}
      {%- capture display_excerpt -%}{{ doc.description | default: doc.excerpt | markdownify | strip_html }}{%- endcapture -%}
      {%- capture content_excerpt -%}
        {%- if site.search_full_content == true -%}
          {{ searchable_content | markdownify | strip_html }}
        {%- else -%}
          {{ searchable_content | markdownify | strip_html | truncatewords: 50 }}
        {%- endif -%}
      {%- endcapture -%}
      {%- if doc.header.teaser -%}
        {%- capture teaser -%}{{ doc.header.teaser }}{%- endcapture -%}
      {%- else -%}
        {%- assign teaser = site.teaser -%}
      {%- endif -%}
      {%- assign search_collection = doc.collection | default: "pages" -%}
      {%- if search_entry_started -%},{%- endif -%}
      {
        "title": {{ doc.title | markdownify | strip_html | strip | jsonify }},
        "collection": {{ search_collection | jsonify }},
        "excerpt": {{ display_excerpt | jsonify }},
        "content_excerpt": {{ content_excerpt | strip | jsonify }},
        "categories": {{ doc.categories | jsonify }},
        "tags": {{ doc.tags | jsonify }},
        "search_keywords": {{ doc.search_keywords | jsonify }},
        {%- comment -%} A voyage's places, each named once, with the first frame taken there: [name, city,
        frame], so a place found opens that photograph (the Photobook opens on a frame's #slug). {%- endcomment -%}
        {%- if doc.gallery_name -%}
          {%- assign photo_key = doc.gallery_name | replace: "/", "_" -%}
          {%- assign seen_places = "|" -%}
        "places": [
          {%- for photo in site.data.photo_manifests[photo_key].photos -%}
            {%- if photo.place.name -%}
              {%- capture place_key -%}|{{ photo.place.name }}|{%- endcapture -%}
              {%- unless seen_places contains place_key -%}
                {%- unless seen_places == "|" -%},{%- endunless -%}
                [{{ photo.place.name | jsonify }},{{ photo.place.city | default: "" | jsonify }},{{ photo.slug | jsonify }}]
                {%- assign seen_places = seen_places | append: place_key -%}
              {%- endunless -%}
            {%- endif -%}
          {%- endfor -%}
        ],
        {%- endif -%}
        "url": {{ doc.url | relative_url | jsonify }},
        "teaser": {{ teaser | relative_url | jsonify }}
      }
      {%- assign search_entry_started = true -%}
    {%- endfor -%}
  {%- endfor -%}
  {%- comment -%} Every page a reader can open at a folder's address, unless it says `search: false` (the
  sitemap's own `sitemap: false` does not keep a page out of search). Only a page written in Markdown is
  searched by its words too. An index (layout archive: /posts/, /voyage/, /tags/) holds the list of its
  entries, which would match every entry's name; an HTML page (Palette, Reverie, the Utilities) is drawn
  by its script and its source is notes for whoever works on it. Both are found by their title, and by
  their line where they have one. {%- endcomment -%}
  {%- for doc in site.pages -%}
    {%- assign last = doc.url | slice: -1 -%}
    {%- assign ext = doc.path | split: "." | last -%}
    {%- unless doc.search == false or last != "/" -%}
    {%- capture display_excerpt -%}{{ doc.description | default: doc.excerpt | default: doc.seo_description | markdownify | strip_html }}{%- endcapture -%}
    {%- if doc.layout == "archive" or ext != "md" -%}
      {%- assign content_excerpt = "" -%}
    {%- else -%}
      {%- capture searchable_content -%}
        {%- assign liquid_tag_chunks = doc.content | split: liquid_tag_open -%}
        {%- for liquid_tag_chunk in liquid_tag_chunks -%}
          {%- assign liquid_tag_stripped = liquid_tag_chunk | split: liquid_tag_close | last -%}
          {%- assign liquid_output_chunks = liquid_tag_stripped | split: liquid_output_open -%}
          {%- for liquid_output_chunk in liquid_output_chunks -%}
            {{ liquid_output_chunk | split: liquid_output_close | last }}
          {%- endfor -%}
        {%- endfor -%}
      {%- endcapture -%}
      {%- capture content_excerpt -%}
        {%- if site.search_full_content == true -%}
          {{ searchable_content | markdownify | strip_html }}
        {%- else -%}
          {{ searchable_content | markdownify | strip_html | truncatewords: 50 }}
        {%- endif -%}
      {%- endcapture -%}
    {%- endif -%}
    {%- if doc.header.teaser -%}
      {%- capture teaser -%}{{ doc.header.teaser }}{%- endcapture -%}
    {%- else -%}
      {%- assign teaser = site.teaser -%}
    {%- endif -%}
    {%- assign search_collection = "pages" -%}
    {%- if search_entry_started -%},{%- endif -%}
    {
      "title": {{ doc.title | markdownify | strip_html | strip | jsonify }},
      "collection": {{ search_collection | jsonify }},
      "excerpt": {{ display_excerpt | jsonify }},
      "content_excerpt": {{ content_excerpt | strip | jsonify }},
      "categories": {{ doc.categories | jsonify }},
      "tags": {{ doc.tags | jsonify }},
      "search_keywords": {{ doc.search_keywords | jsonify }},
      "url": {{ doc.url | relative_url | jsonify }},
      "teaser": {{ teaser | relative_url | jsonify }}
    }
    {%- assign search_entry_started = true -%}
    {%- endunless -%}
  {%- endfor -%}
];

function searchNormalizeKeywords(value) {
  if (Array.isArray(value)) {
    return value.map(function(keyword) {
      return String(keyword || "").trim();
    }).filter(Boolean).join(" ");
  }

  if (typeof value === "string") {
    return value.trim();
  }

  return "";
}

function searchExtractCjkTerms(text) {
  var cjkRuns = String(text || "").match(/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+/g) || [];
  var seen = {};
  var terms = [];

  cjkRuns.forEach(function(run) {
    var value = String(run || "");
    if (!value) return;

    if (value.length === 1) {
      if (!seen[value]) {
        seen[value] = true;
        terms.push(value);
      }
      return;
    }

    if (!seen[value]) {
      seen[value] = true;
      terms.push(value);
    }

    for (var index = 0; index < value.length - 1; index++) {
      var bigram = value.slice(index, index + 2);
      if (!seen[bigram]) {
        seen[bigram] = true;
        terms.push(bigram);
      }
    }
  });

  return terms;
}

// A page type's mark, as a search result shows it beside its word (the owner, 2026-12-02, I009).
// The marks (_data/type_marks.yml, shared with Home's Recent Updates) are Phosphor Icons, bold weight (https://phosphoricons.com), under the MIT licence:
// MIT License
//
// Copyright (c) 2023 Phosphor Icons
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
// Drawn at 16 px, their line is the site's 1.5 px ($icon-line).
var searchTypeMarks = {{ site.data.type_marks | jsonify }};

function searchGetResultTypeMeta(collection) {
  var normalizedCollection = String(collection || "").toLowerCase();

  if (normalizedCollection === "posts") return { label: "Post", className: "post" };
  if (normalizedCollection === "voyage" || normalizedCollection === "subvoyage") return { label: "Voyage", className: "voyage" };
  if (normalizedCollection === "bestiary") return { label: "Fable", className: "fable" };
  if (normalizedCollection === "portfolio") return { label: "Portfolio", className: "portfolio" };
  return { label: "Other", className: "other" };
}

function searchDecodeEntities(text) {
  var el = document.createElement('textarea');
  el.innerHTML = String(text || '');
  return el.value;
}

function searchNormalizeStoreText(text) {
  var decoded = searchDecodeEntities(text);
  decoded = decoded.replace(/<!--[\s\S]*?-->/g, '');
  decoded = decoded.replace(/<[^>]+>/g, ' ');
  return decoded.replace(/\s+/g, ' ').trim();
}

for (var searchStoreIndex = 0; searchStoreIndex < store.length; searchStoreIndex++) {
  var searchEntry = store[searchStoreIndex];
  if (!searchEntry) continue;

  if (searchEntry.title) {
    searchEntry.title = searchNormalizeStoreText(searchEntry.title);
  }
  if (searchEntry.excerpt) {
    searchEntry.excerpt = searchNormalizeStoreText(searchEntry.excerpt);
  }
  if (searchEntry.content_excerpt) {
    searchEntry.content_excerpt = searchNormalizeStoreText(searchEntry.content_excerpt);
  }

  var normalizedKeywords = searchNormalizeKeywords(searchEntry.search_keywords);
  searchEntry.search_keywords = normalizedKeywords;

  var cjkSourceParts = [
    searchEntry.title,
    searchEntry.excerpt,
    searchEntry.content_excerpt,
    normalizedKeywords,
    Array.isArray(searchEntry.tags) ? searchEntry.tags.join(" ") : searchEntry.tags,
    Array.isArray(searchEntry.categories) ? searchEntry.categories.join(" ") : searchEntry.categories
  ].filter(Boolean);

  searchEntry.cjk_terms = searchExtractCjkTerms(cjkSourceParts.join(" ")).join(" ");
  searchEntry.result_type = searchGetResultTypeMeta(searchEntry.collection);
}

var searchTagPalette = {{ site.data.tag_colours.post_tag_colours | jsonify }};
var voyageTagPalette = {{ site.data.tag_colours.voyage_tag_colours | jsonify }};

for (var voyageTag in voyageTagPalette) {
  if (voyageTagPalette.hasOwnProperty(voyageTag)) {
    searchTagPalette[voyageTag] = voyageTagPalette[voyageTag];
  }
}

function searchEscapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, function(character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    }[character];
  });
}

function searchGetDisplayExcerpt(entry) {
  if (!entry) return "";
  return entry.excerpt || entry.content_excerpt || "";
}

// As written: it is escaped where it is marked (searchHighlightText, lunr-en.js). Chinese, which has no
// spaces between its words, is cut at about as many characters as `limit` words would set.
function searchTrimExcerpt(text, limit) {
  var words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  var cut = words.length <= limit ? words.join(" ") : words.slice(0, limit).join(" ") + "…";
  var chars = Array.from(cut);
  var hanLimit = limit * 3;
  if (/[\u3400-\u9FFF]/.test(cut) && chars.length > hanLimit) cut = chars.slice(0, hanLimit).join("") + "…";
  return cut;
}

// A tag as a reader names it: its words without the emoji before them ("🐮Ox" is "ox"). A tag is found
// by this, whichever way it was written.
function searchTagKey(tag) {
  return String(tag || "").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "").toLowerCase();
}

function searchTagsOf(entry) {
  return Array.isArray(entry && entry.tags) ? entry.tags : (entry && entry.tags ? [entry.tags] : []);
}

// As a post's tags are drawn (_includes/tag-list.html): the emoji for the eye, the bare name for the ear.
// In search a tag narrows the results to the pages that carry it (lunr-en.js), pressed while it does.
function searchRenderTags(entry, active) {
  var tags = searchTagsOf(entry);
  if (!tags.length) return "";
  var items = tags.map(function(tag) {
    var chars = Array.from(String(tag || ""));
    var emoji = chars.shift() || "";
    var name = chars.join("").replace(/\uFE0F/g, "").trim();
    var key = searchTagKey(tag);
    return '<button type="button" class="page__taxonomy-item" data-search-tag="' + searchEscapeHtml(key) + '" aria-pressed="' + (active.indexOf(key) >= 0) + '">' +
      '<span class="page__taxonomy-emoji" aria-hidden="true">' + searchEscapeHtml(emoji) + '\uFE0F</span>' +
      searchEscapeHtml(name) +
      '</button>';
  }).join('<span class="sep"> </span>');
  return '<div class="page__taxonomy" role="group" aria-label="Narrow to a tag">' + items + '</div>';
}
