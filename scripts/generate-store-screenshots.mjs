#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Renders 4 pixel-exact 1280x800 Chrome Web Store screenshots into `store-assets/`
// using Playwright Chromium + the real compiled Side Panel CSS, icon SVG, and catalog.json.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const STORE_DIR = path.join(ROOT, "store-assets");
const CATALOG = JSON.parse(
  fs.readFileSync(path.join(ROOT, "extension", "data", "catalog.json"), "utf8")
);
const PANEL_CSS = fs.readFileSync(
  path.join(ROOT, "extension", "sidepanel", "styles.css"),
  "utf8"
);
const ICON_SVG_B64 = Buffer.from(
  fs.readFileSync(path.join(ROOT, "extension", "icons", "icon.svg"), "utf8")
).toString("base64");
const ICON_DATA_URI = `data:image/svg+xml;base64,${ICON_SVG_B64}`;

const byId = new Map(CATALOG.entries.map((e) => [e.id, e]));

function findChromium() {
  const cacheDir = path.join(os.homedir(), ".cache", "ms-playwright");
  if (fs.existsSync(cacheDir)) {
    const dirs = fs
      .readdirSync(cacheDir)
      .filter((d) => /^chromium-\d+$/.test(d))
      .sort()
      .reverse();
    for (const d of dirs) {
      const bin = path.join(cacheDir, d, "chrome-linux64", "chrome");
      if (fs.existsSync(bin)) return bin;
    }
  }
  for (const cand of ["google-chrome", "chromium", "chromium-browser"]) {
    try {
      const p = execFileSync("which", [cand], { encoding: "utf8" }).trim();
      if (p) return p;
    } catch {}
  }
  throw new Error("Could not locate Chromium binary.");
}

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function browserShell({ url, tabTitle, articleHtml, sidePanelHtml, activeTab = "analyze" }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  ${PANEL_CSS}

  html, body {
    width: 1280px;
    height: 800px;
    overflow: hidden;
    margin: 0;
    padding: 0;
    background: #e2e8f0;
  }

  .chrome-window {
    width: 1280px;
    height: 800px;
    display: flex;
    flex-direction: column;
    background: #ffffff;
  }

  .chrome-bar {
    height: 44px;
    background: #f1f5f9;
    border-bottom: 1px solid #cbd5e1;
    display: flex;
    align-items: center;
    padding: 0 14px;
    gap: 12px;
    flex-shrink: 0;
  }

  .traffic {
    display: flex;
    gap: 7px;
  }
  .traffic span {
    width: 11px;
    height: 11px;
    border-radius: 999px;
    display: inline-block;
  }
  .traffic .r { background: #ef4444; }
  .traffic .y { background: #f59e0b; }
  .traffic .g { background: #22c55e; }

  .url-pill {
    flex: 1;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    padding: 5px 14px;
    font-size: 12.5px;
    color: #334155;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .url-lock {
    color: #059669;
    font-weight: 700;
    font-size: 11px;
  }

  .ext-action {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #ffffff;
    border: 1px solid #e11d48;
    border-radius: 8px;
    padding: 3px 8px 3px 4px;
    font-size: 11.5px;
    font-weight: 600;
    color: #0f172a;
    box-shadow: 0 1px 3px rgba(225, 29, 72, 0.16);
  }
  .ext-action img {
    width: 20px;
    height: 20px;
    border-radius: 5px;
  }

  .chrome-body {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 410px;
    min-height: 0;
  }

  .page-pane {
    position: relative;
    background: #ffffff;
    overflow: hidden;
    padding: 34px 52px;
    border-right: 1px solid #cbd5e1;
    color: #0f172a;
  }

  .article-wrap {
    max-width: 720px;
    font-family: Georgia, "Times New Roman", serif;
  }

  .article-kicker {
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #be123c;
    margin-bottom: 8px;
  }

  .article-h1 {
    font-size: 30px;
    line-height: 1.2;
    margin: 0 0 10px;
    color: #0f172a;
    letter-spacing: -0.02em;
  }

  .article-meta {
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 12.5px;
    color: #64748b;
    margin-bottom: 22px;
    padding-bottom: 14px;
    border-bottom: 1px solid #e2e8f0;
  }

  .article-wrap p {
    font-size: 16.5px;
    line-height: 1.72;
    color: #1e293b;
    margin: 0 0 16px;
  }

  .article-wrap h2 {
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 18px;
    margin: 22px 0 8px;
    color: #0f172a;
  }

  /* Exact page-bridge.ts inline highlight & popover styling */
  mark.hn-mark {
    color: inherit;
    padding: 1px 3px;
    border-radius: 3px;
    box-decoration-break: clone;
  }
  mark.hn-mark[data-hn-grade="robust"] {
    background: rgba(16, 185, 129, 0.25);
    border-bottom: 2px solid #059669;
  }
  mark.hn-mark[data-hn-grade="context-dependent"] {
    background: rgba(245, 158, 11, 0.28);
    border-bottom: 2px solid #d97706;
  }
  mark.hn-mark[data-hn-grade="contested-or-failed"] {
    background: rgba(225, 29, 72, 0.24);
    border-bottom: 2px solid #e11d48;
  }
  mark.hn-mark.hn-pulse {
    box-shadow: 0 0 0 3px rgba(225, 29, 72, 0.35);
  }
  sup.hn-ref-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 10px;
    font-weight: 700;
    line-height: 1;
    padding: 2px 5px;
    margin-left: 3px;
    border-radius: 999px;
    color: #ffffff;
    vertical-align: super;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }
  sup.hn-ref-pill[data-hn-grade="robust"] { background: #059669; }
  sup.hn-ref-pill[data-hn-grade="context-dependent"] { background: #d97706; }
  sup.hn-ref-pill[data-hn-grade="contested-or-failed"] { background: #e11d48; }

  .hn-popover {
    position: absolute;
    width: 340px;
    background: #ffffff;
    color: #0f172a;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    box-shadow: 0 14px 36px rgba(15, 23, 42, 0.22);
    padding: 12px 14px;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 12.5px;
    line-height: 1.45;
    z-index: 20;
  }
  .hn-pop-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 6px;
  }
  .hn-pop-title { font-weight: 700; font-size: 13px; color: #0f172a; }
  .hn-pop-badge {
    font-size: 9.5px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.03em; padding: 2px 6px; border-radius: 999px; white-space: nowrap; flex-shrink: 0;
  }
  .hn-pop-badge.robust { background: #d1fae5; color: #065f46; }
  .hn-pop-badge.context-dependent { background: #fef3c7; color: #92400e; }
  .hn-pop-badge.contested-or-failed { background: #ffe4e6; color: #9f1239; }
  .hn-pop-body { color: #334155; margin: 0 0 8px; font-family: ui-sans-serif, system-ui, sans-serif; font-size: 12.5px; line-height: 1.45; }
  .hn-pop-cite {
    font-size: 11px; color: #475569; border-top: 1px solid #f1f5f9;
    padding-top: 6px; margin-bottom: 8px;
  }
  .hn-pop-cite a { color: #be123c; text-decoration: underline; }
  .hn-pop-actions { display: flex; justify-content: flex-end; }
  .hn-pop-btn {
    background: #0f172a; color: #ffffff; border: none; border-radius: 6px;
    padding: 4px 9px; font-size: 11px; font-weight: 600;
  }

  .sidepanel-pane {
    background: var(--bg);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .sidepanel-pane .topbar {
    position: static;
  }
  .sidepanel-pane .main {
    overflow: hidden;
    padding: 10px 12px;
  }

  /* Context menu overlay for right-click showcase */
  .context-menu {
    position: absolute;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.2);
    width: 265px;
    padding: 5px 0;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 12.5px;
    z-index: 25;
  }
  .cm-item {
    padding: 6px 14px;
    color: #334155;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .cm-item.active {
    background: #fff1f2;
    color: #9f1239;
    font-weight: 600;
  }
  .cm-sep {
    height: 1px;
    background: #e2e8f0;
    margin: 4px 0;
  }
</style>
</head>
<body>
  <div class="chrome-window">
    <div class="chrome-bar">
      <div class="traffic"><span class="r"></span><span class="y"></span><span class="g"></span></div>
      <div class="url-pill">
        <span class="url-lock">HTTPS</span>
        <span>${esc(url)}</span>
      </div>
      <div class="ext-action">
        <img src="${ICON_DATA_URI}" alt="" />
        <span>human-nature</span>
      </div>
    </div>

    <div class="chrome-body">
      <div class="page-pane">
        ${articleHtml}
      </div>

      <aside class="sidepanel-pane">
        <header class="topbar">
          <div class="brand">
            <img src="${ICON_DATA_URI}" alt="" class="brand-icon" width="24" height="24" />
            <div>
              <h1 class="brand-title">human-nature</h1>
              <p class="brand-sub">Behavioral science coach</p>
            </div>
          </div>
          <nav class="tabs">
            <button class="tab ${activeTab === "analyze" ? "active" : ""}">Analyze</button>
            <button class="tab ${activeTab === "catalog" ? "active" : ""}">Catalog (${CATALOG.counts.total})</button>
            <button class="tab ${activeTab === "settings" ? "active" : ""}">Settings</button>
          </nav>
        </header>
        <main class="main">
          ${sidePanelHtml}
        </main>
      </aside>
    </div>
  </div>
</body>
</html>`;
}

// --- Screenshot 1: Inline HTML Highlights + Popover + Findings Index ---
const ego = byId.get("ego-depletion");
const denom = byId.get("denominator-neglect");
const anchor = byId.get("anchoring-and-adjustment");

const shot1 = browserShell({
  url: "dailybrief.example/essays/why-productivity-frameworks-fail",
  tabTitle: "Why Productivity Frameworks Fail",
  activeTab: "analyze",
  articleHtml: `
    <div class="article-wrap">
      <div class="article-kicker">Work &amp; Decisions</div>
      <h1 class="article-h1">Why Most Productivity Playbooks Collapse by 3 PM</h1>
      <div class="article-meta">By Jordan Ellis · 6 min read · Dec 2026</div>
      <p>
        Every January, teams adopt ambitious planning systems only to abandon them by February.
        Most managers blame motivation, yet behavioral science points to a simpler explanation:
        <mark class="hn-mark hn-pulse" data-hn-grade="contested-or-failed">ego depletion drains your willpower like a finite battery across every afternoon decision</mark><sup class="hn-ref-pill" data-hn-grade="contested-or-failed">[1]</sup>.
      </p>
      <p>
        When teams ignore this pattern, the costs add up fast. One widely cited workplace survey warned that
        <mark class="hn-mark" data-hn-grade="robust">switching contexts twice an hour doubles the risk of missed delivery deadlines</mark><sup class="hn-ref-pill" data-hn-grade="robust">[2]</sup>
        across distributed engineering groups.
      </p>
      <h2>What Top Teams Do Differently</h2>
      <p>
        Instead of relying on willpower, high-performing teams automate recurring rituals and protect deep-work blocks.
        Our executive workshop —
        <mark class="hn-mark" data-hn-grade="robust">usually $1,499 per seat, available this week for $299</mark><sup class="hn-ref-pill" data-hn-grade="robust">[3]</sup>
        — gives leads a structured 90-minute reset template.
      </p>
    </div>

    <div class="hn-popover" style="top: 505px; left: 52px; width: 410px;">
      <div class="hn-pop-head">
        <span class="hn-pop-title">[1] Ego Depletion</span>
        <span class="hn-pop-badge contested-or-failed">contested-or-failed</span>
      </div>
      <p class="hn-pop-body">
        Two massive preregistered multi-lab replications found effect sizes indistinguishable from zero (d = 0.04 and d = 0.06, Bayesian evidence favoring the null).
      </p>
      <div class="hn-pop-cite">
        Vohs et al. (2021), Psychological Science
        <a href="#">doi:${esc(ego.sources.replication[1]?.doi || ego.sources.replication[0]?.doi)} ↗</a>
      </div>
      <div class="hn-pop-actions">
        <button class="hn-pop-btn">Focus card in Side Panel</button>
      </div>
    </div>
  `,
  sidePanelHtml: `
    <div class="controls-card" style="padding: 8px; gap: 7px; margin-bottom: 8px;">
      <div class="lens-group">
        <button class="lens-btn active">Decode</button>
        <button class="lens-btn">De-bias</button>
        <button class="lens-btn">Apply Ethically</button>
      </div>
      <div class="action-row">
        <button class="btn btn-primary">Scan Page</button>
        <button class="btn btn-secondary">Scan Selection</button>
        <button class="btn btn-ghost">Clear</button>
      </div>
      <div class="ai-status-card">
        <div class="ai-status-row">
          <span class="status-dot ready"></span>
          <span class="ai-status-label">Chrome Built-in AI (Gemini Nano) · Ready on-device</span>
        </div>
      </div>
    </div>

    <div class="summary-bar" style="padding: 8px 10px; margin-bottom: 8px;">
      <div class="summary-meta">
        <span class="meta-chip">Essay / Newsletter</span>
        <span class="meta-chip">chrome-ai:gemini-nano</span>
        <span class="meta-chip">Highlighted 3/3 on page</span>
      </div>
      <div class="summary-actions" style="margin-top: 4px;">
        <span class="meta-chip">3 findings (1 myth alert)</span>
        <button class="btn btn-secondary btn-sm">Copy Markdown</button>
      </div>
    </div>

    <nav class="findings-index" style="margin-bottom: 8px;">
      <div class="findings-index-head">
        <span>Jump to highlight</span>
        <span>3 linked on page</span>
      </div>
      <div class="findings-index-list">
        <button class="index-row active">
          <span class="ref-num contested-or-failed">1</span>
          <div class="index-row-body">
            <div class="index-row-title">Ego Depletion (Myth Alert)</div>
            <div class="index-row-quote">"ego depletion drains your willpower like a finite battery..."</div>
          </div>
          <span class="index-row-jump">On page ↗</span>
        </button>
        <button class="index-row">
          <span class="ref-num robust">2</span>
          <div class="index-row-body">
            <div class="index-row-title">${esc(denom.name)}</div>
            <div class="index-row-quote">"switching contexts twice an hour doubles the risk..."</div>
          </div>
          <span class="index-row-jump">On page ↗</span>
        </button>
        <button class="index-row">
          <span class="ref-num robust">3</span>
          <div class="index-row-body">
            <div class="index-row-title">${esc(anchor.name)}</div>
            <div class="index-row-quote">"usually $1,499 per seat, available this week for $299"</div>
          </div>
          <span class="index-row-jump">On page ↗</span>
        </button>
      </div>
    </nav>

    <article class="finding-card focused" style="padding: 10px;">
      <div class="card-head">
        <div class="card-title-wrap">
          <span class="ref-num contested-or-failed">1</span>
          <h2 class="card-title">Ego Depletion</h2>
        </div>
        <span class="grade-badge contested-or-failed">contested-or-failed</span>
      </div>
      <blockquote class="quote-box contested-or-failed clickable">
        <div>"ego depletion drains your willpower like a finite battery across every afternoon decision"</div>
      </blockquote>
      <div class="card-section-label">Replication Reality</div>
      <p class="card-text">Hagger et al. (2016; N=2,141, d=0.04) and Vohs et al. (2021; N=3,531, d=0.06) failed to replicate the willpower-battery model.</p>
      <div class="card-section-label">What to Say Instead</div>
      <p class="card-text">Cite subjective fatigue, attention shifts, or task friction rather than a finite physiological willpower tank.</p>
    </article>
  `,
});

// --- Screenshot 2: De-bias Coaching Mode + Voice-Preserving Rewrites + DOIs ---
const sunk = byId.get("sunk-cost-fallacy");
const curse = byId.get("curse-of-knowledge");

const shot2 = browserShell({
  url: "docs.example/drafts/q4-platform-migration-memo",
  tabTitle: "Q4 Platform Migration Decision Memo",
  activeTab: "analyze",
  articleHtml: `
    <div class="article-wrap">
      <div class="article-kicker">Internal Strategy Draft</div>
      <h1 class="article-h1">Q4 Platform Migration: Staying the Course</h1>
      <div class="article-meta">Draft Memo · Engineering &amp; Product Leadership</div>
      <p>
        Six months ago we kicked off our custom billing engine rewrite.
        Although adoption has stalled at two pilot accounts,
        <mark class="hn-mark hn-pulse" data-hn-grade="robust">we have already invested three quarters and $1.2M in this architecture, so walking away now would mean all that engineering effort was for nothing</mark><sup class="hn-ref-pill" data-hn-grade="robust">[1]</sup>.
      </p>
      <p>
        With two additional sprints, we can ship the remaining
        <mark class="hn-mark" data-hn-grade="robust">idempotent webhook reconciliation ledger via V3 OAuth scopes before GA</mark><sup class="hn-ref-pill" data-hn-grade="robust">[2]</sup>
        and ask customer success to migrate the remaining accounts next month.
      </p>
      <p>
        Finally, <mark class="hn-mark" data-hn-grade="context-dependent">can someone on the ops team review the rollback checklist before Friday?</mark><sup class="hn-ref-pill" data-hn-grade="context-dependent">[3]</sup>
      </p>
    </div>

    <div class="context-menu" style="top: 392px; left: 325px;">
      <div class="cm-item">Copy</div>
      <div class="cm-item">Search Google for "can someone..."</div>
      <div class="cm-sep"></div>
      <div class="cm-item active">
        <img src="${ICON_DATA_URI}" width="15" height="15" style="border-radius:3px" />
        Analyze selection with human-nature
      </div>
    </div>
  `,
  sidePanelHtml: `
    <div class="controls-card" style="padding: 8px; gap: 7px; margin-bottom: 8px;">
      <div class="lens-group">
        <button class="lens-btn">Decode</button>
        <button class="lens-btn active">De-bias</button>
        <button class="lens-btn">Apply Ethically</button>
      </div>
      <div class="action-row">
        <button class="btn btn-primary">Scan Page</button>
        <button class="btn btn-secondary">Scan Selection</button>
        <button class="btn btn-ghost">Clear</button>
      </div>
    </div>

    <div class="summary-bar" style="padding: 8px 10px; margin-bottom: 8px;">
      <div class="summary-meta">
        <span class="meta-chip">Decision Memo</span>
        <span class="meta-chip">Lens: debias</span>
        <span class="meta-chip">Highlighted 3/3 on page</span>
      </div>
      <div class="works-well">What works well: Clear two-sprint scope estimate instead of vague "soon."</div>
    </div>

    <article class="finding-card focused" style="padding: 11px;">
      <div class="card-head">
        <div class="card-title-wrap">
          <span class="ref-num robust">1</span>
          <h2 class="card-title">${esc(sunk.name)}</h2>
        </div>
        <span class="grade-badge robust">robust</span>
      </div>
      <blockquote class="quote-box robust clickable">
        <div>"we have already invested three quarters and $1.2M in this architecture, so walking away now would mean all that engineering effort was for nothing"</div>
      </blockquote>
      <div class="card-section-label">What's Happening</div>
      <p class="card-text">Prior irrecoverable spend ($1.2M) is anchoring the go-forward decision instead of comparing prospective cost-to-finish against alternatives.</p>
      <div class="card-section-label">Voice-Preserving Rewrites</div>
      <div class="rewrite-item">
        <div class="rewrite-label">Minimal surgical tweak</div>
        <div>"Setting aside the $1.2M already spent, finishing the last two sprints ($180K) still beats a 6-month vendor migration ($450K)."</div>
        <div class="rewrite-tradeoff">Trade-off: Keeps your recommendation while grounding it strictly in forward costs.</div>
      </div>
      <div class="rewrite-item">
        <div class="rewrite-label">De-biased &amp; calibrated</div>
        <div>"The $1.2M invested is sunk; our decision now is whether the remaining 2 sprints deliver higher ROI than adopting an off-the-shelf billing API."</div>
        <div class="rewrite-tradeoff">Trade-off: Explicitly invites an outside-view comparison.</div>
      </div>
      <details class="sources-details" open>
        <summary>Primary Evidence (2 citations)</summary>
        <ul class="source-list">
          <li>Arkes &amp; Blumer (1985), OBHDP <a href="#">doi:10.1016/0749-5978(85)90049-4</a></li>
          <li>Klein et al. (2014), Many Labs 1 <a href="#">doi:10.1027/1864-9335/a000178</a></li>
        </ul>
      </details>
    </article>
  `,
});

// --- Screenshot 3: Offline 44-Entry Catalog Explorer ---
const loss = byId.get("loss-aversion");
const decoy = byId.get("decoy-effect");
const power = byId.get("power-posing");

const shot3 = browserShell({
  url: "chriscombe.com/p/the-parallels-of-work-and-end-of",
  tabTitle: "Contextual Healing",
  activeTab: "catalog",
  articleHtml: `
    <div class="article-wrap">
      <div class="article-kicker">Contextual Healing</div>
      <h1 class="article-h1">The parallels of work and end-of-year large family gatherings</h1>
      <div class="article-meta">Chris Combe · Applying a ways-of-working lens to family holidays</div>
      <p>
        My recent end-of-year holiday was spent with my partner's family, celebrating Christmas and two birthdays all in one action-packed week.
      </p>
      <p>
        What surprised me most is that I didn't need grand persuasion or clever psychological "nudges."
        What actually calmed the room was
        <mark class="hn-mark" data-hn-grade="robust">removing friction and making the next step obvious — protecting focus and giving willing helpers one clear job at a time</mark><sup class="hn-ref-pill" data-hn-grade="robust">[1]</sup>.
      </p>
      <p>
        Put up what lean practitioners call an
        <mark class="hn-mark" data-hn-grade="robust">Obeya wall — or, for normal humans, a single big sheet on the fridge showing roles, meal times, and a grab-list of one-off tasks</mark><sup class="hn-ref-pill" data-hn-grade="robust">[2]</sup>.
      </p>
    </div>
  `,
  sidePanelHtml: `
    <div class="catalog-controls">
      <input type="search" class="input" value="" placeholder="Search 44 entries, cues, or thinkers (Kahneman, Taleb, Sutherland...)" />
      <div class="filter-pills">
        <button class="pill active">All (44)</button>
        <button class="pill">Robust (21)</button>
        <button class="pill">Context-Dependent (16)</button>
        <button class="pill">Myths (8)</button>
      </div>
    </div>

    <div class="catalog-list">
      <details class="catalog-item" style="padding: 8px 10px; margin-bottom: 6px;" open>
        <summary>
          <span class="catalog-item-name">${esc(loss.name)}</span>
          <span class="grade-badge robust">robust</span>
        </summary>
        <div>
          <p class="card-text" style="margin-top:6px;">Outcomes are evaluated relative to a reference point rather than absolute wealth, with losses weighted ~2x as heavily as equivalent gains in risky choice (λ ≈ 1.96).</p>
          <div class="card-section-label">Everyday Cues</div>
          <ul class="source-list">
            <li>Loss-heavy urgency verbs ("don't bleed revenue") replacing upside framing</li>
            <li>Reclassifying uncaptured future upside as an active ongoing loss</li>
          </ul>
          <div class="boundary-note">Robust in risky choice (Ruggeri et al., 2020; Brown et al., 2024 JEL), but weakens in riskless small-stakes tasks (Gal &amp; Rucker, 2018).</div>
          <ul class="source-list">
            <li>Kahneman &amp; Tversky (1979), Econometrica <a href="#">doi:10.2307/1914185</a></li>
            <li>Brown et al. (2024), JEL <a href="#">doi:10.1257/jel.20221698</a></li>
          </ul>
        </div>
      </details>

      <details class="catalog-item" style="padding: 8px 10px; margin-bottom: 6px;" open>
        <summary>
          <span class="catalog-item-name">${esc(decoy.name)}</span>
          <span class="grade-badge context-dependent">context-dependent</span>
        </summary>
        <div>
          <p class="card-text" style="margin-top:5px;">An asymmetrically dominated third option boosts choice share in clean tabular comparisons, but weakens on rich narrative stimuli (Frederick et al., 2014).</p>
        </div>
      </details>

      <details class="catalog-item" style="padding: 8px 10px; margin-bottom: 0;" open>
        <summary>
          <span class="catalog-item-name">Power Posing (Myth)</span>
          <span class="grade-badge contested-or-failed">myth</span>
        </summary>
        <div>
          <p class="card-text" style="margin-top:5px;">Hormonal &amp; risk-tolerance claims failed large replications (Ranehill et al., 2015; Simmons &amp; Simonsohn, 2017 p-curve).</p>
        </div>
      </details>
    </div>
  `,
});

// --- Screenshot 4: Socratic Coaching Mode + On-Device Settings ---
const shot4 = browserShell({
  url: "newsletter.example/p/the-power-of-scarcity-in-pricing",
  tabTitle: "Pricing Psychology Newsletter",
  activeTab: "settings",
  articleHtml: `
    <div class="article-wrap">
      <div class="article-kicker">Socratic Coaching Preview</div>
      <h1 class="article-h1">Learn to Spot Biases Yourself — Privately, On-Device</h1>
      <div class="article-meta">Zero API key required with Chrome Built-in AI (Gemini Nano)</div>
      <p>
        In <strong>Socratic Mode</strong>, human-nature highlights key passages on the page and asks a sharp probing question first — hiding the bias label and primary citations until you click <em>Reveal mechanism &amp; citations</em>.
      </p>
      <p>
        <mark class="hn-mark" data-hn-grade="context-dependent">Our 3-tier Enterprise plan sits right next to an awkward $890 Team tier so buyers immediately gravitate toward the $949 Unlimited tier</mark><sup class="hn-ref-pill" data-hn-grade="context-dependent">[1]</sup>.
      </p>
      <div style="margin-top: 22px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 16px; font-family: ui-sans-serif, system-ui, sans-serif;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-weight:700; font-size:13.5px; color:#0f172a;">[1] Excerpt #1 (Socratic Prompt)</span>
          <span class="grade-badge context-dependent">hidden</span>
        </div>
        <p style="font-size:13px; color:#334155; margin:0 0 10px; font-family:ui-sans-serif, system-ui, sans-serif; line-height:1.5;">
          <em>Coaching Question:</em> If the middle $890 tier were removed completely, would the $949 plan still feel like an obvious bargain — and when does this comparison effect break down?
        </p>
        <button class="btn btn-secondary btn-sm">Reveal mechanism &amp; citations</button>
      </div>
    </div>
  `,
  sidePanelHtml: `
    <div class="settings-form">
      <p class="settings-intro">
        <strong>On-device first:</strong> Uses Chrome's built-in <strong>Gemini Nano</strong> automatically when available (zero API key, 100% private on-device), with optional BYOK API or local Ollama below.
        <a href="#" class="inline-link">Gemini Nano setup &amp; troubleshooting ↗</a>
      </p>

      <div class="ai-status-card">
        <div class="ai-status-row">
          <span class="status-dot ready"></span>
          <span class="ai-status-label">Chrome Built-in AI (Gemini Nano) · Ready on-device</span>
        </div>
      </div>

      <label class="field">
        <span>Analysis Engine</span>
        <select class="input">
          <option selected>Auto (BYOK API if set → Chrome Built-in AI → Offline Pre-Scan)</option>
        </select>
      </label>

      <label class="field">
        <span>Optional BYOK Provider</span>
        <select class="input">
          <option selected>OpenAI / Anthropic (Claude) / Gemini / Local Ollama</option>
        </select>
      </label>

      <label class="field">
        <span>API Key (stored locally only — optional)</span>
        <input type="password" class="input" value="" placeholder="Leave blank to use Chrome Built-in AI" />
      </label>

      <label class="checkbox-label">
        <input type="checkbox" checked />
        <span>Highlight matched quotes inline on the page with numbered references</span>
      </label>

      <div class="field">
        <span>Site Access</span>
        <button type="button" class="btn btn-secondary btn-sm">Allow scanning on all websites (skip per-site prompts)</button>
      </div>

      <div class="action-row">
        <button type="button" class="btn btn-primary">Save Settings</button>
        <button type="button" class="btn btn-ghost">Reset Defaults</button>
      </div>
    </div>
  `,
});

const SHOTS = [
  ["screenshot-1-inline-highlights.png", shot1],
  ["screenshot-2-debias-rewrites.png", shot2],
  ["screenshot-3-catalog-explorer.png", shot3],
  ["screenshot-4-socratic-and-privacy.png", shot4],
];

function main() {
  const chrome = findChromium();
  fs.mkdirSync(STORE_DIR, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "hn-shots-"));

  try {
    for (const [filename, html] of SHOTS) {
      const htmlPath = path.join(tmpDir, filename.replace(/\.png$/, ".html"));
      const pngPath = path.join(STORE_DIR, filename);
      fs.writeFileSync(htmlPath, html, "utf8");

      execFileSync(
        chrome,
        [
          "--headless=new",
          "--no-sandbox",
          "--disable-gpu",
          "--hide-scrollbars",
          "--force-device-scale-factor=1",
          "--window-size=1280,800",
          `--screenshot=${pngPath}`,
          `file://${htmlPath}`,
        ],
        { stdio: "pipe" }
      );
      console.log(`Rendered store-assets/${filename}`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
