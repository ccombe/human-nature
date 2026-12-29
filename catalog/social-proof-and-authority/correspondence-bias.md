---
id: correspondence-bias
name: "Correspondence Bias (Fundamental Attribution Error)"
aliases:
  - "Fundamental Attribution Error"
  - "Dispositional Attribution Bias"
  - "Attribution Bias"
domain: behavioral-science
cluster: social-proof-and-authority
epistemic_type: empirical-effect
evidence_grade: context-dependent
usage_mode: coach-and-decode
lenses:
  - debias
  - decode
  - apply-ethically
mechanism_debated: true
effect_attenuation: false
thinkers:
  - "Edward E. Jones"
  - "Lee Ross"
  - "Daniel Gilbert"
  - "Bertram Malle"
books:
  - "Thomas Gilovich — How We Know What Isn't So (1991)"
  - "Jonathan Baron — Thinking and Deciding (5th ed., 2023)"
pairings:
  - hindsight-bias
  - halo-effect
  - in-group-favoritism
  - confirmation-bias
linguistic_cues:
  - "Character-label diagnoses ('lazy', 'complacent', 'arrogant', 'visionary') replacing concrete incentive or constraint analysis"
  - "Post-mortems blaming individual discipline or culture while omitting structural trade-offs, budgets, or deadlines"
  - "Asymmetric attribution explaining opponents' mistakes via character flaws and allies' mistakes via bad luck or pressure"
  - "Mind-reading verbs ('they deliberately ignored', 'they simply don't care') inferred solely from an observable outcome"
boundary_conditions:
  - "Strength varies cross-culturally (stronger in individualistic Western samples than in East Asian contexts that weight situational context more heavily)."
  - "The closely linked actor-observer asymmetry largely vanishes across general events and appears mainly for negative or hypothetical outcomes (Malle, 2006)."
  - "Dispositional inference drops sharply when situational constraints are made salient and cognitively easy to process (Gilbert & Malone, 1995)."
sources_foundational:
  - "Jones, E. E., & Harris, V. A. (1967). The attribution of attitudes. Journal of Experimental Social Psychology, 3(1), 1-24. https://doi.org/10.1016/0022-1031(67)90034-0"
  - "Ross, L. (1977). The intuitive psychologist and his shortcomings: Distortions in the attribution process. Advances in Experimental Social Psychology, 10, 173-220. https://doi.org/10.1016/S0065-2601(08)60357-3"
sources_replication:
  - "Gilbert, D. T., & Malone, P. S. (1995). The correspondence bias. Psychological Bulletin, 117(1), 21-38. https://doi.org/10.1037/0033-2909.117.1.21"
  - "Malle, B. F. (2006). The actor-observer asymmetry in attribution: A (surprising) meta-analysis. Psychological Bulletin, 132(6), 895-919. https://doi.org/10.1037/0033-2909.132.6.895"
last_audited: "2026-12"
---

# Correspondence Bias (Fundamental Attribution Error)

## Mechanism
Observers routinely infer stable internal dispositions—character, competence, or hidden intent—from another person's visible behavior while under-correcting for situational constraints, incentives, and roles. In Jones and Harris's (1967) classic paradigm, readers still attributed genuine pro-Castro attitudes to an essayist even when told the essayist had been *assigned* the position. Gilbert and Malone (1995) showed this happens because dispositional categorization is fast and automatic, whereas adjusting for invisible situational forces requires deliberate cognitive effort.

## Everyday Language Cues
- **Trait-noun diagnoses:** *"Complacent culture killed Company X"* or *"Sales is reckless"* with no incentive mechanism named.
- **Motivated mind-reading:** *"They refused to fix the bug because they don't care about reliability"* rather than citing staffing or competing OKRs.
- **Hero/villain compression:** Crediting a CEO's "genius" for a boom cycle or blaming an engineer's "carelessness" for an outage with missing guardrails.
- **Invisible context:** Describing someone's choice without stating what information, deadline, or penalty they faced at the time.

## Boundary Conditions & Ethical Line
Correspondence bias is `context-dependent`: Gilbert and Malone (1995) documented multiple distinct causes (invisible constraints, unrealistic expectations, cognitive load), and cross-cultural research shows it is less pronounced in holistic/collectivist cultures. Importantly, Malle's (2006) meta-analysis overturned the pop-psych cliché that people *always* blame others' character while excusing themselves via situations—that actor–observer asymmetry mostly appears for negative or hypothetical events. **Ethical line:** accounting for situational incentives does not excuse genuine misconduct; rather, separating individual agency from system design produces fairer criticism and fixes that actually prevent recurrence.

## Real-World Examples
- **Corporate post-mortems:** Describing Kodak's decline as "arrogant executives" hides the real mechanism: ~70% film margins tied division bonuses to film volume, penalizing managers who cannibalized it with digital cameras.
- **Incident reviews:** Blaming an on-call engineer for running a destructive command instead of noting that production and staging terminals shared identical prompts and lacked confirmation checks.
- **Political & policy commentary:** Explaining voter or customer resistance as "irrationality" rather than inspecting local switching costs, trust deficits, or misaligned subsidies.

## Before & After Rewrites
- **Before (Dispositional blame):** "The platform team missed the Q3 deadline because they lack urgency and discipline."
- **After (Situational + mechanistic):** "The platform team missed the Q3 deadline after absorbing three unplanned security escalations while sharing on-call rotation across four engineers—splitting escalation duty from roadmap delivery addresses the root cause."
- **Before (Company autopsy):** "Complacent culture killed Kodak."
- **After (Incentive analysis):** "Kodak's ~70% film margins created a bonus structure that penalized division leaders whenever digital products cannibalized film, stalling rollout even after Kodak invented the first digital camera."

## Socratic Coaching Questions
- If a reasonable, competent person stepped into that exact role with the same incentives and deadlines, what might have pushed them toward the same decision?
- Which character adjectives in your draft (*complacent, lazy, reckless, visionary*) are standing in for an unexamined system constraint?
- Does your proposed fix change the underlying incentives, or does it merely ask people to "try harder"?

## Primary Sources & Further Reading
- Jones, E. E., & Harris, V. A. (1967). The attribution of attitudes. *Journal of Experimental Social Psychology*, 3(1), 1–24. [doi:10.1016/0022-1031(67)90034-0](https://doi.org/10.1016/0022-1031(67)90034-0)
- Ross, L. (1977). The intuitive psychologist and his shortcomings: Distortions in the attribution process. *Advances in Experimental Social Psychology*, 10, 173–220. [doi:10.1016/S0065-2601(08)60357-3](https://doi.org/10.1016/S0065-2601(08)60357-3)
- Gilbert, D. T., & Malone, P. S. (1995). The correspondence bias. *Psychological Bulletin*, 117(1), 21–38. [doi:10.1037/0033-2909.117.1.21](https://doi.org/10.1037/0033-2909.117.1.21)
- Malle, B. F. (2006). The actor-observer asymmetry in attribution: A (surprising) meta-analysis. *Psychological Bulletin*, 132(6), 895–919. [doi:10.1037/0033-2909.132.6.895](https://doi.org/10.1037/0033-2909.132.6.895)
