# Evidence & Replication Audit for `human-nature`

**Scope:** Primary-source audit of empirical behavioral science, judgment and decision-making (JDM), and behavioral economics effects for the `human-nature` knowledge base, writing-coach agent skill, and future browser plugin.
**Standard:** Every foundational paper, meta-analysis, and multi-lab replication cited below has been verified against primary peer-reviewed literature and canonical DOIs.

---

## 1. Meta-Research Baseline: Why Replication Grading Matters

Before cataloging individual effects, `human-nature` needs an explicit epistemic baseline. Over the past decade, large-scale preregistered replication projects and meta-science syntheses revealed sharp differences in replicability across subfields of behavioral science—specifically between **structural cognitive/economic decision patterns** (which generally replicate well, though often with smaller effect sizes) and **subtle social/behavioral priming interventions** (which frequently fail to replicate):

- **Open Science Collaboration (2015)** — *"Estimating the reproducibility of psychological science"*, *Science* ([doi:10.1126/science.aac4716](https://doi.org/10.1126/science.aac4716)): Replicated 100 published psychology studies; **36%** achieved statistical significance ($p < .05$) vs. 97% originally, with mean replication effect sizes roughly half the original magnitude. Cognitive psychology studies replicated at higher rates than social psychology studies.
- **Many Labs 1 — Klein et al. (2014)** — *"Investigating Variation in Replicability: A 'Many Labs' Replication Project"*, *Social Psychology*, 45(3), 142–152 ([doi:10.1027/1864-9335/a000178](https://doi.org/10.1027/1864-9335/a000178)): Tested 13 effects across 36 samples ($N > 6,000$). **10 of 13** replicated in the aggregate—anchoring, gain–loss framing, and sunk cost replicated across almost every site, whereas subtle priming effects (flag priming, currency priming) failed.
- **Many Labs 2 — Klein et al. (2018)** — *"Many Labs 2: Investigating Variation in Replicability Across Samples and Settings"*, *Advances in Methods and Practices in Psychological Science*, 1(4), 443–490 ([doi:10.1177/2515245918810225](https://doi.org/10.1177/2515245918810225)): Tested 28 classic and contemporary findings across 125 samples in 36 countries ($N > 15,000$). **14 of 28 (50%)** met the strict $p < .0001$ threshold (**15 of 28 / 54%** at $p < .05$), with median replication effect size dropping from original $d = 0.60$ to $d = 0.15$. Critically, cross-sample heterogeneity was generally small when an effect was null, undermining the excuse that failed replications are usually caused by "hidden moderators."
- **Many Labs 3 & 4 — Ebersole et al. (2016)**, *Journal of Experimental Social Psychology* ([doi:10.1016/j.jesp.2015.10.012](https://doi.org/10.1016/j.jesp.2015.10.012)) and **Klein et al. (2022)**, *Collabra: Psychology* ([doi:10.1525/collabra.35271](https://doi.org/10.1525/collabra.35271)): Demonstrated that participant-pool timing rarely explains failed replications (ML3) and that even with original-author involvement, canonical social-psych claims like mortality salience failed to replicate cleanly across sites (ML4).
- **Experimental Economics & Social Science Replications — Camerer et al. (2016)**, *Science* ([doi:10.1126/science.aaf0918](https://doi.org/10.1126/science.aaf0918)) and **Camerer et al. (2018)**, *Nature Human Behaviour* ([doi:10.1038/s41562-018-0399-z](https://doi.org/10.1038/s41562-018-0399-z)): Replicated **11 of 18 (61%)** laboratory economics experiments and **13 of 21 (62%)** social science experiments from *Nature* and *Science* (2010–2015), again finding mean replication effect sizes roughly 50–66% of original estimates.
- **Global Prospect Theory Replication — Ruggeri et al. (2020)** — *"Replicating patterns of prospect theory for decision under risk"*, *Nature Human Behaviour* ([doi:10.1038/s41562-020-0886-x](https://doi.org/10.1038/s41562-020-0886-x)): Replicated Kahneman & Tversky (1979) across 19 countries and 13 languages ($N = 4,098$), reproducing **94%** of tested Prospect Theory choice patterns globally.
- **Methodological Synthesis — Nosek et al. (2022)** — *"Replicability, Robustness, and Reproducibility in Psychological Science"*, *Annual Review of Psychology* ([doi:10.1146/annurev-psych-020821-114157](https://doi.org/10.1146/annurev-psych-020821-114157)): Synthesizes the replication decade, emphasizing that **replicability** (repeating a procedure on new data), **robustness** (stability across analytic/contextual variations), and **generalizability** (effect-size heterogeneity across populations and domains) are distinct axes that must be graded separately from mere citation fame.

---

## 2. Evidence & Replication Grading Rubric

Rather than treating every named bias as an established law of human nature, `human-nature` grades every entry on a **3-tier empirical rubric** grounded in modern meta-research (preregistered multi-lab replications, publication-bias-adjusted meta-analyses, and boundary-condition heterogeneity):

| Grade | Label | Empirical Criteria | How `human-nature` Uses It |
| :--- | :--- | :--- | :--- |
| **`robust`** | **Robust** | Replicates reliably in preregistered multi-lab studies (e.g., Many Labs, Ruggeri et al., high-powered economics replications) and/or retains meaningful, non-zero effect sizes in meta-analyses **after** publication-bias correction (e.g., p-curve, PET-PEESE, selection models) across multiple paradigms or field settings. | Core v1 knowledge-base canon. Safe for the writing coach to cite as well-established human decision patterns (while still avoiding deterministic overclaiming). |
| **`context-dependent`** | **Context-Dependent** | Replicates reliably *under identifiable boundary conditions* (e.g., specific elicitation formats, numeric vs. verbal presentation, low prior preference certainty, high stakes vs. small stakes, cultural or task moderators), OR shows genuine effect-size heterogeneity where popular summaries overgeneralize a narrower empirical phenomenon. | Included in v1 canon **only with explicit boundary conditions**. The writing coach must state *when* the effect applies and avoid claiming universality. |
| **`contested-or-failed`** | **Contested or Failed** | Fails to replicate in high-powered preregistered multi-lab studies (effect size near zero or Bayesian evidence favoring the null), collapses to null after publication-bias correction, suffers from construct redundancy (repackaging an existing trait), or relies on retracted/fabricated primary data. | **Excluded from active v1 recommendations.** Cataloged explicitly in a **Myths & Replication Caveats** reference registry so the writing coach can *flag and push back* when a writer cites discredited pop-psych tropes as fact. |

### Secondary Metadata Signals (Recommended per Entry)
To keep the 3-tier grade crisp without losing precision, each entry in the knowledge base should track three optional audit flags:
1. **`effect_attenuation`**: Whether modern preregistered/field estimates are substantially smaller than textbook claims (e.g., DellaVigna & Linos 2022 for nudges).
2. **`mechanism_debated`**: Whether the behavioral *pattern* replicates reliably even while scholars debate *why* it happens (e.g., endowment effect: loss aversion vs. psychological ownership; conjunction fallacy: representativeness vs. pragmatic inference).
3. **`last_audited`**: Date and anchor meta-analysis/replication year so the knowledge base can be refreshed as new meta-research lands.

---

## 3. Domain Boundaries (v1 Scope Discipline)

To keep `human-nature` empirically grounded and distinct from generic rhetoric or debate-club checklists, v1 adheres to strict inclusion boundaries:

- **In Scope (Empirical Behavioral Science & Behavioral Economics):** Cognitive heuristics, judgment and decision-making (JDM) biases, prospect-theoretic value/risk distortions, memory and metacognitive fluency effects, empirically studied social influence/attribution mechanisms, and behavioral economics choice-architecture dynamics (defaults, intertemporal choice, friction). Every v1 entry must have **experimental or field-empirical evidence** testing a psychological or economic mechanism.
- **Out of Scope for v1 (Informal Logical Fallacies & Rhetoric):** Purely normative or rhetorical errors—such as *ad hominem*, *straw man*, *tu quoque*, *no true Scotsman*, *moving the goalposts*, or *appeal to nature*—are **excluded** from v1. They describe invalid argumentative moves rather than experimentally modeled cognitive mechanisms.
- **Explicit Bridge Rule:** A term containing the word "fallacy" is included in v1 **only** when it names a specific, experimentally verified cognitive/economic distortion: **Sunk Cost Fallacy**, **Conjunction Fallacy**, **Base-Rate Fallacy (Neglect)**, and **Planning Fallacy**.

---

## 4. Proposed v1 Roster: 32 High-Signal Effects Across 6 Clusters

The roster below selects **32 empirical effects** chosen for two joint criteria: (1) credible empirical backing (`robust` or well-scoped `context-dependent`) and (2) high visibility in everyday written communication—articles, essays, newsletters, product copy, policy briefs, social posts, and executive memos.

---

### Cluster 1: Framing & Presentation (5 Effects)

#### 1. Risky-Choice & Attribute Framing Effect
- **Cluster:** Framing & Presentation | **Grade:** `robust`
- **Foundational Paper(s):** Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. *Science*, 211(4481), 453–458 ([doi:10.1126/science.7455683](https://doi.org/10.1126/science.7455683)); Levin, I. P., Schneider, S. L., & Gaeth, G. J. (1998). All frames are not created equal: A typology and critical analysis of framing effects. *Organizational Behavior and Human Decision Processes*, 76(2), 149–188 ([doi:10.1006/obhd.1998.2804](https://doi.org/10.1006/obhd.1998.2804)).
- **Key Replication / Meta-Analysis:** Klein et al. (2014) Many Labs 1, *Social Psychology* ([doi:10.1027/1864-9335/a000178](https://doi.org/10.1027/1864-9335/a000178)); Steiger, A., & Kühberger, A. (2018). A meta-analytic re-appraisal of the framing effect. *Zeitschrift für Psychologie*, 226(1), 45–55 ([doi:10.1027/2151-2604/a000321](https://doi.org/10.1027/2151-2604/a000321)) — finds bias-corrected $d = 0.52$ for risky-choice framing.
- **Mechanism:** Describing objectively equivalent outcomes in gain terms ("90% survival") versus loss terms ("10% mortality") shifts the reader's reference point and reverses risk preferences and valence evaluations.
- **Why It Matters in Writing:** Word choice around identical facts ("80% lean" vs. "20% fat"; "saves $500" vs. "avoids losing $500") silently steers reader judgment in headlines, executive recommendations, and policy arguments.

#### 2. Anchoring & Insufficient Adjustment
- **Cluster:** Framing & Presentation | **Grade:** `robust`
- **Foundational Paper(s):** Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. *Science*, 185(4157), 1124–1131 ([doi:10.1126/science.185.4157.1124](https://doi.org/10.1126/science.185.4157.1124)); Jacowitz, K. E., & Kahneman, D. (1995). Measures of anchoring in estimation tasks. *Personality and Social Psychology Bulletin*, 21(11), 1161–1166 ([doi:10.1177/01461672952111004](https://doi.org/10.1177/01461672952111004)).
- **Key Replication / Meta-Analysis:** Klein et al. (2014) Many Labs 1 ([doi:10.1027/1864-9335/a000178](https://doi.org/10.1027/1864-9335/a000178)) — largest and most uniform effect across all 36 sites; Li, L., Maniadis, Z., & Sedikides, C. (2021). Anchoring in economics: A meta-analysis of studies on willingness-to-pay and willingness-to-accept. *Journal of Behavioral and Experimental Economics*, 90, 101629 ([doi:10.1016/j.socec.2020.101629](https://doi.org/10.1016/j.socec.2020.101629)); Schley, D. R., & Weingarten, E. (2026). Fifty years of anchoring effects: A theoretical reintegration and meta-analysis. *Management Science* ([doi:10.1287/mnsc.2023.03238](https://doi.org/10.1287/mnsc.2023.03238)). *(Note: Röseler et al., 2022, Meta-Psychology, [doi:10.15626/MP.2022.3236](https://doi.org/10.15626/MP.2022.3236), shows individual susceptibility scores are unreliable even though the group-level effect is huge.)*
- **Mechanism:** Exposure to an initial numerical value—even an arbitrary or extreme one—selectively activates anchor-consistent information and pulls subsequent estimates toward that starting point.
- **Why It Matters in Writing:** The first number placed in a proposal, pricing page, salary memo, or opening paragraph sets the comparison baseline for every claim that follows.

#### 3. Denominator Neglect (Ratio Bias)
- **Cluster:** Framing & Presentation | **Grade:** `robust`
- **Foundational Paper(s):** Denes-Raj, V., & Epstein, S. (1994). Conflict between intuitive and rational processing: When people behave against their better judgment. *Journal of Personality and Social Psychology*, 66(5), 819–829 ([doi:10.1037/0022-3514.66.5.819](https://doi.org/10.1037/0022-3514.66.5.819)); Yamagishi, K. (1997). When a 12.86% mortality is more dangerous than 24.14%: Implications for risk communication. *Applied Cognitive Psychology*, 11(6), 495–506 ([doi:10.1002/(SICI)1099-0720(199712)11:6<495::AID-ACP481>3.0.CO;2-J](https://doi.org/10.1002/(SICI)1099-0720(199712)11:6<495::AID-ACP481>3.0.CO;2-J)).
- **Key Replication / Meta-Analysis:** Reyna, V. F., & Brainerd, C. J. (2008). Numeracy, ratio bias, and denominator neglect in judgments of risk and probability. *Learning and Individual Differences*, 18(1), 89–107 ([doi:10.1016/j.lindif.2007.03.011](https://doi.org/10.1016/j.lindif.2007.03.011)).
- **Mechanism:** Readers weight salient numerator counts ("1,286 out of 10,000") more heavily than overall proportions or denominators ("24.14 out of 100"), causing smaller probabilities expressed with large numerators to feel riskier or larger.
- **Why It Matters in Writing:** Ubiquitous in journalism, health/risk communication, and business metrics—citing raw counts without denominators or relative risk increases ("doubles the risk!" from 0.1% to 0.2%) routinely distorts reader perception.

#### 4. Mental Accounting
- **Cluster:** Framing & Presentation | **Grade:** `robust`
- **Foundational Paper(s):** Thaler, R. H. (1985). Mental accounting and consumer choice. *Marketing Science*, 4(3), 199–214 ([doi:10.1287/mksc.4.3.199](https://doi.org/10.1287/mksc.4.3.199)); Thaler, R. H. (1999). Mental accounting matters. *Journal of Behavioral Decision Making*, 12(3), 183–206 ([doi:10.1002/(SICI)1099-0771(199909)12:3<183::AID-BDM318>3.0.CO;2-F](https://doi.org/10.1002/(SICI)1099-0771(199909)12:3<183::AID-BDM318>3.0.CO;2-F)).
- **Key Replication / Meta-Analysis:** Hastings, J. S., & Shapiro, J. M. (2013). Fungibility and consumer choice: Evidence from commodity price shocks. *The Quarterly Journal of Economics*, 128(4), 1449–1498 ([doi:10.1093/qje/qjt018](https://doi.org/10.1093/qje/qjt018)) — large-scale field confirmation that consumers treat money in distinct mental categories as non-fungible.
- **Mechanism:** People categorize money, budgets, and effort into separate psychological "buckets" (e.g., windfall vs. salary, "cost" vs. "investment") rather than treating resources as fungible.
- **Why It Matters in Writing:** Writers constantly re-label identical costs across mental buckets ("less than a cup of coffee a day," "R&D investment" vs. "operating expense," "free shipping" vs. "$5 discount") to alter how painful a trade-off feels.

#### 5. Decoy (Asymmetric Dominance) Effect
- **Cluster:** Framing & Presentation | **Grade:** `context-dependent`
- **Foundational Paper(s):** Huber, J., Payne, J. W., & Puto, C. (1982). Adding asymmetrically dominated alternatives: Violations of regularity and the similarity hypothesis. *Journal of Consumer Research*, 9(1), 90–98 ([doi:10.1086/208899](https://doi.org/10.1086/208899)).
- **Key Replication / Meta-Analysis:** Frederick, S., Lee, L., & Baskin, E. (2014). The limits of attraction. *Journal of Marketing Research*, 51(4), 487–507 ([doi:10.1509/jmr.12.0061](https://doi.org/10.1509/jmr.12.0061)); Yang, S., & Lynn, M. (2014). More evidence challenging the robustness and usefulness of the attraction effect. *Journal of Marketing Research*, 51(4), 508–513 ([doi:10.1509/jmr.14.0020](https://doi.org/10.1509/jmr.14.0020)).
- **Mechanism:** Introducing a third option that is clearly inferior to one target option—but not to a competitor—makes the dominating target option easier to justify and increases its choice share.
- **Why It Matters in Writing:** Appears frequently in 3-tier pricing tables and executive "Options A / B / C" decision memos; however, per Frederick et al. (2014), the effect is **context-dependent**—it works reliably with clean numerical/tabular attribute comparisons and weakens or vanishes with rich perceptual/narrative descriptions.

---

### Cluster 2: Risk, Loss & Value (5 Effects)

#### 6. Loss Aversion & Prospect Theory Value Function
- **Cluster:** Risk, Loss & Value | **Grade:** `robust` *(for risky choice & salient reference points; see Section 5 on riskless/small-stakes boundaries)*
- **Foundational Paper(s):** Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica*, 47(2), 263–291 ([doi:10.2307/1914185](https://doi.org/10.2307/1914185)); Tversky, A., & Kahneman, D. (1992). Advances in prospect theory: Cumulative representation of uncertainty. *Journal of Risk and Uncertainty*, 5(4), 297–323 ([doi:10.1007/BF00122574](https://doi.org/10.1007/BF00122574)).
- **Key Replication / Meta-Analysis:** Ruggeri et al. (2020), *Nature Human Behaviour* ([doi:10.1038/s41562-020-0886-x](https://doi.org/10.1038/s41562-020-0886-x)) — replicated 94% of Prospect Theory choice patterns across 19 countries ($N = 4,098$); Brown, A. L., Imai, T., Vieider, F. M., & Camerer, C. F. (2024). Meta-analysis of empirical estimates of loss aversion. *Journal of Economic Literature*, 62(2), 485–516 ([doi:10.1257/jel.20221698](https://doi.org/10.1257/jel.20221698)) — pooling 607 estimates from 150 articles, mean $\lambda = 1.955$ (95% interval $\approx 1.82\text{–}2.10$), with substantial domain heterogeneity.
- **Mechanism:** Outcomes are evaluated relative to a reference point rather than absolute wealth, with losses weighted roughly twice as heavily as equivalent gains on average and diminishing sensitivity as stakes grow.
- **Why It Matters in Writing:** Explains why "what we stand to lose by waiting" often mobilizes readers more sharply than "what we stand to gain," while also reminding writers not to assume every small-stakes riskless message needs fear-based loss framing.

#### 7. Endowment Effect (WTA–WTP Gap)
- **Cluster:** Risk, Loss & Value | **Grade:** `context-dependent`
- **Foundational Paper(s):** Thaler, R. (1980). Toward a positive theory of consumer choice. *Journal of Economic Behavior & Organization*, 1(1), 39–60 ([doi:10.1016/0167-2681(80)90051-7](https://doi.org/10.1016/0167-2681(80)90051-7)); Kahneman, D., Knetsch, J. L., & Thaler, R. H. (1990). Experimental tests of the endowment effect and the Coase theorem. *Journal of Political Economy*, 98(6), 1325–1348 ([doi:10.1086/261737](https://doi.org/10.1086/261737)).
- **Key Replication / Meta-Analysis:** Plott, C. R., & Zeiler, K. (2005). The willingness to pay–willingness to accept gap, the "endowment effect," subject misconceptions, and experimental procedures for eliciting valuations. *American Economic Review*, 95(3), 530–545 ([doi:10.1257/0002828054201387](https://doi.org/10.1257/0002828054201387)); Morewedge, C. K., & Giblin, C. E. (2015). Explanations of the endowment effect: An integrative review. *Trends in Cognitive Sciences*, 19(6), 339–348 ([doi:10.1016/j.tics.2015.04.004](https://doi.org/10.1016/j.tics.2015.04.004)).
- **Mechanism:** Merely owning or psychologically possessing an object, feature, or idea increases the price required to give it up (WTA) above what non-owners will pay to acquire it (WTP), driven by psychological ownership, biased attribute sampling, and reference-point shifts.
- **Why It Matters in Writing:** Directly explains pushback against product changes, organizational restructuring, and editing one's own prose ("kill your darlings"); copywriting leverages it via possessive framing ("your workspace," "free trial"). Graded `context-dependent` because elicitation procedures, market experience, and trade intent strongly moderate its size (Plott & Zeiler, 2005).

#### 8. Sunk Cost Fallacy
- **Cluster:** Risk, Loss & Value | **Grade:** `robust`
- **Foundational Paper(s):** Arkes, H. R., & Blumer, C. (1985). The psychology of sunk cost. *Organizational Behavior and Human Decision Processes*, 35(1), 124–140 ([doi:10.1016/0749-5978(85)90049-4](https://doi.org/10.1016/0749-5978(85)90049-4)).
- **Key Replication / Meta-Analysis:** Klein et al. (2014) Many Labs 1 ([doi:10.1027/1864-9335/a000178](https://doi.org/10.1027/1864-9335/a000178)); Roth, S., Robbert, T., & Straus, L. (2015). On the sunk-cost effect in economic decision-making: A meta-analytic review. *Business Research*, 8(1), 99–138 ([doi:10.1007/s40685-014-0014-8](https://doi.org/10.1007/s40685-014-0014-8)).
- **Mechanism:** Decision-makers escalate commitment to failing endeavors because prior irrecoverable expenditures of money, time, or effort create aversion to "waste" and psychological realization of a loss.
- **Why It Matters in Writing:** Shows up constantly in strategy memos and op-eds ("we've already invested three years and $4M, so we can't walk away now")—a high-value pattern for a writing coach to detect and challenge.

#### 9. Certainty Effect & Zero-Risk Bias
- **Cluster:** Risk, Loss & Value | **Grade:** `robust`
- **Foundational Paper(s):** Kahneman, D., & Tversky, A. (1979). Prospect theory. *Econometrica*, 47(2), 263–291 ([doi:10.2307/1914185](https://doi.org/10.2307/1914185)); Baron, J., Gowda, R., & Kunreuther, H. (1993). Attitudes toward managing hazardous waste: What should be cleaned up and who should pay for it. *Risk Analysis*, 13(2), 183–192 ([doi:10.1111/j.1539-6924.1993.tb01068.x](https://doi.org/10.1111/j.1539-6924.1993.tb01068.x)).
- **Key Replication / Meta-Analysis:** Ruggeri et al. (2020), *Nature Human Behaviour* ([doi:10.1038/s41562-020-0886-x](https://doi.org/10.1038/s41562-020-0886-x)) — certainty-effect items replicated robustly across 19 countries.
- **Mechanism:** People overweight outcomes perceived as certain relative to merely probable outcomes, disproportionately preferring to reduce a small risk to absolute zero (e.g., 5% $\to$ 0%) over achieving a larger total risk reduction elsewhere (e.g., 50% $\to$ 25%).
- **Why It Matters in Writing:** Explains the magnetic pull of absolute guarantees ("100% safe," "zero downtime," "risk-free") and why public policy arguments often over-allocate resources to eliminating salient small risks rather than maximizing expected lives or dollars saved.

#### 10. Omission Bias
- **Cluster:** Risk, Loss & Value | **Grade:** `robust`
- **Foundational Paper(s):** Ritov, I., & Baron, J. (1990). Reluctance to vaccinate: Omission bias and ambiguity. *Journal of Behavioral Decision Making*, 3(4), 263–277 ([doi:10.1002/bdm.3960030404](https://doi.org/10.1002/bdm.3960030404)).
- **Key Replication / Meta-Analysis:** Yeung, S. K., Yay, T., & Feldman, G. (2022). Action and inaction in moral judgments and decisions: Meta-analysis of omission bias omission-commission asymmetries. *Personality and Social Psychology Bulletin*, 48(10), 1499–1515 ([doi:10.1177/01461672211042315](https://doi.org/10.1177/01461672211042315)) — preregistered meta-analysis confirming reliable omission–commission asymmetries in moral judgment and decision-making.
- **Mechanism:** Harms resulting from active commission are judged as more blameworthy and felt more acutely than equal or even larger harms resulting from passive omission (inaction).
- **Why It Matters in Writing:** Explains why organizational and policy writing treats "doing nothing" as the neutral baseline while holding new proposals to an asymmetric burden of proof—making the hidden cost of inaction invisible unless explicitly named.

---

### Cluster 3: Evidence & Probability (5 Effects)

#### 11. Confirmation Bias & Motivated Reasoning
- **Cluster:** Evidence & Probability | **Grade:** `robust`
- **Foundational Paper(s):** Wason, P. C. (1960). On the failure to eliminate hypotheses in a conceptual task. *Quarterly Journal of Experimental Psychology*, 12(3), 129–140 ([doi:10.1080/17470216008416717](https://doi.org/10.1080/17470216008416717)); Lord, C. G., Ross, L., & Lepper, M. R. (1979). Biased assimilation and attitude polarization: The effects of prior theories on subsequently considered evidence. *Journal of Personality and Social Psychology*, 37(11), 2098–2109 ([doi:10.1037/0022-3514.37.11.2098](https://doi.org/10.1037/0022-3514.37.11.2098)); Kunda, Z. (1990). The case for motivated reasoning. *Psychological Bulletin*, 108(3), 480–498 ([doi:10.1037/0033-2909.108.3.480](https://doi.org/10.1037/0033-2909.108.3.480)).
- **Key Replication / Meta-Analysis:** Nickerson, R. S. (1998). Confirmation bias: A ubiquitous phenomenon in many guises. *Review of General Psychology*, 2(2), 175–220 ([doi:10.1037/1089-2680.2.2.175](https://doi.org/10.1037/1089-2680.2.2.175)); Hart, W., Albarracín, D., Eagly, A. H., Brechan, I., Lindberg, M. J., & Merrill, L. (2009). Feeling validated versus being correct: A meta-analysis of selective exposure to information. *Psychological Bulletin*, 135(4), 555–588 ([doi:10.1037/a0015701](https://doi.org/10.1037/a0015701)).
- **Mechanism:** People selectively search for, interpret, and recall evidence that validates existing hypotheses or identity-protective beliefs while applying stricter scrutiny to disconfirming evidence.
- **Why It Matters in Writing:** Drives cherry-picked citations, asymmetrical scrutiny of opposing studies, and "preaching to the choir" essays; in persuasive writing, directly confronting a reader's core identity triggers defensive scrutiny unless accuracy motives are engaged first.

#### 12. Base-Rate Neglect & Representativeness Heuristic
- **Cluster:** Evidence & Probability | **Grade:** `context-dependent`
- **Foundational Paper(s):** Kahneman, D., & Tversky, A. (1973). On the psychology of prediction. *Psychological Review*, 80(4), 237–251 ([doi:10.1037/h0034747](https://doi.org/10.1037/h0034747)); Bar-Hillel, M. (1980). The base-rate fallacy in probability judgments. *Acta Psychologica*, 44(3), 211–233 ([doi:10.1016/0001-6918(80)90046-3](https://doi.org/10.1016/0001-6918(80)90046-3)).
- **Key Replication / Meta-Analysis:** Koehler, J. J. (1996). The base rate fallacy reconsidered: Descriptive, normative, and methodological challenges. *Behavioral and Brain Sciences*, 19(1), 1–17 ([doi:10.1017/S0140525X00041157](https://doi.org/10.1017/S0140525X00041157)).
- **Mechanism:** People judge the likelihood of category membership by how closely a case resembles a stereotype (representativeness) rather than integrating prior background probabilities (base rates).
- **Why It Matters in Writing:** Explains why vivid case studies or founder profiles crowd out reference-class odds in investment memos and journalism; graded `context-dependent` because Koehler (1996) showed people *do* use base rates when they are presented as causally relevant or as natural frequencies rather than abstract percentages.

#### 13. Conjunction Fallacy
- **Cluster:** Evidence & Probability | **Grade:** `context-dependent`
- **Foundational Paper(s):** Tversky, A., & Kahneman, D. (1983). Extensional versus intuitive reasoning: The conjunction fallacy in probability judgment. *Psychological Review*, 90(4), 293–315 ([doi:10.1037/0033-295X.90.4.293](https://doi.org/10.1037/0033-295X.90.4.293)).
- **Key Replication / Meta-Analysis:** Hertwig, R., & Gigerenzer, G. (1999). The "conjunction fallacy" revisited: How intelligent inferences look like reasoning errors. *Journal of Behavioral Decision Making*, 12(4), 275–305 ([doi:10.1002/(SICI)1099-0771(199912)12:4<275::AID-BDM323>3.0.CO;2-M](https://doi.org/10.1002/(SICI)1099-0771(199912)12:4<275::AID-BDM323>3.0.CO;2-M)).
- **Mechanism:** Adding vivid, coherent narrative details to a scenario makes a specific conjunction ($A \land B$) feel more plausible than a broader constituent event ($A$), even though $P(A \land B) \le P(A)$ mathematically.
- **Why It Matters in Writing:** Over-detailed forecasts and strategy scenarios feel *more* believable to readers even as every added condition makes them strictly *less* probable. Graded `context-dependent` because Hertwig & Gigerenzer (1999) demonstrated that frequentistic wording and pragmatic clarification substantially reduce the error rate.

#### 14. Overconfidence & Planning Fallacy
- **Cluster:** Evidence & Probability | **Grade:** `robust` *(with taxonomy nuance across subtypes)*
- **Foundational Paper(s):** Buehler, R., Griffin, D., & Ross, M. (1994). Exploring the "planning fallacy": Why people underestimate their task completion times. *Journal of Personality and Social Psychology*, 67(3), 366–381 ([doi:10.1037/0022-3514.67.3.366](https://doi.org/10.1037/0022-3514.67.3.366)).
- **Key Replication / Meta-Analysis:** Moore, D. A., & Healy, P. J. (2008). The trouble with overconfidence. *Psychological Review*, 115(2), 502–517 ([doi:10.1037/0033-295X.115.2.502](https://doi.org/10.1037/0033-295X.115.2.502)).
- **Mechanism:** Writers and planners adopt an "inside view"—simulating best-case step-by-step plans while ignoring base-rate completion times—and express excessively narrow confidence intervals around their estimates (overprecision).
- **Why It Matters in Writing:** Product roadmaps, launch memos, and analytical forecasts routinely state point estimates without error bars or reference classes. Moore & Healy (2008) provides essential precision: **overprecision** (excessive certainty in one's accuracy) is highly robust, whereas **overplacement** ("better-than-average") actually *reverses* on difficult tasks.

#### 15. Hindsight Bias
- **Cluster:** Evidence & Probability | **Grade:** `robust`
- **Foundational Paper(s):** Fischhoff, B. (1975). Hindsight is not equal to foresight: The effect of outcome knowledge on judgment under uncertainty. *Journal of Experimental Psychology: Human Perception and Performance*, 1(3), 288–299 ([doi:10.1037/0096-1523.1.3.288](https://doi.org/10.1037/0096-1523.1.3.288)).
- **Key Replication / Meta-Analysis:** Guilbault, R. L., Bryant, F. B., Brockway, J. H., & Posavac, E. J. (2004). A meta-analysis of research on hindsight bias. *Basic and Applied Social Psychology*, 26(2–3), 103–117 ([doi:10.1080/01973533.2004.9646399](https://doi.org/10.1080/01973533.2004.9646399)).
- **Mechanism:** Once an outcome is known, people unconsciously integrate that outcome into their causal model and overestimate how predictable it was beforehand ("I knew it all along").
- **Why It Matters in Writing:** Pervasive in post-mortems, market commentary, and history essays ("it was inevitable that X would fail"), distorting lessons learned unless writers reconstruct what was actually knowable *ex ante*.

---

### Cluster 4: Memory, Salience & Fluency (6 Effects)

#### 16. Availability Heuristic (Ease of Retrieval)
- **Cluster:** Memory, Salience & Fluency | **Grade:** `context-dependent`
- **Foundational Paper(s):** Tversky, A., & Kahneman, D. (1973). Availability: A heuristic for judging frequency and probability. *Cognitive Psychology*, 5(2), 207–232 ([doi:10.1016/0010-0285(73)90033-9](https://doi.org/10.1016/0010-0285(73)90033-9)); Schwarz, N., Bless, H., Strack, F., Klumpp, G., Rittenauer-Schatka, H., & Simons, A. (1991). Ease of retrieval as information: Another look at the availability heuristic. *Journal of Personality and Social Psychology*, 61(2), 195–202 ([doi:10.1037/0022-3514.61.2.195](https://doi.org/10.1037/0022-3514.61.2.195)).
- **Key Replication / Meta-Analysis:** Weingarten, E., & Hutchinson, J. W. (2018). Does ease mediate the ease-of-retrieval effect? A meta-analysis. *Psychological Bulletin*, 144(3), 227–283 ([doi:10.1037/bul0000122](https://doi.org/10.1037/bul0000122)).
- **Mechanism:** People infer how frequent, likely, or important a class of events is from how easily vivid or recent examples come to mind rather than from actual statistical incidence.
- **Why It Matters in Writing:** Explains why recent news anecdotes and dramatic outliers dominate risk coverage—and why asking a reader to generate *too many* examples can backfire (Schwarz et al., 1991). Graded `context-dependent` because Weingarten & Hutchinson (2018) show ease-of-retrieval effects depend strongly on whether subjective ease is perceived as diagnostic.

#### 17. Identifiable Victim Effect
- **Cluster:** Memory, Salience & Fluency | **Grade:** `context-dependent`
- **Foundational Paper(s):** Small, D. A., & Loewenstein, G. (2003). Helping a victim or helping the victim: Altruism and identifiability. *Journal of Risk and Uncertainty*, 26(1), 5–16 ([doi:10.1023/A:1022299422219](https://doi.org/10.1023/A:1022299422219)).
- **Key Replication / Meta-Analysis:** Lee, S., & Feeley, T. H. (2016). The identifiable victim effect: A meta-analytic review. *Social Influence*, 11(3), 199–215 ([doi:10.1080/15534510.2016.1216891](https://doi.org/10.1080/15534510.2016.1216891)).
- **Mechanism:** A single concrete, named individual elicits stronger emotional empathy and willingness to help than an equivalent or vastly larger statistical aggregate of anonymous victims.
- **Why It Matters in Writing:** Explains the classic journalistic "nut graf" structure (lead with one person's story before zooming out to data). Graded `context-dependent` because Lee & Feeley (2016) found a modest overall effect that depends on depicting a single identifiable victim (rather than an identified group) and weakens when analytical calculation is primed alongside the story.

#### 18. Illusory Truth Effect (Repetition-Induced Truth)
- **Cluster:** Memory, Salience & Fluency | **Grade:** `robust`
- **Foundational Paper(s):** Hasher, L., Goldstein, D., & Toppino, T. (1977). Frequency and the conference of referential validity. *Journal of Verbal Learning and Verbal Behavior*, 16(1), 107–112 ([doi:10.1016/S0022-5371(77)80012-1](https://doi.org/10.1016/S0022-5371(77)80012-1)).
- **Key Replication / Meta-Analysis:** Dechêne, A., Stahl, C., Hansen, J., & Wänke, M. (2010). The truth about the truth: A meta-analytic review of the truth effect. *Personality and Social Psychology Review*, 14(2), 238–257 ([doi:10.1177/1088868309352251](https://doi.org/10.1177/1088868309352251)); Fazio, L. K., Brashier, N. M., Payne, B. K., & Marsh, E. J. (2015). Knowledge does not protect against illusory truth. *Journal of Experimental Psychology: General*, 144(5), 993–1002 ([doi:10.1037/xge0000098](https://doi.org/10.1037/xge0000098)).
- **Mechanism:** Repeating a statement increases its cognitive processing fluency on later encounters, which readers heuristically misattribute to truth—even when they possess stored knowledge contradicting the claim (Fazio et al., 2015).
- **Why It Matters in Writing:** Crucial both defensively (repeating a myth to debunk it can inadvertently reinforce the myth if the false claim is more memorable than the correction) and structurally (consistent thesis restatement increases perceived credibility).

#### 19. Peak-End Rule & Duration Neglect
- **Cluster:** Memory, Salience & Fluency | **Grade:** `context-dependent`
- **Foundational Paper(s):** Kahneman, D., Fredrickson, B. L., Schreiber, C. A., & Redelmeier, D. A. (1993). When more pain is preferred to less: Adding a better end. *Psychological Science*, 4(6), 401–405 ([doi:10.1111/j.1467-9280.1993.tb00589.x](https://doi.org/10.1111/j.1467-9280.1993.tb00589.x)).
- **Key Replication / Meta-Analysis:** Alaybek, B., Dalal, R. S., Fyffe, S., Aitken, J. A., Zhou, Y., Qu, X., Roman, A., & Baines, J. I. (2022). All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect. *Organizational Behavior and Human Decision Processes*, 170, 104149 ([doi:10.1016/j.obhdp.2022.104149](https://doi.org/10.1016/j.obhdp.2022.104149)).
- **Mechanism:** Retrospective evaluations of an experience are disproportionately anchored to its most emotionally intense moment (peak) and its final moments (end) rather than an equal-weighted average across total duration.
- **Why It Matters in Writing:** Explains why an article's sharpest insight and closing paragraph disproportionately govern what readers remember and share. Graded `context-dependent` because Alaybek et al. (2022) confirmed peak and end weighting as strong predictors while finding that pure "duration neglect" is far less universal than popular summaries claim.

#### 20. Curse of Knowledge
- **Cluster:** Memory, Salience & Fluency | **Grade:** `robust`
- **Foundational Paper(s):** Camerer, C., Loewenstein, G., & Weber, M. (1989). The curse of knowledge in economic settings: An experimental analysis. *Journal of Political Economy*, 97(5), 1232–1254 ([doi:10.1086/261651](https://doi.org/10.1086/261651)).
- **Key Replication / Meta-Analysis:** Birch, S. A. J., & Bloom, P. (2007). The curse of knowledge in reasoning about false beliefs. *Psychological Science*, 18(5), 382–386 ([doi:10.1111/j.1467-9280.2007.01909.x](https://doi.org/10.1111/j.1467-9280.2007.01909.x)).
- **Mechanism:** Once an individual knows information, they cannot fully suppress that knowledge when modeling the perspective of a less-informed audience, leading them to overestimate what others know or infer.
- **Why It Matters in Writing:** Arguably the single biggest root cause of unclear technical, executive, and academic prose—unexplained acronyms, skipped causal steps, and buried context that seem "obvious" to the author.

#### 21. Processing Fluency (Cognitive Ease)
- **Cluster:** Memory, Salience & Fluency | **Grade:** `robust`
- **Foundational Paper(s):** Reber, R., Schwarz, N., & Winkielman, P. (2004). Processing fluency and aesthetic pleasure: Is beauty in the perceiver's processing experience? *Personality and Social Psychology Review*, 8(4), 364–382 ([doi:10.1207/s15327957pspr0804_3](https://doi.org/10.1207/s15327957pspr0804_3)); Oppenheimer, D. M. (2006). Consequences of erudite vernacular utilized irrespective of necessity: Problems with using long words needlessly. *Applied Cognitive Psychology*, 20(2), 139–156 ([doi:10.1002/acp.1178](https://doi.org/10.1002/acp.1178)).
- **Key Replication / Meta-Analysis:** Alter, A. L., & Oppenheimer, D. M. (2009). Uniting the tribes of fluency to form a metacognitive nation. *Personality and Social Psychology Review*, 13(3), 219–235 ([doi:10.1177/1088868309341564](https://doi.org/10.1177/1088868309341564)).
- **Mechanism:** The subjective ease with which text or stimuli are perceptually and conceptually processed acts as a metacognitive cue that boosts perceived truth, likability, trustworthiness, and author intelligence.
- **Why It Matters in Writing:** Direct empirical backing for plain language: Oppenheimer (2006) showed that needless complexity and inflated vocabulary cause readers to judge authors as *less* intelligent, not more.

---

### Cluster 5: Social Proof, Attribution & Authority (6 Effects)

#### 22. Descriptive & Injunctive Social Norms (Social Proof)
- **Cluster:** Social Proof, Attribution & Authority | **Grade:** `context-dependent`
- **Foundational Paper(s):** Cialdini, R. B., Reno, R. R., & Kallgren, C. A. (1990). A focus theory of normative conduct: Recycling the concept of norms to reduce littering in public places. *Journal of Personality and Social Psychology*, 58(6), 1015–1026 ([doi:10.1037/0022-3514.58.6.1015](https://doi.org/10.1037/0022-3514.58.6.1015)); Goldstein, N. J., Cialdini, R. B., & Griskevicius, V. (2008). A room with a viewpoint: Using social norms to motivate environmental conservation in hotels. *Journal of Consumer Research*, 35(3), 472–482 ([doi:10.1086/586910](https://doi.org/10.1086/586910)).
- **Key Replication / Meta-Analysis:** Rhodes, N., Shulman, H. C., & McClaran, N. (2020). Changing norms: A meta-analytic integration of research on social norms appeals. *Human Communication Research*, 46(2–3), 161–191 ([doi:10.1093/hcr/hqz023](https://doi.org/10.1093/hcr/hqz023)).
- **Mechanism:** People adjust behavior to align with what similar peers commonly do (descriptive norms) and approve of (injunctive norms), especially under uncertainty.
- **Why It Matters in Writing:** Crucial warning against **unintended boomerang writing**: stating "millions of people ignore security warnings" creates a descriptive norm that *normalizes* the undesired behavior unless paired with a clear injunctive norm or aligned majority framing. Graded `context-dependent` because effect sizes vary sharply by reference-group proximity and norm alignment (Rhodes et al., 2020).

#### 23. Correspondence Bias (Fundamental Attribution Error)
- **Cluster:** Social Proof, Attribution & Authority | **Grade:** `context-dependent`
- **Foundational Paper(s):** Jones, E. E., & Harris, V. A. (1967). The attribution of attitudes. *Journal of Experimental Social Psychology*, 3(1), 1–24 ([doi:10.1016/0022-1031(67)90034-0](https://doi.org/10.1016/0022-1031(67)90034-0)); Ross, L. (1977). The intuitive psychologist and his shortcomings: Distortions in the attribution process. In *Advances in Experimental Social Psychology*, Vol. 10, 173–220 ([doi:10.1016/S0065-2601(08)60357-3](https://doi.org/10.1016/S0065-2601(08)60357-3)).
- **Key Replication / Meta-Analysis:** Gilbert, D. T., & Malone, P. S. (1995). The correspondence bias. *Psychological Bulletin*, 117(1), 21–38 ([doi:10.1037/0033-2909.117.1.21](https://doi.org/10.1037/0033-2909.117.1.21)); Malle, B. F. (2006). The actor-observer asymmetry in attribution: A (surprising) meta-analysis. *Psychological Bulletin*, 132(6), 895–919 ([doi:10.1037/0033-2909.132.6.895](https://doi.org/10.1037/0033-2909.132.6.895)).
- **Mechanism:** Observers readily infer stable internal dispositions (character, competence, intent) from another person's behavior while under-adjusting for situational constraints and incentives.
- **Why It Matters in Writing:** Dominates blame-focused commentary, leadership profiles, and incident write-ups ("team X failed because they lack discipline" rather than examining broken incentives). Graded `context-dependent` because Malle (2006) showed the closely linked *actor–observer asymmetry* largely vanishes across general events (appearing mainly for negative or hypothetical events) and correspondence bias itself varies cross-culturally.

#### 24. In-Group Favoritism
- **Cluster:** Social Proof, Attribution & Authority | **Grade:** `robust`
- **Foundational Paper(s):** Tajfel, H., Billig, M. G., Bundy, R. P., & Flament, C. (1971). Social categorization and intergroup behaviour. *European Journal of Social Psychology*, 1(2), 149–178 ([doi:10.1002/ejsp.2420010202](https://doi.org/10.1002/ejsp.2420010202)).
- **Key Replication / Meta-Analysis:** Balliet, D., Wu, J., & De Dreu, C. K. W. (2014). Ingroup favoritism in cooperation: A meta-analysis. *Psychological Bulletin*, 140(6), 1556–1581 ([doi:10.1037/a0037737](https://doi.org/10.1037/a0037737)).
- **Mechanism:** Even minimal or arbitrary social categorization induces greater trust, cooperation, and charitable interpretation toward in-group members ("us") than out-group members ("them").
- **Why It Matters in Writing:** Pronoun choice ("we" vs. "they"), tribal jargon, and out-group caricatures rapidly activate identity defenses in political, organizational, and public essays—and determine whether readers grant the author the benefit of the doubt.

#### 25. Halo Effect
- **Cluster:** Social Proof, Attribution & Authority | **Grade:** `robust`
- **Foundational Paper(s):** Thorndike, E. L. (1920). A constant error in psychological ratings. *Journal of Applied Psychology*, 4(1), 25–29 ([doi:10.1037/h0071663](https://doi.org/10.1037/h0071663)); Nisbett, R. E., & Wilson, T. D. (1977). The halo effect: Evidence for unconscious alteration of judgments. *Journal of Personality and Social Psychology*, 35(4), 250–256 ([doi:10.1037/0022-3514.35.4.250](https://doi.org/10.1037/0022-3514.35.4.250)).
- **Key Replication / Meta-Analysis:** Cooper, W. H. (1981). Ubiquitous halo. *Psychological Bulletin*, 90(2), 218–244 ([doi:10.1037/0033-2909.90.2.218](https://doi.org/10.1037/0033-2909.90.2.218)).
- **Mechanism:** A global positive or negative impression formed from one salient attribute spills over into evaluations of unrelated, independent traits without the evaluator's awareness.
- **Why It Matters in Writing:** Explains why business writing attributes every success of a high-performing company or founder to visionary leadership (and every flaw of a struggling one to poor culture), and why early polish or typos in a document disproportionately color how readers judge its underlying logic.

#### 26. Bystander Effect (Diffusion of Responsibility)
- **Cluster:** Social Proof, Attribution & Authority | **Grade:** `context-dependent`
- **Foundational Paper(s):** Darley, J. M., & Latané, B. (1968). Bystander intervention in emergencies: Diffusion of responsibility. *Journal of Personality and Social Psychology*, 8(4, Pt. 1), 377–383 ([doi:10.1037/h0025589](https://doi.org/10.1037/h0025589)).
- **Key Replication / Meta-Analysis:** Fischer, P., Krueger, J. I., Greitemeyer, T., Vogrincic, C., Kastenmüller, A., Frey, D., Heene, M., Wicher, M., & Kainbacher, M. (2011). The bystander-effect: A meta-analytic review on bystander intervention in dangerous and non-dangerous emergencies. *Psychological Bulletin*, 137(4), 517–537 ([doi:10.1037/a0023304](https://doi.org/10.1037/a0023304)).
- **Mechanism:** As the number of passive observers increases, each individual feels less personal responsibility to act and looks to others' inaction as proof that intervention is unnecessary.
- **Why It Matters in Writing:** Directly explains why group-addressed emails and memos ("Can someone update the doc by Friday?") fail compared to single-owner assignments ("@Alex, please update the doc by Friday"). Graded `context-dependent` because Fischer et al. (2011) showed the effect is robust in ambiguous/low-danger settings but significantly attenuates or reverses in unambiguously dangerous emergencies.

#### 27. Source Credibility & Authority Bias (Messenger Effect)
- **Cluster:** Social Proof, Attribution & Authority | **Grade:** `context-dependent`
- **Foundational Paper(s):** Hovland, C. I., & Weiss, W. (1951). The influence of source credibility on communication effectiveness. *Public Opinion Quarterly*, 15(4), 635–650 ([doi:10.1086/266350](https://doi.org/10.1086/266350)); Milgram, S. (1963). Behavioral study of obedience. *Journal of Abnormal and Social Psychology*, 67(4), 371–378 ([doi:10.1037/h0040525](https://doi.org/10.1037/h0040525)).
- **Key Replication / Meta-Analysis:** Pornpitakpan, C. (2004). The persuasiveness of source credibility: A critical review of five decades' evidence. *Journal of Applied Social Psychology*, 34(2), 243–281 ([doi:10.1111/j.1559-1816.2004.tb02547.x](https://doi.org/10.1111/j.1559-1816.2004.tb02547.x)); Kumkale, G. T., & Albarracín, D. (2004). The sleeper effect in persuasion: A meta-analytic review. *Psychological Bulletin*, 130(1), 143–172 ([doi:10.1037/0033-2909.130.1.143](https://doi.org/10.1037/0033-2909.130.1.143)); Kumkale, G. T., Albarracín, D., & Seignourel, P. J. (2010). The effects of source credibility in the presence or absence of prior attitudes. *Journal of Applied Social Psychology*, 40(6), 1325–1356 ([doi:10.1111/j.1559-1816.2010.00620.x](https://doi.org/10.1111/j.1559-1816.2010.00620.x)).
- **Mechanism:** Readers weight perceived expertise and trustworthiness of the messenger heavily when judging a claim, though source cues decay faster in memory than message content under specific conditions (the sleeper effect) and matter less when readers hold strong prior attitudes.
- **Why It Matters in Writing:** Explains why who delivers a memo, which citations are foregrounded, and whether an author signals domain competence vs. hidden bias strongly shape reception—and why borrowing credentials cannot rescue a weak argument among skeptical experts.

---

### Cluster 6: Time, Defaults & Friction (5 Effects)

#### 28. Status Quo Bias & Default Effect
- **Cluster:** Time, Defaults & Friction | **Grade:** `robust`
- **Foundational Paper(s):** Samuelson, W., & Zeckhauser, R. (1988). Status quo bias in decision making. *Journal of Risk and Uncertainty*, 1(1), 7–59 ([doi:10.1007/BF00055556](https://doi.org/10.1007/BF00055556)); Johnson, E. J., & Goldstein, D. (2003). Do defaults save lives? *Science*, 302(5649), 1338–1339 ([doi:10.1126/science.1091721](https://doi.org/10.1126/science.1091721)).
- **Key Replication / Meta-Analysis:** Jachimowicz, J. M., Duncan, S., Weber, E. U., & Johnson, E. J. (2019). When and why defaults influence decisions: A meta-analysis of default effects. *Behavioural Public Policy*, 3(2), 159–186 ([doi:10.1017/bpp.2018.43](https://doi.org/10.1017/bpp.2018.43)) — across 58 studies ($N = 73,675$), substantial average effect of $d = 0.68$, strongest when defaults convey endorsement or create endowment.
- **Mechanism:** Decision-makers disproportionately stick with pre-selected or existing baselines due to effort avoidance, implied endorsement by the choice architect, and perceived loss of departing from the baseline.
- **Why It Matters in Writing:** In decision memos, proposals, and UX copy, framing a recommendation as "default path unless objections are raised by Thursday" (opt-out) operates fundamentally differently from open-ended consensus requests (opt-in).

#### 29. Present Bias & Hyperbolic Discounting
- **Cluster:** Time, Defaults & Friction | **Grade:** `context-dependent`
- **Foundational Paper(s):** Ainslie, G. (1975). Specious reward: A behavioral theory of impulsiveness and impulse control. *Psychological Bulletin*, 82(4), 463–496 ([doi:10.1037/h0076860](https://doi.org/10.1037/h0076860)); Laibson, D. (1997). Golden eggs and hyperbolic discounting. *The Quarterly Journal of Economics*, 112(2), 443–478 ([doi:10.1162/003355397555253](https://doi.org/10.1162/003355397555253)).
- **Key Replication / Meta-Analysis:** Frederick, S., Loewenstein, G., & O'Donoghue, T. (2002). Time discounting and time preference: A critical review. *Journal of Economic Literature*, 40(2), 351–401 ([doi:10.1257/002205102320161311](https://doi.org/10.1257/002205102320161311)); Imai, T., Rutter, T. A., & Camerer, C. F. (2021). Meta-analysis of present-bias estimation using convex time budgets. *The Economic Journal*, 131(636), 1788–1814 ([doi:10.1093/ej/ueaa115](https://doi.org/10.1093/ej/ueaa115)).
- **Mechanism:** People disproportionately weight immediate rewards and costs relative to future ones, creating dynamic preference reversals between what they plan for tomorrow and what they do today.
- **Why It Matters in Writing:** Persuasive calls-to-action that promise distant, abstract payoffs ("better retirement in 20 years," "lower technical debt next year") lose to immediate friction unless immediate concrete benefits or pre-commitment steps are made salient. Graded `context-dependent` because Imai et al. (2021) found robust present bias in real-effort/consumption domains but much smaller, more heterogeneous estimates (and modest selective reporting) for monetary rewards.

#### 30. Choice Overload
- **Cluster:** Time, Defaults & Friction | **Grade:** `context-dependent`
- **Foundational Paper(s):** Iyengar, S. S., & Lepper, M. R. (2000). When choice is demotivating: Can one desire too much of a good thing? *Journal of Personality and Social Psychology*, 79(6), 995–1006 ([doi:10.1037/0022-3514.79.6.995](https://doi.org/10.1037/0022-3514.79.6.995)).
- **Key Replication / Meta-Analysis:** Scheibehenne, B., Greifeneder, R., & Todd, P. M. (2010). Can there ever be too many options? A meta-analytic review of choice overload. *Journal of Consumer Research*, 37(3), 409–425 ([doi:10.1086/651235](https://doi.org/10.1086/651235)); Chernev, A., Böckenholt, U., & Goodman, J. (2015). Choice overload: A conceptual review and meta-analysis. *Journal of Consumer Psychology*, 25(2), 333–358 ([doi:10.1016/j.jcps.2014.08.002](https://doi.org/10.1016/j.jcps.2014.08.002)).
- **Mechanism:** Larger assortments can depress action and satisfaction when evaluating options imposes high cognitive cost without clear preference criteria.
- **Why It Matters in Writing:** Explains why emails with five competing calls-to-action or memos offering seven unranked options stall decisions. **Crucial caveat:** Scheibehenne et al. (2010) found a near-zero *average* effect across all studies, and Chernev et al. (2015) showed choice overload emerges specifically under four moderators—high choice-set complexity, high task difficulty, low preference certainty, and a goal to minimize effort rather than browse.

#### 31. Friction, Sludge & Action-Specificity (Channel Factors)
- **Cluster:** Time, Defaults & Friction | **Grade:** `robust` *(for structural friction/action specificity; light informational nudges are `context-dependent`)*
- **Foundational Paper(s):** Leventhal, H., Singer, R., & Jones, S. (1965). Effects of fear and specificity of recommendation upon attitudes and behavior. *Journal of Personality and Social Psychology*, 2(1), 20–29 ([doi:10.1037/h0022089](https://doi.org/10.1037/h0022089)); Thaler, R. H. (2018). Nudge, not sludge. *Science*, 361(6401), 431 ([doi:10.1126/science.aau9241](https://doi.org/10.1126/science.aau9241)); Sunstein, C. R. (2020). Sludge audits. *Behavioural Public Policy*, 6(4), 654–673 ([doi:10.1017/bpp.2019.32](https://doi.org/10.1017/bpp.2019.32)).
- **Key Replication / Meta-Analysis:** DellaVigna, S., & Linos, E. (2022). RCTs to scale: Comprehensive evidence from two nudge units. *Econometrica*, 90(1), 81–116 ([doi:10.3982/ECTA18709](https://doi.org/10.3982/ECTA18709)); see also Mertens et al. (2022), *PNAS* ([doi:10.1073/pnas.2107346118](https://doi.org/10.1073/pnas.2107346118)) and Maier et al. (2022), *PNAS* ([doi:10.1073/pnas.2200300119](https://doi.org/10.1073/pnas.2200300119)).
- **Mechanism:** Seemingly minor procedural steps, ambiguities, or administrative burdens ("sludge") sharply reduce follow-through, whereas concrete, low-friction action channels convert existing intention into behavior.
- **Why It Matters in Writing:** Leventhal et al. (1965) showed that persuasive fear appeals failed to move behavior *until* paired with a specific, concrete action plan (map + clinic hours). In memos and communications, removing ambiguity from the next step consistently outperforms rhetorically "stronger" persuasion.

#### 32. Psychological Reactance
- **Cluster:** Time, Defaults & Friction | **Grade:** `robust`
- **Foundational Paper(s):** Brehm, J. W. (1966). *A Theory of Psychological Reactance*. New York: Academic Press (ISBN `978-0121298509`).
- **Key Replication / Meta-Analysis:** Rains, S. A. (2013). The nature of psychological reactance revisited: A meta-analytic review. *Human Communication Research*, 39(1), 47–73 ([doi:10.1111/j.1468-2958.2012.01443.x](https://doi.org/10.1111/j.1468-2958.2012.01443.x)).
- **Mechanism:** When a message explicitly threatens or restricts a reader's perceived freedom of choice, it triggers an intertwined state of anger and counter-arguing that motivates resistance or doing the opposite.
- **Why It Matters in Writing:** One of the highest-leverage writing diagnostics: controlling, dogmatic language ("you must," "any sensible person knows," "no excuses") triggers counter-arguing and resistance, whereas autonomy-preserving phrasing restores receptivity.

---

### Summary Tally of v1 Roster

| Cluster | Effects | `robust` | `context-dependent` |
| :--- | :---: | :---: | :---: |
| 1. Framing & Presentation | 5 | 4 | 1 |
| 2. Risk, Loss & Value | 5 | 4 | 1 |
| 3. Evidence & Probability | 5 | 3 | 2 |
| 4. Memory, Salience & Fluency | 6 | 3 | 3 |
| 5. Social Proof, Attribution & Authority | 6 | 2 | 4 |
| 6. Time, Defaults & Friction | 5 | 3 | 2 |
| **Total** | **32** | **19** | **13** |

*(Note: Zero `contested-or-failed` effects enter the active v1 canon; they are quarantined in Section 5.)*

---

## 5. Famous Myths & Replication Caveats

Many of the most frequently cited behavioral concepts in business books, newsletters, and TED talks have failed high-powered replications, collapsed under publication-bias checks, or been dramatically overgeneralized. `human-nature` should include an explicit **Myths & Caveats Registry** so the writing coach warns users when a draft relies on fragile or discredited science.

### 1. Ego Depletion ("Willpower as a Finite Muscle") — `contested-or-failed`
- **Original Claim:** Baumeister, R. F., Bratslavsky, E., Muraven, M., & Tice, D. M. (1998). Ego depletion: Is the active self a limited resource? *Journal of Personality and Social Psychology*, 74(5), 1252–1265 ([doi:10.1037/0022-3514.74.5.1252](https://doi.org/10.1037/0022-3514.74.5.1252)) — argued that exerting self-control depletes a finite mental resource (early studies reported $d \approx 0.60\text{–}1.0+$).
- **Replication Evidence:** Hagger, M. S., Chatzisarantis, N. L. D., et al. (2016). A multilab preregistered replication of the ego-depletion effect. *Perspectives on Psychological Science*, 11(4), 546–573 ([doi:10.1177/1745691616652873](https://doi.org/10.1177/1745691616652873)) across 23 labs ($N = 2,141$) found **$d = 0.04$** (indistinguishable from zero). A subsequent 36-lab adversarial collaboration—Vohs, K. D., Schmeichel, B. J., Lohmann, S., et al. (2021). A multisite preregistered paradigmatic test of the ego-depletion effect. *Psychological Science*, 32(10), 1566–1581 ([doi:10.1177/0956797621989733](https://doi.org/10.1177/0956797621989733)), $N = 3,531$—again found a non-significant **$d = 0.06$**, with Bayesian analysis favoring the null by ~4:1.
- **Coaching Takeaway:** Flag "decision fatigue / willpower battery" claims when cited as established physiological fact; distinguish subjective fatigue/motivation shifts from the discredited glucose/resource-depletion model.

### 2. Social / Elderly Behavioral Priming & Money Priming — `contested-or-failed`
- **Original Claims:** Bargh, J. A., Chen, M., & Burrows, L. (1996). Automaticity of social behavior: Direct effects of trait construct and stereotype activation on action. *Journal of Personality and Social Psychology*, 71(2), 230–244 ([doi:10.1037/0022-3514.71.2.230](https://doi.org/10.1037/0022-3514.71.2.230)) (unscrambling elderly-related words makes participants walk slower); Vohs, K. D., Mead, N. L., & Goode, M. R. (2006). The psychological consequences of money. *Science*, 314(5802), 1154–1156 ([doi:10.1126/science.1132491](https://doi.org/10.1126/science.1132491)) (subtle money cues reduce helpfulness and increase self-sufficiency).
- **Replication Evidence:** Doyen, S., Klein, O., Pichon, C.-L., & Cleeremans, A. (2012). Behavioral priming: It's all in the mind, but whose mind? *PLOS ONE*, 7(1), e29081 ([doi:10.1371/journal.pone.0029081](https://doi.org/10.1371/journal.pone.0029081)) failed to replicate elderly walking-speed priming using automated timing and showed experimenter expectancy could manufacture the effect. For money priming, Many Labs 1 (Klein et al., 2014, [doi:10.1027/1864-9335/a000178](https://doi.org/10.1027/1864-9335/a000178)) failed to replicate currency priming, and Lodder, P., Ong, H. H., Grasman, R. P. P. P., & Wicherts, J. M. (2019). A comprehensive meta-analysis of money priming. *Journal of Experimental Psychology: General*, 148(4), 688–712 ([doi:10.1037/xge0000570](https://doi.org/10.1037/xge0000570)) found severe publication bias and no compelling evidence once preregistered replications and bias adjustments are applied.
- **Coaching Takeaway:** Push back on pop-science claims that hidden background words or images subtly puppeteer complex real-world behavior.

### 3. Power Posing (Hormonal & Risk-Tolerance Claims) — `contested-or-failed`
- **Original Claim:** Carney, D. R., Cuddy, A. J. C., & Yap, A. J. (2010). Power posing: Brief nonverbal displays affect neuroendocrine levels and risk tolerance. *Psychological Science*, 21(10), 1363–1368 ([doi:10.1177/0956797610383437](https://doi.org/10.1177/0956797610383437)) — holding expansive postures for two minutes raises testosterone, lowers cortisol, and increases risk-taking.
- **Replication Evidence:** Ranehill, E., Dreber, A., Johannesson, M., Leiberg, S., Sul, S., & Weber, R. A. (2015). Assessing the robustness of power posing: No effect on hormones and risk tolerance in a large sample of men and women. *Psychological Science*, 26(5), 653–656 ([doi:10.1177/0956797614553946](https://doi.org/10.1177/0956797614553946)) found **zero effect** on hormones or behavioral risk-taking (only a small self-reported feeling of power). Simmons, J. P., & Simonsohn, U. (2017). Power posing: P-curving the evidence. *Psychological Science*, 28(5), 687–693 ([doi:10.1177/0956797616685867](https://doi.org/10.1177/0956797616685867)) found no evidential value in the broader power-posing literature; Cuddy, Schultz, & Fosse (2018, [doi:10.1177/0956797617746749](https://doi.org/10.1177/0956797617746749)) argued evidential value remained specifically for *self-reported feelings of power* (postural feedback), not hormones or behavior, while first author Dana Carney publicly disavowed the original claims.
- **Coaching Takeaway:** The hormonal and behavioral risk-taking claims are failed; only modest self-report mood/posture effects remain debated.

### 4. The Macbeth Effect (Moral Cleansing) — `contested-or-failed`
- **Original Claim:** Zhong, C.-B., & Liljenquist, K. (2006). Washing away your sins: Threatened morality and physical cleansing. *Science*, 313(5792), 1451–1452 ([doi:10.1126/science.1130726](https://doi.org/10.1126/science.1130726)) — recalling an unethical act increases desire for physical cleansing products, and handwashing relieves moral guilt.
- **Replication Evidence:** Earp, B. D., Everett, J. A. C., Madva, E. N., & Hamlin, J. K. (2014). Out, damned spot: Can the "Macbeth Effect" be replicated? *Basic and Applied Social Psychology*, 36(1), 91–98 ([doi:10.1080/01973533.2013.856792](https://doi.org/10.1080/01973533.2013.856792)) reported three failed replications; Siev, J., Zuckerman, S. E., & Siev, J. J. (2018). The relationship between immorality and cleansing: A meta-analysis of the Macbeth effect. *Social Psychology*, 49(5), 303–309 ([doi:10.1027/1864-9335/a000349](https://doi.org/10.1027/1864-9335/a000349)) found a very small overall effect heavily undermined by small-study and publication bias.
- **Coaching Takeaway:** Classic example of a clever embodied-cognition metaphor that performs well in storytelling but fails to hold up as a reliable psychological law.

### 5. Overstated Growth Mindset & Grit Claims — `contested-or-failed` *(broad/universal intervention claims; narrow targeted effects remain tiny)*
- **Original Claims:**
  - *Growth Mindset:* Blackwell, L. S., Trzesniewski, K. H., & Dweck, C. S. (2007). Implicit theories of intelligence predict achievement across an adolescent transition. *Child Development*, 78(1), 246–263 ([doi:10.1111/j.1467-8624.2007.00995.x](https://doi.org/10.1111/j.1467-8624.2007.00995.x)).
  - *Grit:* Duckworth, A. L., Peterson, C., Matthews, M. D., & Kelly, D. R. (2007). Grit: Perseverance and passion for long-term goals. *Journal of Personality and Social Psychology*, 92(6), 1087–1101 ([doi:10.1037/0022-3514.92.6.1087](https://doi.org/10.1037/0022-3514.92.6.1087)).
- **Replication & Meta-Analytic Evidence:**
  - *Growth Mindset:* Sisk, V. F., Burgoyne, A. P., Sun, J., Butler, J. L., & Macnamara, B. N. (2018), *Psychological Science*, 29(4), 549–571 ([doi:10.1177/0956797617739704](https://doi.org/10.1177/0956797617739704)) found weak correlation ($r \approx 0.10$) and tiny average intervention impact ($d \approx 0.08$). Yeager, D. S., Hanselman, P., et al. (2019), *Nature*, 573, 364–369 ([doi:10.1038/s41586-019-1466-y](https://doi.org/10.1038/s41586-019-1466-y)) found modest, targeted gains primarily among lower-achieving students in supportive school climates. However, Macnamara, B. N., & Burgoyne, A. P. (2023), *Psychological Bulletin*, 149(3–4), 133–173 ([doi:10.1037/bul0000352](https://doi.org/10.1037/bul0000352)) across 63 studies ($N = 97,672$) found $\bar{d} = 0.05$, which dropped to **statistically nonsignificant** after publication-bias adjustment (and $d = 0.02$ among highest-quality studies).
  - *Grit:* Credé, M., Tynan, M. C., & Harms, P. D. (2017). Much ado about grit: A meta-analytic synthesis of the grit literature. *Journal of Personality and Social Psychology*, 113(3), 492–511 ([doi:10.1037/pspp0000102](https://doi.org/10.1037/pspp0000102)) across 88 samples ($N = 66,807$) showed grit is largely redundant with Big Five conscientiousness and only modestly predicts performance (driven mostly by perseverance, not consistency of interest).
- **Coaching Takeaway:** Neither is a "zero-evidence hoax," but pop-management claims that brief mindset workshops or grit scores transform general performance are severely overstated relative to meta-analytic reality.

### 6. Loss Aversion Universality Debate — `context-dependent` *(caveat against universalist overclaiming)*
- **Original Claim:** Popular summaries of Kahneman & Tversky (1979, [doi:10.2307/1914185](https://doi.org/10.2307/1914185)) assert as a universal law that "losses always loom twice as large as gains" across all domains.
- **Debate & Synthesis:** Gal, D., & Rucker, D. D. (2018). The loss of loss aversion: Will it loom larger than its gain? *Journal of Consumer Psychology*, 28(3), 497–516 ([doi:10.1002/jcpy.1047](https://doi.org/10.1002/jcpy.1047)) and Yechiam, E. (2019). Acceptable losses: The debatable origins of loss aversion. *Psychological Research*, 83(7), 1327–1339 ([doi:10.1007/s00426-018-1013-8](https://doi.org/10.1007/s00426-018-1013-8)) showed that in **riskless choices**, small-stakes tasks, and non-salient settings, loss aversion frequently disappears or reverses (and many "loss aversion" examples are better explained by status quo inertia). Yet two massive empirical milestones confirm loss aversion is very real in risky choice: Ruggeri et al. (2020), *Nature Human Behaviour* ([doi:10.1038/s41562-020-0886-x](https://doi.org/10.1038/s41562-020-0886-x)) replicated 94% of Prospect Theory patterns globally, and Brown et al. (2024), *Journal of Economic Literature* ([doi:10.1257/jel.20221698](https://doi.org/10.1257/jel.20221698)) found a robust average $\lambda = 1.955$ across 607 estimates—while confirming substantial heterogeneity across domains and stakes.
- **Coaching Takeaway:** Keep loss aversion in the v1 canon, but reject universalist slogans: its strength depends heavily on stakes, risk structure, and reference-point salience.

### 7. Dishonesty & "Signing at the Top" — `contested-or-failed` *(Retracted / Fabricated Data)*
- **Original Claim:** Shu, L. L., Mazar, N., Gino, F., Ariely, D., & Bazerman, M. H. (2012). Signing at the beginning makes ethics salient and decreases dishonest self-reports in comparison to signing at the end. *Proceedings of the National Academy of Sciences (PNAS)*, 109(38), 15197–15200 ([doi:10.1073/pnas.1209746109](https://doi.org/10.1073/pnas.1209746109)) — became a flagship "behavioral nudge" cited by governments and corporations worldwide.
- **Replication & Retraction:** Kristal, A. S., Whillans, A. V., Bazerman, M. H., Gino, F., Shu, L. L., Mazar, N., & Ariely, D. (2020). Signing at the beginning versus at the end does not decrease dishonesty. *PNAS*, 117(13), 7103–7107 ([doi:10.1073/pnas.1911695117](https://doi.org/10.1073/pnas.1911695117)) failed to replicate the effect across seven studies. Subsequently, independent forensic analysis (Data Colada) uncovered fabricated data in the 2012 field study, leading to a formal **Retraction** in *PNAS* on September 13, 2021 ([doi:10.1073/pnas.2115397118](https://doi.org/10.1073/pnas.2115397118)).
- **Coaching Takeaway:** Hard block—must be flagged immediately if referenced as valid behavioral science.

### 8. Overstated Nudge Effect Sizes & Lab Scarcity Priming — `contested-or-failed` *(for inflated academic nudge expectations & lab scarcity priming)*
- **Nudges at Scale vs. Published Meta-Analyses:** Mertens, S., Herberz, M., Hahnel, U. J. J., & Brosch, T. (2022), *PNAS* ([doi:10.1073/pnas.2107346118](https://doi.org/10.1073/pnas.2107346118)) reported a medium average nudge effect ($d = 0.45$). However, Maier, M., Bartoš, F., Stanley, T. D., Shanks, D. R., Harris, A. J. L., & Wagenmakers, E.-J. (2022), *PNAS* ([doi:10.1073/pnas.2200300119](https://doi.org/10.1073/pnas.2200300119)) re-analyzed the exact dataset and found **no evidence for nudging on average after adjusting for publication bias**. Concurrently, DellaVigna, S., & Linos, E. (2022), *Econometrica*, 90(1), 81–116 ([doi:10.3982/ECTA18709](https://doi.org/10.3982/ECTA18709)) examined 126 real-world government nudge-unit RCTs and found an average impact of **1.4 percentage points** (~8% relative lift)—roughly **one-sixth** of the **8.7 percentage points** (~33% lift) reported in academic journal publications.
- **Lab Scarcity Priming:** While classic supply-and-demand scarcity valuation (Worchel, Lee, & Adewole, 1975, *JPSP*, [doi:10.1037/0022-3514.32.5.906](https://doi.org/10.1037/0022-3514.32.5.906)) and real economic poverty constraints are meaningful, the broader experimental "scarcity mindset priming" literature sparked by Shah, A. K., Mullainathan, S., & Shafir, E. (2012), *Science*, 338(6107), 682–685 ([doi:10.1126/science.1222426](https://doi.org/10.1126/science.1222426)) fared poorly under audit: O'Donnell, M., Dev, A. S., Antonoplis, S., et al. (2021), *PNAS*, 118(44), e2103313118 ([doi:10.1073/pnas.2103313118](https://doi.org/10.1073/pnas.2103313118)) attempted 20 replications and found **only 4 of 18 originally significant studies replicated** in the same direction (with 80% of replication effect sizes smaller than originals, prompting subsequent methodological debate and a formal PNAS correction).
- **Coaching Takeaway:** Nudges are real (especially structural defaults and friction removal), not magic—expect single-digit percentage-point shifts at scale, and treat lab-primed "scarcity mindset" claims with high skepticism.

---

## 6. Taxonomy & Schema Extensibility (Keeping v1 Pure While Supporting Phase 3+)

`human-nature` v1 is intentionally scoped to **empirical behavioral science & behavioral economics**, while future phases (Phase 3+) may incorporate non-behavioral mental models (e.g., systems thinking, game theory, statistical reasoning, strategy, or rhetorical fallacies). The risk in mixed mental-model libraries is **epistemic flattening**—putting an empirically replicated cognitive bias (like anchoring) in the same undifferentiated bucket as an informal proverb (like Hanlon's Razor) or a normative debate fallacy (like straw man).

To keep the schema cleanly extensible without diluting v1's scientific rigor, each knowledge-base entry should separate **domain**, **epistemic model**, and **evidence status**:

```yaml
id: anchoring-and-adjustment
name: Anchoring & Insufficient Adjustment
domain: behavioral-science          # v1: behavioral-science | behavioral-economics
                                    # Phase 3+: systems-thinking | strategy | logic-rhetoric | statistics
cluster: framing-and-presentation   # Functional cluster within domain
epistemic_type: empirical-effect    # empirical-effect | formal-model | heuristic-principle | rhetorical-fallacy
evidence_grade: robust              # Required when epistemic_type == empirical-effect:
                                    # robust | context-dependent | contested-or-failed
                                    # (null / n-a for formal-model or normative fallacy in Phase 3+)
boundary_conditions:                # Mandatory for context-dependent; optional for robust
  - "Group-level effect is large and uniform; individual susceptibility traits are unreliable (Röseler et al., 2022)."
mechanism: "..."
writing_manifestations:             # Shared interface used by both writing-coach skill and Phase 2 browser plugin
  - "Unanchored or extreme opening figures setting comparison baselines"
sources:
  foundational:
    - citation: "Tversky & Kahneman (1974), Science"
      doi: "10.1126/science.185.4157.1124"
  replication_or_meta:
    - citation: "Klein et al. (2014), Many Labs 1, Social Psychology"
      doi: "10.1027/1864-9335/a000178"
last_audited: "2026-12"
```

### Why This Schema Scales Cleanly
1. **Strict v1 Enforcement:** Validation rules can require `domain in {behavioral-science, behavioral-economics}` and `epistemic_type == empirical-effect` (with verified foundational + replication/meta-analysis DOIs) for every v1 entry.
2. **Quarantined Myths Registry:** Entries with `evidence_grade: contested-or-failed` live in the exact same schema (with `usage_mode: warn-on-citation` instead of `recommend`), allowing both the writing coach and the Phase 2 browser plugin to detect and annotate discredited pop-psych claims in real time.
3. **Zero Epistemic Dilution in Phase 3+:** Adding formal models (e.g., *Goodhart's Law*, *Tragedy of the Commons*) or rhetorical fallacies later requires only adding new `domain` and `epistemic_type` enum values—never forcing non-empirical concepts into fake replication grades or weakening the empirical bar for behavioral science claims.
