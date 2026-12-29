// SPDX-License-Identifier: MIT
// Side Panel controller for human-nature MV3 extension (strict TypeScript).

import { runLocalPreScan } from "./prescan.js";
import { PROVIDER_DEFAULTS, runLLMAnalysis } from "./llm.js";
import {
  checkChromeAIAvailability,
  prepareChromeAIModel,
  runChromeAIAnalysis,
} from "./chrome-ai.js";
import type {
  AnalysisResult,
  ChromeAIAvailability,
  CompiledCatalog,
  EngineMode,
  ExtensionSettings,
  ExtractedPage,
  HighlightResult,
  Lens,
  PageBridgeMessage,
  PendingIntent,
  ProviderId,
  RuntimeBroadcastMessage,
} from "./types.js";

const DEFAULT_SETTINGS: ExtensionSettings = {
  engineMode: "auto",
  provider: "openai",
  model: PROVIDER_DEFAULTS.openai.model,
  endpoint: PROVIDER_DEFAULTS.openai.endpoint,
  apiKey: "",
  highlightPage: true,
};

interface OriginGrantError extends Error {
  needsOriginGrant?: string[];
  hostname?: string;
}

interface PageMeta {
  title: string;
  url: string;
}

let catalog: CompiledCatalog | null = null;
let settings: ExtensionSettings = { ...DEFAULT_SETTINGS };
let currentLens: Lens = "decode";
let activeTabId: number | null = null;
let activeAbortController: AbortController | null = null;
let chromeAIState: ChromeAIAvailability = {
  supported: false,
  status: "unavailable",
  reason: "",
};

const $ = <T extends HTMLElement = HTMLElement>(sel: string): T | null =>
  document.querySelector<T>(sel);

function setStatus(
  msg: string,
  {
    isError = false,
    actionLabel = "",
    onAction = null,
  }: { isError?: boolean; actionLabel?: string; onAction?: (() => void) | null } = {}
): void {
  const el = $("#status-banner");
  if (!el) return;
  if (!msg) {
    el.classList.add("hidden");
    el.classList.remove("error");
    el.textContent = "";
    return;
  }
  el.textContent = "";
  const span = document.createElement("span");
  span.textContent = msg;
  el.appendChild(span);
  if (actionLabel && typeof onAction === "function") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary btn-sm";
    btn.style.marginTop = "6px";
    btn.style.display = "inline-block";
    btn.textContent = actionLabel;
    btn.addEventListener("click", onAction);
    el.appendChild(document.createElement("br"));
    el.appendChild(btn);
  }
  el.classList.remove("hidden");
  el.classList.toggle("error", isError);
}

function setButtonsBusy(busy: boolean): void {
  ["#btn-scan-page", "#btn-scan-selection", "#btn-scan-paste"].forEach((id) => {
    const btn = $<HTMLButtonElement>(id);
    if (btn) btn.disabled = busy;
  });
}

function resolveActiveEngine(): "chrome-ai" | "byok" | "local" {
  const hasBYOK =
    settings.provider === "custom" || Boolean(settings.apiKey.trim());

  if (settings.engineMode === "local") return "local";
  if (settings.engineMode === "chrome-ai") return "chrome-ai";
  if (settings.engineMode === "byok") return "byok";

  if (hasBYOK && settings.provider !== "custom") return "byok";
  if (chromeAIState.status === "available" || chromeAIState.status === "downloadable") {
    return "chrome-ai";
  }
  if (hasBYOK) return "byok";
  return "local";
}

function updateEngineHint(): void {
  const el = $("#engine-hint");
  if (!el) return;
  const engine = resolveActiveEngine();
  const hl = settings.highlightPage ? "ON" : "OFF";
  if (engine === "chrome-ai") {
    el.textContent = `Active engine: Chrome Built-in AI (Gemini Nano, on-device) · Inline highlights ${hl}`;
  } else if (engine === "byok") {
    el.textContent = `Active engine: ${settings.provider} (${settings.model}) · Inline highlights ${hl}`;
  } else {
    el.textContent = `Active engine: Offline Pre-Scan (enable Chrome Built-in AI above or add a key in Settings for deep semantic coaching)`;
  }
}

function renderChromeAIStatus(): void {
  const dot = $("#chrome-ai-dot");
  const label = $("#chrome-ai-label");
  const actionBtn = $<HTMLButtonElement>("#btn-chrome-ai-action");
  const setupEl = $("#chrome-ai-setup");
  if (!dot || !label || !actionBtn || !setupEl) return;

  dot.className = "status-dot";
  actionBtn.classList.add("hidden");
  setupEl.classList.add("hidden");

  if (chromeAIState.status === "available") {
    dot.classList.add("ready");
    label.textContent = "Chrome Built-in AI (Gemini Nano) · Ready on-device";
  } else if (chromeAIState.status === "downloadable") {
    dot.classList.add("download");
    label.textContent = "Chrome Built-in AI (Gemini Nano) · Ready to download";
    actionBtn.textContent = "Download";
    actionBtn.disabled = false;
    actionBtn.classList.remove("hidden");
  } else if (chromeAIState.status === "downloading") {
    dot.classList.add("download");
    label.textContent = "Chrome Built-in AI · Downloading Gemini Nano...";
  } else {
    dot.classList.add("unavailable");
    label.textContent = "Chrome Built-in AI · Not enabled yet";
    setupEl.classList.remove("hidden");
  }
  updateEngineHint();
}

