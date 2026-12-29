<img src="assets/icon.svg" width="64" height="64" alt="">

# human-nature

An evidence-backed **behavioral science & behavioral economics knowledge base** and **reusable writing-coach agent skill** — built to help you de-bias your own drafts, decode behavioral framing in articles and URLs, and apply ethical behavioral craft to everyday writing.

## Why `human-nature`?

- **Replication-graded, not pop-psych:** Every entry carries an explicit empirical grade (`robust`, `context-dependent`, or `contested-or-failed`) backed by verified primary papers, meta-analyses, and multi-lab replications — plus a **Myths & Caveats Registry** that flags discredited claims (like ego depletion, social priming, power posing, and the retracted "signing at the top" honesty study).
- **Dual-mode surgical coaching:** Works on **URLs**, **local draft files**, and **pasted text** across three explicit lenses:
  - **De-bias** — catch unintended heuristics, framing skew, omitted base rates, or overprecision in your own writing.
  - **Decode** — expose persuasive anchors, framing effects, social norms, defaults/sludge, and deceptive patterns in external articles or posts.
  - **Apply ethically** — improve clarity and resonance using validated cognitive boosts without dark patterns.
- **Voice-preserving & low-noise:** Quotes exact passages, caps standard reviews at the top 3–5 highest-leverage findings, preserves your natural voice with 2–3 lightweight rewrite options, and explicitly says when a piece is clean.
- **Single source of truth across phases:** Plain Markdown + structured YAML frontmatter powers the Phase 1 agent skill directly and compiles cleanly to [`dist/catalog.json`](dist/catalog.json) for a Phase 2 browser extension and Phase 3+ expansion into broader mental models.

## Repository Layout

```text
human-nature/
├── catalog/                     # 36 empirical effects across 6 functional clusters
│   ├── framing-and-presentation/
│   ├── risk-loss-and-value/
│   ├── evidence-and-probability/
│   ├── memory-salience-and-fluency/
│   ├── social-proof-and-authority/
│   └── time-defaults-and-friction/
├── myths/                       # 8 quarantined replication caveats & failed classics
├── skill/human-nature/          # Reusable agent skill (progressive disclosure)
├── schema/entry.schema.json     # Canonical metadata contract (Phase 2 & 3+ ready)
├── scripts/
│   ├── build-catalog.mjs        # Validates KB, compiles dist/catalog.json & routing index
│   └── install-skill.sh         # Symlinks skill globally into ~/.agents/skills etc.
├── dist/catalog.json            # Machine-readable compiled catalog
├── case-studies/                # Opt-in library of annotated real-world pieces
├── coaching-log/                # Opt-in personal coaching log (gitignored locally)
└── docs/research/               # Primary-source audit, debiasing & prior-art reports
```

## Quick Start

### 1. Install the agent skill globally
```bash
bash scripts/install-skill.sh
```
This symlinks `skill/human-nature` into `~/.agents/skills/human-nature` (and linked agent skill folders such as `~/.gemini/config/skills/`, `~/.claude/skills/`, `~/.codex/skills/`) so you can invoke it from **any** workspace.

### 2. Use the skill on a URL, draft, or snippet
- **Decode an article or landing page:** *"Use human-nature to decode this URL: https://..."*
- **De-bias a draft:** *"Use human-nature to review `draft.md` for hidden biases and suggest voice-preserving rewrites."*
- **Socratic learning session:** *"Use human-nature in Socratic mode on this memo — don't tell me the bias names first."*
- **Check a pop-science claim:** *"Use human-nature to check if this article's behavioral science claims hold up under replication."*

### 3. Validate & rebuild the compiled catalog
Whenever you add or edit an entry in `catalog/` or `myths/`:
```bash
node scripts/build-catalog.mjs
```
Zero external dependencies (requires Node.js >= 18). Validates all YAML metadata, required Markdown sections, and `pairings` references; regenerates `dist/catalog.json` and `skill/human-nature/references/routing-index.md`.

## Roadmap

- **Phase 1 (Complete):** 36-effect replication-graded behavioral science KB, 8-entry myths registry, `human-nature` agent skill (URLs, drafts, pasted text, Socratic mode, opt-in case studies & coaching log), and compiled JSON schema.
- **Phase 2 (Next):** Chrome/Edge Manifest V3 Side Panel extension (`activeTab`, bundled `dist/catalog.json`, BYOK LLM deep scan, quote-anchored evidence cards).
- **Phase 3+ (Planned):** Extensible expansion into non-behavioral mental models (systems thinking, probability/fat tails, strategy) via the `epistemic_type` schema without diluting v1's empirical replication bar.

## License & Attribution

Licensed under the [MIT License](LICENSE). All catalog and myth entries are original syntheses citing peer-reviewed primary literature by DOI — see [ATTRIBUTION.md](ATTRIBUTION.md) and [docs/research/licensing-and-copyright.md](docs/research/licensing-and-copyright.md) for citation, fair-use, and browser-extension guidelines.

