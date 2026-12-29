// SPDX-License-Identifier: MIT
// Shared strict TypeScript contracts for the human-nature extension,
// matching schema/entry.schema.json and Chrome Built-in AI Prompt API.

export type EvidenceGrade =
  | "robust"
  | "context-dependent"
  | "contested-or-failed"
  | "not-applicable";

export type UsageMode = "coach-and-decode" | "warn-on-citation";

export type Lens = "decode" | "debias" | "apply-ethically";

export type ProviderId = "openai" | "anthropic" | "gemini" | "custom";

export type EngineMode = "auto" | "chrome-ai" | "byok" | "local";

export interface CatalogSource {
  citation: string;
  doi: string | null;
}

export interface CatalogEntry {
  id: string;
  name: string;
  aliases?: string[];
  domain: string;
  cluster: string;
  epistemic_type: string;
  evidence_grade: EvidenceGrade;
  usage_mode: UsageMode;
  lenses: Lens[];
  mechanism_debated?: boolean;
  effect_attenuation?: boolean;
  thinkers?: string[];
  books?: string[];
  pairings?: string[];
  linguistic_cues: string[];
  boundary_conditions: string[];
  sources_foundational: string[];
  sources_replication: string[];
  last_audited: string;
  repo_path: string;
  skill_relative_path: string;
  sources: {
    foundational: CatalogSource[];
    replication: CatalogSource[];
  };
  sections: Record<string, string>;
}

export interface CompiledCatalog {
  schema_version: string;
  license: string;
  generated_at: string;
  counts: {
    total: number;
    catalog: number;
    myths: number;
    by_grade: Record<string, number>;
  };
  clusters: Array<{ id: string; title: string; count: number }>;
  entries: CatalogEntry[];
}

export interface RewriteOption {
  label?: string;
  text?: string;
  tradeoff?: string;
}

export interface RawFindingInput {
  id?: string;
  name?: string;
  cluster?: string;
  evidence_grade?: EvidenceGrade;
  quote?: string;
  cue?: string;
  explanation?: string;
  boundary_note?: string;
  counter_frame?: string;
  rewrites?: RewriteOption[];
  socratic_question?: string;
}

export interface HydratedFinding {
  id: string;
  name: string;
  cluster: string;
  evidence_grade: EvidenceGrade;
  usage_mode: UsageMode;
  quote: string;
  cue: string;
  explanation: string;
  boundary_note: string;
  counter_frame: string;
  rewrites: RewriteOption[];
  socratic_question: string;
  primary_citation: string;
  primary_doi: string | null;
  sources_foundational: CatalogSource[];
  sources_replication: CatalogSource[];
  books: string[];
  thinkers: string[];
}

export interface AnalysisResult {
  engine: string;
  genre: string;
  clean: boolean;
  what_works_well?: string;
  synthesis: string;
  findings: HydratedFinding[];
  rawOutput?: string;
}

export interface ExtensionSettings {
  engineMode: EngineMode;
  provider: ProviderId;
  model: string;
  endpoint: string;
  apiKey: string;
  highlightPage: boolean;
}

export interface PendingIntent {
  mode: "selection" | "page";
  selectionText: string;
  tabId: number;
  url: string;
  title: string;
  createdAt: number;
}

export interface ExtractedPage {
  title: string;
  url: string;
  selection: string;
  text: string;
  wordCount: number;
}

export interface HighlightResult {
  matchedCount: number;
  matchedIndices: number[];
}

export type PageBridgeMessage =
  | { type: "HN_EXTRACT" }
  | { type: "HN_APPLY_HIGHLIGHTS"; findings: HydratedFinding[] }
  | { type: "HN_CLEAR_HIGHLIGHTS" }
  | { type: "HN_SCROLL_TO_HIGHLIGHT"; index: number };

export type RuntimeBroadcastMessage =
  | { type: "HN_PENDING_INTENT"; intent: PendingIntent }
  | { type: "HN_PAGE_HIGHLIGHT_CLICKED"; index: number }
  | { type: "HN_FOCUS_CARD"; index: number; tabId: number | null };

export type ChromeAIStatusValue =
  | "available"
  | "downloadable"
  | "downloading"
  | "unavailable";

export interface ChromeAIAvailability {
  supported: boolean;
  status: ChromeAIStatusValue;
  reason: string;
}

// Chrome Built-in AI Prompt API (LanguageModel, Chrome 138+)
export interface LanguageModelDownloadEvent extends Event {
  loaded?: number;
  total?: number;
}

export interface LanguageModelMonitor extends EventTarget {
  addEventListener(
    type: "downloadprogress",
    listener: (ev: LanguageModelDownloadEvent) => void
  ): void;
}

export interface LanguageModelCreateOptions {
  initialPrompts?: Array<{ role: "system" | "user" | "assistant"; content: string }>;
  systemPrompt?: string;
  expectedInputs?: Array<{ type: "text"; languages?: string[] }>;
  expectedOutputs?: Array<{ type: "text"; languages?: string[] }>;
  temperature?: number;
  topK?: number;
  signal?: AbortSignal;
  monitor?: (monitor: LanguageModelMonitor) => void;
}

export interface LanguageModelPromptOptions {
  responseConstraint?: Record<string, unknown>;
  signal?: AbortSignal;
}

export interface LanguageModelSession {
  inputQuota?: number;
  prompt(input: string, options?: LanguageModelPromptOptions): Promise<string>;
  promptStreaming?(
    input: string,
    options?: LanguageModelPromptOptions
  ): AsyncIterable<string>;
  destroy?(): void;
}

export interface LanguageModelAPI {
  availability?(options?: {
    expectedInputs?: Array<{ type: "text"; languages?: string[] }>;
    expectedOutputs?: Array<{ type: "text"; languages?: string[] }>;
  }): Promise<string>;
  capabilities?(): Promise<{ available?: string }>;
  create(options?: LanguageModelCreateOptions): Promise<LanguageModelSession>;
}