async function refreshChromeAIStatus(): Promise<void> {
  chromeAIState = await checkChromeAIAvailability();
  renderChromeAIStatus();
}

// --- Active tab bridge ---
async function getActiveTab(): Promise<chrome.tabs.Tab | null> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab ?? null;
}

function getOriginPattern(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return `${u.origin}/*`;
  } catch {
    return null;
  }
}

function isHostPermissionError(err: unknown): boolean {
  const m = String(err instanceof Error ? err.message : err);
  return /Cannot access contents of the page|Missing host permission|manifest must request permission/i.test(
    m
  );
}

async function ensureBridge(tabId: number, tabUrl = ""): Promise<void> {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["src/page-bridge.js"],
    });
  } catch (err) {
    if (!isHostPermissionError(err)) throw err;
    const originPattern = getOriginPattern(tabUrl);
    if (!chrome.permissions?.request) throw err;

    const originsToRequest = originPattern
      ? [originPattern]
      : ["https://*/*", "http://*/*"];
    const hostLabel = originPattern ? new URL(tabUrl).hostname : "this site";

    let granted = false;
    try {
      granted = await chrome.permissions.request({ origins: originsToRequest });
    } catch {
      granted = false;
    }
    if (!granted) {
      const permErr: OriginGrantError = new Error(
        `Site access is needed for ${hostLabel} so the Side Panel can read and highlight this tab.`
      );
      permErr.needsOriginGrant = originsToRequest;
      permErr.hostname = hostLabel;
      throw permErr;
    }
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["src/page-bridge.js"],
    });
  }
}

async function sendToTab<T = unknown>(
  tabId: number,
  message: PageBridgeMessage,
  tabUrl = ""
): Promise<T> {
  await ensureBridge(tabId, tabUrl);
  return chrome.tabs.sendMessage<PageBridgeMessage, T>(tabId, message);
}

// --- Rendering results ---
function formatMarkdownExport(result: AnalysisResult, meta: PageMeta): string {
  const lines = [
    `# human-nature Analysis: ${meta.title || "Untitled"}`,
    meta.url ? `- **Source:** ${meta.url}` : "",
    `- **Lens:** ${currentLens} | **Genre:** ${result.genre} | **Engine:** ${result.engine}`,
    "",
  ].filter((l) => l !== "");

  if (result.what_works_well) {
    lines.push(`> **What works well:** ${result.what_works_well}`, "");
  }
  if (result.clean || result.findings.length === 0) {
    lines.push("No strong bias signals found.", "");
  } else {
    result.findings.forEach((f, i) => {
      lines.push(`## ${i + 1}. ${f.name} (\`${f.evidence_grade}\`)`);
      lines.push(`> "${f.quote}"`, "");
      lines.push(`- **Cue:** ${f.cue || "—"}`);
      lines.push(`- **Mechanism:** ${f.explanation}`);
      if (f.boundary_note) lines.push(`- **Boundary condition:** ${f.boundary_note}`);
      if (f.counter_frame) lines.push(`- **Neutral counter-frame:** ${f.counter_frame}`);
      if (f.rewrites.length > 0) {
        lines.push("- **Rewrite options:**");
        f.rewrites.forEach((r) => {
          lines.push(`  - *${r.label ?? "Option"}:* ${r.text ?? ""} (${r.tradeoff ?? ""})`);
        });
      }
      if (f.primary_citation) {
        lines.push(`- **Primary evidence:** ${f.primary_citation}`);
      }
      lines.push("");
    });
  }
  if (result.synthesis) lines.push(`**Synthesis:** ${result.synthesis}`);
  return lines.join("\n");
}

