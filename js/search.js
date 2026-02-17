/**
 * Client-Side Search for RDS 202 Textbook
 * Provides Cmd/Ctrl+K search modal across all chapters and appendices
 */
(function() {
    "use strict";

    // Determine base path relative to current page
    var basePath = "";
    var path = window.location.pathname;
    if (path.indexOf("/chapters/") !== -1 || path.indexOf("/appendices/") !== -1) {
        basePath = "../";
    }

    // ── Inject Search UI ──
    function createSearchUI() {
        // Search trigger button (injected into navbar)
        var navbar = document.querySelector(".navbar, .site-nav");
        if (navbar) {
            var btn = document.createElement("button");
            btn.className = "search-trigger";
            btn.setAttribute("aria-label", "Search textbook");
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span class="search-trigger__text">Search</span><kbd class="search-trigger__kbd">' + (navigator.platform.indexOf("Mac") > -1 ? "\u2318" : "Ctrl") + 'K</kbd>';
            navbar.appendChild(btn);
            btn.addEventListener("click", openSearch);
        }

        // Search modal overlay
        var overlay = document.createElement("div");
        overlay.className = "search-overlay";
        overlay.id = "search-overlay";
        overlay.innerHTML =
            '<div class="search-modal" role="dialog" aria-label="Search textbook">' +
                '<div class="search-modal__header">' +
                    '<svg class="search-modal__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                    '<input type="text" id="search-input" class="search-modal__input" placeholder="Search chapters, topics, glossary terms\u2026" autocomplete="off" spellcheck="false">' +
                    '<kbd class="search-modal__esc">Esc</kbd>' +
                '</div>' +
                '<div class="search-modal__results" id="search-results"></div>' +
                '<div class="search-modal__footer">Type to search &middot; <kbd>&uarr;</kbd><kbd>&darr;</kbd> to navigate &middot; <kbd>Enter</kbd> to open</div>' +
            '</div>';
        document.body.appendChild(overlay);

        // Close on overlay click
        overlay.addEventListener("click", function(e) {
            if (e.target === overlay) closeSearch();
        });
    }

    // ── Inject Styles ──
    function injectStyles() {
        var css = document.createElement("style");
        css.textContent =
            /* Trigger button */
            '.search-trigger{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);border-radius:8px;padding:5px 12px;color:rgba(255,255,255,0.85);font-size:0.8125rem;cursor:pointer;transition:all 0.15s;margin-left:auto;font-family:inherit;}' +
            '.search-trigger:hover{background:rgba(255,255,255,0.2);color:#fff;}' +
            '.search-trigger__text{font-weight:500;}' +
            '.search-trigger__kbd{font-family:var(--font-mono,monospace);font-size:0.6875rem;background:rgba(255,255,255,0.15);padding:1px 5px;border-radius:4px;color:rgba(255,255,255,0.7);}' +
            '.site-nav .search-trigger{background:rgba(0,0,0,0.06);border-color:rgba(0,0,0,0.1);color:var(--color-neutral-600,#555);}' +
            '.site-nav .search-trigger:hover{background:rgba(0,0,0,0.1);color:var(--color-neutral-900,#222);}' +
            '.site-nav .search-trigger__kbd{background:rgba(0,0,0,0.06);color:var(--color-neutral-500,#777);}' +
            /* Overlay */
            '.search-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.45);backdrop-filter:blur(4px);z-index:9999;display:none;justify-content:center;padding-top:min(20vh,140px);}' +
            '.search-overlay.active{display:flex;}' +
            /* Modal */
            '.search-modal{background:#fff;border-radius:14px;width:90%;max-width:580px;max-height:70vh;display:flex;flex-direction:column;box-shadow:0 16px 70px rgba(0,0,0,0.35);overflow:hidden;align-self:flex-start;}' +
            '.search-modal__header{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid #eee;}' +
            '.search-modal__icon{flex-shrink:0;color:#999;}' +
            '.search-modal__input{flex:1;border:none;outline:none;font-size:1rem;font-family:inherit;color:#222;background:transparent;}' +
            '.search-modal__input::placeholder{color:#aaa;}' +
            '.search-modal__esc{font-family:var(--font-mono,monospace);font-size:0.65rem;padding:2px 6px;background:#f0f0f0;border:1px solid #ddd;border-radius:4px;color:#888;flex-shrink:0;}' +
            /* Results */
            '.search-modal__results{overflow-y:auto;flex:1;padding:6px;}' +
            '.search-result{display:block;padding:10px 14px;border-radius:8px;cursor:pointer;text-decoration:none;color:inherit;transition:background 0.1s;}' +
            '.search-result:hover,.search-result.active{background:#f0f5ff;}' +
            '.search-result__title{font-weight:600;font-size:0.9rem;color:#1a1a2e;margin-bottom:2px;}' +
            '.search-result__section{font-size:0.8rem;color:#555;margin-bottom:2px;}' +
            '.search-result__snippet{font-size:0.78rem;color:#888;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}' +
            '.search-result__type{display:inline-block;font-size:0.65rem;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;padding:1px 6px;border-radius:3px;margin-right:6px;}' +
            '.search-result__type--chapter{background:#e8f5e9;color:#2e7d32;}' +
            '.search-result__type--section{background:#e3f2fd;color:#1565c0;}' +
            '.search-result__type--term{background:#fff3e0;color:#e65100;}' +
            '.search-no-results{text-align:center;padding:2rem;color:#999;font-size:0.9rem;}' +
            /* Footer */
            '.search-modal__footer{padding:8px 18px;border-top:1px solid #eee;font-size:0.72rem;color:#aaa;text-align:center;}' +
            '.search-modal__footer kbd{font-family:var(--font-mono,monospace);padding:1px 4px;background:#f5f5f5;border:1px solid #e0e0e0;border-radius:3px;font-size:0.65rem;}' +
            /* Match highlight */
            '.search-match{background:#fef3cd;border-radius:2px;padding:0 1px;}' +
            '@media(max-width:600px){.search-trigger__text,.search-trigger__kbd{display:none;}.search-trigger{padding:5px 8px;}}';
        document.head.appendChild(css);
    }

    // ── Search Logic ──
    var activeIndex = -1;

    function performSearch(query) {
        var resultsContainer = document.getElementById("search-results");
        if (!resultsContainer) return;

        if (!query || query.length < 2) {
            resultsContainer.innerHTML = '<div class="search-no-results">Start typing to search across all chapters and appendices</div>';
            activeIndex = -1;
            return;
        }

        var index = window.SEARCH_INDEX || [];
        var results = [];
        var q = query.toLowerCase();
        var terms = q.split(/\s+/).filter(function(t) { return t.length > 0; });

        // Score and collect results
        index.forEach(function(page) {
            var titleLower = page.title.toLowerCase();

            // Check page title match
            var titleScore = 0;
            terms.forEach(function(t) {
                if (titleLower.indexOf(t) !== -1) titleScore += 10;
            });
            if (titleScore > 0) {
                results.push({type: "chapter", score: titleScore, title: page.title, url: basePath + page.url, snippet: "", section: ""});
            }

            // Check sections
            (page.sections || []).forEach(function(sec) {
                var headLower = (sec.heading || "").toLowerCase();
                var snipLower = (sec.snippet || "").toLowerCase();
                var secScore = 0;
                terms.forEach(function(t) {
                    if (headLower.indexOf(t) !== -1) secScore += 8;
                    if (snipLower.indexOf(t) !== -1) secScore += 3;
                });
                if (secScore > 0) {
                    results.push({type: "section", score: secScore, title: page.title, section: sec.heading, snippet: sec.snippet || "", url: basePath + page.url + (sec.id ? "#" + sec.id : "")});
                }
            });

            // Check glossary terms
            (page.terms || []).forEach(function(term) {
                var termLower = (term.term || "").toLowerCase();
                var defLower = (term.definition || "").toLowerCase();
                var termScore = 0;
                terms.forEach(function(t) {
                    if (termLower.indexOf(t) !== -1) termScore += 12;
                    if (defLower.indexOf(t) !== -1) termScore += 4;
                });
                if (termScore > 0) {
                    results.push({type: "term", score: termScore, title: term.term, section: page.title, snippet: term.definition || "", url: basePath + page.url + "#glossary"});
                }
            });
        });

        // Sort by score descending
        results.sort(function(a, b) { return b.score - a.score; });

        // Limit to top 20
        results = results.slice(0, 20);

        // Render
        if (results.length === 0) {
            resultsContainer.innerHTML = '<div class="search-no-results">No results for &ldquo;' + escapeHTML(query) + '&rdquo;</div>';
            activeIndex = -1;
            return;
        }

        var html = "";
        results.forEach(function(r, i) {
            var typeClass = r.type === "chapter" ? "chapter" : r.type === "term" ? "term" : "section";
            var typeLabel = r.type === "chapter" ? "Chapter" : r.type === "term" ? "Term" : "Section";
            html += '<a href="' + escapeHTML(r.url) + '" class="search-result' + (i === 0 ? ' active' : '') + '" data-index="' + i + '">';
            html += '<div class="search-result__title"><span class="search-result__type search-result__type--' + typeClass + '">' + typeLabel + '</span>' + highlightMatch(escapeHTML(r.title), terms) + '</div>';
            if (r.section) html += '<div class="search-result__section">' + highlightMatch(escapeHTML(r.section), terms) + '</div>';
            if (r.snippet) html += '<div class="search-result__snippet">' + highlightMatch(escapeHTML(r.snippet), terms) + '</div>';
            html += '</a>';
        });
        resultsContainer.innerHTML = html;
        activeIndex = 0;
    }

    function highlightMatch(text, terms) {
        terms.forEach(function(t) {
            if (t.length < 2) return;
            var escaped = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            var regex = new RegExp("(" + escaped + ")", "gi");
            text = text.replace(regex, '<span class="search-match">$1</span>');
        });
        return text;
    }

    function escapeHTML(str) {
        var div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }

    // ── Navigation ──
    function navigateResults(direction) {
        var items = document.querySelectorAll(".search-result");
        if (items.length === 0) return;
        items.forEach(function(el) { el.classList.remove("active"); });
        activeIndex += direction;
        if (activeIndex < 0) activeIndex = items.length - 1;
        if (activeIndex >= items.length) activeIndex = 0;
        items[activeIndex].classList.add("active");
        items[activeIndex].scrollIntoView({block: "nearest"});
    }

    function selectResult() {
        var items = document.querySelectorAll(".search-result");
        if (activeIndex >= 0 && activeIndex < items.length) {
            window.location.href = items[activeIndex].getAttribute("href");
        }
    }

    // ── Open / Close ──
    function openSearch() {
        var overlay = document.getElementById("search-overlay");
        if (!overlay) return;
        overlay.classList.add("active");
        var input = document.getElementById("search-input");
        if (input) { input.value = ""; input.focus(); }
        performSearch("");
    }

    function closeSearch() {
        var overlay = document.getElementById("search-overlay");
        if (overlay) overlay.classList.remove("active");
    }

    // ── Initialize ──
    function init() {
        injectStyles();
        createSearchUI();

        // Keyboard shortcuts
        document.addEventListener("keydown", function(e) {
            // Cmd/Ctrl + K to open
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                openSearch();
            }
            // Esc to close
            if (e.key === "Escape") {
                closeSearch();
            }
        });

        // Input handler
        var input = document.getElementById("search-input");
        if (input) {
            input.addEventListener("input", function() {
                performSearch(this.value);
            });
            input.addEventListener("keydown", function(e) {
                if (e.key === "ArrowDown") { e.preventDefault(); navigateResults(1); }
                if (e.key === "ArrowUp") { e.preventDefault(); navigateResults(-1); }
                if (e.key === "Enter") { e.preventDefault(); selectResult(); }
            });
        }
    }

    // Wait for DOM
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
