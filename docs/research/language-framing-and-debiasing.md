# Language Framing, Behavioral Effects in Prose, and Evidence-Backed Debiasing

> **Project:** `human-nature` (Behavioral Science Knowledge Base, Writing-Coach Skill & Phase 2 Browser Plugin)  
> **Scope:** Primary-source synthesis of how cognitive biases and behavioral economics effects manifest in everyday written language, empirically validated debiasing and communication-craft techniques, precision/anti-noise scanning heuristics, and a vetted canonical reference library.  
> **Citation Standard:** Every paper, book, DOI, and institutional hub below was verified against primary bibliographic records. Replication caveats and effect-size boundary conditions are noted explicitly.

---

## 1. Linguistic & Textual Manifestations of Behavioral Effects

Cognitive biases rarely arrive in prose wearing academic labels. In articles, newsletters, executive memos, social posts, headlines, and landing pages, they appear through **word choice, missing denominators, asymmetric frames, epistemic certainty markers, and narrative compression**. Below are the six highest-signal families of behavioral effects in everyday text, anchored in primary literature.

### 1.1 Equivalence Framing vs. Emphasis Framing

Academic research separates two distinct ways language frames a judgment:

1. **Equivalence Framing (Logical Equivalence, Different Valence):** Presenting objectively identical outcomes in different terms. Tversky & Kahneman (1981) demonstrated in the Asian Disease problem that framing identical survival probabilities as "lives saved" vs. "lives lost" reversed majority preferences from risk-averse to risk-seeking (*Science*, 211(4481), 453–458; DOI: [10.1126/science.7455683](https://doi.org/10.1126/science.7455683)). Kühberger's (1998) meta-analysis of 136 empirical studies confirmed reliable small-to-moderate risky-choice framing effects, strongly moderated by whether options are framed as gains/losses and how closely tasks mirror full-probability trade-offs (*Organizational Behavior and Human Decision Processes*, 75(1), 23–55; DOI: [10.1006/obhd.1998.2781](https://doi.org/10.1006/obhd.1998.2781)).
2. **Levin, Schneider & Gaeth's (1998) Three-Part Typology:** Showed that "all frames are not created equal" because three distinct linguistic frames engage different psychological mechanisms (*Organizational Behavior and Human Decision Processes*, 76(2), 149–188; DOI: [10.1006/obhd.1998.2804](https://doi.org/10.1006/obhd.1998.2804)):
   - **Risky-choice framing:** Shifts risk appetite across equivalent probabilistic gambles (e.g., memo framing a migration as "guaranteed to retain 80% of throughput" vs. "accepting a 20% throughput loss").
   - **Attribute framing:** Evaluates a single object via positive vs. negative proportion labels ("75% lean" vs. "25% fat"; "92% uptime" vs. "8% failure rate"). Consistently produces valence-consistent evaluation shifts—the most reliable of the three types.
   - **Goal framing:** Frames an action by the gains of acting vs. the losses of *not* acting (common in health copy, newsletters, and CTAs). In health communication, Gallagher & Updegraff's (2012) meta-analysis found a nuanced split: gain-framed messages had a small advantage for *prevention* behaviors (e.g., sunscreen, exercise), while loss-framed messages did not show a universal advantage across all detection behaviors (*Annals of Behavioral Medicine*, 43(1), 101–116; DOI: [10.1007/s12160-011-9308-7](https://doi.org/10.1007/s12160-011-9308-7)).
3. **Emphasis (Issue) Framing in Communication:** Outside laboratory word-swaps, everyday journalism, politics, and essays rely on *emphasis framing*—selectively elevating one subset of considerations (e.g., framing a zoning bill around "housing affordability" vs. "neighborhood character"). Chong & Druckman (2007) formalized how emphasis frames shift opinion by changing the *weight* readers place on competing beliefs, and showed that **competitive counter-framing**—exposing readers to strong opposing frames—substantially dampens unilateral framing effects (*Annual Review of Political Science*, 10, 103–126; DOI: [10.1146/annurev.polisci.10.072805.103054](https://doi.org/10.1146/annurev.polisci.10.072805.103054)).

| Genre | Common Framing Cue in Everyday Prose | Underlying Mechanism |
| :--- | :--- | :--- |
| **Landing Page** | "98% customer satisfaction" (never mentioning 1 in 50 escalations) or "Don't lose $4,200/year to idle seats" | Attribute framing / loss-oriented goal framing (Levin et al., 1998) |
| **Executive Memo** | "Option A locks in $2M savings; Option B risks losing $500K" | Risky-choice gain/loss asymmetry (Tversky & Kahneman, 1981) |
| **Newsletter / Op-Ed** | Describing a policy exclusively through one value axis ("free speech" *or* "public safety") while omitting trade-offs | Unilateral emphasis framing (Chong & Druckman, 2007) |

---

### 1.2 Numerical & Risk Presentation, Base-Rate Neglect, and Verbal Probability Ambiguity

Everyday prose routinely distorts magnitude not through false numbers, but through **opaque statistical formats**:

- **Conditional Probabilities vs. Natural Frequencies:** Gigerenzer & Hoffrage (1995) demonstrated that Bayesian updating errors plummet when risks are expressed as **natural frequencies** (e.g., "Out of 1,000 people tested, 10 have the condition; 8 of those 10 test positive, and 95 of the 990 without it also test positive") rather than single-event conditional percentages ("80% sensitivity, 9.6% false-positive rate, 1% prevalence") (*Psychological Review*, 102(4), 684–704; DOI: [10.1037/0033-295X.102.4.684](https://doi.org/10.1037/0033-295X.102.4.684)).
- **Relative Risk Inflation (Mismatched Transparency):** Presenting **relative risk reduction (RRR)** or relative risk increase without the baseline **absolute risk (AR)** exaggerates perceived magnitude. Gigerenzer & Edwards (2003) highlighted how "cuts risk by 50%" sounds dramatic whether baseline risk drops from 40% to 20% or from 0.2% to 0.1% (*BMJ*, 327(7417), 741–744; DOI: [10.1136/bmj.327.7417.741](https://doi.org/10.1136/bmj.327.7417.741)). Akl et al.'s (2011) Cochrane systematic review confirmed that relative risk reductions are consistently perceived as larger and are significantly more persuasive than absolute risk reductions or numbers needed to treat (NNT), risking decisions misaligned with actual benefit (*Cochrane Database of Systematic Reviews*, Issue 3, CD006776; DOI: [10.1002/14651858.CD006776.pub2](https://doi.org/10.1002/14651858.CD006776.pub2)).
- **Denominator Neglect & Ratio Bias:** People fixate on raw numerators while underweighting denominators. Denes-Raj & Epstein (1994) showed participants knowingly chose an inferior 9-in-100 draw over a 1-in-10 draw because "9" felt like more winning chances (*Journal of Personality and Social Psychology*, 66(5), 819–829; DOI: [10.1037/0022-3514.66.5.819](https://doi.org/10.1037/0022-3514.66.5.819)). Reyna & Brainerd (2008) formalized denominator neglect via Fuzzy-Trace Theory—people extract gist from overlapping nested classes unless denominators are explicitly aligned (*Learning and Individual Differences*, 18(1), 89–107; DOI: [10.1016/j.lindif.2007.03.011](https://doi.org/10.1016/j.lindif.2007.03.011)). In headlines: *"14,000 flights delayed this month"* (missing denominator: out of how many?) or *"Cancer cases doubled in County X"* (from 2 to 4 in 50,000).
- **Vague Verbal Probability Phrases:** Words like *likely*, *probable*, *unlikely*, or *significant chance* carry wildly divergent mental probabilities across readers. Wallsten et al. (1986) mapped wide individual membership functions for probability words (*Journal of Experimental Psychology: General*, 115(4), 348–365; DOI: [10.1037/0096-3445.115.4.348](https://doi.org/10.1037/0096-3445.115.4.348)). Budescu, Broomell & Por (2009) showed that even when the IPCC published an explicit verbal-to-numeric lookup table, readers systematically compressed terms like "very likely" (intended as ≥90%) toward ~65–75% unless numeric ranges were placed directly inline (*Psychological Science*, 20(3), 299–308; DOI: [10.1111/j.1467-9280.2009.02284.x](https://doi.org/10.1111/j.1467-9280.2009.02284.x)).

---

### 1.3 Anecdotal Weighting, Concrete Cases, and the Identifiable Victim Effect

Writers naturally reach for stories—and readers naturally respond to them—creating a predictable tension between narrative pull and statistical representativeness:

- **Concrete Cases vs. Abstract Base Rates:** Borgida & Nisbett (1977) found that a brief face-to-face comment from a few individual students had far greater impact on course choices than mean evaluation ratings summarized across dozens of students (*Journal of Applied Social Psychology*, 7(3), 258–271; DOI: [10.1111/j.1559-1816.1977.tb00750.x](https://doi.org/10.1111/j.1559-1816.1977.tb00750.x)). Nisbett & Ross (1980) synthesized this tendency as underweighting "pallid" consensus data in favor of salient, causally concrete exemplars (*Human Inference: Strategies and Shortcomings of Social Judgment*, Prentice-Hall).
- **Important Empirical Caveat on "Vividness":** Taylor & Thompson (1982) audited the literature in *"Stalking the elusive 'vividness' effect"* and concluded that **sensory/colorful language alone does not reliably outperform dry prose** (*Psychological Review*, 89(2), 155–181; DOI: [10.1037/0033-295X.89.2.155](https://doi.org/10.1037/0033-295X.89.2.155)). What actually skews judgment is **case-based availability, causal concreteness, and selective exemplar substitution**—using one vivid outlier as if it were the distribution.
- **Identifiable Victim Effect & Psychic Numbing:** Small & Loewenstein (2003) showed that even minimal identifiability (determining *which* anonymous family is helped, without biographical narrative) increases donations compared to statistical victims (*Journal of Risk and Uncertainty*, 26(1), 5–16; DOI: [10.1023/A:1022299422219](https://doi.org/10.1023/A:1022299422219)). Slovic (2007) extended this to **psychic numbing**: affective concern fails to scale linearly with headcount—moving from 1 victim to 10,000 often flattens or reduces moral urgency (*Judgment and Decision Making*, 2(2), 79–95). Lee & Feeley's (2016) meta-analysis ($k = 41$ studies) confirmed a reliable, albeit modest ($r \approx .05$ overall, stronger when comparing a single named/pictured victim against abstract statistics), identifiable victim effect (*Social Influence*, 11(3), 199–215; DOI: [10.1080/15534510.2016.1216891](https://doi.org/10.1080/15534510.2016.1216891)).

**In everyday writing:** Substack essays, LinkedIn posts, and policy op-eds frequently open with a gripping single anecdote (a founder, a patient, a layoff story) and pivot directly to a universal claim (*"This proves remote work is dead"*) without stating the base rate or testing whether the anecdote is typical or an extreme tail event.

---

### 1.4 Certainty, Overconfidence, Hindsight, and Narrative Compression

- **Three Distinct Overconfidences:** Moore & Healy (2008) showed that "overconfidence" conflates three separate phenomena: **overestimation** (thinking your performance/timeline is better than reality), **overplacement** (better-than-average claims), and **overprecision** (excessive certainty that your estimate or thesis is right) (*Psychological Review*, 115(2), 502–517; DOI: [10.1037/0033-295X.115.2.502](https://doi.org/10.1037/0033-295X.115.2.502)). Overprecision is the most persistent and most visible in prose: categorical boosters (*"inevitably," "clearly," "undoubtedly," "zero chance," "proves beyond doubt"*) attached to uncertain forecasts or contested causal claims.
- **Linguistic Markers of Epistemological Bias:** In computational linguistics, Recasens, Danescu-Niculescu-Mizil & Jurafsky (2013) distinguished **framing bias** (loaded subjective modifiers) from **epistemological bias**—smuggling contested claims in as presupposed facts via factive verbs (*"realized that," "revealed that," "exposed"* vs. *"claimed that"*) and assertive presuppositions (*ACL 2013*, pp. 1650–1659; [aclanthology.org/P13-1162](https://aclanthology.org/P13-1162/)). Conversely, Hyland (1998) documented how calibrated **hedging** (*"suggests," "under these conditions," "consistent with"*) is not weak prose but an essential epistemic instrument (*Hedging in Scientific Research Articles*, John Benjamins).
- **Hindsight Bias & Retrospective Inevitability:** Fischhoff (1975) demonstrated *"creeping determinism"*: once people know an outcome, they judge it as having been far more predictable ex ante (*Journal of Experimental Psychology: Human Perception and Performance*, 1(3), 288–299; DOI: [10.1037/0096-1523.1.3.288](https://doi.org/10.1037/0096-1523.1.3.288)). Roese & Vohs (2012) decomposed hindsight bias into three levels: memory distortion (*"I said it all along"*), inevitability (*"it had to happen"*), and foreseeability (*"anyone could have seen this coming"*) (*Perspectives on Psychological Science*, 7(5), 411–426; DOI: [10.1177/1745691612454303](https://doi.org/10.1177/1745691612454303)). Business post-mortems, market commentary, and Twitter/X threads routinely compress noisy historical outcomes into tidy, inevitable three-bullet causal arcs.
- **Illusion of Explanatory Depth (IOED):** Rozenblit & Keil (2002) found people grossly overestimate how well they understand complex causal systems until forced to write out a step-by-step mechanistic explanation (*Cognitive Science*, 26(5), 521–562; DOI: [10.1207/s15516709cog2605_1](https://doi.org/10.1207/s15516709cog2605_1)). In prose, IOED shows up as **black-box causal verbs** (*"AI will disrupt healthcare," "inflation drove voters away"*) with zero causal mechanism specified.

---

### 1.5 Anchoring in Prose, Pricing, and Forecasts

- **Classic Anchoring & Selective Accessibility:** Tversky & Kahneman (1974) documented how even arbitrary initial numbers bias subsequent numerical estimates (*Science*, 185(4157), 1124–1131; DOI: [10.1126/science.185.4157.1124](https://doi.org/10.1126/science.185.4157.1124)). Strack & Mussweiler (1997) established the **selective accessibility model**: an anchor prompts the reader to test whether the target *could* match the anchor, selectively activating anchor-consistent knowledge in memory (*Journal of Personality and Social Psychology*, 73(3), 437–446; DOI: [10.1037/0022-3514.73.3.437](https://doi.org/10.1037/0022-3514.73.3.437)). Furnham & Boo's (2011) review confirmed anchoring's robustness across pricing, judicial sentencing, forecasting, and negotiation—even among domain experts (*Journal of Socio-Economics*, 40(1), 35–42; DOI: [10.1016/j.socec.2010.10.008](https://doi.org/10.1016/j.socec.2010.10.008)).
- **How Anchoring Appears in Everyday Text:**
  - **Landing pages & SaaS pricing:** Strikethrough "compare-at" prices (*"Usually $499, today $99"*), enterprise decoy tiers placed first, or TAM/cost-of-inaction anchors (*"A single breach costs $4.5M—our plan is $299/mo"*).
  - **Memos & project planning:** Leading with an optimistic "best-case" ship date (*"Targeting Q2, though Q3 is possible"*) anchors every downstream stakeholder expectation to Q2 (inside view; Kahneman & Lovallo, 1993).
  - **Newsletters & headlines:** Opening with an extreme outlier statistic or hyperbolic hypothetical (*"Could this cost $1 trillion?"*) that pulls the reader's mental scale even if the body text walks it back.

---

### 1.6 Social Proof, Descriptive vs. Injunctive Norms, and Present-Bias Framing

- **Descriptive vs. Injunctive Norms:** Cialdini, Reno & Kallgren (1990) separated **descriptive norms** (what most people *actually do*) from **injunctive norms** (what people *approve or disapprove of*) (*Journal of Personality and Social Psychology*, 58(6), 1015–1026; DOI: [10.1037/0022-3514.58.6.1015](https://doi.org/10.1037/0022-3514.58.6.1015)). Goldstein, Cialdini & Griskevicius (2008) showed that **provincial descriptive norms** (*"The majority of guests in this room reused their towels"*) outperformed generic environmental appeals (*Journal of Consumer Research*, 35(3), 472–482; DOI: [10.1086/586910](https://doi.org/10.1086/586910)).
- **The Normative Boomerang Backfire:** Writers routinely undercut their own calls to action by emphasizing how widespread a *bad* behavior is (*"78% of managers fail to give honest feedback"*). Schultz et al. (2007) proved that pure descriptive-norm feedback causes people performing *better* than average to regress toward the mediocre norm—a **boomerang effect**—unless paired with an **injunctive approval cue** confirming the positive behavior (*Psychological Science*, 18(5), 429–434; DOI: [10.1111/j.1467-9280.2007.01917.x](https://doi.org/10.1111/j.1467-9280.2007.01917.x)).
- **Hyperbolic / Present-Bias & Psychological Distance Framing:** People disproportionately overweight immediate costs and benefits relative to future ones—formalized as quasi-hyperbolic discounting ($\beta$-$\delta$ preferences) by Laibson (1997) (*Quarterly Journal of Economics*, 112(2), 443–478; DOI: [10.1162/003355397555253](https://doi.org/10.1162/003355397555253)), O'Donoghue & Rabin (1999) (*American Economic Review*, 89(1), 103–124; DOI: [10.1257/aer.89.1.103](https://doi.org/10.1257/aer.89.1.103)), and critically reviewed by Frederick, Loewenstein & O'Donoghue (2002) (*Journal of Economic Literature*, 40(2), 351–401; DOI: [10.1257/002205102320161311](https://doi.org/10.1257/002205102320161311)). Complementarily, Trope & Liberman's (2010) Construal Level Theory shows that temporally distant outcomes are processed abstractly ("why"), while near-term actions are processed concretely ("how") (*Psychological Review*, 117(2), 440–463; DOI: [10.1037/a0018963](https://doi.org/10.1037/a0018963)).
  - **In everyday text:** Landing pages exploit present bias via artificial countdown timers, "0% today / pay later" framing, and buried recurring costs. Conversely, well-intentioned memos and habit advice fail because they front-load immediate friction (*"Spend 3 hours auditing your backlog"*) while describing benefits only as vague, distant abstractions (*"better long-term velocity"*).

---

## 2. Empirically Validated Debiasing & Communication Craft Techniques

### 2.1 Theoretical Backbone: Modifying the Writer vs. Modifying the Text Environment

Four foundational reviews structure what actually works in debiasing:

- **Fischhoff (1982)** categorized debiasing across faulty tasks, faulty judges, and mismatches between judge and task, showing early on that simple admonitions fail (*Judgment under Uncertainty: Heuristics and Biases*, Cambridge University Press, pp. 422–444).
- **Larrick (2004)** organized interventions into **motivational** (accountability), **cognitive** (consider-the-opposite, training in rules), and **technological** (checklists, decision models, structured representations) (*Blackwell Handbook of Judgment and Decision Making*, pp. 316–337; DOI: [10.1002/9780470752937.ch16](https://doi.org/10.1002/9780470752937.ch16)).
- **Milkman, Chugh & Bazerman (2009)** and **Soll, Milkman & Payne (2015)** distilled this into two practical levers: **modifying the decision maker** (education, structured prompts, decision rules) vs. **modifying the environment** (changing information format, defaults, and representations so System 1 does not trip in the first place) (*Perspectives on Psychological Science*, 4(4), 379–383, DOI: [10.1111/j.1745-6924.2009.01142.x](https://doi.org/10.1111/j.1745-6924.2009.01142.x); *Wiley Blackwell Handbook of Judgment and Decision Making*, pp. 925–951, DOI: [10.1002/9781118468333.ch33](https://doi.org/10.1002/9781118468333.ch33)).
- **Hertwig & Grüne-Yanoff (2017)** drew the crucial ethical boundary between **nudges** (steering behavior via choice architecture) and **boosts** (building people's own cognitive competences, such as risk literacy or simple decision rules) (*Perspectives on Psychological Science*, 12(6), 973–986; DOI: [10.1177/1745691617702496](https://doi.org/10.1177/1745691617702496)). For `human-nature`, **writing coaching and browser-plugin reader aids should operate as cognitive boosts**: making the frame transparent and giving the user a portable mental tool rather than silently steering them.

### 2.2 Technique-to-Craft Playbook (Rewrites & Socratic Questions)

Each validated technique below is mapped directly to: **(a) the writing flaw it counters**, **(b) a surgical, voice-preserving rewrite**, and **(c) a Socratic coaching question** an agent skill can ask without hijacking the author's voice.

#### 1. Consider the Opposite (Disconfirming Evidence Prompt)
- **Primary Evidence:** Lord, Lepper & Preston (1984) found that instructing people to *"be unbiased"* failed completely to reduce confirmation bias and biased assimilation, whereas instructing them to **consider the opposite** (explicitly asking how they would evaluate the same evidence if it supported the opposite conclusion) significantly reduced bias (*Journal of Personality and Social Psychology*, 47(6), 1231–1243; DOI: [10.1037/0022-3514.47.6.1231](https://doi.org/10.1037/0022-3514.47.6.1231)). Reinforced by Lilienfeld, Ammirati & Landfield (2009) as one of the highest-yield debiasing habits (*Perspectives on Psychological Science*, 4(4), 390–398; DOI: [10.1111/j.1745-6924.2009.01144.x](https://doi.org/10.1111/j.1745-6924.2009.01144.x)).
- **Writing Flaw Countered:** Confirmation bias, cherry-picked case studies, one-sided persuasive memos, and straw-manned counterarguments.
- **Voice-Preserving Rewrite:**
  - *Before:* "Every engineering org that switched to monorepos saw faster shipping—Google and Meta prove the model scales."
  - *After:* "Monorepos accelerated cross-team shipping at Google and Meta—where dedicated build-infra teams absorb tooling overhead—though smaller orgs without that investment often hit CI bottlenecks that push them back toward polyrepos."
- **Socratic Coaching Question:** *"If a sharp skeptic held the exact opposite thesis using the same two examples, what confounding variable or failure case would they point to first?"*

#### 2. Prospective Hindsight / Pre-Mortem
- **Primary Evidence:** Mitchell, Russo & Pennington (1989) showed that shifting temporal perspective—imagining an uncertain future outcome has *already occurred* and explaining why—increased the generation of plausible causal reasons by roughly 30% compared to forward-looking speculation (*Journal of Behavioral Decision Making*, 2(1), 25–38; DOI: [10.1002/bdm.3960020103](https://doi.org/10.1002/bdm.3960020103)). Gary Klein (2007) operationalized this as the **project premortem** (*Harvard Business Review*, 85(9), 18–19; [hbr.org/2007/09/performing-a-project-premortem](https://hbr.org/2007/09/performing-a-project-premortem)).
- **Writing Flaw Countered:** Optimism bias, planning fallacy, and "happy-path" strategy memos or launch announcements that gloss over execution risks.
- **Voice-Preserving Rewrite:**
  - *Before:* "With the new onboarding flow live in May, activation should climb steadily through Q3."
  - *After:* "We're launching the new onboarding flow in May to lift activation. If activation is still flat in September, the two most likely culprits will be drop-off at OAuth setup or low-intent paid traffic—so we're instrumenting both on day one."
- **Socratic Coaching Question:** *"Assume it's six months after this launch and the plan quietly failed. What single sentence explains why—and is that failure mode named anywhere in your draft?"*

#### 3. Outside View & Reference-Class Forecasting
- **Primary Evidence:** Kahneman & Lovallo (1993) distinguished the **inside view** (extrapolating from a project's unique narrative) from the **outside view** (anchoring on the statistical base rate of similar past cases) (*Management Science*, 39(1), 17–31; DOI: [10.1287/mnsc.39.1.17](https://doi.org/10.1287/mnsc.39.1.17)). Flyvbjerg (2008) validated reference-class forecasting in major infrastructure and IT planning to curb systematic optimism bias (*European Planning Studies*, 16(1), 3–21; DOI: [10.1080/09654310701747936](https://doi.org/10.1080/09654310701747936)).
- **Writing Flaw Countered:** Anecdotal generalization, "this time is different" narratives, and unanchored timeline/ROI forecasts.
- **Voice-Preserving Rewrite:**
  - *Before:* "Our team knows the stack cold, so this database migration will wrap in three weeks."
  - *After:* "Our last four schema migrations of similar size averaged seven weeks; we're aiming for four by freezing non-essential endpoints, with six weeks as our realistic buffer."
- **Socratic Coaching Question:** *"Before adjusting for what makes this case special, what is the base rate—how often do comparable projects, policies, or companies actually achieve this outcome?"*

#### 4. Dual Verbal–Numeric Uncertainty & Superforecaster Calibration
- **Primary Evidence:** Mellers et al. (2014, 2015) found that brief probabilistic training, Fermi decomposition, base-rate anchoring, and granular belief updating reliably improved forecasting accuracy in the Good Judgment Project (*Psychological Science*, 25(5), 1106–1115, DOI: [10.1177/0956797614524255](https://doi.org/10.1177/0956797614524255); *Perspectives on Psychological Science*, 10(3), 267–281, DOI: [10.1177/1745691615577794](https://doi.org/10.1177/1745691615577794)). Budescu, Broomell & Por (2009) showed that pairing verbal probability labels with explicit numeric ranges (*"likely (66%–90%)"*) dramatically reduced cross-reader misinterpretation (*Psychological Science*, 20(3), 299–308; DOI: [10.1111/j.1467-9280.2009.02284.x](https://doi.org/10.1111/j.1467-9280.2009.02284.x)).
- **Writing Flaw Countered:** Overprecision ("inevitable," "certainly"), vague weasel-words ("could very well," "significant likelihood"), and unfalsifiable predictions.
- **Voice-Preserving Rewrite:**
  - *Before:* "Central banks will inevitably cut rates this fall, which is very likely to spark a housing rebound."
  - *After:* "Markets price roughly a 70% chance of a rate cut this fall; even if it lands, tight inventory makes a fast housing rebound closer to a coin flip (40%–50%)."
- **Socratic Coaching Question:** *"If you had to bet real money on this claim at fair odds, what probability range would you assign—and what observable signal would make you cut that estimate in half?"*

#### 5. Natural Frequencies & Absolute-Risk Pairing
- **Primary Evidence:** Gigerenzer & Hoffrage (1995) (DOI: [10.1037/0033-295X.102.4.684](https://doi.org/10.1037/0033-295X.102.4.684)), Gigerenzer & Edwards (2003) (DOI: [10.1136/bmj.327.7417.741](https://doi.org/10.1136/bmj.327.7417.741)), and Akl et al. (2011) (DOI: [10.1002/14651858.CD006776.pub2](https://doi.org/10.1002/14651858.CD006776.pub2)).
- **Writing Flaw Countered:** Relative-risk sensationalism ("doubles your risk!"), missing denominators, and opaque conditional probabilities in health, finance, tech metrics, and journalism.
- **Voice-Preserving Rewrite:**
  - *Before:* "Daily supplement X cuts severe event risk by 33%!"
  - *After:* "Daily supplement X reduced severe events by one-third—from 6 in 1,000 people to 4 in 1,000 over five years (2 fewer events per 1,000 people)."
- **Socratic Coaching Question:** *"What is the baseline rate out of 100 or 1,000 people—and does your headline still earn its adjective once that absolute difference is visible?"*

#### 6. Evaluative Labels, Aligned Denominators & "Less Is More" Simplification
- **Primary Evidence:** Peters et al. (2007) demonstrated that presenting *fewer*, cleaner, ordered numbers improved decision quality ("less is more") (*Medical Care Research and Review*, 64(2), 169–190; DOI: [10.1177/10775587070640020301](https://doi.org/10.1177/10775587070640020301)). Peters et al. (2009) showed that adding **evaluative labels** (e.g., *poor / fair / good / excellent* or clear benchmark anchors) alongside raw numbers helped both lower- and higher-numeracy readers extract accurate meaning (*Journal of Experimental Psychology: Applied*, 15(3), 213–227; DOI: [10.1037/a0016978](https://doi.org/10.1037/a0016978)).
- **Writing Flaw Countered:** Data dumps with mixed denominators ("3 in 20 vs. 180 per 1,000"), unanchored metrics ("NPS of 42" with no industry benchmark), and numeracy-blind tables.
- **Voice-Preserving Rewrite:**
  - *Before:* "Error latency hit 412 ms across 14,200 requests while checkout errors affected 1 in 400 mobile sessions."
  - *After:* "Checkout errors hit 2.5 per 1,000 mobile sessions (below our 5-per-1,000 alert threshold, i.e., *healthy*), while p95 latency rose to 412 ms (*degraded* vs. our 250 ms target)."
- **Socratic Coaching Question:** *"Can a busy reader tell immediately whether this number is good, typical, or alarming—and are all compared rates sharing the same denominator?"*

#### 7. Dual-Frame Symmetry Check (Gain + Loss / Competitive Framing)
- **Primary Evidence:** Levin, Schneider & Gaeth (1998) (DOI: [10.1006/obhd.1998.2804](https://doi.org/10.1006/obhd.1998.2804)); Chong & Druckman (2007) showing balanced competitive frames attenuate unilateral framing manipulation (DOI: [10.1146/annurev.polisci.10.072805.103054](https://doi.org/10.1146/annurev.polisci.10.072805.103054)).
- **Writing Flaw Countered:** Covertly tilted attribute or risky-choice framing in decision memos, risk disclosures, and analytical journalism.
- **Voice-Preserving Rewrite:**
  - *Before:* "This treatment has an 85% five-year survival rate."
  - *After:* "Five years after treatment, 85 of 100 patients are alive and 15 have died from the disease."
- **Socratic Coaching Question:** *"If you flip this proportion to its complement (e.g., failure rate instead of success rate), does your recommendation still feel just as obvious?"*

#### 8. Injunctive-Anchored Norm Correction (Anti-Boomerang Rewrite)
- **Primary Evidence:** Schultz et al. (2007) proved that pairing descriptive norms with injunctive cues prevents high performers from regressing toward a mediocre mean (DOI: [10.1111/j.1467-9280.2007.01917.x](https://doi.org/10.1111/j.1467-9280.2007.01917.x)); Cialdini et al. (1990) (DOI: [10.1037/0022-3514.58.6.1015](https://doi.org/10.1037/0022-3514.58.6.1015)).
- **Writing Flaw Countered:** Accidentally normalizing undesirable behavior ("Everyone ignores security training!") in leadership memos, newsletters, or public-interest copy.
- **Voice-Preserving Rewrite:**
  - *Before:* "Over 65% of teams still ship without writing runbooks—we need to fix this!"
  - *After:* "Our top-reliability teams treat a one-page runbook as part of 'done,' and adoption has doubled this quarter—here's the 10-minute template to bring the remaining teams along."
- **Socratic Coaching Question:** *"Does spotlighting how many people are doing the wrong thing unintentionally signal to readers that the bad habit is normal and socially safe?"*

#### 9. Mechanistic "How" Check (Puncturing Explanatory Illusions)
- **Primary Evidence:** Rozenblit & Keil (2002) demonstrated that asking people to articulate the *step-by-step mechanism* immediately recalibrates inflated confidence in causal claims (DOI: [10.1207/s15516709cog2605_1](https://doi.org/10.1207/s15516709cog2605_1)).
- **Writing Flaw Countered:** Hindsight-driven narrative fallacy and hand-wavy causal leaps ("Culture killed Company X").
- **Voice-Preserving Rewrite:**
  - *Before:* "Complacent culture killed Kodak."
  - *After:* "Kodak's film margins (~70%) created an incentive structure where division leaders lost bonus pool funding whenever digital products cannibalized film—stalling mass-market digital rollout even after Kodak invented the first digital camera."
- **Socratic Coaching Question:** *"What is the exact causal link between A and B—if you had to draw a three-step chain of incentives or constraints, which step is currently missing?"*

#### 10. Interactive Inoculation & Practice Feedback (Critical for Phase 2 Browser Plugin)
- **Primary Evidence:** Morewedge et al. (2015) showed that a single interactive training intervention with **immediate personalized feedback and concrete practice** produced durable debiasing across multiple biases (*Policy Insights from the Behavioral and Brain Sciences*, 2(1), 129–140; DOI: [10.1177/2372732215600886](https://doi.org/10.1177/2372732215600886)). Sellier, Scopelliti & Morewedge (2019) replicated field transfer to real-world MBA business cases weeks later (*Psychological Science*, 30(9), 1371–1379; DOI: [10.1177/0956797619861429](https://doi.org/10.1177/0956797619861429)). For online reading, Roozenbeek et al. (2022) showed across 6 RCTs and a YouTube field study ($N > 29,000$) that short **psychological inoculation** micro-interventions teaching *techniques* (emotional manipulation, false dichotomies, scapegoating) significantly improved users' ability to spot manipulation in the wild (*Science Advances*, 8(34), eabo6254; DOI: [10.1126/sciadv.abo6254](https://doi.org/10.1126/sciadv.abo6254)).
- **Product Translation:** Both the writing coach and the Phase 2 browser plugin should pair any detected framing cue with a **2-second interactive contrast** (e.g., showing the *mirror frame* or *absolute-risk translation* side by side) rather than a passive warning badge.

---

### 2.3 What Does NOT Work Well in Debiasing (Anti-Patterns to Avoid)

An evidence-backed tool must explicitly avoid debiasing rituals that primary research shows fail—or backfire:

1. **Mere Awareness & "Try to Be Objective" Warnings:** Fischhoff (1982) and Larrick (2004) documented that simply naming a bias or instructing people to "avoid being biased" rarely reduces error, because biases operate below conscious introspection and cannot be switched off by willpower. Lord, Lepper & Preston (1984) confirmed that "be unbiased" instructions produced **no reduction** in biased evaluation, unlike concrete *consider-the-opposite* prompts.
2. **The Bias Blind Spot:** Pronin, Lin & Ross (2002) proved people readily detect biases in *others* while believing their own judgments are grounded in objective reality (*Personality and Social Psychology Bulletin*, 28(3), 369–381; DOI: [10.1177/0146167202286008](https://doi.org/10.1177/0146167202286008)). **Design implication:** Telling a writer *"Your paragraph suffers from confirmation bias"* triggers defensive rejection. Asking a structural craft question (*"What baseline rate anchors this percentage?"*) bypasses ego defense.
3. **Analytic Debiasing Can Backfire on Compassion:** Small, Loewenstein & Slovic (2007) found that educating people about the identifiable victim effect did **not** raise donations to statistical victims—instead, it *lowered* donations to identifiable victims, reducing total altruism (*Organizational Behavior and Human Decision Processes*, 102(2), 143–153; DOI: [10.1016/j.obhdp.2006.01.005](https://doi.org/10.1016/j.obhdp.2006.01.005)). **Design implication:** Never strip human stories out of prose in the name of "rationality"; instead, pair the human exemplar with the true statistical scope.
4. **Over-Promising Tiny Text Nudges:** Real-world field evaluations show far smaller average effects than early lab studies. DellaVigna & Linos (2022) analyzed 126 RCTs across two large US nudge units (23 million individuals) and found an average take-up lift of **1.4 percentage points** at scale, compared to **8.7 percentage points** in published academic papers (*Econometrica*, 90(1), 81–116; DOI: [10.3982/ECTA18709](https://doi.org/10.3982/ECTA18709)). Similarly, Maier et al. (2022) re-analyzed Mertens et al.'s (2022) PNAS nudge meta-analysis (DOI: [10.1073/pnas.2107346118](https://doi.org/10.1073/pnas.2107346118)) and found severe publication bias, reducing the adjusted average effect near zero (*PNAS*, 119(31), e2200300119; DOI: [10.1073/pnas.2200300119](https://doi.org/10.1073/pnas.2200300119)). **Design implication:** Never market behavioral rewrites as "magic persuasion hacks"; frame them as clarity, calibration, and friction reduction.

---

## 3. Precision & Anti-Noise Heuristics for Text Scanning

Both a **writing-coach LLM skill** (Phase 1) and a **browser reading plugin** (Phase 2) face the same fatal failure mode: **pedant noise**—flagging normal rhetoric, voice, metaphor, or legitimate persuasion as "cognitive bias." Humans naturally argue to persuade (Mercier & Sperber, 2011, *Behavioral and Brain Sciences*, 34(2), 57–74; DOI: [10.1017/S0140525X10000968](https://doi.org/10.1017/S0140525X10000968)), and effective writing *requires* emphasis, narrative, and stylistic punch.

### 3.1 The Signal vs. Style Distinction

Use this five-gate filter before emitting any diagnostic flag:

| Dimension | Normal Craft / Rhetoric (DO NOT FLAG) | Genuine Behavioral Distortion (FLAG) |
| :--- | :--- | :--- |
| **Anecdote / Story** | Concrete story illustrates a trend whose base rate or scope is stated (or is clearly a personal memoir). | Single vivid case is used as *proof* of a broad empirical claim, substituting for an omitted base rate (Borgida & Nisbett, 1977). |
| **Certainty / Tone** | Decisive voice on settled facts, value judgments, or explicit personal preference (*"I prefer Postgres"*). | Overprecision or factive presupposition (*"inevitably," "proves"*) on uncertain future forecasts or contested causal claims (Moore & Healy, 2008; Recasens et al., 2013). |
| **Numbers & Proportions** | Relative change paired with baseline absolute figures or clear denominators. | Relative risk/percentage jump with hidden baseline, shifting denominators, or unanchored raw numerator (Gigerenzer & Edwards, 2003; Reyna & Brainerd, 2008). |
| **Framing & Emphasis** | Transparent advocacy that names its chosen lens and acknowledges core trade-offs. | Covert equivalence asymmetry (e.g., positive framing for preferred option, negative framing for rival) or unstated trade-off suppression (Levin et al., 1998; Chong & Druckman, 2007). |
| **Urgency / Social Proof** | Genuine deadline (event date, legal cutoff) or verified adoption paired with substantive merits. | Artificial scarcity/countdowns, unverified crowd claims, or descriptive norms highlighting *bad* prevalence that risk boomerang effects (Schultz et al., 2007). |

### 3.2 Genre & Intent Gating

A scanning rubric must infer (or ask for) the **genre** before calibrating thresholds:

1. **Decision Memos, Forecasts & Technical RFCs (High Rigor):** Flag missing base rates, inside-view timelines, unstated failure modes, asymmetric gain/loss framing across options, and vague verbal probabilities (*"likely," "low risk"*) without numeric anchors.
2. **Journalism, Explainers & Analytical Newsletters (Medium-High Rigor):** Flag relative-risk-only headlines, anecdote-to-universal leaps, hindsight inevitability (*"it was obvious in retrospect"*), and factive presuppositions on disputed claims. Preserve narrative openings when properly scoped.
3. **Landing Pages, Marketing Copy & Fundraising (Ethical Persuasion Gate):** Do **not** flag normal benefit framing or emotional storytelling; **do** flag deceptive anchors (fake strikethrough pricing), relative-risk inflation without baselines, hidden recurring costs (present-bias exploitation), and normative boomerangs.
4. **Personal Essays, Fiction, Humor & Hot-Take Social Posts (Low Rigor / High Restraint):** Suppress most flags unless the author explicitly asks for an epistemic stress-test or makes a concrete statistical/causal claim that misleads readers. Never flatten intentional hyperbole, irony, or metaphor into robotic academic prose.

### 3.3 Architectural Anti-Noise Rules (LLM Skill & Phase 2 Browser Plugin)

- **Require a Verifiable Textual Anchor:** Never flag a "vibe." Every flag must cite an exact span and pass a **falsifiability check**: *What specific information is missing, inverted, or over-claimed?* (Following Recasens et al., 2013's separation of lexical framing vs. epistemological presupposition.)
- **Budget & Rank Alerts (Prevent Alert Fatigue):** Following Peters et al.'s (2007) "less is more" principle, surface at most **3–5 highest-leverage findings** per document (Phase 1) or **1–3 high-confidence inline cues** per viewport/article (Phase 2). Rank by **decision impact × confidence**, not sheer count.
- **Separate Author Mode vs. Reader Mode:**
  - *Writing Coach (Phase 1):* Default to **Socratic questions + optional surgical rewrites** that preserve the author's rhythm and vocabulary. Never accuse the writer of being "biased" (mitigates Pronin et al., 2002 bias blind spot).
  - *Browser Plugin (Phase 2):* Default to **neutral mirror-translations** (cognitive boosts, per Hertwig & Grüne-Yanoff, 2017 & Roozenbeek et al., 2022)—e.g., silently showing *"92% success = 8 in 100 fail"* or *"Baseline risk not stated in article"*—rather than lecturing banners or partisan "bias scores."

---

## 4. Canonical Books & Primary-Research Reference Library

The 14 books and 7 institutional hubs below form the high-trust reference backbone for `human-nature`, including explicit **replication and data-integrity caveats** so the knowledge base never cites discredited studies.

### 4.1 Core Books (Vetted with Citation Scope & Caveats)

| # | Book | Best Cited For | Replication / Scope Caveats |
| :--- | :--- | :--- | :--- |
| 1 | **Kahneman, D. (2011).** *Thinking, Fast and Slow.* Farrar, Straus and Giroux. | Foundational synthesis of heuristics & biases, Prospect Theory, framing, anchoring, base-rate neglect, WYSIATI, inside vs. outside view. | **Caveat on Chapter 4 (Social Priming):** Schimmack, Heene & Kesavan (2017, *Replicability-Index*) showed 11 of 12 cited priming articles were severely underpowered; Kahneman publicly acknowledged placing "too much faith in underpowered studies." Cite Prospect Theory, framing, and anchoring from Kahneman—**do not** cite social/elderly-walking priming. |
| 2 | **Kahneman, D., Sibony, O., & Sunstein, C. R. (2021).** *Noise: A Flaw in Human Judgment.* Little, Brown and Company. | Distinguishing systematic *bias* from unwanted variability (*noise*); decision hygiene, independent rating, mediating assessments. | Strong institutional focus; most applicable to structured memos, hiring/review rubrics, and forecasting workflows. |
| 3 | **Thaler, R. H., & Sunstein, C. R. (2021).** *Nudge: The Final Edition* (orig. 2008). Yale University Press / Penguin. | Choice architecture, defaults, framing, libertarian paternalism, and *sludge* (added heavily in the 2021 edition). | **Caveat on Nudge Effect Sizes:** Field RCTs at scale average ~1.4 percentage points (DellaVigna & Linos, 2022, DOI: [10.3982/ECTA18709](https://doi.org/10.3982/ECTA18709)), and meta-analytic averages shrink sharply after publication-bias correction (Maier et al., 2022, DOI: [10.1073/pnas.2200300119](https://doi.org/10.1073/pnas.2200300119)). Defaults work strongly; lightweight wording nudges have modest, context-dependent effects. |
| 4 | **Thaler, R. H. (2015).** *Misbehaving: The Making of Behavioral Economics.* W. W. Norton & Company. | Mental accounting, endowment effect, sunk costs, fairness norms, and historical clash between "Econs" and "Humans." | Narrative history; always cross-link empirical claims back to Thaler's primary journal papers. |
| 5 | **Gigerenzer, G. (2014).** *Risk Savvy: How to Make Good Decisions.* Viking. | Risk literacy, natural frequencies, absolute vs. relative risk, transparent risk tables, ecological rationality of simple heuristics. | Gigerenzer's "fast and frugal heuristics" tradition deliberately critiques the heuristics-and-biases framing—vital counterbalance so `human-nature` doesn't treat every shortcut as an error. |
| 6 | **Peters, E. (2020).** *Innumeracy in the Wild: Misunderstanding and Misusing Numbers.* Oxford University Press. | Objective vs. subjective numeracy, evaluative labels, "less is more" numerical presentation, denominator alignment. | Directly bridges experimental psychology to practical prose and UI design for numbers. |
| 7 | **Tetlock, P. E., & Gardner, D. (2015).** *Superforecasting: The Art and Science of Prediction.* Crown. | Calibration, Fermi decomposition, outside-view base rates, granular probability updates, hedgehog vs. fox epistemic styles. | Grounded in the multi-year IARPA Good Judgment Project (Mellers et al., 2014, 2015); strong empirical footing for probabilistic writing craft. |
| 8 | **Cialdini, R. B. (2021).** *Influence, New and Expanded: The Psychology of Persuasion* (orig. 1984). Harper Business. | Seven principles of social influence (Reciprocation, Commitment/Consistency, Social Proof, Liking, Authority, Scarcity, Unity); ethical vs. manipulative cues. | Popular synthesis with strong core principles (especially social norms and reciprocity), though individual older lab vignettes vary in modern replication strength—prefer citing Cialdini's peer-reviewed field papers (e.g., Cialdini et al., 1990; Goldstein et al., 2008; Schultz et al., 2007). |
| 9 | **Gilovich, T. (1991).** *How We Know What Isn't So: The Fallibility of Human Reason in Everyday Life.* The Free Press. | Everyday belief distortion, seeing patterns in randomness, confirmation bias, misreading anecdotes, asymmetric scrutiny of agreeable vs. disagreeable claims. | Older publication date, but remarkably durable core cognitive principles; verify specific quantitative claims against post-2010 meta-analyses where relevant. |
| 10 | **Milkman, K. (2021).** *How to Change: The Science of Getting from Where You Are to Where You Want to Be.* Portfolio. | Present bias, fresh-start effect, temptation bundling, commitment devices, friction reduction in applied behavior change. | Grounded in large-scale field RCTs (e.g., Wharton Behavior Change for Good megastudies); realistic about modest real-world effect sizes. |
| 11 | **Baron, J. (2023).** *Thinking and Deciding* (5th ed.). Cambridge University Press. | **Gold-standard academic textbook** on normative vs. descriptive decision theory, actively open-minded thinking (AOT), probability, utility, and debiasing. | Dense textbook style—best used as the authoritative taxonomic reference for `human-nature` concept entries. |
| 12 | **Spiegelhalter, D. (2019).** *The Art of Statistics: How to Learn from Data.* Basic Books / Pelican. | Translating statistics, uncertainty, and risk into clear public prose; avoiding media headline distortions and base-rate traps. | Essential companion to Gigerenzer and Peters for statistical journalism and newsletter editing. |
| 13 | **Sunstein, C. R. (2021).** *Sludge: What Stops Us from Getting Things Done and What to Do about It.* MIT Press. | Linguistic and administrative friction—dark patterns, buried disclosures, cognitive load as hidden taxation. | Highly relevant to UX copy, policy writing, and Phase 2 browser-plugin detection of manipulative friction. |
| 14 | **Chater, N. (2018).** *The Mind Is Flat: The Remarkable Shallowness of the Improvising Brain.* Yale University Press. | Why people improvise coherent post-hoc rationalizations and narratives on the fly rather than retrieving fixed "deep beliefs." | Useful theoretical counterweight against pop-psychology claims about "hidden subconscious desires"; illuminates narrative fallacy in prose. |

> **Special Integrity Caveat — Dan Ariely (2008), *Predictably Irrational* (HarperCollins):**  
> Although widely read as an introduction to decoy effects, anchoring, and zero-price effects, **do not use Ariely's popular books or contested honesty studies as primary citations** in `human-nature`. In August 2021, Uri Simonsohn, Leif Nelson, and Joe Simmons (*Data Colada [98]*, [datacolada.org/98](https://datacolada.org/98/)) documented clear evidence of fabricated/tampered data in Study 3 of Shu, Mazar, Gino, Ariely & Bazerman (2012) (*PNAS*, DOI: [10.1073/pnas.1209746109](https://doi.org/10.1073/pnas.1209746109)), leading to its formal retraction (DOI: [10.1073/pnas.2115397118](https://doi.org/10.1073/pnas.2115397118)). Whenever covering robust phenomena popularized in *Predictably Irrational* (such as asymmetric dominance/decoy effects or anchoring), cite the independent foundational literature directly (e.g., Tversky & Kahneman, 1974; Furnham & Boo, 2011).

---

### 4.2 High-Trust Online Primary-Research Hubs

1. **Society for Judgment and Decision Making (SJDM) & *Judgment and Decision Making*** — [sjdm.org](https://www.sjdm.org) | [cambridge.org/core/journals/judgment-and-decision-making](https://www.cambridge.org/core/journals/judgment-and-decision-making)  
   Premier open-access, peer-reviewed journal for JDM research (Slovic, Baron, Fischhoff, Mellers, et al.).
2. **Harding Center for Risk Literacy** — [hardingcenter.de](https://hardingcenter.de/)  
   Founded by Gerd Gigerenzer (now at Brandenburg Medical School); gold-standard **Fact Boxes** modeling absolute risk and natural-frequency communication.
3. **Winton Centre for Risk and Evidence Communication (University of Cambridge)** — [wintoncentre.maths.cam.ac.uk](https://wintoncentre.maths.cam.ac.uk/)  
   Directed by David Spiegelhalter & Alexandra Freeman; empirical guidelines on communicating uncertainty, numbers, and balanced evidence without persuading covertly.
4. **The Behavioural Insights Team (BIT) & EAST Framework** — [bi.team](https://www.bi.team)  
   Applied public-policy field trials and the **EAST** framework (Easy, Attractive, Social, Timely) for translating behavioral findings into plain-language communications.
5. **Data Colada** — [datacolada.org](https://datacolada.org)  
   Methodological rigor, replication audits, and data-integrity verification by Uri Simonsohn, Leif Nelson, and Joe Simmons—essential pre-check before canonizing any behavioral study.
6. **Behavioral Scientist** — [behavioralscientist.org](https://behavioralscientist.org)  
   Researcher-authored essays translating peer-reviewed behavioral science for practitioners; useful for discovering current debates (always follow links to the underlying primary papers).
7. **Cochrane Library** — [cochranelibrary.com](https://www.cochranelibrary.com)  
   Gold-standard systematic reviews of risk-communication and statistical-formatting interventions (e.g., Akl et al., 2011).

---

## 5. Summary Design Implications for `human-nature`

1. **Ground Every Knowledge-Base Entry in Specific Textual Cues:** Distinguish Levin et al.'s three equivalence frames from Chong & Druckman's emphasis framing, separate Moore & Healy's three overconfidences, and flag replication status up front.
2. **Design Interventions as Cognitive Boosts, Not Bias Accusations:** Because warnings fail (Fischhoff, 1982) and trigger the bias blind spot (Pronin et al., 2002), every writing-coach prompt should deliver (a) a concrete textual anchor, (b) a Socratic craft question (*consider the opposite*, *outside view*, *pre-mortem*, *missing baseline*), and (c) an optional voice-preserving rewrite.
3. **Build High-Precision Scanning from Day One:** Gate alerts by genre, require an explicit claim–evidence or baseline mismatch, cap findings to 3–5 per piece ("less is more"), and treat Phase 2 browser overlays as neutral mirror-translations (natural frequencies, complement frames, missing-denominator cues) rather than moralizing bias meters.
