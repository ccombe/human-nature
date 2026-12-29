// SPDX-License-Identifier: MIT
// On-demand content bridge injected strictly via activeTab + chrome.scripting.
// Extracts page/selection text and highlights matched findings inline with
// numbered reference pills and hover/click citation popovers.

(() => {
  if (window.__hnPageBridgeInstalled) return;
  window.__hnPageBridgeInstalled = true;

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
    "BUTTON",
    "NAV",
    "HEADER",
    "FOOTER",
  ]);
  const BLOCK_SELECTOR = "article p, article li, article h1, article h2, article h3, article h4, article blockquote, main p, main li, main h1, main h2, main h3, main h4, main blockquote, p, li, h1, h2, h3, h4, blockquote, td, th, figcaption";

  let activeFindings = [];
  let popoverEl = null;
  let popoverHideTimer = null;

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      mark.hn-mark {
        color: inherit !important;
        padding: 0 2px;
        border-radius: 3px;
        cursor: pointer;
        transition: background-color 140ms ease, box-shadow 140ms ease;
      }
      mark.hn-mark[data-hn-grade="robust"] {
        background: rgba(16, 185, 129, 0.22) !important;
        border-bottom: 2px solid #059669 !important;
      }
      mark.hn-mark[data-hn-grade="context-dependent"] {
        background: rgba(245, 158, 11, 0.24) !important;
        border-bottom: 2px solid #d97706 !important;
      }
      mark.hn-mark[data-hn-grade="contested-or-failed"] {
        background: rgba(225, 29, 72, 0.22) !important;
        border-bottom: 2px solid #e11d48 !important;
      }
      mark.hn-mark.hn-pulse {
        box-shadow: 0 0 0 3px rgba(225, 29, 72, 0.45) !important;
      }
      sup.hn-ref-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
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
      }
      sup.hn-ref-pill[data-hn-grade="robust"] { background: #059669 !important; }
      sup.hn-ref-pill[data-hn-grade="context-dependent"] { background: #d97706 !important; }
      sup.hn-ref-pill[data-hn-grade="contested-or-failed"] { background: #e11d48 !important; }
      #${POPOVER_ID} {
        position: fixed;
        z-index: 2147483647;
        width: 320px;
        max-width: calc(100vw - 24px);
        background: #ffffff;
        color: #0f172a;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        box-shadow: 0 12px 32px rgba(15, 23, 42, 0.18);
        padding: 12px 14px;
        font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
        font-size: 13px;
        line-height: 1.45;
        display: none;
        text-align: left;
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
    document.head.appendChild(style);
  }

  function ensurePopover() {
    if (popoverEl && document.body.contains(popoverEl)) return popoverEl;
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
    }, 180);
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
      cite.textContent = finding.primary_citation;
      if (finding.primary_doi) {
        cite.appendChild(document.createTextNode(" "));
        const link = document.createElement("a");
        link.href = `https://doi.org/${finding.primary_doi}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "DOI ↗";
        cite.appendChild(link);
      }
      pop.appendChild(cite);
    }

    const actions = document.createElement("div");
    actions.className = "hn-pop-actions";
    const btn = document.createElement("button");
    btn.className = "hn-pop-btn";
    btn.type = "button";
    btn.textContent = "View full card in Side Panel";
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

  // Normalize punctuation & whitespace while recording each normalized char's
  // exact source { node, offset } so highlights work across inline elements.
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

  function collectTextNodes(root) {
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        let p = node.parentElement;
        while (p && p !== root.parentElement) {
          if (SKIP_TAGS.has(p.tagName) || p.id === POPOVER_ID || p.classList?.contains("hn-ref-pill")) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentElement;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    return nodes;
  }

  function buildBlockIndex(block) {
    const textNodes = collectTextNodes(block);
    let norm = "";
    const map = [];
    let prevSpace = true;

    for (const node of textNodes) {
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
      if (!prevSpace) {
        norm += " ";
        map.push({ node, offset: Math.max(0, val.length - 1) });
        prevSpace = true;
      }
    }
    return { norm: norm.trimEnd(), map };
  }

  function wrapMatch(map, startIdx, endIdx, findingIndex, grade) {
    // Group contiguous characters belonging to the same text node.
    const segments = [];
    for (let i = startIdx; i < endIdx; i++) {
      const entry = map[i];
      if (!entry) continue;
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
      if (!seg.node.parentNode) continue;
      const maxLen = seg.node.nodeValue.length;
      const start = Math.max(0, Math.min(seg.start, maxLen));
      const end = Math.max(start, Math.min(seg.end, maxLen));
      if (start === end) continue;

      const range = document.createRange();
      range.setStart(seg.node, start);
      range.setEnd(seg.node, end);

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

      try {
        range.surroundContents(mark);
        if (s === segments.length - 1) lastMark = mark;
      } catch {
        // Fallback if partial node split failed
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

    const container =
      document.querySelector("article") ||
      document.querySelector("main") ||
      document.body;
    const rawBlocks = Array.from(container.querySelectorAll(BLOCK_SELECTOR));
    const blocks = rawBlocks.length > 0 ? rawBlocks : [container];

    const matchedIndices = [];

    activeFindings.forEach((finding, idx) => {
      const rawQuote = (finding.quote || "").replace(/^[>"'\u201C\s]+|[>"'\u201D\s]+$/g, "");
      const target = normalizeString(rawQuote);
      if (target.length < 8) return;

      // Try full quote first, then fallback to a crisp 70-char prefix if truncated/ellipsized.
      const candidates = [target];
      if (target.includes("...")) {
        const parts = target.split("...").map((p) => p.trim()).filter((p) => p.length >= 16);
        candidates.push(...parts);
      } else if (target.length > 90) {
        candidates.push(target.slice(0, 75).trim());
      }

      let found = false;
      for (const cand of candidates) {
        if (found) break;
        for (const block of blocks) {
          if (!block.isConnected || block.offsetParent === null) continue;
          const { norm, map } = buildBlockIndex(block);
          const pos = norm.indexOf(cand);
          if (pos !== -1) {
            const ok = wrapMatch(
              map,
              pos,
              pos + cand.length,
              idx,
              finding.evidence_grade || "context-dependent"
            );
            if (ok) {
              matchedIndices.push(idx);
              found = true;
              break;
            }
          }
        }
      }
    });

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
      if (el.closest("nav, footer, header, aside, script, style, noscript")) return false;
      if (el.id === POPOVER_ID || el.closest(`#${POPOVER_ID}`)) return false;
      return el.offsetParent !== null;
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

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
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
  });
})();
