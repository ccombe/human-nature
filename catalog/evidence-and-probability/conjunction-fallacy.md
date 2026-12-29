---
id: conjunction-fallacy
name: "Conjunction Fallacy"
aliases:
  - "Linda Problem"
  - "Extension Rule Violation"
  - "Coherent Scenario Bias"
domain: behavioral-science
cluster: evidence-and-probability
epistemic_type: empirical-effect
evidence_grade: context-dependent
usage_mode: coach-and-decode
lenses:
  - debias
  - decode
  - apply-ethically
mechanism_debated: true
effect_attenuation: true
thinkers:
  - "Amos Tversky"
  - "Daniel Kahneman"
  - "Ralph Hertwig"
  - "Gerd Gigerenzer"
books:
  - "Daniel Kahneman — Thinking, Fast and Slow (2011)"
  - "Gerd Gigerenzer — Risk Savvy (2014)"
  - "Philip E. Tetlock & Dan Gardner — Superforecasting (2015)"
pairings:
  - base-rate-neglect
  - hindsight-bias
  - availability-heuristic
  - overconfidence-and-planning-fallacy
linguistic_cues:
  - "Multi-step forecasts packed with vivid, coherent causal chains presented as more plausible than a simpler parent outcome"
  - "Stacked 'and then... which will trigger...' predictions with no joint probability discount"
  - "Detailed scenario narratives ('a recession triggered by X, leading central banks to Y, causing Z') treated as the base case"
  - "Equating narrative coherence or plausibility with mathematical probability"
boundary_conditions:
  - "Effect drops sharply when questions are phrased in frequentistic terms ('out of 100 cases, how many...') rather than single-event probabilities (Hertwig & Gigerenzer, 1999)"
  - "Mechanistically debated: some violations reflect conversational pragmatics (reading 'A' as 'A and not B') rather than pure mathematical confusion"
sources_foundational:
  - "Tversky, A., & Kahneman, D. (1983). Extensional versus intuitive reasoning: The conjunction fallacy in probability judgment. Psychological Review, 90(4), 293-315. https://doi.org/10.1037/0033-295X.90.4.293"
sources_replication:
  - "Hertwig, R., & Gigerenzer, G. (1999). The 'conjunction fallacy' revisited: How intelligent inferences look like reasoning errors. Journal of Behavioral Decision Making, 12(4), 275-305. https://doi.org/10.1002/(SICI)1099-0771(199912)12:4<275::AID-BDM323>3.0.CO;2-M"
last_audited: "2026-12"
---

# Conjunction Fallacy

## Mechanism
By the extension rule of probability, the likelihood of two events occurring together, $P(A \land B)$, can never exceed the likelihood of either constituent event alone, $P(A)$. Yet Tversky & Kahneman (1983) showed that adding vivid, stereotype-consistent details (the classic "Linda is a bank teller *and* is active in the feminist movement" problem) makes a narrower conjunction feel *more* probable than the broader category alone—even among trained statisticians and geopolitical forecasters. Every extra narrative condition increases intuitive coherence while strictly shrinking mathematical probability.

## Everyday Language Cues
- **Domino-chain forecasts:** *"Inflation will spike in Q3, forcing a surprise hike that triggers a commercial real-estate selloff and halves SaaS multiples by December."*
- **Specificity-as-credibility:** Treating an elaborately scripted competitor move or macro scenario as *more* likely than the broader, unscripted risk (e.g., "a generic market slowdown").
- **Bundled product theses:** Pitching a 5-condition growth funnel (*"if enterprise buyers adopt X, migrate off Y, expand seats by 3x, and renew early..."*) without multiplying the odds across steps.
- **Plausibility–probability slippage:** Using *"makes complete sense"* or *"easy to picture"* as synonyms for *"high probability."*

## Boundary Conditions & Ethical Line
- **Boundary conditions:** Hertwig & Gigerenzer (1999) showed that the conjunction fallacy is **context-dependent**: when single-event "probability" wording is replaced with **natural frequencies** ("Out of 100 people matching Linda's description, how many are bank tellers? How many are bank tellers and feminists?"), violation rates plummet. Some participants also interpret "A" pragmatically as "A and *not* B" in conversation. Do not flag richly detailed scenarios that are explicitly labeled as *illustrative tail cases* or *stress tests* rather than base-case forecasts.
- **Ethical line:** Writers and consultants often stack vivid details to make a speculative doom-or-boom forecast feel compelling and authoritative. Ethical forecasting separates concrete illustrative paths from the broader event's actual probability.

## Real-World Examples
- **Geopolitical & macro newsletters:** Subscribers routinely rate "a major regional conflict disrupts shipping lanes and drives oil above $130" as more likely than simply "oil rises above $130 for any reason"—mirroring Tversky & Kahneman's (1983) original expert forecasting studies.
- **Startup pitch decks:** A financial model assumes four sequential wins (regulatory approval *and* enterprise partnership *and* 40% conversion *and* <5% churn) where each step has a 60% chance—yielding a joint probability of just 13% ($0.6^4$), yet the deck calls the composite scenario "likely."
- **Risk & incident planning:** Teams over-insure against one hyper-specific, movie-plot breach scenario while under-investing in broad outage resilience.

## Before & After Rewrites
- **Before (over-detailed conjunction pitched as likely):** "It's very likely that Apple launches a bundled AI hardware device this fall, undercuts subscription rivals by 50%, and forces open-source startups out of consumer devices by year-end."
- **After (decomposed probabilities):** "A major device-maker pushing bundled on-device AI this year looks likely (65%–75%). The much narrower path where Apple specifically launches new hardware, cuts prices by 50%, *and* squeezes out open-source consumer tools by December is far less probable (under 20%) because each step adds independent execution risk."

- **Before (risk memo):** "Our biggest Q4 risk is a cloud-region failure triggered by a DNS misconfiguration during Black Friday checkout."
- **After (broad parent risk + concrete example):** "Our primary Q4 risk is *any* checkout-path outage during peak holiday traffic (~15% chance across the season)—for example, a DNS misconfiguration or third-party payment timeout."

## Socratic Coaching Questions
1. How many independent conditions have to go right (or wrong) simultaneously for this scenario to happen—and what happens to your odds when you multiply them?
2. Is the broader, less cinematic outcome ("revenue slows for *any* reason") actually far more probable than the specific story you just painted?
3. If you stripped two colorful details from this forecast, would it become more probable—even if it feels less gripping?

## Primary Sources & Further Reading
- Tversky, A., & Kahneman, D. (1983). *Extensional versus intuitive reasoning: The conjunction fallacy in probability judgment*. Psychological Review, 90(4), 293–315. https://doi.org/10.1037/0033-295X.90.4.293
- Hertwig, R., & Gigerenzer, G. (1999). *The 'conjunction fallacy' revisited: How intelligent inferences look like reasoning errors*. Journal of Behavioral Decision Making, 12(4), 275–305. https://doi.org/10.1002/(SICI)1099-0771(199912)12:4<275::AID-BDM323>3.0.CO;2-M
- Budescu, D. V., Broomell, S., & Por, H.-H. (2009). *Improving communication of uncertainty in the reports of the IPCC*. Psychological Science, 20(3), 299–308. https://doi.org/10.1111/j.1467-9280.2009.02284.x
- Mellers, B., et al. (2015). *Identifying and cultivating superforecasters as a method of improving probabilistic predictions*. Perspectives on Psychological Science, 10(3), 267–281. https://doi.org/10.1177/1745691615577794
