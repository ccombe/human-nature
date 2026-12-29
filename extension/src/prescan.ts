// SPDX-License-Identifier: MIT
// Zero-key local pre-scanner: detects cited replication myths and concrete,
// high-precision linguistic cues directly against the bundled catalog.json.

import type {
  AnalysisResult,
  CatalogEntry,
  CompiledCatalog,
  HydratedFinding,
  RawFindingInput,
} from "./types.js";

interface PreRule {
  id: string;
  priority: number;
  patterns: RegExp[];
  exclude?: RegExp;
  cue: string;
}

const PRE_RULES: PreRule[] = [
  // --- Quarantined Myths & Replication Caveats (highest priority) ---
  {
    id: "ego-depletion",
    priority: 100,
    patterns: [
      /\bego depletion\b/i,
      /\bwillpower\b[^.?!]{0,60}\b(finite\s+(?:resource|muscle|battery)|depletes?|runs out)\b/i,
      /\bdecision fatigue\b[^.?!]{0,60}\b(glucose|willpower|muscle|battery|depletes?)\b/i,
    ],
    cue: "Cites willpower depletion or ego depletion as established physiology",
  },
  {
    id: "power-posing",
    priority: 100,
    patterns: [
      /\bpower pos(?:e|ing|es)\b/i,
      /\b(?:two|2)\s*minutes?\b[^.?!]{0,70}\b(testosterone|cortisol)\b/i,
    ],
    cue: "Cites power posing or brief posture shifts altering hormones/risk tolerance",
  },
  {
    id: "retracted-signing-at-the-top-nudge",
    priority: 100,
    patterns: [
      /\bsign(?:ing)?\s+at\s+the\s+(?:top|beginning)\b[^.?!]{0,80}\b(honest|dishonest|cheat|ethic|lie|lying|form)\b/i,
      /\bhonesty\s+(?:pledge|signature)\b[^.?!]{0,60}\b(top|beginning)\b/i,
    ],
    cue: "Cites the retracted 'signing at the top' honesty nudge study",
  },
  {
    id: "social-and-money-priming",
    priority: 95,
    patterns: [
      /\b(?:elderly|old-age)\s+words?\b[^.?!]{0,60}\bwalk(?:ed|ing)?\s+slower\b/i,
      /\bmoney\s+priming\b/i,
    ],
    cue: "Cites failed social/elderly or money behavioral priming findings",
  },
  {
    id: "macbeth-effect",
    priority: 95,
    patterns: [
      /\bmacbeth effect\b/i,
      /\bwash(?:ing)?\s+(?:away|off)\s+(?:your\s+|their\s+)?(?:sins|guilt)\b/i,
    ],
    cue: "Cites the Macbeth (moral cleansing) effect",
  },
  {
    id: "overstated-growth-mindset-and-grit",
    priority: 90,
    patterns: [
      /\bgrowth mindset\b[^.?!]{0,70}\b(transform|skyrocket|dramatically\s+(?:boost|improve)|key to success)\b/i,
      /\bgrit\b[^.?!]{0,60}\b(predicts?\s+success\s+better|matters?\s+more\s+than\s+(?:talent|iq))\b/i,
    ],
    cue: "Overstates broad intervention impact of growth mindset or grit",
  },
  {
    id: "loss-aversion-universality-overclaim",
    priority: 85,
    patterns: [
      /\blosses?\s+(?:always\s+)?(?:hurt|loom)\s+(?:twice|2x|two times)\s+as\s+(?:much|large|hard)\b/i,
    ],
    cue: "States 'losses always hurt twice as much as gains' as a universal law",
  },

  // --- High-Precision Empirical Linguistic Cues ---
  {
    id: "denominator-neglect",
    priority: 80,
    patterns: [
      /\b(?:doubles?|triples?|quadruples?)\s+(?:the\s+|your\s+)?risk\b/i,
      /\b\d{1,3}%\s+(?:higher|greater|lower|reduced|increased)\s+risk\b/i,
      /\bcuts?\s+(?:the\s+|your\s+)?risk\s+by\s+\d{1,3}%\b/i,
    ],
    exclude:
      /\b(per\s+1,?000|out\s+of\s+\d|from\s+\d+(?:\.\d+)?%\s+to\s+\d+(?:\.\d+)?%|absolute\s+risk|percentage\s+points?)\b/i,
    cue: "Relative-risk framing without an accompanying absolute baseline or natural frequency",
  },
  {
    id: "certainty-and-zero-risk-bias",
    priority: 75,
    patterns: [
      /\b(?:100%\s+(?:safe|guaranteed|risk-free|certain|secure)|completely\s+risk-free|zero\s+risk|zero\s+downtime)\b/i,
    ],
    cue: "Absolute-zero certainty promise on an inherently probabilistic outcome",
  },
  {
    id: "sunk-cost-fallacy",
    priority: 75,
    patterns: [
      /\balready\s+(?:invested|spent|poured|put\s+in)\b[^.?!]{0,75}\b(can't|cannot|too\s+late|walk\s+away|turn\s+back|stop\s+now|for\s+nothing)\b/i,
    ],
    cue: "Backward-looking expenditure used to justify continuing a commitment",
  },
  {
    id: "hindsight-bias",
    priority: 70,
    patterns: [
      /\b(?:in\s+hindsight\s+it\s+was\s+obvious|the\s+writing\s+was\s+on\s+the\s+wall|bound\s+to\s+(?:fail|collapse)|it\s+was\s+inevitable\s+that)\b/i,
    ],
    cue: "Retrospective inevitability framing that compresses ex-ante uncertainty",
  },
  {
    id: "psychological-reactance",
    priority: 70,
    patterns: [
      /\b(?:any\s+sensible\s+person\s+knows|no\s+excuses|you\s+must\s+immediately|only\s+a\s+fool|stop\s+making\s+excuses)\b/i,
    ],
    cue: "Controlling or shaming phrasing that threatens reader autonomy",
  },
  {
    id: "mental-accounting",
    priority: 68,
    patterns: [
      /\b(?:less\s+than\s+(?:a|the\s+price\s+of\s+a)\s+(?:cup\s+of\s+)?coffee\s+a\s+day|just\s+pennies\s+a\s+day)\b/i,
    ],
    cue: "Temporal partitioning reframing a recurring cost into a tiny daily bucket",
  },
  {
    id: "anchoring-and-adjustment",
    priority: 65,
    patterns: [
      /\b(?:usually|originally|normally|valued\s+at|regularly)\s+\$[\d,]+[^.?!]{0,45}\b(?:now|today|only|just)\s+\$[\d,]+\b/i,
    ],
    cue: "High 'compare-at' or original reference price placed right before the offer price",
  },
  {
    id: "loss-aversion",
    priority: 64,
    patterns: [
      /\b(?:leaving\s+(?:\$[\d,kKmMbB]+|money|revenue)\s+on\s+the\s+table|stop\s+(?:bleeding|losing)\s+(?:money|revenue|customers))\b/i,
    ],
    cue: "Frames foregone upside as an active, ongoing loss",
  },
  {
    id: "survivorship-bias",
    priority: 62,
    patterns: [
      /\b(?:secrets?|habits?)\s+of\s+(?:the\s+)?(?:top|most\s+successful|billionaire|unicorn|winning)\b/i,
    ],
    cue: "Extracts general lessons solely from visible winners without the failed cohort",
  },
  {
    id: "bystander-effect",
    priority: 58,
    patterns: [
      /\b(?:can\s+someone\s+(?:please\s+)?|someone\s+should\s+|somebody\s+needs\s+to\s+)[a-z]+\b/i,
    ],
    cue: "Unassigned group call to action with no named single owner",
  },
];

function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"'\u201C\u2018])/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12);
}

