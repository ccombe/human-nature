#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Automated verification for the Phase 2 Chrome/Edge MV3 browser extension.

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  runLocalPreScan,
  hydrateFindingFromCatalog,
} from "../extension/dist/src/prescan.js";
import {
  extractJsonObject,
  hydrateAnalysisPayload,
  PROVIDER_DEFAULTS,
} from "../extension/dist/src/llm.js";
import {
  checkChromeAIAvailability,
  runChromeAIAnalysis,
} from "../extension/dist/src/chrome-ai.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const EXT_DIR = path.join(ROOT, "extension", "dist");

// 1. Validate manifest.json structure & privacy guarantees
const manifest = JSON.parse(
  fs.readFileSync(path.join(EXT_DIR, "manifest.json"), "utf8")
);
assert.equal(manifest.manifest_version, 3, "Must use Manifest V3");
assert.ok(manifest.permissions.includes("activeTab"), "Must use activeTab");
assert.ok(manifest.permissions.includes("contextMenus"), "Must support right-click contextMenus");
assert.ok(manifest.permissions.includes("sidePanel"), "Must use sidePanel");
assert.ok(
  !(manifest.host_permissions || []).includes("<all_urls>"),
  "Must NOT request <all_urls>"
);
assert.ok(
  !(manifest.host_permissions || []).some((h) => h.startsWith("http://")),
  "Static host_permissions should be HTTPS-only for smooth Chrome Web Store review"
);
assert.ok(
  (manifest.optional_host_permissions || []).includes("https://*/*"),
  "Must declare optional_host_permissions for per-site Side Panel fallback"
);

for (const iconPath of Object.values(manifest.icons)) {
  const full = path.join(EXT_DIR, iconPath);
  assert.ok(fs.existsSync(full), `Missing icon file: ${iconPath}`);
  assert.ok(fs.statSync(full).size > 100, `Icon file looks empty: ${iconPath}`);
}

// 2. Validate bundled extension catalog matches dist/catalog.json
const distJson = fs.readFileSync(path.join(ROOT, "dist", "catalog.json"), "utf8");
const extJson = fs.readFileSync(path.join(EXT_DIR, "data", "catalog.json"), "utf8");
assert.equal(extJson, distJson, "extension/data/catalog.json must match dist/catalog.json");

const catalog = JSON.parse(extJson);
assert.equal(catalog.counts.catalog, 36);
assert.equal(catalog.counts.myths, 8);

// 3. Test offline pre-scanner precision & myth detection
const sampleBiased = [
  "Studies prove that ego depletion works like a finite muscle that runs out by afternoon.",
  "A new report shows this supplement doubles the risk of fatigue among adults.",
  "We have already invested three years in this tool, so we cannot walk away now.",
  "Our security platform delivers 100% safe, zero downtime protection.",
].join(" ");

const res = runLocalPreScan(sampleBiased, catalog, { maxFindings: 5 });
assert.equal(res.clean, false);
const ids = res.findings.map((f) => f.id);
assert.ok(ids.includes("ego-depletion"), "Should catch ego-depletion myth");
assert.ok(ids.includes("denominator-neglect"), "Should catch unanchored relative risk");
assert.ok(ids.includes("sunk-cost-fallacy"), "Should catch sunk-cost reasoning");
assert.ok(ids.includes("certainty-and-zero-risk-bias"), "Should catch zero-risk guarantee");

// Verify every finding carries verified primary citations from catalog.json
for (const f of res.findings) {
  assert.ok(f.quote.length >= 15, `Quote missing for ${f.id}`);
  assert.ok(f.primary_citation.length > 10, `Citation missing for ${f.id}`);
  assert.ok(f.primary_doi, `DOI missing for ${f.id}`);
}

// 4. Verify relative-risk exclusion rule (no false positive when absolute baseline is present)
const calibratedRisk =
  "Taking the drug doubles the risk of headache, rising from 2 to 4 per 1,000 patients (+0.2 percentage points).";
