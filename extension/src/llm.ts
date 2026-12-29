// SPDX-License-Identifier: MIT
// Direct browser-to-provider BYOK LLM client (OpenAI, Anthropic, Gemini, Custom/Ollama)
// plus shared catalog-entry resolution and DOI hydration.

import { hydrateFindingFromCatalog } from "./prescan.js";
import type {
  AnalysisResult,
  CatalogEntry,
  CompiledCatalog,
  ExtensionSettings,
  HydratedFinding,
  Lens,
  ProviderId,
  RawFindingInput,
} from "./types.js";

export interface ProviderDefault {
  label: string;
  endpoint: string;
  model: string;
}

export const PROVIDER_DEFAULTS: Record<ProviderId, ProviderDefault> = {
  openai: {
    label: "OpenAI",
    endpoint: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4o-mini",
  },
  anthropic: {
    label: "Anthropic (Claude)",
    endpoint: "https://api.anthropic.com/v1/messages",
    model: "claude-sonnet-4-20250514",
  },
  gemini: {
    label: "Google Gemini",
    endpoint: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-2.5-flash",
  },
  custom: {
    label: "Local Ollama / OpenAI-Compatible",
    endpoint: "http://localhost:11434/v1/chat/completions",
    model: "llama3.2",
  },
};

interface ParsedLLMPayload {
  genre?: string;
  clean?: boolean;
  what_works_well?: string;
  synthesis?: string;
  findings?: RawFindingInput[];
}

export interface PromptBuildInput {
  text: string;
  title?: string;
  url?: string;
  lens: Lens;
  socratic: boolean;
  deepScan: boolean;
  catalog: CompiledCatalog;
}

function buildCatalogDigest(catalog: CompiledCatalog): string {
  return catalog.entries
    .map((e) => {
      const tag = e.usage_mode === "warn-on-citation" ? "MYTH" : e.evidence_grade;
      const cues = (e.linguistic_cues || []).slice(0, 2).join(" | ");
      return `- ${e.id} [${tag}]: ${e.name} — ${cues}`;
    })
    .join("\n");
}

export function buildPrompts({
  text,
  title,
  url,
  lens,
  socratic,
  deepScan,
  catalog,
}: PromptBuildInput): { system: string; user: string } {
  const cap = deepScan ? "up to 8" : "top 3 to 5";
  const lensGuide =
    lens === "debias"
      ? "Lens: DE-BIAS (author's draft). Flag unintended heuristics, framing skew, omitted base rates, overprecision, or discredited pop-psych claims. Provide 2-3 lightweight, voice-preserving rewrites with explicit trade-offs."
      : lens === "apply-ethically"
      ? "Lens: APPLY ETHICALLY. Suggest evidence-backed behavioral clarity (processing fluency, concrete action channels, fair framing) while refusing dark patterns. Provide 2-3 voice-preserving rewrites with trade-offs."
      : "Lens: DECODE (external article/page). Surface persuasive framing, anchors, social-proof levers, defaults/sludge, or cited replication myths acting on the reader. Provide a neutral counter-frame translation and a critical question.";

  const socraticGuide = socratic
    ? "SOCRATIC MODE ACTIVE: For each finding, include a sharp probing Socratic question in `socratic_question` that helps the user spot the mechanism themselves before looking at the explanation."
    : "Provide concise, outcome-oriented diagnostics focused on what the reader's mind does with this phrasing (never lecture the writer as 'biased').";

  const system = `You are the human-nature behavioral science & behavioral economics writing/reading coach.
Strictly ground every finding in the verified catalog IDs below. Never invent new IDs, never flag grammar or demographic inclusivity, and never invent biases if the text is clean.

${lensGuide}
${socraticGuide}

PRECISION RULES:
1. Return ${cap} highest-impact findings ranked by distortion or persuasive leverage. If no strong behavioral signals exist, return "clean": true and "findings": [].
2. Every finding MUST include an EXACT verbatim "quote" copied word-for-word from the user text (at least 20 characters, no paraphrasing) so the browser can highlight it inline.
3. Every finding MUST use an exact "id" from the catalog list below.
4. Immediately flag any cited myth from the MYTH entries.
5. Output ONLY valid JSON (no markdown fences, no commentary outside JSON) matching this exact schema:
{
  "genre": "Analytical / Decision Memo | Journalism / Explanatory Essay | Persuasive / Marketing / Opinion | Personal / Narrative",
  "clean": false,
  "what_works_well": "1 short sentence praising something empirically sound the writer did well (or empty string)",
  "synthesis": "1 crisp sentence naming the single highest-leverage takeaway or edit",
  "findings": [
    {
      "id": "exact-catalog-id",
      "quote": "exact verbatim substring from the input text",
      "cue": "short phrase naming the observable linguistic cue",
      "explanation": "2-3 crisp sentences linking the cue to the empirical mechanism (and boundary condition if context-dependent)",
      "counter_frame": "neutral mirror translation (for decode) or empty string",
      "rewrites": [
        { "label": "Minimal surgical tweak", "text": "...", "tradeoff": "..." },
        { "label": "De-biased & calibrated", "text": "...", "tradeoff": "..." }
      ],
      "socratic_question": "1 sharp coaching question"
    }
  ]
}

VERIFIED CATALOG IDs:
${buildCatalogDigest(catalog)}`;

  const header = [title ? `Title: ${title}` : "", url ? `URL: ${url}` : ""]
    .filter(Boolean)
    .join("\n");

  const user = `${header ? header + "\n\n" : ""}TEXT TO ANALYZE:\n"""\n${text.slice(0, 16000)}\n"""`;

  return { system, user };
}

