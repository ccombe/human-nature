# Licensing, Copyright & Compliance Guide for `human-nature`

> **Disclaimer:** This document provides practical open-source copyright, licensing, and platform-compliance guidance grounded in primary statutes, official license texts, and Chrome Web Store policies. **It is not formal legal advice from a licensed attorney.** If `human-nature` later incorporates as a commercial entity, adds server-side processing, or faces a specific legal dispute, consult qualified intellectual property counsel in your jurisdiction.
>
> **Scope:** Applies across all phases of `human-nature`—Phase 1 (`catalog/`, `myths/`, `case-studies/`, `skill/`, `scripts/`, `schema/`, `dist/catalog.json`), Phase 2 (Manifest V3 browser extension), and Phase 3+ (expanded mental-models KB).

---

## Executive Summary

1. **Academic ideas, empirical findings, and citations are free to synthesize:** Under the idea–expression dichotomy (**17 U.S.C. § 102(b)**) and U.S. Supreme Court precedent (***Feist Publications v. Rural Telephone Service Co.***), scientific discoveries, psychological mechanisms, replication statistics, and bibliographic citations are not copyrightable. Write original prose; never copy abstracts, figures, tables, or proprietary practitioner decks.
2. **Use strict fair-use / fair-dealing hygiene in `case-studies/`:** Never archive or paste full third-party articles into the repository. Quote only the exact sentences being analyzed, cite the author/outlet with a direct URL, and surround every quote with transformative behavioral commentary (**17 U.S.C. § 107**; UK **CDPA 1988 § 30**; AU **Copyright Act 1968 § 41**).
3. **Link to third-party frameworks—don't bundle or mirror them:** Wikimedia's `File:Cognitive_bias_codex_en.svg` is **CC BY-SA 4.0** (viral share-alike if adapted or remixed), while Oxford's Catalogue of Bias, BIT's EAST report, and Harry Brignull's Deceptive Patterns are under standard all-rights-reserved / proprietary website terms. Linking and citing imposes zero viral obligations; copying prose or bundling SVGs creates avoidable license conflicts.
4. **Keep the Phase 2 browser extension client-side, user-initiated, and ephemeral:** Use Manifest V3 [`activeTab`](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) + `scripting` on explicit user gesture, never cache or republish third-party articles on a backend, never circumvent paywalls (**17 U.S.C. § 1201**), and design around Chrome Web Store **Single Purpose**, **User Data Privacy**, and **Limited Use** policies from day one.
5. **Recommended license architecture: Split license — MIT (code) + CC BY 4.0 (knowledge base & docs).** Avoid `CC BY-SA` (share-alike friction in agent/extension ecosystems) and `CC BY-NC` (ambiguous "non-commercial" boundary that breaks everyday developer and freelancer adoption).

---

## 1. Referencing Academic Papers, Books & Thinkers Without Infringement

### 1.1 The Legal Foundation: Ideas and Facts Are Not Copyrightable

Copyright protects **original creative expression**—not the underlying science, concepts, or facts:

