# Prior Art & Competitive Landscape Analysis for `human-nature`

> **Scope:** Primary-source landscape survey across five adjacent categories—behavioral science knowledge libraries, writing & bias analyzers, media/critical-thinking browser extensions, persuasion/UX audit tools, and agent skills / MCP servers—to ground product positioning, knowledge-base architecture, and UX decisions for `human-nature` (Phase 1: evidence-graded KB + writing-coach agent skill; Phase 2: browser extension; Phase 3+: broader mental models).
>
> **Verification standard:** Every product, URL, status (active vs. defunct), feature set, and pricing tier below was verified against primary official sites, documentation, Chrome Web Store listings, or GitHub repositories.

---

## 1. Executive Summary & Landscape Map

The market around human decision-making, bias, and writing assistance is crowded in *adjacent silos*—yet strikingly empty at the exact intersection `human-nature` targets:

| Category | Representative Players | Core Lens | Evidence / Replication Grading | Writing-Coach Workflow | Primary Limitation / Gap |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **A. Behavioral Science & Mental Model KBs** | The Decision Lab, Cognitive Bias Codex, Irrational Labs (3B), BIT (EAST), Habit Weekly, Oxford Catalog of Bias, Untools, Farnam Street | Reference encyclopedias, visual maps, workshop playbooks | Mostly **ungraded** (except clinical epidemiology in Oxford Catalog of Bias) | **None** (static reading / consulting / courses) | Pop-psych and robust effects sit side by side; zero integration into drafting or reading workflows. |
| **B. Writing Coaches & Prose Linters** | Textio, Grammarly, Hemingway Plus, Wordtune, `alex`, `retext-equality`, Vale | Grammar, readability, tone, **demographic/inclusive** language | Proprietary HR outcomes (Textio) or style rules | **Strong** (real-time editor / IDE / browser) | "Bias" means demographic/exclusionary wording—almost zero coverage of cognitive biases, framing effects, or behavioral economics. |
| **C. Media Bias, Fallacy & Critical-Reading Extensions** | Ground News, AllSides, NewsGuard, Ad Fontes, MBFC, Fallacy Detector, Hypothes.is *(Defunct: Read Across the Aisle, B.S. Detector)* | **Outlet-level political lean**, source credibility, or ad-hoc AI fallacy scans | Editorial/journalistic rubrics (outlet-level); none for AI fallacy plugins | **None** (read-only overlays; Hypothes.is is manual annotation) | Domain-level political tags miss sentence-level psychological mechanics; indie AI fallacy plugins suffer from over-flagging, shallow lists, and low trust; many 2016-era extensions died from maintenance/MV3 rot. |
| **D. Persuasion, Copy & UX Audit Tools** | Coglode, Growth.Design, Deceptive Patterns, Make It Toolkit, Built for Mars, Landin Page, SavageAudit | UX teardowns, paid insight decks, dark-pattern taxonomies, CRO roasts | Varies: Coglode cites journals; CRO tools rely on generic heuristics | **Partial** (Figma plugins / landing-page URL roasts) | Paywalled reference decks (£360–$1,500) lack an active writing coach; CRO tools optimize purely for conversion ("trigger System 1") without ethical guardrails or replication rigor. |
| **E. Agent Skills, Prompts & MCP Servers** | Fabric (`analyze_claims`, `find_logical_fallacies`), `thinking-partner`, `claude-skills-mental-models`, `logic-reasoning-skills`, `claude-ux-psychology`, `mental-models-mcp`, `CognitiveBiasLabs-MCP` | General thinking partners, formal logic, marketing/UX audits | **None** (flat Markdown lists; no replication/effect-size metadata) | **Emerging** (CLI / IDE / MCP) | Either broad 150-model brainstorming decks (high routing noise), formal-logic textbook drills, or conversion-hacking prompts—none combine replication-graded behavioral science with surgical writing/URL coaching. |

---

## 2. Category A: Behavioral Science & Cognitive Bias Knowledge Libraries / Frameworks