export function extractJsonObject(rawText: string): ParsedLLMPayload {
  const trimmed = (rawText || "").trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced?.[1] ? fenced[1].trim() : trimmed;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Model did not return valid JSON.");
  }
  return JSON.parse(candidate.slice(start, end + 1)) as ParsedLLMPayload;
}

function normalizeKey(str: string | undefined): string {
  return String(str ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function resolveCatalogEntry(
  rawIdOrName: string | undefined,
  catalog: CompiledCatalog
): CatalogEntry | null {
  const raw = String(rawIdOrName ?? "").trim();
  if (!raw) return null;
  const exact = catalog.entries.find((e) => e.id === raw);
  if (exact) return exact;

  const norm = normalizeKey(raw);
  if (!norm) return null;

  for (const e of catalog.entries) {
    if (normalizeKey(e.id) === norm || normalizeKey(e.name) === norm) return e;
    if ((e.aliases ?? []).some((a) => normalizeKey(a) === norm)) return e;
  }
  for (const e of catalog.entries) {
    const eName = normalizeKey(e.name);
    if (eName.includes(norm) || norm.includes(eName)) return e;
    if (
      (e.aliases ?? []).some((a) => {
        const na = normalizeKey(a);
        return na.length >= 6 && (na.includes(norm) || norm.includes(na));
      })
    ) {
      return e;
    }
  }
  return null;
}

export function hydrateAnalysisPayload(
  rawText: string,
  catalog: CompiledCatalog,
  { engine = "llm", deepScan = false }: { engine?: string; deepScan?: boolean } = {}
): AnalysisResult {
  const parsed = extractJsonObject(rawText);
  const catalogById = new Map<string, CatalogEntry>(
    catalog.entries.map((e) => [e.id, e])
  );

  const seenIds = new Set<string>();
  const findings: HydratedFinding[] = [];
  for (const f of Array.isArray(parsed.findings) ? parsed.findings : []) {
    if (!f || typeof f.quote !== "string" || f.quote.trim().length < 6) continue;
    const matched = resolveCatalogEntry(f.id ?? f.name, catalog);
    if (!matched || seenIds.has(matched.id)) continue;
    seenIds.add(matched.id);
    findings.push(hydrateFindingFromCatalog({ ...f, id: matched.id }, catalogById));
    if (findings.length >= (deepScan ? 8 : 5)) break;
  }

  return {
    engine,
    genre: parsed.genre || "Article / Web Page",
    clean: Boolean(parsed.clean) || findings.length === 0,
    what_works_well: parsed.what_works_well ?? "",
    synthesis:
      parsed.synthesis ||
      (findings.length === 0 ? "No strong bias signals found." : ""),
    findings,
  };
}

interface ProviderCallParams {
  endpoint: string;
  apiKey: string;
  model: string;
  system: string;
  user: string;
}

async function callOpenAICompatible({
  endpoint,
  apiKey,
  model,
  system,
  user,
}: ProviderCallParams): Promise<string> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Provider HTTP ${res.status}: ${errText.slice(0, 220)}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data?.choices?.[0]?.message?.content ?? "";
}

async function callAnthropic({
  endpoint,
  apiKey,
  model,
  system,
  user,
}: ProviderCallParams): Promise<string> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model,
      max_tokens: 2400,
      temperature: 0.2,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Anthropic HTTP ${res.status}: ${errText.slice(0, 220)}`);
  }
  const data = (await res.json()) as {
    content?: Array<{ text?: string }>;
  };
  return data?.content?.map((c) => c.text ?? "").join("") ?? "";
}

async function callGemini({
  endpoint,
  apiKey,
  model,
  system,
  user,
}: ProviderCallParams): Promise<string> {
  const base = endpoint.replace(/\/+$/, "");
  const url = `${base}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 220)}`);
  }
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  return (
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? ""
  );
}

export async function runLLMAnalysis({
  text,
  title,
  url,
  lens = "decode",
  socratic = false,
  deepScan = false,
  catalog,
  settings,
}: {
  text: string;
  title?: string;
  url?: string;
  lens?: Lens;
  socratic?: boolean;
  deepScan?: boolean;
  catalog: CompiledCatalog;
  settings: Partial<ExtensionSettings>;
}): Promise<AnalysisResult> {
  const provider: ProviderId = settings?.provider ?? "openai";
  const defaults = PROVIDER_DEFAULTS[provider] ?? PROVIDER_DEFAULTS.openai;
  const endpoint = (settings?.endpoint || defaults.endpoint).trim();
  const model = (settings?.model || defaults.model).trim();
  const apiKey = (settings?.apiKey || "").trim();

  if (provider !== "custom" && !apiKey) {
    throw new Error(`Missing API key for ${defaults.label}. Add it in Settings.`);
  }

  const { system, user } = buildPrompts({
    text,
    title,
    url,
    lens,
    socratic,
    deepScan,
    catalog,
  });

  let rawContent: string;
  if (provider === "anthropic") {
    rawContent = await callAnthropic({ endpoint, apiKey, model, system, user });
  } else if (provider === "gemini") {
    rawContent = await callGemini({ endpoint, apiKey, model, system, user });
  } else {
    rawContent = await callOpenAICompatible({ endpoint, apiKey, model, system, user });
  }

  return hydrateAnalysisPayload(rawContent, catalog, {
    engine: `${provider}:${model}`,
    deepScan,
  });
}