function firstLine(str: string | undefined): string {
  if (!str) return "";
  const clean = str
    .replace(/^[-*]\s+/gm, "")
    .replace(/\*\*/g, "")
    .trim();
  const para = clean.split(/\n\n+/)[0] ?? clean;
  return para.length > 260 ? para.slice(0, 257).trimEnd() + "..." : para;
}

export function hydrateFindingFromCatalog(
  rawFinding: RawFindingInput,
  catalogById: Map<string, CatalogEntry>
): HydratedFinding {
  const id = rawFinding.id ?? "";
  const entry = catalogById.get(id);
  const foundSource = entry?.sources?.foundational?.[0];
  const repSource = entry?.sources?.replication?.[0];
  const preferredSource = repSource ?? foundSource;

  return {
    id,
    name: rawFinding.name ?? entry?.name ?? id,
    cluster: entry?.cluster ?? rawFinding.cluster ?? "",
    evidence_grade:
      entry?.evidence_grade ?? rawFinding.evidence_grade ?? "context-dependent",
    usage_mode: entry?.usage_mode ?? "coach-and-decode",
    quote: rawFinding.quote ?? "",
    cue: rawFinding.cue ?? "",
    explanation:
      rawFinding.explanation ||
      firstLine(
        entry?.sections?.["Mechanism"] ??
          entry?.sections?.["What Replication Evidence Actually Shows"]
      ),
    boundary_note:
      rawFinding.boundary_note || entry?.boundary_conditions?.[0] || "",
    counter_frame: rawFinding.counter_frame ?? "",
    rewrites: Array.isArray(rawFinding.rewrites) ? rawFinding.rewrites : [],
    socratic_question:
      rawFinding.socratic_question ||
      firstLine(entry?.sections?.["Socratic Coaching Questions"]),
    primary_citation: preferredSource?.citation ?? "",
    primary_doi: preferredSource?.doi ?? null,
    sources_foundational: entry?.sources?.foundational ?? [],
    sources_replication: entry?.sources?.replication ?? [],
    books: entry?.books ?? [],
    thinkers: entry?.thinkers ?? [],
  };
}