### 1. The Decision Lab — Biases & Reference Guide
* **Official URL:** [https://thedecisionlab.com](https://thedecisionlab.com) (Biases index: `thedecisionlab.com/biases`)
* **Status & Pricing:** Active. Free public reference library; monetized via applied behavioral science consulting.
* **Form Factor:** Web encyclopedia / SEO reference library.
* **What it does:** One of the most widely read behavioral science reference sites, organizing cognitive biases, heuristics, and fallacies into structured articles covering *Definition*, *Origin/History*, *Why It Happens*, *Real-World Examples*, and *How to Avoid It*. Also publishes standalone editorial explainers on the replication crisis, Type I errors, and priming.
* **Strengths:** Clean, consistent article anatomy; readable academic synthesis; covers both cognitive mechanics and debiasing strategies.
* **Limitations & Gaps:** Although TDL discusses the replication crisis in standalone essays, individual bias entries do **not** carry a standardized, machine-readable replication/evidence grade at the top of every entry. Strictly a passive reference website—no writing-coach workflow, no text/URL analysis, no browser tool.

### 2. Buster Benson's Cognitive Bias Codex
* **Official Sources:** Original essay by Buster Benson on *Better Humans* ([https://betterhumans.pub/cognitive-bias-cheat-sheet-55a472476b18](https://betterhumans.pub/cognitive-bias-cheat-sheet-55a472476b18)); radial visual map designed by John Manoogian III (jm3) on Wikimedia Commons ([https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg](https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg)).
* **Status & Pricing:** Active (open/CC-licensed visual artifact; forked into numerous open-source D3/JSON GitHub repos). Free.
* **Form Factor:** Static taxonomy essay, SVG poster/chart, and community-forked interactive web diagrams.
* **What it does:** Organizes ~180–200 Wikipedia-listed cognitive biases into four functional "conundrums": (1) *Too much information*, (2) *Not enough meaning*, (3) *Need to act fast*, and (4) *What should we remember?*
* **Strengths:** Brilliant problem-oriented taxonomy—grouping biases by *cognitive problem solved* rather than alphabetical order makes them dramatically easier to understand and retrieve.
* **Limitations & Gaps:** Inherits Wikipedia's uncurated sprawl wholesale—overlapping aliases, weak/unreplicated lab curiosities, and robust everyday heuristics are given equal visual weight. Zero empirical grading, zero actionable writing guidance.

### 3. Irrational Labs — The 3B Framework
* **Official URL:** [https://irrationallabs.com](https://irrationallabs.com) (Bootcamps: `behavioraleconomicsbootcamp.com`)
* **Status & Pricing:** Active. Free framework articles; paid behavioral design bootcamps & resource memberships (historically ~$670–$750/yr for annual course/resource access) plus enterprise consulting.
* **Form Factor:** Methodology, online bootcamps/courses, consulting playbook.
* **What it does:** Co-founded by Kristen Berman and Dan Ariely, Irrational Labs distills behavioral economics into the **3B Framework**: (1) *Identify One Key Behavior* (uncomfortably specific action + timing), (2) *Reduce Barriers* (remove friction/cognitive load), and (3) *Amplify Benefits* (make immediate rewards tangible).
* **Strengths:** Ruthlessly action-oriented; avoids academic encyclopedia sprawl by focusing on diagnosis of a single concrete behavior.
* **Limitations & Gaps:** Oriented toward product/service design sprints and paid bootcamps, not text/writing analysis or reader defense. No open-source tooling or automated audit layer.

### 4. Behavioural Insights Team (BIT) — EAST Framework
* **Official URL:** [https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/) (Methodology overview: [https://www.bi.team/methodology/](https://www.bi.team/methodology/))
* **Status & Pricing:** Active. Official EAST publication PDF and framework overview are free; monetized via public-policy and enterprise consulting.
* **Form Factor:** Free PDF guide, policy design framework, consulting methodology.
* **What it does:** Provides a four-pillar checklist for behavioral interventions—make desired behaviors **E**asy (defaults, friction reduction, simplification), **A**ttractive (salience, framing, incentives), **S**ocial (descriptive norms, commitments), and **T**imely (prompting at receptive moments)—backed by randomized controlled trial (RCT) field examples from UK/global public policy.
* **Strengths:** Grounded in large-scale real-world field RCTs (e.g., tax letters, pension auto-enrollment) rather than tiny undergraduate lab studies; remarkably memorable four-part structure.
* **Limitations & Gaps:** Public-policy and intervention-design focused (one-way "how to nudge citizens/users"); does not address analytical writing critique, argumentative bias detection, or everyday browser reading.

### 5. Habit Weekly
* **Official URL:** [https://habitweekly.com](https://habitweekly.com)
* **Status & Pricing:** Active. Free weekly newsletter and podcast (*The Behavioral Design Podcast*, co-hosted by Samuel Salzer and Aline Holzwarth); gated **Habit Weekly PRO** member portal for databases, frameworks, and tools.
* **Form Factor:** Newsletter, community/member portal, behavioral mapping templates, podcast.
* **What it does:** Curates applied behavioral design resources, behavioral blueprints/maps, and comparisons of frameworks (Fogg B=MAT, COM-B / Behavior Change Wheel, EAST/MINDSPACE).
* **Strengths:** High practitioner signal; bridges academic research and real-world product/service design communities.
* **Limitations & Gaps:** Curated community hub and gated portal—no structured open KB schema, no software/agent integration, and no writing-coach workflow.

### 6. BehavioralEconomics.com (*The Behavioral Economics Guide*) & *Behavioral Scientist*
* **Official URLs:** [https://www.behavioraleconomics.com](https://www.behavioraleconomics.com) | [https://behavioralscientist.org](https://behavioralscientist.org)
* **Status & Pricing:** Active. Both are free to read (supported by sponsorships, memberships, and consulting/academic networks).
* **Form Factor:** Annual downloadable PDF compendium + glossary (*BehavioralEconomics.com*, edited by Alain Samson) and digital magazine (*Behavioral Scientist*).
* **What it does:** *The Behavioral Economics Guide* publishes annual essays by prominent researchers (e.g., Cass Sunstein, Ernst Fehr, John List) alongside an introductory glossary of behavioral economics terms. *Behavioral Scientist* publishes long-form essays and critical reporting on the field, including methodological debates and replication failures.
* **Strengths:** High academic credibility; *Behavioral Scientist* in particular covers nuance, replication, and real-world limits honestly.
* **Limitations & Gaps:** Publication/magazine format—designed for human reading, not programmatic lookup, writing critique, or browser workflows.

### 7. Oxford CEBM — Catalog of Bias
* **Official URL:** [https://catalogofbias.org](https://catalogofbias.org)
* **Status & Pricing:** Active. Free academic resource hosted by the Centre for Evidence-Based Medicine (CEBM) at the University of Oxford.
* **Form Factor:** Structured web reference taxonomy.
* **What it does:** Systematically catalogs biases affecting clinical and health research (inspired by David Sackett's taxonomy)—e.g., selection bias, attrition bias, publication bias, lead-time bias—with formal definitions, real clinical examples, and impact/prevention sections.
* **Strengths:** Gold-standard epistemic rigor and clear separation of *mechanism*, *impact on evidence*, and *mitigation*.
* **Limitations & Gaps:** Narrowly scoped to medical/epidemiological research methodology rather than everyday behavioral economics, persuasion, or general writing.

### 8. School of Thought (`yourbias.is` / `yourfallacy.is`) & Effectiviology
* **Official URLs:** [https://yourbias.is](https://yourbias.is) / [https://yourfallacy.is](https://yourfallacy.is) (by 501(c)(3) [https://schoolofthought.org](https://schoolofthought.org)) | [https://effectiviology.com](https://effectiviology.com)
* **Status & Pricing:** Active. Free web guides (School of Thought also sells posters/card decks).
* **Form Factor:** Interactive card-style micro-sites (`yourbias.is`) and long-form explanatory blog (`effectiviology.com`).
* **What it does:** `yourbias.is` presents a tight, curated set of ~24 common cognitive biases as shareable one-screen cards ("here is a link to the bias you just committed"). `effectiviology.com` publishes thorough practical explainers on cognitive biases, fallacies, and debiasing strategies.
* **Strengths:** `yourbias.is` nails **brevity and shareability** (short URLs, crisp 2-sentence explanations); `effectiviology.com` balances accessibility with nuanced caveats.
* **Limitations & Gaps:** `yourbias.is` is intentionally lightweight (prone to "fallacy-name-dropping" in online arguments without deep context) and ungraded for empirical rigor; neither integrates with drafting or reading workflows.

### 9. Mental Model Libraries (Phase 3+ Reference Benchmarks): Untools & Farnam Street
* **Official URLs:** [https://untools.co](https://untools.co) | [https://fs.blog](https://fs.blog)
* **Status & Pricing:** Active.
  * **Untools:** Free web directory of concise thinking tools; **Untools Vault** is **$99 one-time** for 20+ Notion/Miro/PDF templates and deep dives.
  * **Farnam Street:** Free articles/newsletter (*Brain Food*) and podcast (*The Knowledge Project*); **FS Learning Community** is **$149/year**; books (*The Great Mental Models* series, *Clear Thinking*).
* **Form Factor:** Curated web guides, downloadable templates, books, membership community.
* **What they do:** Untools organizes operational thinking frameworks (*Decision Making*, *Problem Solving*, *Systems Thinking*, *Communication*) with *what / when / how* steps. Farnam Street builds a Charlie Munger-inspired multidisciplinary latticework across physics, biology, systems, economics, and human nature.
* **Strengths:** Untools' **when-to-use / step-by-step** structure is a model for operationalizing abstract concepts; Farnam Street excels at cross-disciplinary synthesis.
* **Limitations & Gaps:** Mental models are often treated as timeless folk wisdom rather than empirically testable claims; zero software-embedded critique loop.

---

## 3. Category B: Writing Coaches & Bias / Tone / Clarity Analyzers

> **Key Category Finding:** In commercial and open-source writing tools, "bias detection" almost universally refers to **demographic / inclusive language** (gender-coded words, ableism, ageism) or **surface readability/tone**—*not* cognitive biases, framing traps, or behavioral economics.

### 1. Textio (Textio Recruiting & Textio Lift)
* **Official URL:** [https://textio.com](https://textio.com)
* **Status & Pricing:** Active. Enterprise custom pricing (third-party market benchmarks estimate ~$99–$329+/user/month depending on seats and modules).
* **Form Factor:** Web app, browser extension, and deep ATS/HRIS integrations (Workday, Greenhouse, Lever, Lattice, SuccessFactors).
* **What it does:** Augmented writing platform backed by proprietary workplace/hiring outcome datasets. **Textio Recruiting** scores job posts ("Textio Score") and flags gender/age-coded or exclusionary phrasing (e.g., *"rockstar"*, *"ninja"*). **Textio Lift** coaches managers writing performance reviews to eliminate demographic feedback disparities (e.g., personality labels like *"abrasive"* vs. actionable skill feedback).
* **Strengths:** Best-in-class demonstration of **inline, outcome-backed bias interruption** at the exact moment of composition; pairs every highlight with a concrete, non-preachy rewrite.
* **Limitations & Gaps:** Strictly scoped to enterprise HR/recruiting/performance-review demographic bias; completely inaccessible to individuals and unrelated to cognitive biases or behavioral economics in general writing.

### 2. Grammarly
* **Official URL:** [https://www.grammarly.com](https://www.grammarly.com)
* **Status & Pricing:** Active. Freemium: **Free** ($0, basic grammar + tone detection + ~100 AI prompts/mo), **Pro** (~$12/mo billed annually or ~$30/mo monthly, full-sentence rewrites, tone adjustments, plagiarism, ~2,000 AI prompts/mo), **Enterprise** (custom).
* **Form Factor:** Ubiquitous browser extension, desktop apps, web editor, mobile keyboard, Word/Docs add-ins.
* **What it does:** Real-time grammar, spelling, clarity, concision, and **Tone Detector** (infers emotional tone—confident, formal, concerned—from phrasing/punctuation after ~150+ characters) plus one-click AI rewrites.
* **Strengths:** Frictionless ambient UX across 1M+ sites; clear color-coded categories (Correctness, Clarity, Engagement, Delivery) with one-click accept/dismiss.
* **Limitations & Gaps:** Optimizes for *surface prose polish* and generic smoothness—frequently strips voice and has zero awareness of argument validity, framing bias, base-rate neglect, loss aversion, or behavioral mechanics.

### 3. Hemingway Editor & Hemingway Editor Plus
* **Official URL:** [https://hemingwayapp.com](https://hemingwayapp.com)
* **Status & Pricing:** Active. Free web readability highlighter; **Hemingway Editor Plus** (AI rewrites, grammar, tone/style guides) at **$8.33/mo** annual (5K AI sentences) or **$12.50/mo** annual (10K AI sentences; also Team 10K at $12.50/seat/mo).
* **Form Factor:** Web app and desktop app.
* **What it does:** Highlights long/hard-to-read sentences, passive voice, adverbs, and simpler-word alternatives alongside a readability grade level; the Plus tier adds AI sentence rewrites and custom style feedback.
* **Strengths:** Iconic, instantly scannable visual feedback model—zero clutter, immediate diagnosis of cognitive load in prose.
* **Limitations & Gaps:** Purely syntactic/readability-level; a crystal-clear Grade-6 sentence can still rely on an anchor trap, false dichotomy, or misleading framing—Hemingway won't notice.

### 4. Wordtune
* **Official URL:** [https://www.wordtune.com](https://www.wordtune.com)
* **Status & Pricing:** Active. Freemium: **Basic** (Free; 10 rewrites/day, 3 summaries/mo), **Advanced** (~$6.99–$13.99/mo), **Unlimited** (~$9.99–$19.99/mo), **Business** (custom).
* **Form Factor:** Browser extension, web editor, Word add-in.
* **What it does:** Sentence-level paraphraser (casual/formal, shorten/expand), **Wordtune Spices** (inserts examples, stats, or counterarguments), and long-form article/PDF/YouTube summarization.
* **Strengths:** Strong inline rewrite UX (highlight any sentence → compare multiple alternatives in place); *Spices* hints at argument-level assistance (e.g., adding a counterargument).
* **Limitations & Gaps:** General paraphrasing assistant without a structured behavioral-science or epistemic framework; no bias diagnosis or evidence grading.

### 5. Open-Source Inclusive-Language & Prose Linters: `alex`, `retext-equality`, and Vale
* **Official URLs:**
  * `alex`: [https://github.com/get-alex/alex](https://github.com/get-alex/alex)
  * `retext-equality`: [https://github.com/retextjs/retext-equality](https://github.com/retextjs/retext-equality)
  * Vale: [https://vale.sh](https://vale.sh) / [https://github.com/errata-ai/vale](https://github.com/errata-ai/vale)
* **Status & Pricing:** All active (not archived), open-source, free.
* **Form Factor:** CLI tools, JS/unified plugins, editor extensions (VS Code, etc.), CI/CD hooks.
* **What they do:** `alex` (built on `unified`/`retext` and `retext-equality`) lints Markdown/text for inconsiderate or exclusionary phrasing (gendered, ableist, racially insensitive terms). **Vale** is an extensible prose linter supporting YAML rule packages (`vale sync`), including ports of `alex`, `Joblint`, and corporate style guides (Google, Microsoft, Elastic `GenderBias`).
* **Strengths:** Deterministic, fast, zero-hallucination, version-controlled rules that fit cleanly into docs-as-code and developer workflows.
* **Limitations & Gaps:** Purely lexical/regex-based (dictionary matching on surface words) and focused on inclusive terminology or house style—cannot detect conceptual framing, anchoring, sunk-cost reasoning, or persuasion structure. Also notoriously noisy on false positives when rules lack semantic context.

---

## 4. Category C: Media Bias, Framing, Fallacy & Critical-Thinking Browser Extensions / Web Tools

### 1. Ground News
* **Official URL:** [https://ground.news](https://ground.news)
* **Status & Pricing:** Active. Free extension + limited web tier; **Premium** (~$3.33/mo billed annually at $39.99/yr); **Vantage** (~$8.33/mo billed annually at $99.99/yr, adds *My News Bias* reading-diet tracker and ownership details).
* **Form Factor:** Web app, mobile app, and cross-browser extension (Chrome, Firefox, Edge, Opera, Brave).
* **What it does:** Aggregates coverage of the same news story across outlets, showing Left/Center/Right coverage distribution, aggregated factuality ratings, publisher ownership, and a **Blindspot** feed (stories disproportionately ignored by one side of the political spectrum). The extension enables lateral reading while browsing news or social feeds.
* **Strengths:** Clean, non-preachy visual bars; solves a clear job-to-be-done (*lateral reading & coverage gaps*); sustainable paid consumer model.
* **Limitations & Gaps:** Operates strictly at the **news-outlet political spectrum** level. Cannot analyze a blog post, sales page, Substack essay, or internal memo—nor explain *how* an article's framing, anchoring, or emotional priming works at the sentence level.

### 2. AllSides
* **Official URL:** [https://www.allsides.com](https://www.allsides.com)
* **Status & Pricing:** Active. Free core site & media bias ratings (800+ outlets); paid supporter memberships & institutional/school licenses unlock tools like the **AllSides Bias Checker™**.
* **Form Factor:** Web portal, side-by-side headline roundups, on-demand article bias checker, educational curricula.
* **What it does:** Publishes transparent multi-method political bias ratings for 800+ outlets/journalists and juxtaposes Left/Center/Right headlines on the same event.
* **Strengths:** Transparent rating methodology (blind bias surveys + editorial review); side-by-side headline comparison intuitively teaches framing differences.
* **Limitations & Gaps:** Political-axis framing only; limited browser-embedded reading workflow; no behavioral science or cognitive-bias coaching.

### 3. NewsGuard
* **Official URL:** [https://www.newsguardtech.com](https://www.newsguardtech.com)
* **Status & Pricing:** Active. Personal plan: 2-week free trial, then **$8.00/month** (regional equivalents £4.95/€4.95); enterprise/brand-safety/AI-data licensing priced separately.
* **Form Factor:** Browser extension (desktop/mobile), mobile apps, enterprise data feeds.
* **What it does:** Human journalists score news and information domains against 9 journalistic credibility & transparency criteria ("Nutrition Labels" for websites), displaying green/red shield badges in search results and social feeds.
* **Strengths:** High-trust, human-audited "Nutrition Label" UX (clear pass/fail criteria with written justification rather than an opaque black-box score).
* **Limitations & Gaps:** Strictly domain-level journalistic reliability; paywalled for individuals ($8/mo); does not analyze persuasion techniques or cognitive biases inside a specific piece of text.

### 4. Ad Fontes Media
* **Official URL:** [https://adfontesmedia.com](https://adfontesmedia.com)
* **Status & Pricing:** Active. Free limited account (5 searches); **News Nerd** individual membership (~$129.99/yr); school plans ($620–$870+/yr by enrollment); B2B/Enterprise IMBC Pro ($3,000–$72,000+/yr).
* **Form Factor:** Interactive Media Bias Chart web app, educational platform, B2B data/API licensing.
* **What it does:** Plots news outlets, podcasts, and shows on a 2D scatter plot of **Reliability** (y-axis) vs. **Political Bias** (x-axis) using multi-analyst content rating.
* **Strengths:** Separating *reliability* from *bias* on two distinct axes avoids collapsing everything into a single muddy score.
* **Limitations & Gaps:** Media-outlet classification tool (high B2B price point), not a reader/writer cognitive-bias assistant.

### 5. Media Bias/Fact Check (MBFC) Browser Extension
* **Official URL:** [https://mediabiasfactcheck.com](https://mediabiasfactcheck.com) (Official extension by Mike Crowe on Chrome Web Store)
* **Status & Pricing:** Active. Free.
* **Form Factor:** Chrome browser extension.
* **What it does:** Displays a toolbar icon and optional social-feed badges showing MBFC's political bias and factual-reporting rating for the current domain.
* **Strengths:** Lightweight, zero-friction ambient indicator.
* **Limitations & Gaps:** Domain-level political/factuality label only; zero text-level analysis.

### 6. Defunct Cautionary Tales: *Read Across the Aisle* & *B.S. Detector*
* **Read Across the Aisle** (created by Nick Lum / BeeLine Reader, crowdfunded on Kickstarter in 2017): **Defunct.** Positioned as a "Fitbit for your filter bubble" that tracked reading habits and nudged users toward opposite-leaning news. Failed to achieve sustainable commercial retention and was discontinued (and legacy Manifest V2 extensions from that era were purged during Chrome's MV3 transition).
* **B.S. Detector** (created by Daniel Sieradski in 2016 using academic fake-news lists): **Defunct / unmaintained.** Relied on brittle DOM injection into Facebook/Twitter feeds and manually maintained domain blacklists that rapidly rotted as social platforms changed APIs/markup and misinformation domains churned.
* **Strategic Takeaway:** Passive "eat your vegetables" habit-guilt trackers and brittle social-feed DOM-injection blacklists have a high mortality rate. Browser extensions survive when they deliver **on-demand, pull-based utility** on any webpage without depending on fragile social-feed selectors or nagging the user.

### 7. Niche AI Fallacy & Critical-Reading Chrome Extensions
* **Examples verified on Chrome Web Store:** *Fallacy Detector* (uses LLMs such as Claude to scan highlighted text/articles for ~15 cognitive biases and logical fallacies and outputs a bias score), *Fallacy Review* (lightweight feed/text logic scanner), *Factfully* (AI checker scoring political bias, sensationalism, and testability), plus passive new-tab flashcard extensions (*My Cognitive Bias*, *Cognitive Bias Daily*).
* **Status & Pricing:** Active but fragmented indie projects (small user bases ranging from dozens to a few thousand users, often few reviews).
* **Limitations & Gaps:**
  1. **Shallow, ungrounded taxonomies** (often 10–15 generic fallacy/bias labels baked into a single prompt).
  2. **Over-flagging & false precision** (producing arbitrary "bias scores" that cry wolf on normal persuasive prose).
  3. **Privacy friction** (requiring broad page-read permissions from unverified solo developers).
  4. **One-directional** (only "gotcha" flagging on web pages; no constructive writing-coach mode).

### 8. Hypothes.is
* **Official URL:** [https://web.hypothes.is](https://web.hypothes.is)
* **Status & Pricing:** Active. Open-source (BSD license); **100% free** for personal accounts, public/private group annotation, and browser extension; paid institutional LMS integrations (Canvas, Blackboard, Moodle).
* **Form Factor:** Open-source Chrome extension, web client, PDF/EPUB annotator.
* **What it does:** Anchors highlights, tags, and margin notes precisely to exact text spans on any webpage or PDF, with a clean collapsible right-hand sidebar drawer.
* **Strengths:** **Gold-standard browser annotation UX & open-source text-anchoring engineering** (fuzzy text-quote anchoring that survives minor DOM changes, unobtrusive side drawer, clean highlight-to-note binding).
* **Limitations & Gaps:** Pure manual annotation infrastructure—no AI, no behavioral science KB, no automated diagnosis. *(Huge architectural/UX inspiration for Phase 2!)*

---

## 5. Category D: Behavioral Economics / Persuasion Copy & UX Audit Tools

### 1. Coglode Cookbook
* **Official URL:** [https://www.coglode.com](https://www.coglode.com)
* **Status & Pricing:** Active. **£360 one-time (ex-VAT)** for individual Cookbook access; custom team plans; free companion **Figma plugin**; physical workshop boxes sold separately.
* **Form Factor:** Paid web platform ("Cookbook"), Figma plugin, live workshops, physical card boxes.
* **What it does:** Translates peer-reviewed behavioral science (drawn from 25+ journals) into bite-sized **Nuggets** (summary + academic source + actionable application), **Pairings** (how two insights combine), **Nuggets in the Wild** (brand teardowns), and goal-based **Cheat Sheets** across pricing, onboarding, loyalty, and conversion.
* **Strengths:** **Best-in-class information architecture** for applied behavioral science—especially *Pairings* (showing interacting effects) and *Nuggets in the Wild* (real examples) plus meeting designers inside Figma.
* **Limitations & Gaps:** High upfront paywall (£360) limits adoption; still a browse-and-search library rather than an automated writing/URL diagnostic tool; does not publish an open replication-grade rubric distinguishing contested findings from rock-solid ones.

### 2. Growth.Design
* **Official URL:** [https://growth.design](https://growth.design) (Psychology Handbook: [https://growth.design/psychology](https://growth.design/psychology))
* **Status & Pricing:** Active. Free interactive case studies and 100+ bias Psychology Handbook (newsletter-gated); paid **Product Psychology Masterclass** (~$1,500 individual, ~35% team discount).
* **Form Factor:** Interactive comic-style web case studies, web bias directory, online masterclass.
* **What it does:** Teardowns of real tech flows (Airbnb, Spotify, Duolingo, Tinder) told as bite-sized visual stories, paired with an open directory of 100+ UX/cognitive biases with short definitions, product examples, and ethical design tips.
* **Strengths:** Unmatched **pedagogical clarity & memorability**—showing *one screen + one psychological principle + one concrete before/after fix* beats dry academic prose every time.
* **Limitations & Gaps:** Purely educational/reference content (no automated page or draft analyzer); handbook mixes established cognitive effects, UX heuristics, and pop-psych terms without replication grading.

### 3. Deceptive Patterns (formerly `darkpatterns.org`)
* **Official URL:** [https://www.deceptive.design](https://www.deceptive.design)
* **Status & Pricing:** Active. Free public taxonomy, legal-case tracker, and "Hall of Shame"; Harry Brignull's book *Deceptive Patterns* (2023) and consulting/expert-witness work.
* **Form Factor:** Web taxonomy, legal enforcement database, book.
* **What it does:** Founded by Harry Brignull (who coined "dark patterns" in 2010), catalogs manipulative UI/copy tactics (e.g., confirmshaming, fake urgency/scarcity, roach motel, hidden costs, sneaking) and tracks FTC/EU/GDPR enforcement actions and AI deceptive patterns.
* **Strengths:** Clear **ethical red line**—distinguishes legitimate behavioral clarity from manipulative exploitation, anchored to real legal standards.
* **Limitations & Gaps:** Reference taxonomy and legal tracker only—no browser detector, no automated copy/UI linter, and focused solely on *manipulative* patterns rather than constructive writing coaching.

### 4. Make It Toolkit (Make it Lab)
* **Official URL:** [https://www.makeit.tools](https://www.makeit.tools)
* **Status & Pricing:** Active. Physical workshop box **$490**; FigJam digital board **$149**; Starter Program + Make It GPT; full Licensed Facilitator Certification **$2,500**.
* **Form Factor:** Physical/digital strategy & barrier card decks, FigJam templates, facilitator certification.
* **What it does:** Created by Massimo Ingegno, translates behavioral science and gamification into workshop card decks organized around behavioral drivers, barriers, and intervention strategies.
* **Strengths:** Practical sprint/workshop structure for product teams.
* **Limitations & Gaps:** Expensive workshop/certification product; no text/writing analysis or browser utility; zero evidence/replication grading.

### 5. Built for Mars
* **Official URL:** [https://builtformars.com](https://builtformars.com)
* **Status & Pricing:** Active. Free UX case studies & "UX Bites"; monetized via paid memberships/reports and consulting.
* **Form Factor:** Long-form web teardowns and micro-insights.
* **What it does:** Peter Ramsey dissects onboarding, paywalls, friction, and checkout flows across major consumer apps (Monzo, Spotify, Strava, Hinge) through human psychology and usability lenses.
* **Strengths:** Concrete, empirical observation of micro-copy and friction points (e.g., counting clicks and cognitive friction).
* **Limitations & Gaps:** Bespoke editorial teardowns—not a reusable diagnostic tool or structured knowledge base.

### 6. Emerging AI Copy / Landing-Page Audit Tools: *Landin Page* & *SavageAudit*
* **Official URLs:** [https://landin.page](https://landin.page) | [https://savageaudit.com](https://savageaudit.com)
* **Status & Pricing:** Active micro-SaaS utilities.
  * **Landin Page:** Low-cost pay-per-audit (historically ~$2/audit) behavioral-science landing-page copy analyzer.
  * **SavageAudit:** Freemium (**Free**: 1 roast/day; **Pro**: $9/mo for 15 roasts + Rewrite Studio + GSC insights; **$4** pay-as-you-go token packs).
* **Form Factor:** URL-input web apps (paste a URL → receive scored critique + copy rewrites).
* **What they do:** Crawl a landing page and output conversion-focused copy critiques and concrete before/after rewrites (*SavageAudit* across 6 dimensions + personas; *Landin Page* explicitly framed around behavioral economics/decision science).
* **Strengths:** Proves strong market appetite for **"paste URL → get surgical before/after rewrites"** rather than abstract theory; concrete Rewrite Studio UX beats vague advice.
* **Limitations & Gaps:** Narrowly focused on SaaS CRO ("trigger System 1 buying decisions")—no epistemic rigor, no academic citations or replication grades, no ethical distinction between helpful framing and dark patterns, and no support for general writing (essays, memos, docs, journalism) or defensive reading.

---

## 6. Category E: Agent Skills, LLM Prompts, MCP Servers & Open-Source Repos

### 1. Daniel Miessler's Fabric (`analyze_claims`, `find_logical_fallacies`, `analyze_debate`)
* **Official URL:** [https://github.com/danielmiessler/Fabric](https://github.com/danielmiessler/Fabric)
* **Status & Pricing:** Active, open-source (MIT), free.
* **Form Factor:** Go CLI + modular prompt library (`data/patterns/`) composable via Unix pipes (`pbpaste | fabric -p find_logical_fallacies`).
* **What it does:** Provides standalone single-purpose analytical prompts: `analyze_claims` extracts truth claims and maps supporting/refuting evidence; `find_logical_fallacies` labels flawed logic and cognitive biases in transcripts/articles; `analyze_debate` dissects competing arguments.
* **Strengths:** **Exemplary Unix-style composability and concise structured output**; low friction for technical users who already live in the terminal.
* **Limitations & Gaps:** Each pattern is a short, standalone system prompt with **no backing knowledge base, no behavioral economics depth, no replication-strength guardrails**, and no rewrite/coaching loop for your own writing. Easily hallucinates or stretches fallacy labels on nuanced prose.

### 2. Emerging `SKILL.md` Agent Skills on GitHub
A wave of open-source Agent Skills (for Claude Code, Cursor, Codex, etc.) has appeared around mental models, logic, and UX psychology:
* **`mattnowdev/thinking-partner`** ([https://github.com/mattnowdev/thinking-partner](https://github.com/mattnowdev/thinking-partner)): 150+ mental models across 17 disciplines, plus *orientation detection* (detecting when a user is rushing or seeking sycophantic validation) and structured workflows (pre-mortems, reversal tests).
* **`cyperx84/claude-skills-mental-models`** ([https://github.com/cyperx84/claude-skills-mental-models](https://github.com/cyperx84/claude-skills-mental-models)): Root `SKILL.md` + source-backed mental model files (inspired by Munger / Farnam Street) including explicit failure conditions for each model.
* **`Halfofthesky/logic-reasoning-skills`** ([https://github.com/Halfofthesky/logic-reasoning-skills](https://github.com/Halfofthesky/logic-reasoning-skills)): Specialized skills (`argument-analyst`, `fallacy-detector`, `formal-logic-solver`) synthesized from open-access logic textbooks covering 24+ informal fallacies and premise extraction.
* **`agencenunc/claude-ux-psychology`** ([https://github.com/agencenunc/claude-ux-psychology](https://github.com/agencenunc/claude-ux-psychology)) & similar UX/marketing skills (e.g., `MindFluence`): Audit UI/landing-page code against Kahneman/Cialdini/Norman heuristics for UX or conversion copy.
* **Strengths:** Validates the progressive-disclosure `SKILL.md` + `references/` architecture; `thinking-partner`'s anti-sycophancy orientation check and `claude-skills-mental-models`'s *failure conditions* are genuinely smart design patterns.
* **Limitations & Gaps:**
  * **Breadth over rigor:** Packing 150+ ungraded mental models into Markdown dumps encourages shallow name-dropping rather than deep behavioral diagnosis.
  * **Zero replication discipline:** Behavioral psychology skills cite Cialdini/Kahneman/pop-psych indiscriminately without distinguishing robust effects from unreplicated priming/ego-depletion claims.
  * **Missing writing-coach specialization:** Most are either general architecture/strategy sparring partners (`thinking-partner`), formal logic graders (`logic-reasoning-skills`), or conversion optimizers (`MindFluence`)—not an evidence-backed writing & reading coach.

### 3. Model Context Protocol (MCP) Servers for Reasoning & Biases
* **`surendranb/mental-models-mcp`** ([https://github.com/surendranb/mental-models-mcp](https://github.com/surendranb/mental-models-mcp)): 150+ mental models across 12 disciplines with two key primitives: `route_mental_model` (scores/matches models to a problem) and `get_mental_model` (supports operational modes like `checklist`, `explain`, and `challenge_assumptions`). Zero API keys required.
* **`double2dev/CognitiveBiasLabs-MCP`** ([https://github.com/double2dev/CognitiveBiasLabs-MCP](https://github.com/double2dev/CognitiveBiasLabs-MCP)): Exposes `analyze_text_for_bias`, `get_supported_biases`, and `get_test_recommendation` to diagnose cognitive blind spots and fallacies in text/plans.
* **`modelcontextprotocol/servers` (`sequential-thinking`)** & **Clear Thought MCP** (`chirag127/Clear-Thought-MCP-server` / forks): Reference and extended reasoning-scaffolding MCP servers supporting branching, revision, and metacognitive protocols.
* **Strengths:** `mental-models-mcp`'s **two-stage route → retrieve** pattern (`route_mental_model` → `get_mental_model` with mode switches) keeps context windows lean instead of stuffing a whole encyclopedia into every prompt.
* **Limitations & Gaps:** MCP servers require client configuration and are mostly generic reasoning wrappers without a deeply curated, replication-graded behavioral science KB or a consumer-accessible browser surface.

---

## 7. Clear Differentiation & Strategic Whitespace for `human-nature`

No existing product, library, extension, or agent skill combines the following four pillars. Together they define `human-nature`'s defensible whitespace:

### 1. Evidence- & Replication-Graded Behavioral Science Knowledge Base
Nearly every practitioner library (The Decision Lab, Cognitive Bias Codex, Growth.Design, Coglode, GitHub skills) presents behavioral effects as a flat list of equally valid "laws of human nature." Meanwhile, the post-2015 replication crisis radically reshaped what behavioral scientists actually trust (e.g., anchoring, framing, defaults, loss aversion under well-specified conditions, and status-quo bias replicate broadly; many social-priming effects, ego depletion, and power posing do not).
* **`human-nature` differentiator:** Every concept entry carries an explicit **Evidence / Replication Tier** (e.g., *Robust / Multi-Lab Replicated*, *Context-Dependent / Moderate*, *Contested / Failed Replication*), primary-study + replication citations, boundary conditions ("when this does *not* hold"), and an **Ethical Line** (helpful clarity vs. Brignull-style deceptive pattern). This single design choice immediately elevates `human-nature` above pop-psych bias lists and conversion-hacking prompts.

### 2. Dual-Mode Surgical Writing & Reading Coach (Draft + URL)
Existing writing tools (Grammarly, Hemingway, Textio, `alex`) fix grammar, readability, or demographic inclusivity—never behavioral mechanics. Existing browser tools (Ground News, NewsGuard) label *news outlets' politics*—never how a specific essay, memo, pricing page, or sales email operates on human cognition.
* **`human-nature` differentiator:** One skill + one KB supporting **two complementary modes** on either a local draft or a live URL:
  * **Author Mode (Coach your own writing):** Audits memos, emails, docs, product copy, or arguments for *unintended* cognitive friction (cognitive load, choice overload, buried base rates, framing mismatches) AND *author-side blind spots* (confirmation bias, survivorship bias, hindsight framing), offering concrete before/after rewrites while enforcing an ethical boundary against dark patterns.
  * **Reader Mode (Audit a URL / text you're reading):** Dissects persuasive framing, anchoring, artificial scarcity/urgency, social-proof inflation, and deceptive patterns—anchored to exact quotes—so the reader sees *the psychological lever being pulled*, not just a political left/right label.

### 3. Single Source of Truth Across Form Factors (KB → Skill → Extension → Mental Models)
Most knowledge bases are trapped in web HTML or paid PDFs; most browser extensions and AI prompts have shallow, hardcoded 15-item lists.
* **`human-nature` differentiator:** A **structured, open, versioned knowledge base** (Markdown + YAML frontmatter) serves as the canonical data layer:
  * **Phase 1:** Powers an open-standard `SKILL.md` writing/reading coach with progressive disclosure (compact index for routing → deep concept cards loaded only when relevant).
  * **Phase 2:** Powers a browser extension (drawing on Hypothes.is-style span anchoring + NewsGuard-style transparent "nutrition label" cards) referencing the exact same verified entries and citations.
  * **Phase 3+:** Schema cleanly extends from behavioral economics / cognitive biases into broader mental models (à la Untools / Farnam Street) by tagging entries with `domain`, `epistemic_type` (`empirical_effect` vs. `analytical_model`), and `failure_modes`, avoiding category confusion between empirical findings and conceptual heuristics.

### 4. Precision & Restraint Over "Bias Bingo"
The #1 failure mode of LLM fallacy detectors and automated prose linters is **noisy over-flagging**—tagging every metaphor as a "framing effect" and every comparison as "anchoring."
* **`human-nature` differentiator:** Strict editorial restraint: surface only the **top 3–5 highest-leverage, text-anchored findings** with explicit confidence thresholds, "no significant issues found" as a valid first-class outcome, and concrete rewrites/counter-frames for every finding.

---

## 8. Concrete UX & Product Lessons: What to Steal vs. Anti-Patterns to Avoid

### Phase 1: Knowledge Base + Writing-Coach Agent Skill

#### Steal These Patterns
1. **Problem-Oriented Taxonomy (Buster Benson's Codex + BIT EAST + Irrational Labs 3B):** Don't index concepts solely alphabetically. Organize the KB routing index by *human decision bottleneck / communicative situation* (e.g., *Attention & Salience*, *Evaluation & Anchoring*, *Friction & Defaults*, *Risk & Time*, *Social Proof & Norms*, *Argument & Evidence Blind Spots*) so the agent routes to the right mechanism from context.
2. **Pairings & Interactions (Coglode Cookbook):** Include a lightweight `related_or_paired_with` field in each KB entry (e.g., *Anchoring* + *Decoy Effect* + *Loss Aversion* on pricing pages; *Availability Heuristic* + *Base Rate Neglect* in risk memos). Real writing rarely uses one bias in isolation.
3. **Failure Conditions & Boundary Conditions (`claude-skills-mental-models` + Oxford Catalog of Bias):** Every entry should state *when the effect weakens, reverses, or does not apply*. This prevents the agent from misapplying lab findings to mismatched contexts.
4. **Two-Stage Route → Retrieve (`mental-models-mcp` & progressive-disclosure `SKILL.md`):** Keep `SKILL.md` + a compact routing index small so the agent first identifies candidate mechanisms, then reads only the 3–5 relevant concept files for deep evidence, citations, and rewrite guidance.
5. **Anti-Sycophancy Mode & Concrete Before/After Rewrites (`thinking-partner` + `SavageAudit` Rewrite Studio + `Growth.Design`):** Never validate a user's draft politely before offering vague advice. Show the exact quoted passage → named mechanism (+ evidence tier) → why it helps/hurts → **concrete drop-in rewrite** (in Author Mode) or **neutral re-frame / counter-question** (in Reader Mode).
6. **Explicit Ethical Red Line (`Deceptive Patterns`):** Embed a hard distinction between *choice architecture for clarity* (e.g., reducing friction, transparent defaults) and *deceptive patterns* (confirmshaming, fake urgency, hidden costs). In Author Mode, refuse to optimize manipulative dark patterns and propose ethical alternatives.

#### Avoid These Anti-Patterns
1. **The Flat 200-Bias Encyclopedia Dump:** Stuffing 180 Wikipedia biases (many obscure or unreplicated) into a skill degrades retrieval precision and produces pedantic "bias bingo." Curate a tight, high-signal core (~35–60 high-impact, well-documented concepts first) with clear replication grades.
2. **Conflating Empirical Effects with Mental Models:** Treating *Loss Aversion* (empirically tested, boundary-conditioned behavioral phenomenon) identically to *Inversion* or *First Principles* (useful analytical heuristic with no lab p-value) destroys epistemic credibility. Separate them cleanly in the schema from Day 1 so Phase 3+ expansion stays rigorous.
3. **Demographic Linter Confusion (`alex` / `Textio`):** Make the scope unmistakable in `SKILL.md` triggers and docs: `human-nature` coaches *behavioral science, framing, and cognitive mechanics*, not grammar checking or HR inclusive-language linting.
4. **Gotcha-Only Tone (Early Fallacy Scanners):** Lecturing writers ("You committed 7 biases!") kills adoption. Frame Author Mode as collaborative, outcome-oriented coaching (*what your reader's brain will actually do when reading this sentence*).

---

### Phase 2: Browser Extension

#### Steal These Patterns
1. **On-Demand Pull Architecture + Collapsible Side Drawer (`Hypothes.is` + Chrome Side Panel API):** Never auto-inject noisy banners or color-coded icons across every social feed (which broke *B.S. Detector* and annoyed users of *Read Across the Aisle*). Let the user trigger analysis intentionally via a single toolbar click, right-click selection ("Analyze selection with human-nature"), or keyboard shortcut, opening a clean collapsible side panel with text-anchored highlights.
2. **Transparent "Nutrition Label" Evidence Cards (`NewsGuard` + `yourbias.is`):** When a passage is highlighted, show a scannable card with: (a) Mechanism name, (b) **Replication/Evidence badge** (e.g., *Robust* / *Context-Dependent* / *Contested*), (c) 2-sentence explanation tied to the exact quote, (d) neutral re-frame / what to check next, and (e) expandable primary-study & replication citations.
3. **Inline Text Highlight → Alternative Comparison (`Wordtune` / `Grammarly`):** When the user is composing in a text field (Gmail, Notion, Google Docs, Substack), offer opt-in Author Mode on highlighted text with side-by-side before/after rewrites rather than taking over the entire editor.
4. **Minimal Permissions & Local/Transparent Privacy (`activeTab` instead of `<all_urls>`):** Indie AI Chrome extensions suffer severe trust resistance because they request permanent `<all_urls>` page-read access. Using Manifest V3's `activeTab` permission (only reading the current tab when explicitly clicked) + optional BYOK/local model support eliminates the #1 privacy objection and survives Chrome Web Store review cleanly.
5. **Two-Axis Separation (`Ad Fontes Media` lesson):** If any summary indicator is shown for a page, never collapse everything into a single arbitrary "Bias Score: 73/100." Separate **Persuasion / Framing Intensity** from **Deceptive Pattern Flags** (and explicitly note when a page uses benign, helpful behavioral clarity).

#### Avoid These Anti-Patterns
1. **Brittle Social-Feed DOM Injection (*B.S. Detector*):** Never build core functionality around scraping ever-changing X/Facebook/LinkedIn feed DOM structures. Operate on clean standard article/page text extraction (e.g., Readability-style main content) and user text selections.
2. **"Filter-Bubble Guilt Tracker" (*Read Across the Aisle*):** Passive background tracking that grades or scolds users' reading diets creates privacy anxiety and low retention. Deliver immediate, concrete insight *on the exact page or draft in front of the user*.
3. **Fake Precision Scores (Indie AI Fallacy Detectors):** Arbitrary numeric scores like *"82% Biased"* feel gimmicky and erode trust whenever the LLM fluctuates across runs. Anchor every claim to a verbatim quote, a cited concept from the KB, and an explicit confidence/evidence tier.

---

## 9. Primary Sources Referenced

* **Category A:**
  * The Decision Lab — [https://thedecisionlab.com](https://thedecisionlab.com)
  * Buster Benson, *Cognitive Bias Cheat Sheet* (Better Humans) — [https://betterhumans.pub/cognitive-bias-cheat-sheet-55a472476b18](https://betterhumans.pub/cognitive-bias-cheat-sheet-55a472476b18)
  * Cognitive Bias Codex SVG (Wikimedia Commons, John Manoogian III) — [https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg](https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg)
  * Irrational Labs (3B Framework) — [https://irrationallabs.com](https://irrationallabs.com)
  * Behavioural Insights Team (EAST Framework) — [https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/) & [https://www.bi.team/methodology/](https://www.bi.team/methodology/)
  * Habit Weekly — [https://habitweekly.com](https://habitweekly.com)
  * BehavioralEconomics.com (*The Behavioral Economics Guide*) — [https://www.behavioraleconomics.com](https://www.behavioraleconomics.com)
  * Behavioral Scientist — [https://behavioralscientist.org](https://behavioralscientist.org)
  * Oxford CEBM Catalog of Bias — [https://catalogofbias.org](https://catalogofbias.org)
  * School of Thought (`yourbias.is` / `yourfallacy.is`) — [https://yourbias.is](https://yourbias.is) & [https://schoolofthought.org](https://schoolofthought.org)
  * Effectiviology — [https://effectiviology.com](https://effectiviology.com)
  * Untools — [https://untools.co](https://untools.co)
  * Farnam Street — [https://fs.blog](https://fs.blog)
* **Category B:**
  * Textio (Textio Recruiting & Textio Lift) — [https://textio.com](https://textio.com)
  * Grammarly — [https://www.grammarly.com](https://www.grammarly.com)
  * Hemingway Editor / Plus — [https://hemingwayapp.com](https://hemingwayapp.com)
  * Wordtune — [https://www.wordtune.com](https://www.wordtune.com)
  * `alex` — [https://github.com/get-alex/alex](https://github.com/get-alex/alex)
  * `retext-equality` — [https://github.com/retextjs/retext-equality](https://github.com/retextjs/retext-equality)
  * Vale — [https://vale.sh](https://vale.sh) & [https://github.com/errata-ai/vale](https://github.com/errata-ai/vale)
* **Category C:**
  * Ground News — [https://ground.news](https://ground.news)
  * AllSides — [https://www.allsides.com](https://www.allsides.com)
  * NewsGuard — [https://www.newsguardtech.com](https://www.newsguardtech.com)
  * Ad Fontes Media — [https://adfontesmedia.com](https://adfontesmedia.com)
  * Media Bias/Fact Check — [https://mediabiasfactcheck.com](https://mediabiasfactcheck.com)
  * Hypothes.is — [https://web.hypothes.is](https://web.hypothes.is)
* **Category D:**
  * Coglode Cookbook — [https://www.coglode.com](https://www.coglode.com)
  * Growth.Design & Psychology Handbook — [https://growth.design](https://growth.design) & [https://growth.design/psychology](https://growth.design/psychology)
  * Deceptive Patterns (Harry Brignull) — [https://www.deceptive.design](https://www.deceptive.design)
  * Make It Toolkit — [https://www.makeit.tools](https://www.makeit.tools)
  * Built for Mars — [https://builtformars.com](https://builtformars.com)
  * Landin Page — [https://landin.page](https://landin.page)
  * SavageAudit — [https://savageaudit.com](https://savageaudit.com)
* **Category E:**
  * Daniel Miessler's Fabric — [https://github.com/danielmiessler/Fabric](https://github.com/danielmiessler/Fabric)
  * `mattnowdev/thinking-partner` — [https://github.com/mattnowdev/thinking-partner](https://github.com/mattnowdev/thinking-partner)
  * `cyperx84/claude-skills-mental-models` — [https://github.com/cyperx84/claude-skills-mental-models](https://github.com/cyperx84/claude-skills-mental-models)
  * `Halfofthesky/logic-reasoning-skills` — [https://github.com/Halfofthesky/logic-reasoning-skills](https://github.com/Halfofthesky/logic-reasoning-skills)
  * `agencenunc/claude-ux-psychology` — [https://github.com/agencenunc/claude-ux-psychology](https://github.com/agencenunc/claude-ux-psychology)
  * `surendranb/mental-models-mcp` — [https://github.com/surendranb/mental-models-mcp](https://github.com/surendranb/mental-models-mcp)
  * `double2dev/CognitiveBiasLabs-MCP` — [https://github.com/double2dev/CognitiveBiasLabs-MCP](https://github.com/double2dev/CognitiveBiasLabs-MCP)
  * Official MCP Reference Servers (`sequential-thinking`) — [https://github.com/modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)
