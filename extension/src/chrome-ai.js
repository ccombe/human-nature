// SPDX-License-Identifier: MIT
// Chrome Built-in On-Device AI (Gemini Nano / Prompt API) adapter.
// Uses the official MV3 LanguageModel API (Chrome 138+) with structured JSON
// output (`responseConstraint`) and download progress monitoring.

import { hydrateAnalysisPayload } from "./llm.js";

function getLanguageModelApi() {
  if (typeof globalThis.LanguageModel === "object" || typeof globalThis.LanguageModel === "function") {
    return globalThis.LanguageModel;
  }
  if (globalThis.ai?.languageModel) {
    return globalThis.ai.languageModel;
  }
  return null;
}

/**
 * Checks whether Chrome Built-in AI (Gemini Nano) is available, downloadable,
 * downloading, or unavailable in this browser.
 */
export async function checkChromeAIAvailability() {
  const api = getLanguageModelApi();
  if (!api) {
    return {
      supported: false,
      status: "unavailable",
      reason: "Prompt API (LanguageModel) not detected in this browser.",
    };
  }

  try {
    let rawStatus;
    if (typeof api.availability === "function") {
      try {
        rawStatus = await api.availability({
          expectedInputs: [{ type: "text", languages: ["en"] }],
          expectedOutputs: [{ type: "text", languages: ["en"] }],
        });
      } catch {
        rawStatus = await api.availability();
      }
    } else if (typeof api.capabilities === "function") {
      const caps = await api.capabilities();
      rawStatus = caps?.available;
    }

    // Normalize legacy ("readily" / "after-download" / "no") and modern values.
    const map = {
      available: "available",
      readily: "available",
      downloadable: "downloadable",
      "after-download": "downloadable",
      downloading: "downloading",
      unavailable: "unavailable",
      no: "unavailable",
    };
    const status = map[rawStatus] || "unavailable";
    return {
      supported: status !== "unavailable",
      status,
      reason:
        status === "available"
          ? "Gemini Nano is ready on-device."
          : status === "downloadable"
          ? "Gemini Nano is supported and ready to download (~1–2 GB on-device)."
          : status === "downloading"
          ? "Gemini Nano model is currently downloading in Chrome."
          : "Enable Chrome Built-in AI flags or check device requirements.",
    };
  } catch (err) {
    return {
      supported: false,
      status: "unavailable",
      reason: err?.message || "Could not query Chrome Built-in AI availability.",
    };
  }
}

/**
 * Triggers Gemini Nano download (must be called inside a user gesture)
 * and reports download progress (0–100) via `onProgress`.
 */
export async function prepareChromeAIModel(onProgress) {
  const api = getLanguageModelApi();
  if (!api || typeof api.create !== "function") {
    throw new Error("Chrome Built-in AI (LanguageModel) is not available.");
  }
  const session = await api.create({
    expectedInputs: [{ type: "text", languages: ["en"] }],
    expectedOutputs: [{ type: "text", languages: ["en"] }],
    monitor(m) {
      m.addEventListener("downloadprogress", (e) => {
        if (typeof onProgress === "function") {
          const pct = Math.round((e.loaded || 0) * 100);
          onProgress(pct);
        }
      });
    },
  });
  if (typeof session?.destroy === "function") session.destroy();
  return checkChromeAIAvailability();
}

function buildCompactNanoCatalog(catalog) {
  return catalog.entries
    .map((e) => {
      const tag = e.usage_mode === "warn-on-citation" ? "MYTH" : e.evidence_grade === "robust" ? "R" : "CD";
      return `${e.id}[${tag}]:${e.name}`;
    })
    .join("; ");
}

function buildNanoResponseSchema(validIds, maxFindings) {
  return {
    type: "object",
    properties: {
      genre: { type: "string" },
      clean: { type: "boolean" },
      what_works_well: { type: "string" },
      synthesis: { type: "string" },
      findings: {
        type: "array",
        maxItems: maxFindings,
        items: {
          type: "object",
          properties: {
            id: { type: "string", enum: validIds },
            quote: { type: "string" },
            cue: { type: "string" },
            explanation: { type: "string" },
            counter_frame: { type: "string" },
            socratic_question: { type: "string" },
          },
          required: ["id", "quote", "cue", "explanation"],
          additionalProperties: false,
        },
      },
    },
    required: ["genre", "clean", "synthesis", "findings"],
    additionalProperties: false,
  };
}