function renderResults(
  result: AnalysisResult,
  meta: PageMeta,
  highlightInfo: HighlightResult | null
): void {
  const container = $("#results-container");
  if (!container) return;
  container.textContent = "";

  const socraticMode = Boolean($<HTMLInputElement>("#opt-socratic")?.checked);

  const summary = document.createElement("div");
  summary.className = "summary-bar";

  const metaRow = document.createElement("div");
  metaRow.className = "summary-meta";
  const chips = [result.genre || "Text", `Lens: ${currentLens}`, result.engine];
  if (highlightInfo && result.findings.length > 0) {
    chips.push(
      `Highlighted ${highlightInfo.matchedCount}/${result.findings.length} on page`
    );
  }
  chips.forEach((label) => {
    const chip = document.createElement("span");
    chip.className = "meta-chip";
    chip.textContent = label;
    metaRow.appendChild(chip);
  });
  summary.appendChild(metaRow);

  if (result.synthesis) {
    const syn = document.createElement("p");
    syn.className = "summary-text";
    syn.textContent = result.synthesis;
    summary.appendChild(syn);
  }

  if (result.what_works_well) {
    const ww = document.createElement("div");
    ww.className = "works-well";
    ww.textContent = `What works well: ${result.what_works_well}`;
    summary.appendChild(ww);
  }

  const actions = document.createElement("div");
  actions.className = "summary-actions";
  const countText = document.createElement("span");
  countText.className = "meta-chip";
  countText.textContent =
    result.findings.length === 0
      ? "Clean — no strong bias signals"
      : `${result.findings.length} finding${result.findings.length === 1 ? "" : "s"}`;

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "btn btn-secondary btn-sm";
  copyBtn.textContent = "Copy Markdown";
  copyBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(formatMarkdownExport(result, meta));
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = "Copy Markdown";
    }, 1500);
  });
  actions.append(countText, copyBtn);
  summary.appendChild(actions);
  container.appendChild(summary);

  if (result.clean || result.findings.length === 0) {
    const cleanBox = document.createElement("div");
    cleanBox.className = "empty-state";
    const t = document.createElement("p");
    t.className = "empty-title";
    t.textContent = "No strong bias signals found";
    const c = document.createElement("p");
    c.className = "empty-copy";
    c.textContent =
      result.engine === "local-prescan"
        ? "No myth citations or regex-level framing cues fired locally. Enable Chrome Built-in AI above or add a BYOK key in Settings for deep semantic analysis."
        : "The text looks well-calibrated for its genre without major cognitive distortion signals.";
    cleanBox.append(t, c);

    if (result.rawOutput) {
      const dbg = document.createElement("details");
      dbg.className = "sources-details";
      dbg.style.textAlign = "left";
      const s = document.createElement("summary");
      s.textContent = "Inspect raw model output";
      const pre = document.createElement("pre");
      pre.style.whiteSpace = "pre-wrap";
      pre.style.fontSize = "10.5px";
      pre.style.maxHeight = "160px";
      pre.style.overflow = "auto";
      pre.textContent = result.rawOutput;
      dbg.append(s, pre);
      cleanBox.appendChild(dbg);
    }
    container.appendChild(cleanBox);
    container.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const matchedSet = new Set(highlightInfo?.matchedIndices ?? []);

  const jumpToFinding = (idx: number, scrollCard = true): void => {
    document
      .querySelectorAll(".index-row.active")
      .forEach((r) => r.classList.remove("active"));
    $(`.index-row[data-index-idx="${idx}"]`)?.classList.add("active");

    document
      .querySelectorAll(".finding-card.focused")
      .forEach((c) => c.classList.remove("focused"));
    const cardEl = $(`.finding-card[data-card-index="${idx}"]`);
    if (cardEl) {
      cardEl.classList.add("focused");
      if (scrollCard) {
        cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    if (matchedSet.has(idx) && activeTabId !== null) {
      sendToTab(
        activeTabId,
        { type: "HN_SCROLL_TO_HIGHLIGHT", index: idx },
        meta.url
      ).catch((err) => console.warn("[human-nature] Scroll to highlight failed:", err));
    }
  };

  // Clickable Findings Index for instant navigation on both the page and side panel
  const indexBox = document.createElement("nav");
  indexBox.className = "findings-index";
  indexBox.setAttribute("aria-label", "Findings index");

  const indexHead = document.createElement("div");
  indexHead.className = "findings-index-head";
  const indexTitle = document.createElement("span");
  indexTitle.textContent = "Jump to highlight";
  const indexSub = document.createElement("span");
  indexSub.textContent =
    matchedSet.size > 0
      ? `${matchedSet.size} linked on page`
      : `${result.findings.length} in panel`;
  indexHead.append(indexTitle, indexSub);
  indexBox.appendChild(indexHead);

  const indexList = document.createElement("div");
  indexList.className = "findings-index-list";

  result.findings.forEach((f, idx) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "index-row";
    row.dataset.indexIdx = String(idx);
    row.title = matchedSet.has(idx)
      ? "Scroll page to highlighted text & focus card"
      : "Jump to card in Side Panel";

    const num = document.createElement("span");
    num.className = `ref-num ${f.evidence_grade}`;
    num.textContent = String(idx + 1);

    const body = document.createElement("div");
    body.className = "index-row-body";

    const rTitle = document.createElement("div");
    rTitle.className = "index-row-title";
    rTitle.textContent = socraticMode ? `Excerpt #${idx + 1} (Socratic)` : f.name;

    const rQuote = document.createElement("div");
    rQuote.className = "index-row-quote";
    rQuote.textContent = `"${f.quote}"`;

    body.append(rTitle, rQuote);

    const jump = document.createElement("span");
    jump.className = "index-row-jump";
    jump.textContent = matchedSet.has(idx) ? "On page ↗" : "Card ↓";

    row.append(num, body, jump);
    row.addEventListener("click", () => jumpToFinding(idx, true));
    indexList.appendChild(row);
  });

  indexBox.appendChild(indexList);
  container.appendChild(indexBox);

  result.findings.forEach((f, idx) => {
    const card = document.createElement("article");
    card.className = "finding-card";
    card.dataset.cardIndex = String(idx);

    const head = document.createElement("div");
    head.className = "card-head";

    const titleWrap = document.createElement("div");
    titleWrap.className = "card-title-wrap";

    const num = document.createElement("span");
    num.className = `ref-num ${f.evidence_grade}`;
    num.textContent = String(idx + 1);

    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = socraticMode ? `Excerpt #${idx + 1} (Socratic Prompt)` : f.name;

    titleWrap.append(num, title);

    const badge = document.createElement("span");
    badge.className = `grade-badge ${f.evidence_grade}`;
    badge.textContent = socraticMode ? "hidden" : f.evidence_grade;

    head.append(titleWrap, badge);
    card.appendChild(head);

    const quoteBox = document.createElement("blockquote");
    quoteBox.className = `quote-box ${f.evidence_grade}${matchedSet.has(idx) && activeTabId !== null ? " clickable" : ""}`;
    const qText = document.createElement("div");
    qText.textContent = `"${f.quote}"`;
    quoteBox.appendChild(qText);

    if (matchedSet.has(idx) && activeTabId !== null) {
      quoteBox.title = "Click to jump to this highlighted passage on the page";
      quoteBox.addEventListener("click", () => jumpToFinding(idx, false));
      const qFoot = document.createElement("div");
      qFoot.className = "quote-footer";
      const locBtn = document.createElement("button");
      locBtn.type = "button";
      locBtn.className = "btn btn-ghost btn-sm";
      locBtn.textContent = "Locate on page ↗";
      locBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToFinding(idx, false);
      });
      qFoot.appendChild(locBtn);
      quoteBox.appendChild(qFoot);
    }
    card.appendChild(quoteBox);

    const revealWrap = document.createElement("div");

    if (socraticMode) {
      const soc = document.createElement("div");
      soc.className = "socratic-box";
      const q = document.createElement("p");
      q.className = "card-text";
      q.textContent =
        f.socratic_question ||
        "What mental shortcut is this phrasing inviting the reader to take?";
      const revBtn = document.createElement("button");
      revBtn.type = "button";
      revBtn.className = "btn btn-secondary btn-sm";
      revBtn.textContent = "Reveal mechanism & citations";
      revBtn.addEventListener("click", () => {
        title.textContent = f.name;
        badge.textContent = f.evidence_grade;
        const idxTitle = $(`.index-row[data-index-idx="${idx}"] .index-row-title`);
        if (idxTitle) idxTitle.textContent = f.name;
        revealWrap.classList.remove("hidden");
        revBtn.remove();
      });
      soc.append(q, revBtn);
      card.appendChild(soc);
      revealWrap.classList.add("hidden");
    }

    if (f.cue) {
      const cueLbl = document.createElement("div");
      cueLbl.className = "card-section-label";
      cueLbl.textContent = "Cue";
      const cueTxt = document.createElement("p");
      cueTxt.className = "card-text";
      cueTxt.textContent = f.cue;
      revealWrap.append(cueLbl, cueTxt);
    }

    const mechLbl = document.createElement("div");
    mechLbl.className = "card-section-label";
    mechLbl.textContent =
      f.usage_mode === "warn-on-citation" ? "Replication Reality" : "What's Happening";
    const mechTxt = document.createElement("p");
    mechTxt.className = "card-text";
    mechTxt.textContent = f.explanation;
    revealWrap.append(mechLbl, mechTxt);

    if (f.boundary_note) {
      const bnd = document.createElement("div");
      bnd.className = "boundary-note";
      bnd.textContent = `Boundary condition: ${f.boundary_note}`;
      revealWrap.appendChild(bnd);
    }

    if (f.counter_frame) {
      const cfLbl = document.createElement("div");
      cfLbl.className = "card-section-label";
      cfLbl.textContent =
        f.usage_mode === "warn-on-citation"
          ? "What to Say Instead"
          : "Neutral Counter-Frame";
      const cfTxt = document.createElement("p");
      cfTxt.className = "card-text";
      cfTxt.textContent = f.counter_frame;
      revealWrap.append(cfLbl, cfTxt);
    }

    if (f.rewrites.length > 0) {
      const rwLbl = document.createElement("div");
      rwLbl.className = "card-section-label";
      rwLbl.textContent = "Voice-Preserving Rewrites";
      revealWrap.appendChild(rwLbl);
      f.rewrites.forEach((rw) => {
        const item = document.createElement("div");
        item.className = "rewrite-item";
        const lbl = document.createElement("div");
        lbl.className = "rewrite-label";
        lbl.textContent = rw.label ?? "Option";
        const txt = document.createElement("div");
        txt.textContent = rw.text ?? "";
        item.append(lbl, txt);
        if (rw.tradeoff) {
          const tr = document.createElement("div");
          tr.className = "rewrite-tradeoff";
          tr.textContent = `Trade-off: ${rw.tradeoff}`;
          item.appendChild(tr);
        }
        revealWrap.appendChild(item);
      });
    }

    if (!socraticMode && f.socratic_question) {
      const qLbl = document.createElement("div");
      qLbl.className = "card-section-label";
      qLbl.textContent = "Coaching Question";
      const qTxt = document.createElement("p");
      qTxt.className = "card-text";
      qTxt.textContent = f.socratic_question;
      revealWrap.append(qLbl, qTxt);
    }

    const allSources = [...f.sources_foundational, ...f.sources_replication];
    if (allSources.length > 0 || f.books.length > 0) {
      const det = document.createElement("details");
      det.className = "sources-details";
      const sum = document.createElement("summary");
      sum.textContent = `Primary Evidence (${allSources.length} citation${allSources.length === 1 ? "" : "s"})`;
      det.appendChild(sum);

      const ul = document.createElement("ul");
      ul.className = "source-list";
      allSources.forEach((src) => {
        const li = document.createElement("li");
        li.textContent = src.citation.replace(/\s*https?:\/\/doi\.org\/\S+/i, "") + " ";
        if (src.doi) {
          const a = document.createElement("a");
          a.href = `https://doi.org/${src.doi}`;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = `doi:${src.doi}`;
          li.appendChild(a);
        }
        ul.appendChild(li);
      });
      if (f.books.length > 0) {
        const li = document.createElement("li");
        li.textContent = `Further reading: ${f.books.join(" · ")}`;
        ul.appendChild(li);
      }
      det.appendChild(ul);
      revealWrap.appendChild(det);
    }

    card.appendChild(revealWrap);
    container.appendChild(card);
  });

  container.scrollIntoView({ behavior: "smooth", block: "start" });
}