const calRes = runLocalPreScan(calibratedRisk, catalog);
assert.equal(
  calRes.findings.some((f) => f.id === "denominator-neglect"),
  false,
  "Should NOT flag denominator-neglect when absolute natural frequencies are provided"
);

// 5. Verify clean text returns clean=true with 0 findings
const cleanText =
  "Our quarterly review covers three deployment options, their expected latency ranges, and the baseline failure rates observed over the past twelve months.";
const cleanRes = runLocalPreScan(cleanText, catalog);
assert.equal(cleanRes.clean, true);
assert.equal(cleanRes.findings.length, 0);

// 6. Verify LLM JSON extractor & catalog hydration
const fenced = '```json\n{"genre":"Essay","clean":false,"findings":[{"id":"anchoring-and-adjustment","quote":"Usually $499, today $99"}]}\n```';
const parsed = extractJsonObject(fenced);
assert.equal(parsed.genre, "Essay");
const hydrated = hydrateFindingFromCatalog(
  parsed.findings[0],
  new Map(catalog.entries.map((e) => [e.id, e]))
);
assert.equal(hydrated.evidence_grade, "robust");
assert.ok(hydrated.primary_doi, "Hydrated finding must pull verified DOI from catalog");

// 7. Verify Chrome Built-in AI (Gemini Nano / LanguageModel) adapter with mock
const unavail = await checkChromeAIAvailability();
assert.equal(unavail.status, "unavailable", "Node runtime should report Chrome AI unavailable");

let destroyed = false;
let receivedConstraint = null;
globalThis.LanguageModel = {
  async availability() {
    return "available";
  },
  async create() {
    return {
      inputQuota: 4096,
      async prompt(_text, opts) {
        receivedConstraint = opts?.responseConstraint;
        return JSON.stringify({
          genre: "Persuasive / Marketing / Opinion",
          clean: false,
          what_works_well: "",
          synthesis: "Classic price anchoring.",
          findings: [
            {
              id: "anchoring-and-adjustment",
              quote: "Usually $499, today only $99 for life.",
              cue: "Compare-at list price",
              explanation: "Sets an arbitrary high initial reference anchor.",
              counter_frame: "Evaluate whether the product is worth $99 on its own merits.",
              socratic_question: "Would $99 feel attractive if $499 were never mentioned?",
            },
          ],
        });
      },
      destroy() {
        destroyed = true;
      },
    };
  },
};

const avail = await checkChromeAIAvailability();
assert.equal(avail.status, "available");
const nanoRes = await runChromeAIAnalysis({
  text: "Usually $499, today only $99 for life.",
  title: "Promo Page",
  lens: "decode",
  catalog,
});
assert.equal(nanoRes.engine, "chrome-ai:gemini-nano");
assert.equal(nanoRes.findings.length, 1);
assert.equal(nanoRes.findings[0].evidence_grade, "robust");
assert.ok(nanoRes.findings[0].primary_doi, "Chrome AI output must hydrate verified DOI from catalog");
assert.ok(receivedConstraint?.properties?.findings, "Must pass structured responseConstraint JSON schema");
assert.equal(destroyed, true, "Must destroy LanguageModel session after completion");
delete globalThis.LanguageModel;

// 8. Verify fuzzy ID resolution (human names/aliases from Gemini Nano) & hallucination filtering
const noisyReply = `{"genre":"Essay","clean":false,"findings":[{"id":"Anchoring Bias","quote":"Usually $499, today only $99"},{"id":"hallucinated-fake-bias","quote":"Usually $499, today only $99"}]}`;
const filtered = hydrateAnalysisPayload(noisyReply, catalog);
assert.equal(filtered.findings.length, 1, "Must resolve alias and discard hallucinated IDs");
assert.equal(filtered.findings[0].id, "anchoring-and-adjustment");
assert.ok(PROVIDER_DEFAULTS.openai && PROVIDER_DEFAULTS.anthropic && PROVIDER_DEFAULTS.gemini && PROVIDER_DEFAULTS.custom);

console.log("All Phase 2 extension checks passed (8/8 suites).");