/**
 * Runs on-device Gemini Nano analysis inside Chrome with structured JSON
 * output (`responseConstraint`) and automatic catalog.json DOI hydration.
 */
export async function runChromeAIAnalysis({
  text,
  title = "",
  lens = "decode",
  socratic = false,
  deepScan = false,
  catalog,
  onProgress,
}) {
  const api = getLanguageModelApi();
  if (!api || typeof api.create !== "function") {
    throw new Error("Chrome Built-in AI (LanguageModel) is not available in this browser.");
  }

  const maxFindings = deepScan ? 6 : 4;
  const lensInstruction =
    lens === "debias"
      ? "Lens: DE-BIAS an author's draft. Flag framing skew, omitted base rates, overconfidence, or MYTH citations. Put a voice-preserving rewrite in counter_frame."
      : lens === "apply-ethically"
      ? "Lens: APPLY ETHICALLY. Identify friction, jargon, or framing weaknesses and put a clearer, ethical rewrite in counter_frame."
      : "Lens: DECODE an article. Flag framing, anchoring, denominator neglect, social-proof, sludge, or MYTH citations. Put a neutral counter-frame in counter_frame.";

  const systemPrompt = [
    "You are human-nature, a behavioral science reading & writing coach.",
    lensInstruction,
    socratic
      ? "Include a sharp Socratic coaching question for each finding."
      : "Keep explanations crisp (1-2 sentences) and outcome-focused.",
    `Return at most ${maxFindings} high-impact findings. If clean, set clean=true and findings=[].`,
    "Every finding MUST use an exact catalog ID from the list below and copy an EXACT verbatim substring (20-180 chars) from the text into `quote`.",
    `CATALOG (${catalog.entries.length}): ${buildCompactNanoCatalog(catalog)}`,
  ].join("\n");

  const createOpts = {
    initialPrompts: [{ role: "system", content: systemPrompt }],
    expectedInputs: [{ type: "text", languages: ["en"] }],
    expectedOutputs: [{ type: "text", languages: ["en"] }],
    temperature: 0.2,
    topK: 3,
    monitor(m) {
      m.addEventListener("downloadprogress", (e) => {
        if (typeof onProgress === "function") {
          onProgress(Math.round((e.loaded || 0) * 100));
        }
      });
    },
  };

  let session;
  try {
    try {
      session = await api.create(createOpts);
    } catch {
      // Fallback for older Chrome Prompt API builds using systemPrompt key
      session = await api.create({
        systemPrompt,
        temperature: 0.2,
        topK: 3,
      });
    }

    // Budget text cleanly for on-device Gemini Nano context limits.
    const maxChars = session?.inputQuota
      ? Math.min(9000, Math.max(2400, Math.floor((session.inputQuota - 900) * 3.2)))
      : 5200;
    const clipped = (text || "").trim().slice(0, maxChars);

    const userPrompt = `${title ? `Title: ${title}\n\n` : ""}Analyze this text and return ONLY valid JSON matching the schema:\n"""\n${clipped}\n"""`;

    const validIds = catalog.entries.map((e) => e.id);
    const schema = buildNanoResponseSchema(validIds, maxFindings);

    let rawOutput;
    try {
      rawOutput = await session.prompt(userPrompt, { responseConstraint: schema });
    } catch (err) {
      // Retry once without responseConstraint if Chrome build lacks schema enforcement
      if (/responseConstraint|constraint|schema|not supported/i.test(String(err?.message || ""))) {
        rawOutput = await session.prompt(
          `${userPrompt}\n\nJSON shape: {"genre":"...","clean":false,"what_works_well":"","synthesis":"...","findings":[{"id":"...","quote":"...","cue":"...","explanation":"...","counter_frame":"...","socratic_question":"..."}]}`
        );
      } else {
        throw err;
      }
    }

    const result = hydrateAnalysisPayload(rawOutput, catalog, {
      engine: "chrome-ai:gemini-nano",
      deepScan,
    });

    if ((text || "").length > maxChars) {
      result.synthesis = `${result.synthesis} (Analyzed first ~${Math.round(maxChars / 5)} words for on-device context window.)`.trim();
    }
    return result;
  } finally {
    if (session && typeof session.destroy === "function") {
      try {
        session.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}
