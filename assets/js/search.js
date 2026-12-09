/*
 * Site search
 *
 * A small, dependency-free search over /search.json, which Jekyll builds from
 * every page, post and collection item. Open it with the magnifying glass in
 * the header, or press "/" or Ctrl+K anywhere on the site.
 *
 * The search is exposed as window.SiteSearch so a future AI assistant can reuse
 * it, for example to find the pages relevant to a visitor's question:
 *
 *   const hits = await SiteSearch.search("frame theory", 5);
 *   SiteSearch.onQuery(function (query, results) { ... });
 */
(function () {
  "use strict";

  var overlay = document.getElementById("site-search");
  if (!overlay) return;

  var input = document.getElementById("site-search-input");
  var list = document.getElementById("site-search-results");
  var status = overlay.querySelector(".search-overlay__status");
  var closeBtn = overlay.querySelector(".search-overlay__close");
  var toggles = document.querySelectorAll(".search__toggle");

  var TYPE_LABELS = {
    page: "Page",
    posts: "Blog",
    publications: "Publication",
    talks: "Talk",
    teaching: "Teaching",
    portfolio: "Research"
  };
  var MAX_RESULTS = 20;

  var indexPromise = null;
  var listeners = [];
  var active = -1;
  var lastFocus = null;
  var debounce = null;

  // ---------- Index ----------

  function normalize(text) {
    return (text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
  }

  // The index holds text from HTML, so it can still contain entities like &amp;
  var decoder = document.createElement("textarea");
  function decodeEntities(text) {
    if (!text || text.indexOf("&") === -1) return text || "";
    decoder.innerHTML = text;
    return decoder.value;
  }

  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch(overlay.getAttribute("data-index"))
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (docs) {
          return docs.map(function (d) {
            d.title = decodeEntities(d.title);
            d.excerpt = decodeEntities(d.excerpt);
            d.content = decodeEntities(d.content);
            d._title = normalize(d.title);
            // Menu labels (like "CV") count as part of the title
            d._names = [d._title].concat(d.keywords ? [normalize(d.keywords)] : []);
            d._title = d._names.join(" ");
            d._body = normalize(d.excerpt + " " + d.content);
            return d;
          });
        })
        .catch(function (err) {
          indexPromise = null; // allow a retry next time
          throw err;
        });
    }
    return indexPromise;
  }

  function tokenize(query) {
    return normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
  }

  function scoreDoc(doc, terms, phrase) {
    var score = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      var inTitle = doc._title.indexOf(t) !== -1;
      var inBody = doc._body.indexOf(t) !== -1;
      if (!inTitle && !inBody) return 0; // every word must appear somewhere
      if (inTitle) score += 10;
      if (inBody) score += 1 + Math.min(doc._body.split(t).length - 2, 5) * 0.5;
    }
    // The query is exactly a page's title or menu label: put that page first
    if (doc._names.indexOf(phrase) !== -1) score += 100;
    if (phrase.length > 2) {
      if (doc._title.indexOf(phrase) !== -1) score += 20;
      else if (doc._body.indexOf(phrase) !== -1) score += 5;
    }
    return score;
  }

  function search(query, limit) {
    var terms = tokenize(query);
    var phrase = normalize(query).trim();
    return loadIndex().then(function (docs) {
      if (!terms.length) return [];
      return docs
        .map(function (doc) { return { doc: doc, score: scoreDoc(doc, terms, phrase) }; })
        .filter(function (r) { return r.score > 0; })
        .sort(function (a, b) { return b.score - a.score; })
        .slice(0, limit || MAX_RESULTS)
        .map(function (r) {
          return {
            title: r.doc.title,
            url: r.doc.url,
            type: r.doc.type,
            snippet: makeSnippet(r.doc, terms),
            score: r.score
          };
        });
    });
  }

  // ---------- Rendering ----------

  function makeSnippet(doc, terms) {
    var text = (doc.content || doc.excerpt || "").replace(/\s+/g, " ");
    var lower = normalize(text);
    var pos = -1;
    for (var i = 0; i < terms.length && pos === -1; i++) pos = lower.indexOf(terms[i]);
    if (pos === -1) return (doc.excerpt || text).slice(0, 160);
    var start = Math.max(0, pos - 60);
    var snippet = text.slice(start, start + 180);
    return (start > 0 ? "…" : "") + snippet + (start + 180 < text.length ? "…" : "");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function highlight(text, terms) {
    var html = escapeHtml(text);
    if (!terms.length) return html;
    var pattern = terms
      .map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); })
      .sort(function (a, b) { return b.length - a.length; })
      .join("|");
    return html.replace(new RegExp("(" + pattern + ")", "gi"), "<mark>$1</mark>");
  }

  function render(query, results) {
    var terms = tokenize(query);
    list.innerHTML = "";
    active = -1;
    if (!terms.length) {
      status.textContent = "";
      return;
    }
    status.textContent = results.length
      ? results.length + (results.length === 1 ? " result" : " results")
      : "No results for “" + query + "”";

    results.forEach(function (r, i) {
      var li = document.createElement("li");
      li.className = "search-result";
      li.setAttribute("role", "option");
      li.id = "site-search-result-" + i;
      li.innerHTML =
        '<a href="' + escapeHtml(r.url) + '">' +
          '<span class="search-result__type">' + escapeHtml(TYPE_LABELS[r.type] || r.type) + "</span>" +
          '<span class="search-result__title">' + highlight(r.title, terms) + "</span>" +
          '<span class="search-result__snippet">' + highlight(r.snippet, terms) + "</span>" +
        "</a>";
      list.appendChild(li);
    });
  }

  function setActive(i) {
    var items = list.children;
    if (!items.length) return;
    if (active >= 0 && items[active]) items[active].classList.remove("is-active");
    active = (i + items.length) % items.length;
    items[active].classList.add("is-active");
    items[active].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", items[active].id);
  }

  function runQuery() {
    var query = input.value;
    search(query).then(function (results) {
      if (query !== input.value) return; // a newer query is on its way
      render(query, results);
      listeners.forEach(function (fn) {
        try { fn(query, results); } catch (e) { console.error(e); }
      });
    }, function () {
      status.textContent = "Search is unavailable right now. Please try again.";
    });
  }

  // ---------- Open / close ----------

  function open(initial) {
    if (!overlay.hidden) return;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add("search-open");
    toggles.forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    if (typeof initial === "string") input.value = initial;
    input.focus();
    input.select();
    loadIndex().then(function () { if (input.value) runQuery(); }, function () {});
  }

  function close() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.documentElement.classList.remove("search-open");
    toggles.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // ---------- Events ----------

  toggles.forEach(function (b) { b.addEventListener("click", function () { open(); }); });
  closeBtn.addEventListener("click", close);

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) close();
  });

  input.addEventListener("input", function () {
    clearTimeout(debounce);
    debounce = setTimeout(runQuery, 120);
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter") {
      e.preventDefault();
      var target = list.children[active >= 0 ? active : 0];
      if (target) window.location.href = target.querySelector("a").href;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) { close(); return; }
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) ||
      document.activeElement.isContentEditable;
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      open();
    }
  });

  // Support links like /?q=frames that open the search with a query filled in.
  var params = new URLSearchParams(window.location.search);
  if (params.get("q")) open(params.get("q"));

  // ---------- Public API (for a future AI assistant) ----------

  window.SiteSearch = {
    search: search,
    open: open,
    close: close,
    onQuery: function (fn) { if (typeof fn === "function") listeners.push(fn); }
  };
})();