function focusCard(index: number): void {
  activateTab("analyze");
  document
    .querySelectorAll(".index-row.active")
    .forEach((r) => r.classList.remove("active"));
  $(`.index-row[data-index-idx="${index}"]`)?.classList.add("active");
  document
    .querySelectorAll(".finding-card.focused")
    .forEach((c) => c.classList.remove("focused"));
  const card = $(`.finding-card[data-card-index="${index}"]`);
  if (card) {
    card.classList.add("focused");
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

// --- Core analysis runner ---
async function analyzeText({
  text,
  title,
  url,
  tabId = null,
  shouldHighlight = true,
}: {
  text: string;
  title: string;
  url: string;
  tabId?: number | null;
  shouldHighlight?: boolean;
}): Promise<void> {
  if (!catalog) return;
  const cleanText = (text || "").trim();
  if (cleanText.length < 20) {
    setStatus(
      "Not enough readable text found (need at least a sentence). Try selecting text or pasting it directly.",
      { isError: true }
    );
    return;
  }

  activeTabId = tabId;
  if (activeAbortController) {
    try {
      activeAbortController.abort();
    } catch {}
  }
  activeAbortController = new AbortController();
  setButtonsBusy(true);
  const engine = resolveActiveEngine();

  const showProgress = (msg: string): void => {
    setStatus(msg, {
      isError: false,
      actionLabel: engine === "chrome-ai" ? "Cancel" : "",
      onAction:
        engine === "chrome-ai"
          ? () => activeAbortController?.abort(new Error("Analysis cancelled."))
          : null,
    });
  };

  showProgress(
    engine === "chrome-ai"
      ? "Starting Chrome Built-in AI (Gemini Nano)..."
      : engine === "byok"
      ? `Analyzing with ${settings.provider} (${settings.model})...`
      : "Running offline pre-scan against 44 catalog entries..."
  );

  const resultsEl = $("#results-container");
  if (resultsEl) {
    resultsEl.textContent = "";
    const loadingBox = document.createElement("div");
    loadingBox.className = "empty-state";
    const lt = document.createElement("p");
    lt.className = "empty-title";
    lt.textContent =
      engine === "chrome-ai"
        ? "Running Gemini Nano on-device..."
        : engine === "byok"
        ? `Querying ${settings.provider}...`
        : "Scanning locally...";
    const lc = document.createElement("p");
    lc.className = "empty-copy";
    lc.id = "loading-live-msg";
    lc.textContent =
      "Extracting findings and matching quotes to the 44-entry behavioral science catalog.";
    loadingBox.append(lt, lc);
    resultsEl.appendChild(loadingBox);
  }

  try {
    const socratic = Boolean($<HTMLInputElement>("#opt-socratic")?.checked);
    const deepScan = Boolean($<HTMLInputElement>("#opt-deep")?.checked);
    let result: AnalysisResult;

    if (engine === "chrome-ai") {
      result = await runChromeAIAnalysis({
        text: cleanText,
        title,
        lens: currentLens,
        socratic,
        deepScan,
        catalog,
        signal: activeAbortController.signal,
        onProgress: (pct) => {
          const m = `Downloading Chrome Built-in AI (Gemini Nano): ${pct}%...`;
          showProgress(m);
          const live = $("#loading-live-msg");
          if (live) live.textContent = m;
        },
        onStage: (stageMsg) => {
          showProgress(stageMsg);
          const live = $("#loading-live-msg");
          if (live) live.textContent = stageMsg;
        },
      });
      await refreshChromeAIStatus();
    } else if (engine === "byok") {
      result = await runLLMAnalysis({
        text: cleanText,
        title,
        url,
        lens: currentLens,
        socratic,
        deepScan,
        catalog,
        settings,
      });
    } else {
      result = runLocalPreScan(cleanText, catalog, { maxFindings: deepScan ? 8 : 5 });
    }

    let highlightInfo: HighlightResult | null = null;
    if (
      shouldHighlight &&
      settings.highlightPage &&
      tabId !== null &&
      result.findings.length > 0
    ) {
      try {
        highlightInfo = await sendToTab<HighlightResult>(
          tabId,
          { type: "HN_APPLY_HIGHLIGHTS", findings: result.findings },
          url
        );
      } catch (hlErr) {
        console.warn("[human-nature] Inline highlighting failed:", hlErr);
      }
    } else if (tabId !== null && result.findings.length === 0) {
      sendToTab(tabId, { type: "HN_CLEAR_HIGHLIGHTS" }, url).catch(() => {});
    }

    setStatus(
      result.findings.length === 0
        ? `Done (${result.engine}) — no strong bias signals found.`
        : `Done (${result.engine}) — ${result.findings.length} finding${result.findings.length === 1 ? "" : "s"}${highlightInfo ? `, ${highlightInfo.matchedCount} highlighted on page` : ""}.`
    );
    renderResults(result, { title, url }, highlightInfo);
  } catch (err) {
    console.error("[human-nature] Analysis error:", err);
    const currentCatalog = catalog;
    setStatus(err instanceof Error ? err.message : "Analysis failed.", {
      isError: true,
      actionLabel: engine === "chrome-ai" ? "Run Instant Offline Pre-Scan" : "",
      onAction:
        engine === "chrome-ai"
          ? () => {
              const fallback = runLocalPreScan(cleanText, currentCatalog, {
                maxFindings: $<HTMLInputElement>("#opt-deep")?.checked ? 8 : 5,
              });
              setStatus("Ran offline pre-scan fallback.");
              renderResults(fallback, { title, url }, null);
            }
          : null,
    });
    if (resultsEl) resultsEl.textContent = "";
  } finally {
    activeAbortController = null;
    setButtonsBusy(false);
  }
}

async function runFromActiveTab(
  mode: "page" | "selection",
  fallbackSelection = ""
): Promise<void> {
  try {
    const tab = await getActiveTab();
    if (!tab?.id) {
      setStatus("No active tab found.", { isError: true });
      return;
    }
    const tabUrl = tab.url ?? "";
    if (tabUrl && /^(chrome|edge|about|chrome-extension):/i.test(tabUrl)) {
      if (mode === "selection" && fallbackSelection) {
        await analyzeText({
          text: fallbackSelection,
          title: tab.title ?? "",
          url: tabUrl,
          tabId: null,
          shouldHighlight: false,
        });
        return;
      }
      setStatus(
        "Browser internal pages cannot be scanned. Open an article or paste text below.",
        { isError: true }
      );
      return;
    }

    const extracted = await sendToTab<ExtractedPage>(
      tab.id,
      { type: "HN_EXTRACT" },
      tabUrl
    );
    if (mode === "selection") {
      const sel = (extracted?.selection || fallbackSelection || "").trim();
      if (!sel) {
        setStatus("Highlight some text on the page first, or click Scan Page.", {
          isError: true,
        });
        return;
      }
      await analyzeText({
        text: sel,
        title: extracted?.title || tab.title || "",
        url: extracted?.url || tabUrl,
        tabId: tab.id,
        shouldHighlight: true,
      });
    } else {
      await analyzeText({
        text: extracted?.text || "",
        title: extracted?.title || tab.title || "",
        url: extracted?.url || tabUrl,
        tabId: tab.id,
        shouldHighlight: true,
      });
    }
  } catch (rawErr) {
    const err = rawErr as OriginGrantError;
    if (err?.needsOriginGrant) {
      const origins = err.needsOriginGrant;
      const host = err.hostname ?? "this site";
      setStatus(
        `Grant one-time access to ${host} so the Side Panel can read and highlight this tab:`,
        {
          isError: false,
          actionLabel: `Allow ${host} & Scan`,
          onAction: () => {
            chrome.permissions
              .request({ origins })
              .then((ok) => {
                if (ok) runFromActiveTab(mode, fallbackSelection);
                else
                  setStatus("Permission was declined. You can still paste text below.", {
                    isError: true,
                  });
              })
              .catch((e: unknown) =>
                setStatus(
                  e instanceof Error ? e.message : "Permission request failed.",
                  { isError: true }
                )
              );
          },
        }
      );
      return;
    }
    setStatus(
      `Could not read this page (${err?.message || "permission restricted"}). Try pasting the text below.`,
      { isError: true }
    );
  }
}

// --- Catalog explorer ---
let catalogFilter: "all" | "robust" | "context-dependent" | "myths" = "all";

function renderCatalog(): void {
  if (!catalog) return;
  const query = ($<HTMLInputElement>("#catalog-search")?.value ?? "").trim().toLowerCase();
  const listEl = $("#catalog-list");
  if (!listEl) return;
  listEl.textContent = "";

  const filtered = catalog.entries.filter((e) => {
    if (catalogFilter === "robust" && e.evidence_grade !== "robust") return false;
    if (
      catalogFilter === "context-dependent" &&
      e.evidence_grade !== "context-dependent"
    ) {
      return false;
    }
    if (catalogFilter === "myths" && e.usage_mode !== "warn-on-citation") return false;
    if (!query) return true;
    const hay = [
      e.name,
      ...(e.aliases ?? []),
      ...(e.thinkers ?? []),
      ...(e.books ?? []),
      ...e.linguistic_cues,
      e.cluster,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-copy";
    empty.textContent = "No matching entries found.";
    listEl.appendChild(empty);
    return;
  }

  filtered.forEach((e) => {
    const det = document.createElement("details");
    det.className = "catalog-item";

    const sum = document.createElement("summary");
    const name = document.createElement("span");
    name.className = "catalog-item-name";
    name.textContent = e.name;
    const badge = document.createElement("span");
    badge.className = `grade-badge ${e.evidence_grade}`;
    badge.textContent =
      e.usage_mode === "warn-on-citation" ? "myth" : e.evidence_grade;
    sum.append(name, badge);
    det.appendChild(sum);

    const body = document.createElement("div");
    const mech =
      e.sections?.["Mechanism"] ??
      e.sections?.["What Replication Evidence Actually Shows"] ??
      "";
    if (mech) {
      const p = document.createElement("p");
      p.className = "card-text";
      p.style.marginTop = "8px";
      p.textContent = mech.split(/\n\n/)[0] ?? mech;
      body.appendChild(p);
    }

    if (e.linguistic_cues.length > 0) {
      const lbl = document.createElement("div");
      lbl.className = "card-section-label";
      lbl.textContent = "Everyday Cues";
      const ul = document.createElement("ul");
      ul.className = "source-list";
      e.linguistic_cues.slice(0, 3).forEach((c) => {
        const li = document.createElement("li");
        li.textContent = c;
        ul.appendChild(li);
      });
      body.append(lbl, ul);
    }

    if (e.boundary_conditions[0]) {
      const bnd = document.createElement("div");
      bnd.className = "boundary-note";
      bnd.textContent = e.boundary_conditions[0];
      body.appendChild(bnd);
    }

    const srcs = [...e.sources.foundational, ...e.sources.replication];
    if (srcs.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "source-list";
      srcs.slice(0, 3).forEach((s) => {
        const li = document.createElement("li");
        li.textContent = s.citation.replace(/\s*https?:\/\/doi\.org\/\S+/i, "") + " ";
        if (s.doi) {
          const a = document.createElement("a");
          a.href = `https://doi.org/${s.doi}`;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = `doi:${s.doi}`;
          li.appendChild(a);
        }
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }

    det.appendChild(body);
    listEl.appendChild(det);
  });
}

// --- Settings ---
async function loadSettings(): Promise<void> {
  const stored = (await chrome.storage.local.get("hnSettings")) as {
    hnSettings?: Partial<ExtensionSettings>;
  };
  settings = { ...DEFAULT_SETTINGS, ...(stored.hnSettings ?? {}) };
  const engineSel = $<HTMLSelectElement>("#set-engine-mode");
  const providerSel = $<HTMLSelectElement>("#set-provider");
  const modelIn = $<HTMLInputElement>("#set-model");
  const endpointIn = $<HTMLInputElement>("#set-endpoint");
  const keyIn = $<HTMLInputElement>("#set-apikey");
  const hlIn = $<HTMLInputElement>("#set-highlight-page");

  if (engineSel) engineSel.value = settings.engineMode;
  if (providerSel) providerSel.value = settings.provider;
  if (modelIn) modelIn.value = settings.model;
  if (endpointIn) endpointIn.value = settings.endpoint;
  if (keyIn) keyIn.value = settings.apiKey;
  if (hlIn) hlIn.checked = settings.highlightPage;
  updateEngineHint();
}

async function saveSettings(): Promise<void> {
  settings = {
    engineMode: ($<HTMLSelectElement>("#set-engine-mode")?.value as EngineMode) ?? "auto",
    provider: ($<HTMLSelectElement>("#set-provider")?.value as ProviderId) ?? "openai",
    model: ($<HTMLInputElement>("#set-model")?.value ?? "").trim(),
    endpoint: ($<HTMLInputElement>("#set-endpoint")?.value ?? "").trim(),
    apiKey: ($<HTMLInputElement>("#set-apikey")?.value ?? "").trim(),
    highlightPage: Boolean($<HTMLInputElement>("#set-highlight-page")?.checked),
  };

  // For custom/local endpoints (e.g. Ollama on localhost), request narrow single-origin
  // optional host permission right inside the user's Save click gesture.
  if (settings.provider === "custom" && settings.endpoint) {
    const customOrigin = getOriginPattern(settings.endpoint);
    if (customOrigin && chrome.permissions?.request) {
      await chrome.permissions.request({ origins: [customOrigin] }).catch(() => false);
    }
  }

  await chrome.storage.local.set({ hnSettings: settings });
  updateEngineHint();
  const saved = $("#settings-saved");
  if (saved) {
    saved.classList.remove("hidden");
    setTimeout(() => saved.classList.add("hidden"), 1800);
  }
}

function activateTab(tabName: string): void {
  document.querySelectorAll<HTMLButtonElement>(".tab").forEach((b) => {
    const on = b.dataset.tab === tabName;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
  });
  document.querySelectorAll<HTMLElement>(".view").forEach((v) => {
    v.classList.toggle("active", v.id === `view-${tabName}`);
  });
}

async function consumePendingIntent(explicitIntent: PendingIntent | null = null): Promise<void> {
  const store = chrome.storage.session ?? chrome.storage.local;
  let intent = explicitIntent;
  if (!intent) {
    const res = (await store.get("hnPendingIntent")) as {
      hnPendingIntent?: PendingIntent;
    };
    intent = res.hnPendingIntent ?? null;
  }
  if (!intent) return;
  await store.remove("hnPendingIntent");
  if (Date.now() - (intent.createdAt || 0) > 15000) return;

  activateTab("analyze");
  await runFromActiveTab(intent.mode, intent.selectionText || "");
}

async function init(): Promise<void> {
  const resp = await fetch(chrome.runtime.getURL("data/catalog.json"));
  catalog = (await resp.json()) as CompiledCatalog;
  const catalogTab = $<HTMLButtonElement>('.tab[data-tab="catalog"]');
  if (catalogTab) catalogTab.textContent = `Catalog (${catalog.counts.total})`;

  await loadSettings();
  await refreshChromeAIStatus();
  renderCatalog();

  document.querySelectorAll<HTMLButtonElement>(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab) activateTab(btn.dataset.tab);
    });
  });

  document.querySelectorAll<HTMLButtonElement>(".lens-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLens = (btn.dataset.lens as Lens) ?? "decode";
      document
        .querySelectorAll<HTMLButtonElement>(".lens-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  $("#btn-scan-page")?.addEventListener("click", () => runFromActiveTab("page"));
  $("#btn-scan-selection")?.addEventListener("click", () => runFromActiveTab("selection"));
  $("#btn-clear-highlights")?.addEventListener("click", async () => {
    const tab = await getActiveTab();
    if (tab?.id) {
      sendToTab(tab.id, { type: "HN_CLEAR_HIGHLIGHTS" }, tab.url ?? "").catch(() => {});
    }
    setStatus("Cleared inline highlights from page.");
    setTimeout(() => setStatus(""), 1600);
  });
  $("#btn-scan-paste")?.addEventListener("click", () => {
    const txt = $<HTMLTextAreaElement>("#paste-input")?.value ?? "";
    analyzeText({
      text: txt,
      title: "Pasted text",
      url: "",
      tabId: null,
      shouldHighlight: false,
    });
  });

  $("#btn-chrome-ai-action")?.addEventListener("click", async () => {
    const btn = $<HTMLButtonElement>("#btn-chrome-ai-action");
    if (!btn) return;
    btn.disabled = true;
    btn.textContent = "Starting...";
    try {
      chromeAIState = await prepareChromeAIModel((pct) => {
        const lbl = $("#chrome-ai-label");
        if (lbl) lbl.textContent = `Downloading Gemini Nano: ${pct}%`;
        btn.textContent = `${pct}%`;
      });
      renderChromeAIStatus();
    } catch (err) {
      setStatus(
        err instanceof Error ? err.message : "Failed to download Gemini Nano.",
        { isError: true }
      );
      await refreshChromeAIStatus();
    }
  });
  $("#btn-chrome-ai-recheck")?.addEventListener("click", refreshChromeAIStatus);
  $("#btn-open-settings-alt")?.addEventListener("click", () => activateTab("settings"));
  document.querySelectorAll<HTMLButtonElement>(".copy-flag-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const url = btn.dataset.copyUrl;
      if (!url) return;
      await navigator.clipboard.writeText(url);
      const prev = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = prev || "Copy";
      }, 1400);
    });
  });

  $("#catalog-search")?.addEventListener("input", renderCatalog);
  document.querySelectorAll<HTMLButtonElement>("#catalog-filters .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      catalogFilter =
        (pill.dataset.filter as "all" | "robust" | "context-dependent" | "myths") ?? "all";
      document
        .querySelectorAll<HTMLButtonElement>("#catalog-filters .pill")
        .forEach((p) => p.classList.toggle("active", p === pill));
      renderCatalog();
    });
  });

  $("#set-provider")?.addEventListener("change", (e) => {
    const val = (e.target as HTMLSelectElement).value as ProviderId;
    const d = PROVIDER_DEFAULTS[val];
    const modelIn = $<HTMLInputElement>("#set-model");
    const endpointIn = $<HTMLInputElement>("#set-endpoint");
    if (d && modelIn && endpointIn) {
      modelIn.value = d.model;
      endpointIn.value = d.endpoint;
    }
  });
  $("#settings-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    saveSettings();
  });
  $("#btn-reset-settings")?.addEventListener("click", async () => {
    settings = { ...DEFAULT_SETTINGS };
    await chrome.storage.local.set({ hnSettings: settings });
    await loadSettings();
  });
  $("#btn-grant-all-sites")?.addEventListener("click", () => {
    chrome.permissions
      .request({ origins: ["https://*/*", "http://*/*"] })
      .then((ok) => {
        const btn = $<HTMLButtonElement>("#btn-grant-all-sites");
        if (ok && btn) {
          btn.textContent = "All-site access enabled ✓";
          btn.disabled = true;
        }
      })
      .catch(() => {});
  });

  chrome.runtime.onMessage.addListener((msg: RuntimeBroadcastMessage) => {
    if (msg?.type === "HN_PENDING_INTENT") {
      consumePendingIntent(msg.intent);
    } else if (msg?.type === "HN_FOCUS_CARD") {
      focusCard(msg.index);
    }
  });

  await consumePendingIntent();
}

init();