* **Idea–Expression Dichotomy — 17 U.S.C. § 102(b)** ([Cornell LII](https://www.law.cornell.edu/uscode/text/17/102) | [U.S. Copyright Office Title 17 Ch. 1](https://www.copyright.gov/title17/92chap1.html)):
  > *"In no case does copyright protection for an original work of authorship extend to any idea, procedure, process, system, method of operation, concept, principle, or discovery, regardless of the form in which it is described, explained, illustrated, or embodied in such work."*
* **Facts and Compilations — *Feist Publications, Inc. v. Rural Telephone Service Co.*, 499 U.S. 340 (1991)** ([Justia U.S. Supreme Court](https://supreme.justia.com/cases/federal/us/499/340/)):
  The U.S. Supreme Court unanimously held that raw facts lack originality and cannot be copyrighted, rejecting the "sweat of the brow" doctrine. A compilation of facts receives only "thin" copyright covering its *original selection, coordination, or arrangement*—never the underlying facts themselves.

**What this means for `human-nature`:** Explaining Prospect Theory, loss aversion, anchoring, meta-analytic effect sizes, replication verdicts (e.g., Many Labs 2 or Ruggeri et al. 2020), and listing canonical DOIs in **your own original prose** does not infringe the copyrights of the journals, publishers, or book authors who published those studies.

### 1.2 Clean vs. Protected Material

| Material Type | Copyright Status | `human-nature` Rule |
| :--- | :--- | :--- |
| Psychological mechanisms, cognitive biases, empirical findings, sample sizes, $p$-values, effect sizes, replication verdicts | **Not copyrightable** (§ 102(b); *Feist*) | **Safe.** Synthesize freely in original prose and structured YAML metadata. |
| Bibliographic citations, author names, publication years, canonical DOIs, standard academic effect names | **Not copyrightable** (facts) | **Safe & encouraged.** Always attribute thinkers and link primary DOIs. |
| Original linguistic cues, detection patterns, debiasing checklists, and rewrite templates authored for `human-nature` | **Owned by `human-nature` contributors** | **Safe.** Ensure cues are written fresh rather than lifted from commercial style guides. |
| Verbatim abstracts, paragraphs, figures, charts, or tables from paywalled papers or academic books (e.g., *Thinking, Fast and Slow*, *Nudge*, *Influence*) | **Protected expression** | **Do not copy.** Paraphrase concepts cleanly in your own words; recreate any visual conceptually from scratch if needed. |
| Proprietary practitioner decks, editorial prose, illustrations, and taxonomies (e.g., Coglode insight cards, The Decision Lab articles, Growth.Design comics, Irrational Labs playbooks) | **Protected expression** (including creative selection/arrangement) | **Do not copy prose, illustrations, or distinctive taxonomy hierarchies.** Cite or link externally if referencing them in research notes. |

> **Watch the "thin copyright" trap on taxonomies:** Even though individual bias names are uncopyrightable facts, copying another publication's *creative grouping, category labels, and ordering* verbatim can infringe compilation copyright. `human-nature`'s own 6-cluster functional taxonomy in `catalog/` (oriented around writing/decoding mechanics) avoids this completely.

### 1.3 Short Verbatim Quotes, Fair Use & Fair Dealing

When you *do* need to quote verbatim—for instance, quoting a memorable one-sentence definition from a classic paper or quoting specific sentences from an article being decoded in `case-studies/`—you rely on statutory exceptions:

* **United States — Fair Use, 17 U.S.C. § 107** ([Cornell LII](https://www.law.cornell.edu/uscode/text/17/107)): Permits reproduction for purposes such as *"criticism, comment, news reporting, teaching..., scholarship, or research"* weighed across four factors:
  1. **Purpose and character of the use** (transformative commentary, criticism, and education weigh strongly in favor; merely republishing weighs against).
  2. **Nature of the copyrighted work** (factual/informational works allow broader leeway than purely creative fiction, and published works fare better than unpublished drafts).
  3. **Amount and substantiality used** (quote only the minimum sentences needed to make the analytical point—never the "heart" of a work as a substitute).
  4. **Market effect** (the use must not replace or substitute for reading/buying the original).
* **United Kingdom — Fair Dealing for Criticism or Review, CDPA 1988 § 30(1)** ([legislation.gov.uk](https://www.legislation.gov.uk/ukpga/1988/48/section/30)): Permits fair dealing with a work *lawfully made available to the public* for criticism or review (and quotation under § 30(1ZA)), provided it is accompanied by a **sufficient acknowledgement** (author + title/source).
* **Australia — Fair Dealing for Criticism or Review, Copyright Act 1968 (Cth) § 41** ([Federal Register of Legislation](https://www.legislation.gov.au/C1968A00063)): Permits fair dealing with a literary, dramatic, musical, or artistic work for criticism or review (of that work or another work) with a **sufficient acknowledgement**.

### 1.4 Practical Safe-Harbor Rules by Repository Directory

| Directory | Safe-Harbor Policy |
| :--- | :--- |
| **`catalog/` & `myths/`** | **100% original synthesis.** Zero copied paper abstracts, textbook tables, or figures. Keep any verbatim quote to an isolated 1–2 sentence excerpt strictly necessary for historical accuracy or critique (e.g., quoting an original stimulus prompt from Tversky & Kahneman 1981), accompanied by full author/year/DOI attribution. |
| **`case-studies/`** | **Transformative excerpt-only rule.**<br>1. **Never** copy-paste a full article, newsletter, landing page, or paywalled text into the repo.<br>2. Quote **only the specific sentences or phrases** being analyzed (typically 1–3 sentences per finding, well under ~5–10% of short pieces and far less for long-form articles).<br>3. Always include **sufficient acknowledgement**: author, publication/outlet, publication date, and direct canonical URL.<br>4. Pair every quoted passage with **substantial original analytical commentary** (mechanism, empirical grade, why it works/misfires, and neutral reframing) so the file functions strictly as criticism/education, never as a market substitute.<br>5. Do not commit full-page screenshots of third-party articles or commercial decks. |
| **`coaching-log/`** | Keep **gitignored locally** (as already configured in `.gitignore`) so private user drafts, unpublished client memos, and personal URL notes are never accidentally published to GitHub. |

---

## 2. Third-Party Open Resources & The Share-Alike Trap

### 2.1 Case Study: Wikimedia Commons `File:Cognitive_bias_codex_en.svg`

* **Primary Source:** [`File:Cognitive_bias_codex_en.svg` on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg)
* **Verified Authorship:** Visual design by **John Manoogian III** (`jm3`), based on **Buster Benson's** categorization model of Wikipedia's list of cognitive biases; SVG version implemented by **TilmannR**.
* **Verified License:** **Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`)** ([official legal code](https://creativecommons.org/licenses/by-sa/4.0/legalcode)).

**Why linking is zero-risk vs. why bundling or adapting creates a Share-Alike trap:**

* **Linking to the file (Recommended — Zero viral obligation):** Placing a standard Markdown hyperlink to `https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg` (e.g., in `docs/research/` or `ATTRIBUTION.md`) does **not** reproduce the work or create an adaptation. Under CC BY-SA 4.0 and standard copyright principles ([Creative Commons FAQ](https://creativecommons.org/faq/)), hyperlinking imposes **no ShareAlike requirement** on `human-nature`.
* **Adapting or remixing the SVG or its creative visual taxonomy (Triggers ShareAlike):** Under **CC BY-SA 4.0 Section 1(a) & Section 3(b)** ([legalcode](https://creativecommons.org/licenses/by-sa/4.0/legalcode)), if you modify, translate, restyle, or build a derivative diagram or taxonomy directly upon the CC BY-SA SVG, your **Adapted Material** *must* be distributed under **CC BY-SA 4.0** (or a CC-approved compatible license). You cannot relicense an adaptation of a CC BY-SA 4.0 work under `CC BY 4.0` or `MIT`.
* **Bundling an unmodified copy in `assets/` (Avoidable friction):** While bundling an unmodified CC BY-SA file alongside independent works in a repo does not automatically turn unrelated code into CC BY-SA, it requires strict file-level license carve-outs, full **TASL attribution** (Title, Author, Source, License), and creates compliance hazards for downstream developers who bundle `human-nature` assets into MIT/commercial tools. **Best practice: link to Wikimedia Commons; never commit the SVG into `human-nature`.**

### 2.2 Cleanly Referencing Other Behavioral Science Frameworks

Many widely respected behavioral science resources are **free to read online ("open access" informally), but NOT openly licensed for copying or redistribution**. Always verify site terms before reusing text:

| Resource | Primary URL | Verified Licensing / Terms | Clean Way to Reference in `human-nature` |
| :--- | :--- | :--- | :--- |
| **Cognitive Bias Codex** (Manoogian / Benson / TilmannR) | [commons.wikimedia.org](https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg) | **CC BY-SA 4.0** (ShareAlike) | Link externally; keep `human-nature`'s own 6-cluster taxonomy independent. |
| **BIT — EAST Framework** (*EAST: Four Simple Ways to Apply Behavioural Insights*) | [bi.team/publications/east...](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/) | Free public PDF; **copyright retained by The Behavioural Insights Team** (no permissive reuse license for text/graphics) | Discuss the EAST concepts (*Easy, Attractive, Social, Timely*) in original prose (§ 102(b)), attribute BIT, and link to the official publication page. Do not copy report sections or diagrams. |
| **Oxford CEBM — Catalogue of Bias** | [catalogofbias.org](https://catalogofbias.org/) | **Copyright University of Oxford / CEBM** under Oxford website terms (restricts unauthorized redistribution/commercial reuse; **not CC-licensed**) | Cite using their standard format (*"Catalogue of bias collaboration, [Authors]. [Bias Name]. In Catalogue Of Bias. [Year]."*), link to the entry URL, and write original prose. Never scrape or mirror definitions. |
| **Deceptive Patterns** (Harry Brignull) | [deceptive.design](https://www.deceptive.design/) | **© Testimonium Ltd** under standard commercial Terms & Conditions; explicitly requests attribution (*"cite this website or the enforcement database"*) | Reference pattern concepts in original prose, credit Harry Brignull / `deceptive.design` with links, and never copy "Hall of Shame" screenshots or mirror their database. |

---

## 3. Phase 2 Browser Extension: Copyright, ToS & Chrome Web Store Considerations

Phase 2 plans a Manifest V3 browser extension that analyzes the currently open article or user-selected text against `dist/catalog.json` inside a side panel. Getting the architecture right early eliminates the biggest legal and Chrome Web Store review risks.

### 3.1 Client-Side Ephemeral Analysis (`activeTab`) vs. Server-Side Scraping

| Architectural Pattern | Copyright / ToS Risk Profile | Recommendation |
| :--- | :--- | :--- |
| **Client-side, user-initiated, ephemeral (`activeTab`)** — Extension reads DOM/selection *only* when user clicks the icon, invokes a shortcut, or opens the context menu; runs local matching against bundled `dist/catalog.json` (or sends ephemeral snippet to a user-chosen LLM API); discards page text on close. | **Low.** Operates strictly on pages the user has already lawfully loaded in their own browser; produces no permanent copy, archive, or republication; avoids automated crawling/bot ToS triggers. | **Adopt as the mandatory Phase 2 baseline.** |
| **Server-side scraping, caching, or republishing** — A `human-nature` backend fetches third-party URLs, stores full article text in a database, or publishes public annotated mirrors of third-party pages. | **High.** Direct copyright reproduction/distribution exposure (full copies are hard to defend under fair use factor 3 & 4), automated-access ToS violations, and DMCA takedown overhead. | **Strictly prohibit.** Never store, cache, or republish third-party article bodies on any `human-nature` backend. |

**Why `activeTab` is a compliance superpower:** Per Chrome's official [`activeTab` documentation](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab), `activeTab` grants temporary access to the active tab *only* upon an explicit user gesture, triggers **no frightening installation permission warnings** (unlike `<all_urls>`), and automatically revokes access when the user navigates to another origin or closes the tab.

### 3.2 Paywalled Content & Anti-Circumvention (DMCA § 1201)

* **Lawful user access (Allowed):** If a user is already logged in as a subscriber to a paywalled publication and explicitly invokes the extension on their currently visible tab or highlighted selection, client-side analysis operates strictly on content the user already lawfully accessed in their own browser session.
* **Paywall circumvention (Strictly Prohibited):** Never include code that strips paywall overlays, spoofs `User-Agent`/`Referer` headers (e.g., Googlebot spoofing), clears publisher metering cookies, or fetches cached/archived copies to defeat a paywall. Beyond violating publisher Terms of Service and risking Chrome Web Store rejection, circumventing technological measures that control access to copyrighted works—or distributing tools designed to do so—exposes maintainers to liability under **17 U.S.C. § 1201** ([Cornell LII](https://www.law.cornell.edu/uscode/text/17/1201)).

### 3.3 Chrome Web Store Developer Program Policies

Before publishing Phase 2, verify compliance against the [Chrome Web Store Developer Program Policies](https://developer.chrome.com/docs/webstore/program-policies/):

1. **Single Purpose Policy** ([Quality Guidelines & FAQ](https://developer.chrome.com/docs/webstore/program-policies/quality-guidelines-faq)):
   * An extension must have a single, narrow purpose expressible in one sentence—e.g., *"On-demand behavioral science and cognitive framing analysis for the active webpage or selected text."*
   * Request **only minimal permissions** directly tied to that purpose (e.g., `activeTab`, `scripting`, `sidePanel`, `storage`). Never request `<all_urls>`, `tabs`, or "future-proof" permissions for unshipped features; reviewers treat unused permissions as policy violations.
2. **User Data Privacy & Prominent Disclosure** ([Privacy Policy Requirements](https://developer.chrome.com/docs/webstore/program-policies/privacy)):
   * Reading webpage text/DOM falls under handling **website content / user data**.
   * You **must** host and link an accurate Privacy Policy URL in the Chrome Web Store Developer Dashboard, transmit any remote API data exclusively over HTTPS, and include a clear in-product disclosure explaining what leaves the browser (ideally: *nothing leaves the browser in local-only mode; if the user enables BYOK LLM analysis, only the active selection/article text is sent directly from the browser to the user's chosen provider*).
3. **Limited Use Policy** ([Limited Use Requirements](https://developer.chrome.com/docs/webstore/program-policies/limited-use)):
   * Applies to **raw data, scraped webpage content, and any aggregated, anonymized, or derived data**.
   * Use/transfer of user data must be strictly limited to providing or improving the extension's disclosed single purpose.
   * **Hard prohibitions:** No selling user data, no transferring to data brokers or ad platforms, no personalized advertising, no creditworthiness/lending use, no human reading of user data without explicit consent (except narrow security/legal exceptions), and no transfer in a merger/acquisition without explicit prior user consent.
   * **Design tip:** A **local-first + optional BYOK (Bring Your Own Key)** architecture—where `human-nature` operates zero telemetry and zero central server—keeps Limited Use compliance simple, auditable, and trustworthy.

---

## 4. Choosing the Right Open-Source License(s) for `human-nature`

### 4.1 Why Not Use a Single Creative Commons License for Everything?

The [Creative Commons Official FAQ](https://creativecommons.org/faq/) **explicitly recommends against applying Creative Commons licenses to software**, because CC licenses lack software-specific terms (source vs. object code distribution and patent licensing). Conversely, software licenses like MIT were written for code and do not address *sui generis* database rights or standard creative attribution practices (TASL) for curated prose knowledge bases.

### 4.2 Option Comparison Matrix

| Criterion | **(a) Split License: MIT (Code) + CC BY 4.0 (KB & Docs)** *(Recommended)* | **(b) Uniform MIT (Code + Content)** | **(c) Split License: Apache 2.0 (Code) + CC BY 4.0 (KB & Docs)** |
| :--- | :--- | :--- | :--- |
| **Primary License Texts** | [MIT (OSI)](https://opensource.org/license/mit) + [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode) | [MIT (OSI)](https://opensource.org/license/mit) | [Apache 2.0 (OSI)](https://opensource.org/license/apache-2-0) + [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode) |
| **Fit for Code (`scripts/`, `schema/`, Phase 2 extension)** | Excellent — minimal overhead, universal developer familiarity, zero friction for extension/CLI reuse. | Excellent. | Very strong — adds explicit **patent grant**, **patent retaliation**, and **trademark carve-out**. |
| **Fit for Knowledge Base (`catalog/`, `myths/`, `docs/`, `case-studies/`, `skill/`)** | Excellent — purpose-built for prose/educational works, includes **Section 4 *sui generis* database rights** (important in EU/UK for structured catalogs like `dist/catalog.json`), requires clear attribution & modification notice. | Adequate, though legally awkward for prose/datasets (no explicit *sui generis* database rights clause; drafted for "software and associated documentation files"). | Excellent (identical CC BY 4.0 benefits). |
| **Compliance Friction for Downstream Users** | Very low — credit `human-nature` + keep license notice; commercial & proprietary integration allowed. | Lowest — single root `LICENSE` file, automatic GitHub badge accuracy. | Moderate — Apache 2.0 requires preserving `NOTICE` files and marking modified code files. |
| **Best Fit When...** | Building a hybrid open knowledge base + lightweight tooling/skill/extension where broad adoption and clear content attribution both matter. | Maximizing absolute single-file simplicity above prose/database legal precision. | Expecting enterprise/corporate code contributors or patent-sensitive ML/NLP code in Phase 2/3+. |

### 4.3 Recommendation: Split License — **MIT (Code) + CC BY 4.0 (Content & KB)**

**Recommendation:** Adopt **(a) Split Licensing: `MIT` for code/schemas/extension + `CC-BY-4.0` for the knowledge base, skill prose, case studies, and documentation.**

* **Why (a) beats (b) Uniform MIT:** `human-nature`'s crown jewel is an evidence-graded Markdown/JSON knowledge base, not just build scripts. **CC BY 4.0** explicitly covers text, educational resources, and *sui generis* database rights (EU/UK) while giving readers, educators, writers, and AI builders crystal-clear, permissive reuse rights with attribution.
* **Why (a) beats (c) Apache 2.0 + CC BY 4.0 for v1:** Currently `scripts/` consists of lightweight zero-dependency Node/Bash tooling with negligible patent exposure. MIT keeps friction minimal for Phase 1–2; if Phase 2/3 later introduces substantial corporate-contributed code or custom ML models, new standalone packages (such as a separate extension repo) can opt into Apache 2.0 without disrupting the KB's CC BY 4.0 terms.
* **Terminology note (Split vs. Dual Licensing):** Use **split licensing** (each asset class has *one* clear license—code is `MIT`, content is `CC-BY-4.0`) rather than disjunctive dual licensing (`MIT OR CC-BY-4.0`). Do **not** put `SPDX-License-Identifier: MIT OR CC-BY-4.0` in file headers unless you intentionally want reusers to pick *either* license for that exact file.

### 4.4 Why `CC BY-SA` (ShareAlike) and `CC BY-NC` (NonCommercial) Would Hurt Adoption

* **Why avoid `CC BY-SA 4.0` (ShareAlike):**
  * Triggers copyleft obligations on adaptations: if a developer adapts `dist/catalog.json` or integrates `skill/human-nature` prompts into an MIT-licensed or commercial IDE agent, writing tool, or browser extension, legal teams routinely flag ShareAlike content as incompatible or high-risk—blocking adoption in the exact developer/agent ecosystems `human-nature` targets.
* **Why avoid `CC BY-NC 4.0` (NonCommercial):**
  * Not an open-source / open-knowledge license under the Open Definition.
  * Creates pervasive legal ambiguity around everyday use: Is a freelance writer de-biasing a paid client article "commercial"? Is an employee running the agent skill at work "commercial"? Is a newsletter author on Substack "commercial"? NC clauses chill legitimate individual and developer adoption without meaningfully protecting the project.

### 4.5 Explicit Asset-to-License Mapping for `human-nature`

| Repository Path | License | SPDX Identifier | Rationale |
| :--- | :--- | :--- | :--- |
| `scripts/`, `schema/`, future `extension/` source code | **MIT License** | `MIT` | Executable scripts, JSON Schema definitions, and browser extension code. |
| `catalog/`, `myths/`, `case-studies/`, `docs/`, `skill/`, `README.md`, `dist/catalog.json` | **CC BY 4.0** | `CC-BY-4.0` | Curated behavioral science prose, structured knowledge-base dataset, coaching prompts, research reports, and case-study commentary. |
| `assets/icon.svg` | **CC BY 4.0** *(or MIT if bundled in extension)* | `CC-BY-4.0` | Project artwork (note: if trademarking the name/logo later, explicitly carve out trademark rights in `README.md`). |

---

## 5. Actionable Compliance Checklist for `human-nature`

### 5.1 Repository Files to Add / Update (Phase 1)

- [ ] **Add `LICENSE` (MIT License):** Place the verbatim OSI MIT License text at the repository root for all code (`scripts/`, `schema/`, future extension). GitHub natively detects this file.
- [ ] **Add `CONTENT-LICENSE` (CC BY 4.0):** Place the full CC BY 4.0 International legal code (from `https://creativecommons.org/licenses/by/4.0/legalcode.txt`) at the repository root governing `catalog/`, `myths/`, `case-studies/`, `docs/`, `skill/`, and `dist/catalog.json`.
- [ ] **Add a `## License` section to `README.md`:** Explicitly map directories to `LICENSE` (MIT) vs. `CONTENT-LICENSE` (CC BY 4.0) so GitHub's single-license sidebar badge does not mislead readers into assuming everything is MIT.
- [ ] **Add `ATTRIBUTION.md`:**
  * Explain how downstream users should attribute `human-nature` (project name, repo URL, license link, and indication of any modifications).
  * Credit referenced academic traditions and open external frameworks (e.g., BIT EAST, Oxford CEBM Catalogue of Bias, Deceptive Patterns, Wikimedia Cognitive Bias Codex) with canonical outbound links, while explicitly noting that `human-nature` is an independent original synthesis and bundles zero third-party copyrighted prose or CC BY-SA assets.
- [ ] **Add `CONTRIBUTING.md` (Citation, Fair-Use & Inbound=Outbound Policy):**
  * State that contributions to code directories are submitted under **MIT** and contributions to KB/content directories under **CC BY 4.0** (inbound = outbound).
  * Codify the **No-Copy Rule**: no verbatim abstracts, paywalled journal figures/tables, book chapters, or proprietary practitioner deck text (Coglode, Decision Lab, Growth.Design, etc.).
  * Codify the **`case-studies/` Fair-Use Rule**: excerpt-only quotes (targeted sentences being analyzed), mandatory author/outlet/date/URL citation, substantial transformative behavioral commentary, and no full-article mirrors or paywalled dumps.
  * Require primary peer-reviewed DOIs for every empirical claim added to `catalog/` or `myths/`.
- [ ] **Add SPDX Identifiers to Code Files:** Add `// SPDX-License-Identifier: MIT` at the top of `scripts/build-catalog.mjs` and `# SPDX-License-Identifier: MIT` in `scripts/install-skill.sh` (and future extension source files). Optionally add `"license": "CC-BY-4.0"` metadata at the top level of compiled `dist/catalog.json` in `scripts/build-catalog.mjs`.

### 5.2 Phase 2 Browser Extension Pre-Launch Checklist

- [ ] **Minimal MV3 Permissions:** Use `activeTab`, `scripting`, `sidePanel`, and `storage` only—avoid `<all_urls>` and unused permissions.
- [ ] **Zero Backend Article Storage:** Perform DOM extraction and `dist/catalog.json` matching ephemerally client-side; never transmit or store third-party article bodies on a central `human-nature` server.
- [ ] **Strict No-Paywall-Bypass Policy:** Analyze only visible DOM/user-selected text the user already has access to; never ship paywall-stripping, header-spoofing, or cookie-clearing logic.
- [ ] **Host `PRIVACY.md` & Add In-Product Disclosure:** Publish a clear Privacy Policy URL in the Chrome Web Store Developer Dashboard and show an in-extension disclosure detailing local-only vs. optional BYOK LLM data flow (HTTPS-only).
- [ ] **Limited Use Attestation:** Verify zero analytics trackers, zero ad/broker sharing, and zero human access to user browsing/page data; certify Limited Use compliance accurately in the Chrome Web Store privacy tab.

---

## 6. Verified Primary Sources

| Topic | Primary Source | Verified Canonical URL |
| :--- | :--- | :--- |
| Idea–Expression Dichotomy | U.S. Copyright Act, 17 U.S.C. § 102(b) | https://www.law.cornell.edu/uscode/text/17/102 |
| U.S. Title 17 Official Text | U.S. Copyright Office — Title 17, Chapter 1 | https://www.copyright.gov/title17/92chap1.html |
| Facts & Compilations | *Feist Publications, Inc. v. Rural Telephone Service Co.*, 499 U.S. 340 (1991) | https://supreme.justia.com/cases/federal/us/499/340/ |
| U.S. Fair Use | U.S. Copyright Act, 17 U.S.C. § 107 | https://www.law.cornell.edu/uscode/text/17/107 |
| DMCA Anti-Circumvention | Digital Millennium Copyright Act, 17 U.S.C. § 1201 | https://www.law.cornell.edu/uscode/text/17/1201 |
| UK Fair Dealing | Copyright, Designs and Patents Act 1988, Section 30 | https://www.legislation.gov.uk/ukpga/1988/48/section/30 |
| Australian Fair Dealing | Copyright Act 1968 (Cth), Section 41 | https://www.legislation.gov.au/C1968A00063 |
| CC BY 4.0 Legal Code | Creative Commons Attribution 4.0 International | https://creativecommons.org/licenses/by/4.0/legalcode |
| CC BY-SA 4.0 Legal Code | Creative Commons Attribution-ShareAlike 4.0 International | https://creativecommons.org/licenses/by-sa/4.0/legalcode |
| CC Guidance (Software / Adaptations / Linking) | Creative Commons Frequently Asked Questions | https://creativecommons.org/faq/ |
| MIT License | Open Source Initiative — The MIT License | https://opensource.org/license/mit |
| Apache License 2.0 | Open Source Initiative — Apache License, Version 2.0 | https://opensource.org/license/apache-2-0 |
| Cognitive Bias Codex License | Wikimedia Commons — `File:Cognitive_bias_codex_en.svg` | https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg |
| BIT EAST Framework | Behavioural Insights Team — EAST Publication | https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/ |
| Oxford Catalogue of Bias | Centre for Evidence-Based Medicine (University of Oxford) | https://catalogofbias.org/ |
| Deceptive Patterns | Deceptive Patterns (Testimonium Ltd / Harry Brignull) | https://www.deceptive.design/ |
| Chrome Web Store Policies | Developer Program Policies Overview | https://developer.chrome.com/docs/webstore/program-policies/ |
| Chrome Web Store Privacy | User Data Privacy Policy | https://developer.chrome.com/docs/webstore/program-policies/privacy |
| Chrome Web Store Limited Use | Limited Use Requirements | https://developer.chrome.com/docs/webstore/program-policies/limited-use |
| Chrome Web Store Single Purpose | Extensions Quality Guidelines & FAQ | https://developer.chrome.com/docs/webstore/program-policies/quality-guidelines-faq |
| Chrome MV3 `activeTab` | Chrome for Developers — The `activeTab` Permission | https://developer.chrome.com/docs/extensions/develop/concepts/activeTab |
