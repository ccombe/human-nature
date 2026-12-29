// SPDX-License-Identifier: MIT
// On-demand content bridge injected strictly via activeTab / per-site permission + chrome.scripting.
// Extracts page/selection text and highlights matched findings inline in the page HTML
// with numbered reference pills [1] and hover/click citation popovers.

(() => {
  // If an active bridge from this exact extension instance is already listening, keep it.
  // If the extension was reloaded (old chrome.runtime.id became undefined), replace cleanly.
  if (typeof window.__hnPageBridgeAlive === "function") {
    try {
      if (window.__hnPageBridgeAlive()) return;
    } catch {
      // Old context invalidated; proceed to reinstall cleanly.
    }
    try {
      window.__hnPageBridgeTeardown?.();
    } catch {}
  }

  const STYLE_ID = "hn-highlight-styles";
  const POPOVER_ID = "hn-floating-popover";
  const SKIP_TAGS = new Set([
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "TEXTAREA",
    "INPUT",
    "SELECT",
    "OPTION",
    "CODE",
    "PRE",
    "SVG",
    "MATH",
    "CANVAS",
    "IFRAME",
    "NAV",
    "FOOTER",
  ]);
  const BLOCK_TAGS = new Set([
    "ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "DD", "DIV", "DL", "DT",
    "FIGCAPTION", "FIGURE", "H1", "H2", "H3", "H4", "H5", "H6", "HEADER",
    "HR", "LI", "MAIN", "OL", "P", "PRE", "SECTION", "TABLE", "TD", "TH",
    "TR", "UL",
  ]);

  let activeFindings = [];
  let popoverEl = null;
  let popoverHideTimer = null;

  function ensureStyles() {
    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    style.textContent = `
      mark.hn-mark {
        color: inherit !important;
        padding: 1px 3px !important;
        border-radius: 3px !important;
        cursor: pointer !important;
        box-decoration-break: clone !important;
        -webkit-box-decoration-break: clone !important;
        transition: background-color 140ms ease, box-shadow 140ms ease !important;
      }
      mark.hn-mark[data-hn-grade="robust"] {
        background: rgba(16, 185, 129, 0.28) !important;
        border-bottom: 2px solid #059669 !important;
      }
      mark.hn-mark[data-hn-grade="context-dependent"] {
        background: rgba(245, 158, 11, 0.30) !important;
        border-bottom: 2px solid #d97706 !important;
      }
      mark.hn-mark[data-hn-grade="contested-or-failed"] {
        background: rgba(225, 29, 72, 0.28) !important;
        border-bottom: 2px solid #e11d48 !important;
      }
      mark.hn-mark.hn-pulse {
        box-shadow: 0 0 0 4px rgba(225, 29, 72, 0.45) !important;
      }
      sup.hn-ref-pill {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        font-family: ui-sans-serif, system-ui, -apple-system, sans-serif !important;
        font-size: 10px !important;
        font-weight: 700 !important;
        line-height: 1 !important;
        padding: 2px 5px !important;
        margin-left: 3px !important;
        border-radius: 999px !important;
        color: #ffffff !important;
        vertical-align: super !important;
        cursor: pointer !important;
        user-select: none !important;
        text-decoration: none !important;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2) !important;
      }
      sup.hn-ref-pill[data-hn-grade="robust"] { background: #059669 !important; }
      sup.hn-ref-pill[data-hn-grade="context-dependent"] { background: #d97706 !important; }
      sup.hn-ref-pill[data-hn-grade="contested-or-failed"] { background: #e11d48 !important; }
      #${POPOVER_ID} {
        position: fixed !important;
        z-index: 2147483647 !important;
        width: 330px !important;
        max-width: calc(100vw - 24px) !important;
        background: #ffffff !important;
        color: #0f172a !important;
        border: 1px solid #cbd5e1 !important;
        border-radius: 10px !important;
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.22) !important;
        padding: 12px 14px !important;
        font-family: ui-sans-serif, system-ui, -apple-system, sans-serif !important;
        font-size: 13px !important;
        line-height: 1.45 !important;
        display: none;
        text-align: left !important;
      }
      #${POPOVER_ID} .hn-pop-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      #${POPOVER_ID} .hn-pop-title {
        font-weight: 700;
        font-size: 13px;
        color: #0f172a;
      }
      #${POPOVER_ID} .hn-pop-badge {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        padding: 2px 6px;
        border-radius: 999px;
        white-space: nowrap;
      }
      #${POPOVER_ID} .hn-pop-badge.robust { background: #d1fae5; color: #065f46; }
      #${POPOVER_ID} .hn-pop-badge.context-dependent { background: #fef3c7; color: #92400e; }
      #${POPOVER_ID} .hn-pop-badge.contested-or-failed { background: #ffe4e6; color: #9f1239; }
      #${POPOVER_ID} .hn-pop-body {
        color: #334155;
        margin: 0 0 8px 0;
      }
      #${POPOVER_ID} .hn-pop-cite {
        font-size: 11px;
        color: #475569;
        border-top: 1px solid #f1f5f9;
        padding-top: 6px;
        margin-bottom: 8px;
        word-break: break-word;
      }
      #${POPOVER_ID} .hn-pop-cite a {
        color: #be123c;
        text-decoration: underline;
      }
      #${POPOVER_ID} .hn-pop-actions {
        display: flex;
        justify-content: flex-end;
      }
      #${POPOVER_ID} .hn-pop-btn {
        background: #0f172a;
        color: #ffffff;
        border: none;
        border-radius: 6px;
        padding: 4px 9px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
    `;
  }

  function ensurePopover() {
    if (popoverEl && document.body.contains(popoverEl)) return popoverEl;
    const existing = document.getElementById(POPOVER_ID);
    if (existing) existing.remove();
    popoverEl = document.createElement("div");
    popoverEl.id = POPOVER_ID;
    popoverEl.setAttribute("role", "tooltip");
    popoverEl.addEventListener("mouseenter", () => {
      if (popoverHideTimer) clearTimeout(popoverHideTimer);
    });
    popoverEl.addEventListener("mouseleave", scheduleHidePopover);
    document.body.appendChild(popoverEl);
    return popoverEl;
  }

  function scheduleHidePopover() {
    if (popoverHideTimer) clearTimeout(popoverHideTimer);
    popoverHideTimer = setTimeout(() => {
      if (popoverEl) popoverEl.style.display = "none";
    }, 200);
  }

  function showPopover(anchorEl, index) {
    const finding = activeFindings[index];
    if (!finding) return;
    if (popoverHideTimer) clearTimeout(popoverHideTimer);
    const pop = ensurePopover();
    pop.textContent = "";

    const head = document.createElement("div");
    head.className = "hn-pop-head";

    const title = document.createElement("span");
    title.className = "hn-pop-title";
    title.textContent = `[${index + 1}] ${finding.name || finding.id}`;

    const badge = document.createElement("span");
    const grade = finding.evidence_grade || "context-dependent";
    badge.className = `hn-pop-badge ${grade}`;
    badge.textContent = grade;

    head.append(title, badge);
    pop.appendChild(head);

    const body = document.createElement("p");
    body.className = "hn-pop-body";
    body.textContent = finding.explanation || finding.mechanism || "";
    pop.appendChild(body);

    if (finding.primary_citation) {
      const cite = document.createElement("div");
      cite.className = "hn-pop-cite";
      cite.textContent = finding.primary_citation.replace(/\s*https?:\/\/doi\.org\/\S+/i, "");
      if (finding.primary_doi) {
        cite.appendChild(document.createTextNode(" "));
        const link = document.createElement("a");
        link.href = `https://doi.org/${finding.primary_doi}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = `doi:${finding.primary_doi} ↗`;
        cite.appendChild(link);
      }
      pop.appendChild(cite);
    }

    const actions = document.createElement("div");
    actions.className = "hn-pop-actions";
    const btn = document.createElement("button");
    btn.className = "hn-pop-btn";
    btn.type = "button";
    btn.textContent = "Focus card in Side Panel";
    btn.addEventListener("click", () => {
      chrome.runtime.sendMessage({ type: "HN_PAGE_HIGHLIGHT_CLICKED", index }).catch(() => {});
      pop.style.display = "none";
    });
    actions.appendChild(btn);
    pop.appendChild(actions);

    pop.style.display = "block";
    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const top =
      rect.bottom + popRect.height + 10 < window.innerHeight
        ? rect.bottom + 8
        : Math.max(8, rect.top - popRect.height - 8);
    const left = Math.min(
      Math.max(12, rect.left),
      Math.max(12, window.innerWidth - popRect.width - 12)
    );
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
  }

  function clearHighlights() {
    document.querySelectorAll("sup.hn-ref-pill").forEach((el) => el.remove());
    document.querySelectorAll("mark.hn-mark").forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      parent.removeChild(mark);
      parent.normalize();
    });
    if (popoverEl) popoverEl.style.display = "none";
    activeFindings = [];
  }

  function normalizeChar(ch) {
    if (ch === "\u2018" || ch === "\u2019" || ch === "\u2032") return "'";
    if (ch === "\u201C" || ch === "\u201D" || ch === "\u2033") return '"';
    if (ch === "\u2013" || ch === "\u2014") return "-";
    if (/\s/.test(ch)) return " ";
    return ch.toLowerCase();
  }

  function normalizeString(str) {
    let out = "";
    let prevSpace = true;
    for (let i = 0; i < str.length; i++) {
      const c = normalizeChar(str[i]);
      if (c === " ") {
        if (!prevSpace) {
          out += " ";
          prevSpace = true;
        }
      } else {
        out += c;
        prevSpace = false;
      }
    }
    return out.trim();
  }

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    if (el === document.body || el === document.documentElement) return true;
    const style = window.getComputedStyle(el);
    if (!style || style.display === "none" || style.visibility === "hidden") return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 || rect.height > 0;
  }

  function nearestBlockAncestor(node) {
    let el = node.parentElement;
    while (el && el !== document.body) {
      if (BLOCK_TAGS.has(el.tagName)) return el;
      el = el.parentElement;
    }
    return document.body;
  }

  function collectVisibleTextNodes(root) {
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        let p = node.parentElement;
        while (p && p !== root.parentElement) {
          if (
            SKIP_TAGS.has(p.tagName) ||
            p.id === POPOVER_ID ||
            p.classList?.contains("hn-ref-pill") ||
            p.classList?.contains("hn-mark")
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentElement;
        }
        return isElementVisible(node.parentElement)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      },
    });
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    return nodes;
  }

  /**
   * Builds TWO synchronized indexes over all visible text nodes in `root`:
   * 1. `norm` + `normMap`: whitespace/quote normalized text (NO fake spaces between inline tags!)
   * 2. `words`: array of `{ word, startNorm, endNorm }` for punctuation-insensitive & fuzzy matching
   */
  function buildDocumentIndex(root) {
    const textNodes = collectVisibleTextNodes(root);
    let norm = "";
    const map = [];
    let prevSpace = true;
    let prevBlock = null;

    for (const node of textNodes) {
      const block = nearestBlockAncestor(node);
      // Insert a separating space ONLY when crossing into a new block element.
      if (prevBlock && block !== prevBlock && !prevSpace) {
        norm += " ";
        map.push(null);
        prevSpace = true;
      }
      prevBlock = block;

      const val = node.nodeValue;
      for (let i = 0; i < val.length; i++) {
        const c = normalizeChar(val[i]);
        if (c === " ") {
          if (!prevSpace) {
            norm += " ";
            map.push({ node, offset: i });
            prevSpace = true;
          }
        } else {
          norm += c;
          map.push({ node, offset: i });
          prevSpace = false;
        }
      }
    }

    // Build alphanumeric word list referencing exact positions in `norm` / `map`
    const words = [];
    const wordRx = /[a-z0-9]+/g;
    let m;
    while ((m = wordRx.exec(norm))) {
      words.push({
        word: m[0],
        start: m.index,
        end: m.index + m[0].length,
      });
    }

    return { norm, map, words };
  }

  function tokenizeWords(str) {
    return (normalizeString(str).match(/[a-z0-9]+/g) || []);
  }

  /**
   * 4-tier resilient quote locator returning `{ start, end }` in `docIndex.norm`:
   * Tier 1: Exact normalized substring
   * Tier 2: Exact punctuation-insensitive word sequence
   * Tier 3: Longest exact sub-sequence (5+ words) if model ellipsized/trimmed quote
   * Tier 4: Best sliding word-overlap window (>= 55% content-word overlap)
   */
  function findQuoteRange(rawQuote, docIndex) {
    const cleaned = String(rawQuote || "")
      .replace(/^[>"'\u201C\u2018\s]+|[>"'\u201D\u2019\s]+$/g, "")
      .trim();
    const target = normalizeString(cleaned);
    if (target.length < 6) return null;

    // Tier 1: Exact normalized substring
    const exactPos = docIndex.norm.indexOf(target);
    if (exactPos !== -1) {
      return { start: exactPos, end: exactPos + target.length };
    }

    const qWords = tokenizeWords(cleaned);
    const dWords = docIndex.words;
    if (qWords.length === 0 || dWords.length === 0) return null;

    // Helper: find contiguous exact word sequence `needle` in `dWords`
    const findWordSeq = (needle) => {
      if (needle.length === 0 || needle.length > dWords.length) return null;
      const first = needle[0];
      for (let i = 0; i <= dWords.length - needle.length; i++) {
        if (dWords[i].word !== first) continue;
        let ok = true;
        for (let j = 1; j < needle.length; j++) {
          if (dWords[i + j].word !== needle[j]) {
            ok = false;
            break;
          }
        }
        if (ok) {
          return {
            start: dWords[i].start,
            end: dWords[i + needle.length - 1].end,
          };
        }
      }
      return null;
    };

    // Tier 2: Exact word sequence (ignores curly quotes, em-dashes, commas, periods)
    const exactWordMatch = findWordSeq(qWords);
    if (exactWordMatch) return exactWordMatch;

    // Tier 3: Prefix / suffix / ellipsis-split contiguous anchor (down to 4 words)
    if (qWords.length >= 5) {
      const tryLengths = [
        Math.min(12, qWords.length - 1),
        8,
        6,
        5,
        4,
      ].filter((n, idx, arr) => n >= 4 && n < qWords.length && arr.indexOf(n) === idx);

      for (const len of tryLengths) {
        // Try prefix, middle, and suffix slices
        const starts = [0, Math.floor((qWords.length - len) / 2), qWords.length - len];
        for (const s of starts) {
          const hit = findWordSeq(qWords.slice(s, s + len));
          if (hit) return hit;
        }
      }
    }

    // Tier 4: Best sliding window overlap for minor model paraphrasing
    const STOP = new Set([
      "the", "and", "for", "that", "this", "with", "from", "are", "was", "were",
      "have", "has", "had", "not", "but", "you", "your", "our", "its", "can",
      "will", "all", "one", "out", "into", "about", "more", "than", "just",
    ]);
    const contentQ = qWords.filter((w) => w.length >= 3 && !STOP.has(w));
    const targetSet = new Set(contentQ.length >= 3 ? contentQ : qWords);
    if (targetSet.size < 3) return null;

    const winSize = Math.min(dWords.length, Math.max(qWords.length, 8));
    let bestScore = 0;
    let bestStart = -1;
    let bestEnd = -1;

    for (let i = 0; i <= dWords.length - winSize; i++) {
      let hits = 0;
      const seen = new Set();
      for (let j = i; j < i + winSize; j++) {
        const w = dWords[j].word;
        if (targetSet.has(w) && !seen.has(w)) {
          seen.add(w);
          hits++;
        }
      }
      const score = hits / targetSet.size;
      if (score > bestScore) {
        bestScore = score;
        bestStart = i;
        bestEnd = i + winSize - 1;
      }
    }

    if (bestScore >= 0.55 && bestStart !== -1) {
      return {
        start: dWords[bestStart].start,
        end: dWords[bestEnd].end,
      };
    }

    return null;
  }

  /**
   * Safely wraps each text-node slice using `splitText()` (never throws on complex ranges).
   */
  function wrapRange(map, startIdx, endIdx, findingIndex, grade) {
    const segments = [];
    for (let i = startIdx; i < endIdx; i++) {
      const entry = map[i];
      if (!entry || !entry.node) continue;
      const last = segments[segments.length - 1];
      if (last && last.node === entry.node && entry.offset >= last.end) {
        last.end = entry.offset + 1;
      } else if (!last || last.node !== entry.node) {
        segments.push({ node: entry.node, start: entry.offset, end: entry.offset + 1 });
      }
    }

    let lastMark = null;
    for (let s = segments.length - 1; s >= 0; s--) {
      const seg = segments[s];
      const node = seg.node;
      if (!node || !node.parentNode) continue;
      const len = node.nodeValue.length;
      const start = Math.max(0, Math.min(seg.start, len));
      const end = Math.max(start, Math.min(seg.end, len));
      if (start >= end) continue;

      try {
        let targetNode = node;
        if (end < len) targetNode.splitText(end);
        if (start > 0) targetNode = targetNode.splitText(start);

        const mark = document.createElement("mark");
        mark.className = "hn-mark";
        mark.dataset.hnIndex = String(findingIndex);
        mark.dataset.hnGrade = grade;
        mark.setAttribute("tabindex", "0");
        mark.addEventListener("mouseenter", () => showPopover(mark, findingIndex));
        mark.addEventListener("mouseleave", scheduleHidePopover);
        mark.addEventListener("click", (e) => {
          e.stopPropagation();
          showPopover(mark, findingIndex);
          chrome.runtime
            .sendMessage({ type: "HN_PAGE_HIGHLIGHT_CLICKED", index: findingIndex })
            .catch(() => {});
        });

        targetNode.parentNode.insertBefore(mark, targetNode);
        mark.appendChild(targetNode);
        if (s === segments.length - 1) lastMark = mark;
      } catch (err) {
        console.warn("[human-nature] Segment wrap skipped:", err);
      }
    }

    if (lastMark && lastMark.parentNode) {
      const pill = document.createElement("sup");
      pill.className = "hn-ref-pill";
      pill.dataset.hnIndex = String(findingIndex);
      pill.dataset.hnGrade = grade;
      pill.textContent = `[${findingIndex + 1}]`;
      pill.title = `human-nature reference #${findingIndex + 1}`;
      pill.addEventListener("mouseenter", () => showPopover(pill, findingIndex));
      pill.addEventListener("mouseleave", scheduleHidePopover);
      pill.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showPopover(pill, findingIndex);
        chrome.runtime
          .sendMessage({ type: "HN_PAGE_HIGHLIGHT_CLICKED", index: findingIndex })
          .catch(() => {});
      });
      lastMark.parentNode.insertBefore(pill, lastMark.nextSibling);
      return true;
    }
    return false;
  }

  function applyHighlights(findings) {
    clearHighlights();
    ensureStyles();
    activeFindings = Array.isArray(findings) ? findings : [];

    const matchedIndices = [];
    const primaryRoot =
      document.querySelector("article") ||
      document.querySelector("main") ||
      document.querySelector('[role="main"]') ||
      document.body;

    // Re-index cleanly before each finding because splitText mutates text nodes.
    activeFindings.forEach((finding, idx) => {
      const roots =
        primaryRoot === document.body ? [document.body] : [primaryRoot, document.body];
      let matched = false;
      for (const root of roots) {
        const docIndex = buildDocumentIndex(root);
        const range = findQuoteRange(finding.quote, docIndex);
        if (range) {
          const ok = wrapRange(
            docIndex.map,
            range.start,
            range.end,
            idx,
            finding.evidence_grade || "context-dependent"
          );
          if (ok) {
            matchedIndices.push(idx);
            matched = true;
            break;
          }
        }
      }
      if (!matched) {
        console.info(`[human-nature] Could not locate quote #${idx + 1} in DOM:`, finding.quote);
      }
    });

    // Gently scroll the first highlight into view if none are currently visible.
    if (matchedIndices.length > 0) {
      const firstMark = document.querySelector(`mark.hn-mark[data-hn-index="${matchedIndices[0]}"]`);
      if (firstMark) {
        const rect = firstMark.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight) {
          firstMark.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }

    return { matchedCount: matchedIndices.length, matchedIndices };
  }

  function scrollToHighlight(index) {
    const target = document.querySelector(`mark.hn-mark[data-hn-index="${index}"]`);
    if (!target) return { found: false };
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    document.querySelectorAll("mark.hn-mark.hn-pulse").forEach((m) => m.classList.remove("hn-pulse"));
    document.querySelectorAll(`mark.hn-mark[data-hn-index="${index}"]`).forEach((m) => {
      m.classList.add("hn-pulse");
      setTimeout(() => m.classList.remove("hn-pulse"), 1800);
    });
    showPopover(target, index);
    return { found: true };
  }

  function extractPageContent() {
    const selection = (window.getSelection()?.toString() || "").trim();
    const root =
      document.querySelector("article") ||
      document.querySelector("main") ||
      document.querySelector('[role="main"]') ||
      document.body;

    const blocks = Array.from(
      root.querySelectorAll("h1, h2, h3, h4, p, li, blockquote, figcaption")
    ).filter((el) => {
      if (el.closest("nav, footer, aside, script, style, noscript")) return false;
      if (el.id === POPOVER_ID || el.closest(`#${POPOVER_ID}`)) return false;
      return isElementVisible(el);
    });

    const seen = new Set();
    const paragraphs = [];
    for (const el of blocks) {
      const txt = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt.length < 15 || seen.has(txt)) continue;
      seen.add(txt);
      paragraphs.push(txt);
    }

    const fullText =
      paragraphs.length > 0
        ? paragraphs.join("\n\n")
        : (root.innerText || "").replace(/\n{3,}/g, "\n\n").trim();

    return {
      title: document.title || "",
      url: location.href,
      selection,
      text: fullText.slice(0, 28000),
      wordCount: fullText ? fullText.split(/\s+/).length : 0,
    };
  }

  function handleMessage(msg, _sender, sendResponse) {
    if (!msg || typeof msg.type !== "string") return;
    if (msg.type === "HN_EXTRACT") {
      sendResponse(extractPageContent());
      return true;
    }
    if (msg.type === "HN_APPLY_HIGHLIGHTS") {
      sendResponse(applyHighlights(msg.findings));
      return true;
    }
    if (msg.type === "HN_CLEAR_HIGHLIGHTS") {
      clearHighlights();
      sendResponse({ cleared: true });
      return true;
    }
    if (msg.type === "HN_SCROLL_TO_HIGHLIGHT") {
      sendResponse(scrollToHighlight(msg.index));
      return true;
    }
  }

  chrome.runtime.onMessage.addListener(handleMessage);

  window.__hnPageBridgeAlive = () => Boolean(chrome.runtime?.id);
  window.__hnPageBridgeTeardown = () => {
    try {
      chrome.runtime.onMessage.removeListener(handleMessage);
    } catch {}
    clearHighlights();
  };
})();
