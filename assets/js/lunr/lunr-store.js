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
        {%- if doc.layout == "archive" -%}
          {%- comment -%} An index (/voyage/) is found by its title and line, as the pages' archives below
          are: its text is the list of what it holds, which matched every voyage's name. {%- endcomment -%}
        {%- elsif site.search_full_content == true -%}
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
      {%- if search_collection == "posts" -%}
        {%- assign tag_palette = site.data.tag_colours.post_tag_colours -%}
        {%- assign tag_base_path = site.tag_archive.path | relative_url -%}
      {%- else -%}
        {%- assign tag_palette = site.data.tag_colours.voyage_tag_colours -%}
        {%- assign tag_base_path = site.tag_voyage.path | relative_url -%}
      {%- endif -%}
      {%- if search_entry_started -%},{%- endif -%}
      {
        "title": {{ doc.title | jsonify }},
        "collection": {{ search_collection | jsonify }},
        "excerpt": {{ display_excerpt | jsonify }},
        "content_excerpt": {{ content_excerpt | strip | jsonify }},
        "categories": {{ doc.categories | jsonify }},
        "tags": {{ doc.tags | jsonify }},
        "search_keywords": {{ doc.search_keywords | jsonify }},
        "search_tags": [
          {%- for tag in doc.tags -%}
            {%- assign tag_colour = tag_palette[tag] -%}
            {%- capture tag_url -%}{{ tag_base_path }}#{{ tag | slugify }}{%- endcapture -%}
            {
              "label": {{ tag | jsonify }},
              "url": {{ tag_url | jsonify }},
              "color": {%- if tag_colour -%}{{ tag_colour | append: 'bf' | jsonify }}{%- else -%}""{%- endif -%}
            }{%- unless forloop.last -%},{%- endunless -%}
          {%- endfor -%}
        ],
        "url": {{ doc.url | relative_url | jsonify }},
        "teaser": {{ teaser | relative_url | jsonify }}
      }
      {%- assign search_entry_started = true -%}
    {%- endfor -%}
  {%- endfor -%}
  {%- for doc in site.pages -%}
    {%- unless doc.search == false or doc.url != "/" and doc.url != "/publications/" and doc.url != "/portfolio/" and doc.url != "/talks/" and doc.url != "/cv/" -%}
    {%- capture display_excerpt -%}{{ doc.description | default: doc.excerpt | markdownify | strip_html }}{%- endcapture -%}
    {%- if doc.layout == "archive" -%}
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
    {%- assign tag_palette = site.data.tag_colours.voyage_tag_colours -%}
    {%- assign tag_base_path = site.tag_voyage.path | relative_url -%}
    {%- if search_entry_started -%},{%- endif -%}
    {
      "title": {{ doc.title | jsonify }},
      "collection": {{ search_collection | jsonify }},
      "excerpt": {{ display_excerpt | jsonify }},
      "content_excerpt": {{ content_excerpt | strip | jsonify }},
      "categories": {{ doc.categories | jsonify }},
      "tags": {{ doc.tags | jsonify }},
      "search_keywords": {{ doc.search_keywords | jsonify }},
      "search_tags": [
        {%- for tag in doc.tags -%}
          {%- assign tag_colour = tag_palette[tag] -%}
          {%- capture tag_url -%}{{ tag_base_path }}#{{ tag | slugify }}{%- endcapture -%}
          {
            "label": {{ tag | jsonify }},
            "url": {{ tag_url | jsonify }},
            "color": {%- if tag_colour -%}{{ tag_colour | append: 'bf' | jsonify }}{%- else -%}""{%- endif -%}
          }{%- unless forloop.last -%},{%- endunless -%}
        {%- endfor -%}
      ],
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
// The marks are Phosphor Icons, bold weight (https://phosphoricons.com), under the MIT licence:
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
var searchTypeMarks = {
  post: "<path d=\"M212,76H32A12,12,0,0,0,20,88v48a100.24,100.24,0,0,0,26.73,68H32a12,12,0,0,0,0,24H208a12,12,0,0,0,0-24H193.27a100.75,100.75,0,0,0,20-32A44,44,0,0,0,256,128v-8A44.05,44.05,0,0,0,212,76Zm-16,60a76.27,76.27,0,0,1-42,68H86a76.27,76.27,0,0,1-42-68V100H196Zm36-8a20,20,0,0,1-12.57,18.55A97.17,97.17,0,0,0,220,136V101.68A20,20,0,0,1,232,120ZM68,48V24a12,12,0,0,1,24,0V48a12,12,0,0,1-24,0Zm40,0V24a12,12,0,0,1,24,0V48a12,12,0,0,1-24,0Zm40,0V24a12,12,0,0,1,24,0V48a12,12,0,0,1-24,0Z\"/>",
  voyage: "<path d=\"M251.81,29.89a12,12,0,0,0-13.92-9.7l-224,40A12,12,0,0,0,16,84a11.77,11.77,0,0,0,2.12-.19L116,66.33V92H64a36,36,0,0,0-36,36v64a36,36,0,0,0,36,36H192a36,36,0,0,0,36-36V128a36,36,0,0,0-36-36H140V62.05L242.11,43.81A12,12,0,0,0,251.81,29.89ZM108,156V116h40v40ZM64,116H84v40H52V128A12,12,0,0,1,64,116Zm128,88H64a12,12,0,0,1-12-12V180H204v12A12,12,0,0,1,192,204Zm12-76v28H172V116h20A12,12,0,0,1,204,128Z\"/>",
  fable: "<path d=\"M224.11,31.92A68,68,0,0,0,128,31.87l-70.12,69.3A19.91,19.91,0,0,0,52,115.31V187L23.52,215.51a12,12,0,0,0,17,17L69,204H140.7a19.87,19.87,0,0,0,14.15-5.86l.05,0,69.21-70A68.06,68.06,0,0,0,224.11,31.92Zm-79.21,17A44,44,0,0,1,210,108H165l27.52-27.51a12,12,0,0,0-17-17L124,115V69.54ZM76,117l24-23.72V139L76,163Zm63,63H93l48-48h45.5Z\"/>",
  portfolio: "<path d=\"M190,115.31,217.21,89.7l.26-.26a36,36,0,0,0-50.91-50.91c-.09.08-.17.17-.26.26L140.69,66,60.1,36.71A12,12,0,0,0,47.52,39.5l-24,24A12,12,0,0,0,25.34,82l59.83,39.88L75,132H56a12,12,0,0,0-8.48,3.51l-24,24a12,12,0,0,0,4,19.62l35.23,14.1,14.06,35.14.09.22a12,12,0,0,0,19.76,3.7l23.81-23.81A12,12,0,0,0,124,200V181l10.13-10.13L174,230.65a12,12,0,0,0,18.47,1.83l24-24a12,12,0,0,0,2.79-12.59Zm-4.11,89.85L146,145.33a12,12,0,0,0-8.8-5.28A11.66,11.66,0,0,0,136,140a12,12,0,0,0-8.49,3.52l-24,24A12,12,0,0,0,100,176v19l-7.62,7.62-9.24-23.1a12,12,0,0,0-6.69-6.69l-23.1-9.24L61,156H80a12,12,0,0,0,8.48-3.51l24-24A12,12,0,0,0,110.66,110L50.84,70.12l8.24-8.25,80.83,29.39a12,12,0,0,0,12.84-3.05l30.89-32.82a12,12,0,0,1,17,17l-32.82,30.89a12,12,0,0,0-3.06,12.84l29.4,80.82Z\"/>",
  other: "<path d=\"M223.65,29.53a20,20,0,0,0-21.79,4.34c-.2.2-.39.4-.57.61l-15,17.3a115.34,115.34,0,0,0-116.5,0l-15-17.3c-.18-.21-.37-.41-.57-.61A20,20,0,0,0,20,48v88c0,55.14,48.45,100,108,100s108-44.86,108-100V48A20,20,0,0,0,223.65,29.53ZM212,136c0,38.22-31.35,69.93-72,75.21V197l12.49-12.49a12,12,0,0,0-17-17L128,175l-7.51-7.52a12,12,0,0,0-17,17L116,197v14.24c-40.65-5.28-72-37-72-75.21V58.74L58.54,75.47a12,12,0,0,0,16.21,1.76A86,86,0,0,1,96,65.74V88a12,12,0,0,0,24,0V60.35q4-.35,8-.35t8,.35V88a12,12,0,0,0,24,0V65.74a86.2,86.2,0,0,1,21.25,11.49,12,12,0,0,0,16.21-1.76L212,58.74Zm-112,4a16,16,0,1,1-16-16A16,16,0,0,1,100,140Zm88,0a16,16,0,1,1-16-16A16,16,0,0,1,188,140Z\"/>"
};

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

// As written: it is escaped where it is marked (searchHighlightText, lunr-en.js).
function searchTrimExcerpt(text, limit) {
  var words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  if (words.length <= limit) return words.join(" ");
  return words.slice(0, limit).join(" ") + "…";
}

function searchRenderTags(entry) {
  if (!entry || !Array.isArray(entry.search_tags) || !entry.search_tags.length) return "";

  // As a post's tags are (_includes/tag-list.html): the emoji (the tag's first character) for the eye,
  // the bare name for the ear, in the one ink every tag wears; no box round them (each keeps its hairline) and no mark before.
  var items = entry.search_tags.map(function(tag) {
    var chars = Array.from(String(tag.label || ""));
    var emoji = chars.shift() || "";
    var name = chars.join("").replace(/\uFE0F/g, "").trim();
    return '<a href="' + searchEscapeHtml(tag.url) + '" class="page__taxonomy-item" rel="tag">' +
      '<span class="page__taxonomy-emoji" aria-hidden="true">' + searchEscapeHtml(emoji) + '\uFE0F</span>' +
      searchEscapeHtml(name) +
      '</a>';
  }).join('<span class="sep"> </span>');

  return '<div class="page__taxonomy"><span itemprop="keywords">' +
    items +
    '</span></div>';
}
