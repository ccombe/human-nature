// SPDX-License-Identifier: MIT
// Chrome Built-in On-Device AI (Gemini Nano / Prompt API) adapter.
// Uses streaming output, lean JSON schema (no giant 44-item enum grammar stall),
// AbortController cancellation/timeout, and catalog.json DOI hydration.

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
          ? "Gemini Nano is supported and ready to download (~1-2 GB on-device)."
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
          onProgress(Math.round((e.loaded || 0) * 100));
        }
      });
    },
  });
  if (typeof session?.destroy === "function") session.destroy();
  return checkChromeAIAvailability();
}

// Keep the catalog list super compact (~250 tokens) so Gemini Nano's ~4K token
// on-device context window stays fast and responsive.
function buildCompactNanoCatalog(catalog) {
  return catalog.entries.map((e) => e.id).join(", ");
}

// Intentionally lean JSON Schema (no 44-item enum!) so Chrome's on-device
// constrained decoder compiles immediately without hanging.
function buildLeanNanoSchema(maxFindings) {
  return {
    type: "object",
    properties: {
      genre: { type: "string" },
      clean: { type: "boolean" },
      synthesis: { type: "string" },
      findings: {
        type: "array",
        maxItems: maxFindings,
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            quote: { type: "string" },
            cue: { type: "string" },
            explanation: { type: "string" },
            counter_frame: { type: "string" },
            socratic_question: { type: "string" },
          },
          required: ["id", "quote", "explanation"],
        },
      },
    },
    required: ["clean", "synthesis", "findings"],
  };
}

async function runSessionPrompt(session, promptText, { schema, signal, onChunk }) {
  const opts = {};
  if (schema) opts.responseConstraint = schema;
  if (signal) opts.signal = signal;

  if (typeof session.promptStreaming === "function") {
    const stream = session.promptStreaming(promptText, opts);
    let accumulated = "";
    for await (const chunk of stream) {
      // Chrome's promptStreaming yields deltas in modern builds or cumulative
      // strings in older experimental builds — handle both cleanly.
      if (chunk.startsWith(accumulated) && accumulated.length > 0) {
        accumulated = chunk;
      } else {
        accumulated += chunk;
      }
      if (typeof onChunk === "function") onChunk(accumulated.length);
    }
    return accumulated;
  }

  return session.prompt(promptText, opts);
}

/**
 * Runs on-device Gemini Nano analysis inside Chrome with live streaming status,
 * AbortController timeout/cancel, and automatic catalog.json DOI hydration.
 */
export async function runChromeAIAnalysis({
  text,
  title = "",
  lens = "decode",
  socratic = false,
  deepScan = false,
  catalog,
  onProgress,
  onStage,
  signal,
  timeoutMs = 75000,
}) {
  const api = getLanguageModelApi();
  if (!api || typeof api.create !== "function") {
    throw new Error("Chrome Built-in AI (LanguageModel) is not available in this browser.");
  }

  const maxFindings = deepScan ? 5 : 3;
  const lensInstruction =
    lens === "debias"
      ? "Lens: DE-BIAS draft. Flag unintended framing skew, omitted base rates, overconfidence, or myth citations. Put a voice-preserving rewrite in counter_frame."
      : lens === "apply-ethically"
      ? "Lens: APPLY ETHICALLY. Spot jargon, friction, or weak framing and put a clearer rewrite in counter_frame."
      : "Lens: DECODE article. Spot framing, anchoring, denominator neglect, social proof, sludge, or myth citations. Put a neutral counter-frame in counter_frame.";

  const systemPrompt = [
    "You are human-nature, a behavioral science writing and reading coach.",
    lensInstruction,
    socratic ? "Include a sharp Socratic coaching question for each finding." : "",
    `Return JSON with up to ${maxFindings} high-impact findings. If no strong biases exist, set clean=true and findings=[].`,
    "Use an exact ID from VALID_IDS and copy an EXACT verbatim substring (15-160 chars) from the text into quote.",
    `VALID_IDS: ${buildCompactNanoCatalog(catalog)}`,
  ]
    .filter(Boolean)
    .join("\n");

  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort(new Error("Gemini Nano timed out after 75s on this page. Try highlighting a shorter section or using Offline Pre-Scan."));
  }, timeoutMs);

  const forwardAbort = () => controller.abort(signal?.reason || new Error("Cancelled by user."));
  if (signal) {
    if (signal.aborted) forwardAbort();
    else signal.addEventListener("abort", forwardAbort, { once: true });
  }

  let session;
  try {
    if (typeof onStage === "function") onStage("Starting Chrome Built-in AI (Gemini Nano) session...");

    const createOpts = {
      initialPrompts: [{ role: "system", content: systemPrompt }],
      expectedInputs: [{ type: "text", languages: ["en"] }],
      expectedOutputs: [{ type: "text", languages: ["en"] }],
      temperature: 0.2,
      topK: 3,
      signal: controller.signal,
      monitor(m) {
        m.addEventListener("downloadprogress", (e) => {
          if (typeof onProgress === "function") {
            onProgress(Math.round((e.loaded || 0) * 100));
          }
        });
      },
    };

    try {
      session = await api.create(createOpts);
    } catch (createErr) {
      if (controller.signal.aborted) throw controller.signal.reason || createErr;
      session = await api.create({
        systemPrompt,
        temperature: 0.2,
        topK: 3,
      });
    }

    // Keep prompt tightly budgeted (~2,800 chars default) for fast on-device inference.
    const maxChars = session?.inputQuota
      ? Math.min(4200, Math.max(1600, Math.floor((session.inputQuota - 700) * 2.4)))
      : 2800;
    const clipped = (text || "").trim().slice(0, maxChars);

    const userPrompt = `${title ? `Title: ${title}\n\n` : ""}Return ONLY valid JSON analyzing this text:\n"""\n${clipped}\n"""`;

    const leanSchema = buildLeanNanoSchema(maxFindings);
    if (typeof onStage === "function") {
      onStage(`Gemini Nano analyzing (~${clipped.split(/\s+/).length} words on-device)...`);
    }

    let rawOutput = "";
    const onChunk = (len) => {
      if (typeof onStage === "function") {
        onStage(`Gemini Nano generating analysis (${len} chars)...`);
      }
    };

    try {
      rawOutput = await runSessionPrompt(session, userPrompt, {
        schema: leanSchema,
        signal: controller.signal,
        onChunk,
      });
    } catch (promptErr) {
      if (controller.signal.aborted) throw controller.signal.reason || promptErr;
      // Fallback without responseConstraint if Chrome's constrained decoder rejected the schema
      if (typeof onStage === "function") {
        onStage("Retrying Gemini Nano in standard JSON mode...");
      }
      rawOutput = await runSessionPrompt(
        session,
        `${userPrompt}\n\nRespond with ONLY a JSON object: {"genre":"...","clean":false,"synthesis":"...","findings":[{"id":"...","quote":"...","cue":"...","explanation":"...","counter_frame":"...","socratic_question":"..."}]}`,
        { schema: null, signal: controller.signal, onChunk }
      );
    }

    console.info("[human-nature] Gemini Nano raw output:", rawOutput);

    const result = hydrateAnalysisPayload(rawOutput, catalog, {
      engine: "chrome-ai:gemini-nano",
      deepScan,
    });
    result.rawOutput = rawOutput;

    if ((text || "").length > maxChars) {
      result.synthesis = `${result.synthesis} (Analyzed first ~${clipped.split(/\s+/).length} words for on-device speed.)`.trim();
    }
    return result;
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener("abort", forwardAbort);
    if (session && typeof session.destroy === "function") {
      try {
        session.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}
