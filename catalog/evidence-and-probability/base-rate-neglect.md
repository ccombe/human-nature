---
id: base-rate-neglect
name: "Base-Rate Neglect & Representativeness Heuristic"
aliases:
  - "Base-Rate Fallacy"
  - "Representativeness Heuristic"
  - "Prior Probability Neglect"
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
  - "Daniel Kahneman"
  - "Amos Tversky"
  - "Maya Bar-Hillel"
  - "Jonathan Koehler"
  - "Gerd Gigerenzer"
books:
  - "Daniel Kahneman — Thinking, Fast and Slow (2011)"
  - "Gerd Gigerenzer — Risk Savvy (2014)"
  - "David Spiegelhalter — The Art of Statistics (2019)"
pairings:
  - conjunction-fallacy
  - denominator-neglect
  - availability-heuristic
  - overconfidence-and-planning-fallacy
linguistic_cues:
  - "Inferring high likelihood from vivid stereotype match ('reads like a classic unicorn founder') without stating category odds"
  - "Reporting test sensitivity or hit rate ('95% accurate detector') while omitting underlying prevalence"
  - "Treating an isolated anecdote as proof of a broad trend without naming the reference-class baseline"
  - "Confusing P(evidence | hypothesis) with P(hypothesis | evidence) in medical, security, or hiring copy"
boundary_conditions:
  - "People rarely ignore base rates completely; usage rises sharply when base rates are causally relevant or explicitly linked to the task (Koehler, 1996)"
  - "Bayesian errors drop dramatically when conditional percentages are translated into natural frequencies ('out of 1,000 cases...') (Gigerenzer & Hoffrage, 1995)"
sources_foundational:
  - "Kahneman, D., & Tversky, A. (1973). On the psychology of prediction. Psychological Review, 80(4), 237-251. https://doi.org/10.1037/h0034747"
  - "Bar-Hillel, M. (1980). The base-rate fallacy in probability judgments. Acta Psychologica, 44(3), 211-233. https://doi.org/10.1016/0001-6918(80)90046-3"
sources_replication:
  - "Koehler, J. J. (1996). The base rate fallacy reconsidered: Descriptive, normative, and methodological challenges. Behavioral and Brain Sciences, 19(1), 1-17. https://doi.org/10.1017/S0140525X00041157"
  - "Gigerenzer, G., & Hoffrage, U. (1995). How to improve Bayesian reasoning without instruction: Frequency formats. Psychological Review, 102(4), 684-704. https://doi.org/10.1037/0033-295X.102.4.684"
last_audited: "2026-12"
---

# Base-Rate Neglect & Representativeness Heuristic

## Mechanism
When judging how likely a person, startup, or test result belongs to a category, readers default to **representativeness**—how closely the case resembles a vivid stereotype—while underweighting the background probability (**base rate**) of that category. Kahneman & Tversky (1973) showed that adding a brief, stereotypical personality sketch caused respondents to ignore overwhelming population odds (e.g., 30% engineers vs. 70% lawyers). Bar-Hillel (1980) demonstrated that base rates are especially neglected when they seem incidental rather than causally tied to the case. Crucially, the effect is strongly format-dependent: abstract conditional percentages invite neglect, whereas natural frequencies make prior odds transparent (Gigerenzer & Hoffrage, 1995).

## Everyday Language Cues
- **Diagnostic-accuracy headlines without prevalence:** *"Our AI fraud detector is 98% accurate!"* (uninformative when actual fraud occurs in 1 in 1,000 transactions).
- **Stereotype-driven forecasting:** *"She dropped out of Stanford and shipped a viral prototype—she's clearly the next billion-dollar founder."*
- **Inverted conditionals:** Writing *"90% of top performers work early mornings, so waking up at 5 a.m. makes you a top performer."*
- **Pallid-data omission:** Opening with a gripping single case study (Borgida & Nisbett, 1977) and jumping straight to a policy or investment conclusion without stating how common that outcome is.

## Boundary Conditions & Ethical Line
- **Boundary conditions:** Koehler's (1996) landmark review established that base-rate neglect is neither universal nor absolute: people integrate base rates when they are learned through experience, framed as causally relevant, or expressed as **natural frequencies** (e.g., "10 out of 1,000 people" instead of "1% prevalence"; Gigerenzer & Hoffrage, 1995). Do not flag personal profiles or narratives that explicitly scope themselves as illustrative rather than statistical proof.
- **Ethical line:** Omitting low base rates to make a screening tool, security alert, or investment pitch look far more predictive than it is misleads decision-makers—even when every stated percentage is technically true. Transparent writers pair accuracy metrics with concrete frequency trees.

## Real-World Examples
- **Medical & security screening copy:** A health startup advertises a "95% accurate cancer screen" for a rare condition (prevalence 1 in 1,000); with a 5% false-positive rate, roughly 50 healthy people test positive for every 1 true case detected.
- **Venture & hiring memos:** An interview debrief overweights a candidate's polished whiteboard style ("fits the Staff Engineer archetype") while ignoring the reference-class rate of how often similar hires succeed in ambiguous, early-stage teams.
- **Crime & safety journalism:** Reporting "80% of arrested suspects had played video game X" without mentioning that 80% of the entire demographic plays it too.

## Before & After Rewrites
- **Before (conditional percentages, omitted base rate):** "Our anomaly detector catches 90% of account takeovers with only a 5% false-positive rate, so every flagged login should be immediately locked."
- **After (natural frequencies with base rate):** "Out of 10,000 logins, roughly 10 are real takeovers and 9,990 are legitimate. Our detector catches 9 of the 10 real attacks, but also flags about 500 legitimate users—so flagged logins should trigger a fast MFA check rather than an automatic lockout."

- **Before (representativeness leap):** "Their founder has the exact gritty, product-obsessed profile of every breakout SaaS CEO, making Series B graduation highly likely."
- **After (outside-view base rate anchored):** "Only about 25% of seed-stage SaaS companies reach Series B; while this founder's retention metrics put them in the top quartile so far, enterprise sales cycles remain the key hurdle."

## Socratic Coaching Questions
1. Before weighing what makes this individual case feel typical or special, what is the base rate—how often does this outcome occur in the broader reference class?
2. If you rewrite these percentages as natural frequencies out of 1,000 cases, how many false positives appear alongside each true positive?
3. Are you confusing how often *outcome A produces signal B* with how often *signal B predicts outcome A*?

## Primary Sources & Further Reading
- Kahneman, D., & Tversky, A. (1973). *On the psychology of prediction*. Psychological Review, 80(4), 237–251. https://doi.org/10.1037/h0034747
- Bar-Hillel, M. (1980). *The base-rate fallacy in probability judgments*. Acta Psychologica, 44(3), 211–233. https://doi.org/10.1016/0001-6918(80)90046-3
- Gigerenzer, G., & Hoffrage, U. (1995). *How to improve Bayesian reasoning without instruction: Frequency formats*. Psychological Review, 102(4), 684–704. https://doi.org/10.1037/0033-295X.102.4.684
- Koehler, J. J. (1996). *The base rate fallacy reconsidered: Descriptive, normative, and methodological challenges*. Behavioral and Brain Sciences, 19(1), 1–17. https://doi.org/10.1017/S0140525X00041157
- Borgida, E., & Nisbett, R. E. (1977). *The differential impact of abstract vs. concrete information on decisions*. Journal of Applied Social Psychology, 7(3), 258–271. https://doi.org/10.1111/j.1559-1816.1977.tb00750.x
