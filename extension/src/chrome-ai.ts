// SPDX-License-Identifier: MIT
// Chrome Built-in On-Device AI (Gemini Nano / Prompt API) adapter.
// Uses streaming output, lean JSON schema (no giant 44-item enum grammar stall),
// AbortController cancellation/timeout, and catalog.json DOI hydration.

import { hydrateAnalysisPayload } from "./llm.js";
import type {
  AnalysisResult,
  ChromeAIAvailability,
  ChromeAIStatusValue,
  CompiledCatalog,
  LanguageModelAPI,
  LanguageModelCreateOptions,
  LanguageModelSession,
  Lens,
} from "./types.js";

interface ChromeAIGlobal {
  LanguageModel?: LanguageModelAPI;
  ai?: { languageModel?: LanguageModelAPI };
}

function getLanguageModelApi(): LanguageModelAPI | null {
  const g = globalThis as unknown as ChromeAIGlobal;
  if (typeof g.LanguageModel === "object" || typeof g.LanguageModel === "function") {
    return g.LanguageModel ?? null;
  }
  return g.ai?.languageModel ?? null;
}

export async function checkChromeAIAvailability(): Promise<ChromeAIAvailability> {
  const api = getLanguageModelApi();
  if (!api) {
    return {
      supported: false,
      status: "unavailable",
      reason: "Prompt API (LanguageModel) not detected in this browser.",
    };
  }

  try {
    let rawStatus: string | undefined;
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

    const map: Record<string, ChromeAIStatusValue> = {
      available: "available",
      readily: "available",
      downloadable: "downloadable",
      "after-download": "downloadable",
      downloading: "downloading",
      unavailable: "unavailable",
      no: "unavailable",
    };
    const status: ChromeAIStatusValue = (rawStatus && map[rawStatus]) || "unavailable";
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
      reason:
        err instanceof Error
          ? err.message
          : "Could not query Chrome Built-in AI availability.",
    };
  }
}

export async function prepareChromeAIModel(
  onProgress?: (pct: number) => void
): Promise<ChromeAIAvailability> {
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
          onProgress(Math.round((e.loaded ?? 0) * 100));
        }
      });
    },
  });
  session.destroy?.();
  return checkChromeAIAvailability();
}

function buildCompactNanoCatalog(catalog: CompiledCatalog): string {
  return catalog.entries.map((e) => e.id).join(", ");
}

function buildLeanNanoSchema(maxFindings: number): Record<string, unknown> {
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

async function runSessionPrompt(
  session: LanguageModelSession,
  promptText: string,
  {
    schema,
    signal,
    onChunk,
  }: {
    schema: Record<string, unknown> | null;
    signal?: AbortSignal;
    onChunk?: (chars: number) => void;
  }
): Promise<string> {
  const opts: { responseConstraint?: Record<string, unknown>; signal?: AbortSignal } = {};
  if (schema) opts.responseConstraint = schema;
  if (signal) opts.signal = signal;

  if (typeof session.promptStreaming === "function") {
    const stream = session.promptStreaming(promptText, opts);
    let accumulated = "";
    for await (const chunk of stream) {
      if (chunk.startsWith(accumulated) && accumulated.length > 0) {
        accumulated = chunk;
      } else {
        accumulated += chunk;
      }
      onChunk?.(accumulated.length);
    }
    return accumulated;
  }

  return session.prompt(promptText, opts);
}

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
}: {
  text: string;
  title?: string;
  lens?: Lens;
  socratic?: boolean;
  deepScan?: boolean;
  catalog: CompiledCatalog;
  onProgress?: (pct: number) => void;
  onStage?: (stage: string) => void;
  signal?: AbortSignal;
  timeoutMs?: number;
}): Promise<AnalysisResult> {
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
    controller.abort(
      new Error(
        "Gemini Nano timed out after 75s on this page. Try highlighting a shorter section or using Offline Pre-Scan."
      )
    );
  }, timeoutMs);

  const forwardAbort = (): void => {
    controller.abort(signal?.reason ?? new Error("Cancelled by user."));
  };
  if (signal) {
    if (signal.aborted) forwardAbort();
    else signal.addEventListener("abort", forwardAbort, { once: true });
  }

  let session: LanguageModelSession | undefined;
  try {
    onStage?.("Starting Chrome Built-in AI (Gemini Nano) session...");

    const createOpts: LanguageModelCreateOptions = {
      initialPrompts: [{ role: "system", content: systemPrompt }],
      expectedInputs: [{ type: "text", languages: ["en"] }],
      expectedOutputs: [{ type: "text", languages: ["en"] }],
      temperature: 0.2,
      topK: 3,
      signal: controller.signal,
      monitor(m) {
        m.addEventListener("downloadprogress", (e) => {
          onProgress?.(Math.round((e.loaded ?? 0) * 100));
        });
      },
    };

    try {
      session = await api.create(createOpts);
    } catch (createErr) {
      if (controller.signal.aborted) throw controller.signal.reason ?? createErr;
      session = await api.create({
        systemPrompt,
        temperature: 0.2,
        topK: 3,
      });
    }

    const maxChars = session?.inputQuota
      ? Math.min(4200, Math.max(1600, Math.floor((session.inputQuota - 700) * 2.4)))
      : 2800;
    const clipped = (text || "").trim().slice(0, maxChars);

    const userPrompt = `${title ? `Title: ${title}\n\n` : ""}Return ONLY valid JSON analyzing this text:\n"""\n${clipped}\n"""`;
    const leanSchema = buildLeanNanoSchema(maxFindings);

    onStage?.(
      `Gemini Nano analyzing (~${clipped.split(/\s+/).length} words on-device)...`
    );

    const onChunk = (len: number): void => {
      onStage?.(`Gemini Nano generating analysis (${len} chars)...`);
    };

    let rawOutput = "";
    try {
      rawOutput = await runSessionPrompt(session, userPrompt, {
        schema: leanSchema,
        signal: controller.signal,
        onChunk,
      });
    } catch (promptErr) {
      if (controller.signal.aborted) throw controller.signal.reason ?? promptErr;
      onStage?.("Retrying Gemini Nano in standard JSON mode...");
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
    try {
      session?.destroy?.();
    } catch {
      // Ignore cleanup errors
    }
  }
}
