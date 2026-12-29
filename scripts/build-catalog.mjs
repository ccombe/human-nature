#!/usr/bin/env node
// SPDX-License-Identifier: MIT
/**
 * Validates all knowledge-base entries in `catalog/` and `myths/`,
 * compiles them to `dist/catalog.json` (ready for Phase 2 browser plugin),
 * and regenerates `skill/human-nature/references/routing-index.md`
 * so the skill's progressive-disclosure index never drifts from source files.
 *
 * Zero external dependencies — runs on standard Node.js >= 18.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CATALOG_DIR = path.join(ROOT, "catalog");
const MYTHS_DIR = path.join(ROOT, "myths");
const SCHEMA_PATH = path.join(ROOT, "schema", "entry.schema.json");
const DIST_JSON = path.join(ROOT, "dist", "catalog.json");
const EXT_DATA_JSON = path.join(ROOT, "extension", "data", "catalog.json");
const ROUTING_MD = path.join(
  ROOT,
  "skill",
  "human-nature",
  "references",
  "routing-index.md"
);

const CLUSTER_ORDER = [
  "framing-and-presentation",
  "risk-loss-and-value",
  "evidence-and-probability",
  "memory-salience-and-fluency",
  "social-proof-and-authority",
  "time-defaults-and-friction",
  "myths-and-caveats",
];

const CLUSTER_TITLES = {
  "framing-and-presentation": "1. Framing & Presentation",
  "risk-loss-and-value": "2. Risk, Loss & Value",
  "evidence-and-probability": "3. Evidence & Probability",
  "memory-salience-and-fluency": "4. Memory, Salience & Fluency",
  "social-proof-and-authority": "5. Social Proof, Attribution & Authority",
  "time-defaults-and-friction": "6. Time, Defaults & Friction",
  "myths-and-caveats": "Quarantined Myths & Replication Caveats",
};

const REQUIRED_CATALOG_SECTIONS = [
  "Mechanism",
  "Everyday Language Cues",
  "Boundary Conditions & Ethical Line",
  "Real-World Examples",
  "Before & After Rewrites",
  "Socratic Coaching Questions",
  "Primary Sources & Further Reading",
];

const REQUIRED_MYTH_SECTIONS = [
  "The Popular Claim",
  "What Replication Evidence Actually Shows",
  "How It Shows Up in Writing",
  "What to Say Instead",
  "Primary Sources",
];

function walkMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (
      entry.isFile() &&
      entry.name.endsWith(".md") &&
      !entry.name.startsWith("_") &&
      entry.name !== "README.md"
    ) {
      results.push(full);
    }
  }
  return results.sort();
}

function unquote(val) {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed
      .slice(1, -1)
      .replace(/\\"/g, '"')
      .replace(/\\'/g, "'")
      .replace(/\\\\/g, "\\");
  }
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  return trimmed;
}

function parseFrontmatter(raw, relPath) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`${relPath}: missing YAML frontmatter delimited by ---`);
  }
  const [, yamlBlock, body] = match;
  const data = {};
  let currentKey = null;

  for (const rawLine of yamlBlock.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, "");
    if (!line || line.trim().startsWith("#")) continue;

    if (/^\s*-\s+/.test(line)) {
      if (!currentKey || !Array.isArray(data[currentKey])) {
        throw new Error(`${relPath}: unexpected list item "${line}"`);
      }
      const itemVal = line.replace(/^\s*-\s+/, "");
      data[currentKey].push(unquote(itemVal));
      continue;
    }

    const kv = line.match(/^([a-zA-Z0-9_]+):(.*)$/);
    if (!kv) {
      throw new Error(`${relPath}: cannot parse YAML line "${line}"`);
    }
    const [, key, rest] = kv;
    const trimmedRest = rest.trim();
    if (trimmedRest === "") {
      data[key] = [];
      currentKey = key;
    } else if (trimmedRest === "[]") {
      data[key] = [];
      currentKey = null;
    } else {
      data[key] = unquote(trimmedRest);
      currentKey = null;
    }
  }

  return { data, body: body.trim() };
}

function extractSections(body) {
  const sections = {};
  const lines = body.split(/\r?\n/);
  let current = null;
  let buf = [];

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+?)\s*$/);
    if (h2) {
      if (current) sections[current] = buf.join("\n").trim();
      current = h2[1];
      buf = [];
    } else if (current) {
      buf.push(line);
    }
  }
  if (current) sections[current] = buf.join("\n").trim();
  return sections;
}

function parseSourceString(str) {
  const doiMatch = str.match(/https?:\/\/doi\.org\/([^\s)]+)/i);
  return {
    citation: str,
    doi: doiMatch ? doiMatch[1].replace(/[.,;]+$/, "") : null,
  };
}

function validateEntry(data, sections, relPath, schema, isMyth) {
  const errors = [];
  const props = schema.properties;

  for (const req of schema.required) {
    if (data[req] === undefined || data[req] === null || data[req] === "") {
      errors.push(`missing required field "${req}"`);
    }
  }

  for (const [key, spec] of Object.entries(props)) {
    const val = data[key];
    if (val === undefined) continue;
    if (spec.type === "string") {
      if (typeof val !== "string") errors.push(`"${key}" must be string`);
      else {
        if (spec.enum && !spec.enum.includes(val)) {
          errors.push(`"${key}"="${val}" not in [${spec.enum.join(", ")}]`);
        }
        if (spec.pattern && !new RegExp(spec.pattern).test(val)) {
          errors.push(`"${key}"="${val}" does not match ${spec.pattern}`);
        }
      }
    } else if (spec.type === "boolean") {
      if (typeof val !== "boolean") errors.push(`"${key}" must be boolean`);
    } else if (spec.type === "array") {
      if (!Array.isArray(val)) errors.push(`"${key}" must be array`);
      else {
        if (spec.minItems && val.length < spec.minItems) {
          errors.push(`"${key}" needs at least ${spec.minItems} item(s)`);
        }
        if (spec.items?.enum) {
          for (const item of val) {
            if (!spec.items.enum.includes(item)) {
              errors.push(`"${key}" item "${item}" not in allowed enum`);
            }
          }
        }
      }
    }
  }

  const expectedFileId = path.basename(relPath, ".md");
  if (data.id && data.id !== expectedFileId) {
    errors.push(`id "${data.id}" does not match filename "${expectedFileId}"`);
  }

  if (isMyth) {
    if (data.cluster !== "myths-and-caveats") {
      errors.push(`myth entry must have cluster "myths-and-caveats"`);
    }
    if (data.usage_mode !== "warn-on-citation") {
      errors.push(`myth entry must have usage_mode "warn-on-citation"`);
    }
    for (const sec of REQUIRED_MYTH_SECTIONS) {
      if (!sections[sec]) errors.push(`missing "## ${sec}" section`);
    }
  } else {
    if (data.evidence_grade === "contested-or-failed") {
      errors.push(
        `active catalog entry cannot have grade "contested-or-failed" (move to myths/)`
      );
    }
    if (data.usage_mode !== "coach-and-decode") {
      errors.push(`catalog entry must have usage_mode "coach-and-decode"`);
    }
    for (const sec of REQUIRED_CATALOG_SECTIONS) {
      if (!sections[sec]) errors.push(`missing "## ${sec}" section`);
    }
  }

  return errors;
}

function generateRoutingMarkdown(entries) {
  const lines = [
    "# human-nature Routing Index",
    "",
    "> Auto-generated from `catalog/` and `myths/` by `scripts/build-catalog.mjs`. Do not hand-edit.",
    "",
    "Use this index for **stage-1 routing** (scan cues and lenses here, then read only the 3–5 matching entry files before writing feedback).",
    "",
  ];

  const byCluster = new Map();
  for (const c of CLUSTER_ORDER) byCluster.set(c, []);
  for (const e of entries) {
    if (!byCluster.has(e.cluster)) byCluster.set(e.cluster, []);
    byCluster.get(e.cluster).push(e);
  }

  for (const cluster of CLUSTER_ORDER) {
    const list = byCluster.get(cluster) || [];
    if (list.length === 0) continue;
    lines.push(`## ${CLUSTER_TITLES[cluster] || cluster}`, "");
    lines.push("| Entry | Grade | Path | Key Linguistic Cues | Pairings |");
    lines.push("| :--- | :--- | :--- | :--- | :--- |");
    for (const e of list) {
      const cues = e.linguistic_cues
        .slice(0, 2)
        .map((c) => c.replace(/\|/g, "\\|"))
        .join("; ");
      const pairs = (e.pairings || []).slice(0, 3).join(", ") || "—";
      const skillRel = e.skill_relative_path;
      lines.push(
        `| **${e.name}** | \`${e.evidence_grade}\` | \`${skillRel}\` | ${cues} | ${pairs} |`
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}

function main() {
  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, "utf8"));
  const catalogFiles = walkMarkdown(CATALOG_DIR).map((f) => ({
    file: f,
    isMyth: false,
  }));
  const mythFiles = walkMarkdown(MYTHS_DIR).map((f) => ({
    file: f,
    isMyth: true,
  }));
  const allFiles = [...catalogFiles, ...mythFiles];

  if (allFiles.length === 0) {
    console.error("No catalog or myth entries found.");
    process.exit(1);
  }

  const entries = [];
  const seenIds = new Set();
  const allErrors = [];

  for (const { file, isMyth } of allFiles) {
    const relPath = path.relative(ROOT, file).split(path.sep).join("/");
    const raw = fs.readFileSync(file, "utf8");
    let parsed;
    try {
      parsed = parseFrontmatter(raw, relPath);
    } catch (err) {
      allErrors.push(err.message);
      continue;
    }

    const sections = extractSections(parsed.body);
    const errors = validateEntry(parsed.data, sections, relPath, schema, isMyth);
    if (seenIds.has(parsed.data.id)) {
      errors.push(`duplicate id "${parsed.data.id}"`);
    } else if (parsed.data.id) {
      seenIds.add(parsed.data.id);
    }

    if (errors.length > 0) {
      for (const e of errors) allErrors.push(`${relPath}: ${e}`);
      continue;
    }

    const skillRel = isMyth
      ? `kb-myths/${path.basename(file)}`
      : `kb-catalog/${path.relative(CATALOG_DIR, file).split(path.sep).join("/")}`;

    entries.push({
      ...parsed.data,
      repo_path: relPath,
      skill_relative_path: skillRel,
      sources: {
        foundational: (parsed.data.sources_foundational || []).map(
          parseSourceString
        ),
        replication: (parsed.data.sources_replication || []).map(
          parseSourceString
        ),
      },
      sections,
    });
  }

  // Validate pairings point to real IDs
  for (const e of entries) {
    for (const pairId of e.pairings || []) {
      if (!seenIds.has(pairId)) {
        allErrors.push(
          `${e.repo_path}: pairing "${pairId}" does not match any entry id`
        );
      }
    }
  }

  if (allErrors.length > 0) {
    console.error(`Validation failed with ${allErrors.length} error(s):`);
    for (const err of allErrors) console.error(`  - ${err}`);
    process.exit(1);
  }

  const counts = {
    total: entries.length,
    catalog: entries.filter((e) => e.usage_mode === "coach-and-decode").length,
    myths: entries.filter((e) => e.usage_mode === "warn-on-citation").length,
    by_grade: entries.reduce((acc, e) => {
      acc[e.evidence_grade] = (acc[e.evidence_grade] || 0) + 1;
      return acc;
    }, {}),
  };

  const compiled = {
    schema_version: "1.0.0",
    license: "MIT",
    generated_at: new Date().toISOString().slice(0, 10),
    counts,
    clusters: CLUSTER_ORDER.map((id) => ({
      id,
      title: CLUSTER_TITLES[id],
      count: entries.filter((e) => e.cluster === id).length,
    })),
    entries,
  };

  const jsonOutput = JSON.stringify(compiled, null, 2) + "\n";
  fs.mkdirSync(path.dirname(DIST_JSON), { recursive: true });
  fs.writeFileSync(DIST_JSON, jsonOutput, "utf8");

  fs.mkdirSync(path.dirname(EXT_DATA_JSON), { recursive: true });
  fs.writeFileSync(EXT_DATA_JSON, jsonOutput, "utf8");

  fs.mkdirSync(path.dirname(ROUTING_MD), { recursive: true });
  fs.writeFileSync(ROUTING_MD, generateRoutingMarkdown(entries), "utf8");

  console.log(
    `Built ${counts.catalog} catalog entries + ${counts.myths} myths (${counts.total} total).`
  );
  console.log(`  JSON:    ${path.relative(ROOT, DIST_JSON)}`);
  console.log(`  Ext KB:  ${path.relative(ROOT, EXT_DATA_JSON)}`);
  console.log(`  Routing: ${path.relative(ROOT, ROUTING_MD)}`);
  console.log(`  Grades:  ${JSON.stringify(counts.by_grade)}`);
}

main();