export function runLocalPreScan(
  text: string,
  catalog: CompiledCatalog,
  { maxFindings = 5 }: { maxFindings?: number } = {}
): AnalysisResult {
  const catalogById = new Map<string, CatalogEntry>(
    catalog.entries.map((e) => [e.id, e])
  );
  const sentences = splitSentences(text || "");
  const hits: Array<{ priority: number; finding: HydratedFinding }> = [];
  const seenIds = new Set<string>();

  for (const rule of PRE_RULES) {
    if (seenIds.has(rule.id)) continue;
    for (const sentence of sentences) {
      const matched = rule.patterns.some((rx) => rx.test(sentence));
      if (!matched) continue;
      if (rule.exclude && rule.exclude.test(sentence)) continue;

      const entry = catalogById.get(rule.id);
      if (!entry) continue;

      seenIds.add(rule.id);
      const quote =
        sentence.length > 220
          ? sentence.slice(0, 217).trimEnd() + "..."
          : sentence;

      const isMyth = entry.usage_mode === "warn-on-citation";
      const altSection = isMyth
        ? entry.sections?.["What to Say Instead"]
        : entry.sections?.["Before & After Rewrites"];

      hits.push({
        priority: rule.priority,
        finding: hydrateFindingFromCatalog(
          {
            id: entry.id,
            quote,
            cue: rule.cue,
            explanation: isMyth
              ? firstLine(entry.sections?.["What Replication Evidence Actually Shows"])
              : firstLine(entry.sections?.["Mechanism"]),
            counter_frame: firstLine(altSection),
          },
          catalogById
        ),
      });
      break;
    }
  }

  hits.sort((a, b) => b.priority - a.priority);
  const findings = hits.slice(0, maxFindings).map((h) => h.finding);

  return {
    engine: "local-prescan",
    genre: "Web Page / Selection",
    clean: findings.length === 0,
    synthesis:
      findings.length === 0
        ? "No obvious citation-myth or regex-level framing triggers detected locally. Enable Chrome Built-in AI or add a BYOK API key for deep semantic coaching."
        : `Local pre-scan flagged ${findings.length} high-precision signal(s). Enable Chrome Built-in AI or add a BYOK key for deeper context-aware coaching.`,
    findings,
  };
}
