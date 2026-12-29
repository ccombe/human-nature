---
id: framing-effect
name: "Framing Effect (Equivalence & Attribute Framing)"
aliases:
  - "Risky-choice framing"
  - "Attribute framing"
  - "Goal framing"
  - "Gain-loss framing"
domain: behavioral-science
cluster: framing-and-presentation
epistemic_type: empirical-effect
evidence_grade: robust
usage_mode: coach-and-decode
lenses:
  - debias
  - decode
  - apply-ethically
mechanism_debated: false
effect_attenuation: false
thinkers:
  - "Amos Tversky"
  - "Daniel Kahneman"
  - "Irwin Levin"
  - "James Druckman"
books:
  - "Thinking, Fast and Slow — Daniel Kahneman (2011)"
  - "Thinking and Deciding (5th ed.) — Jonathan Baron (2023)"
  - "Alchemy — Rory Sutherland (2019)"
pairings:
  - loss-aversion
  - denominator-neglect
  - mental-accounting
  - certainty-and-zero-risk-bias
linguistic_cues:
  - "Single-valence proportions without their complement ('92% uptime' with no mention of 8% failure rate)"
  - "Asymmetric option labels in a memo (gain wording for the favored choice, loss wording for the rival)"
  - "Loss-oriented urgency CTAs ('Don't lose $4,200/year') paired with no baseline comparison"
  - "Unilateral emphasis framing that highlights one value axis ('public safety' or 'free speech') while omitting the trade-off"
boundary_conditions:
  - "Risky-choice, attribute, and goal framing engage different mechanisms; attribute framing is the most consistent, while goal-framing gain/loss advantages vary by behavior type (Levin et al., 1998; Gallagher & Updegraff, 2012)."
  - "Competitive counter-framing—exposing readers to both opposing frames—substantially dampens unilateral framing shifts (Chong & Druckman, 2007)."
  - "High prior issue familiarity and explicit analytical deliberation attenuate preference reversals."
sources_foundational:
  - "Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. Science, 211(4481), 453-458. https://doi.org/10.1126/science.7455683"
  - "Levin, I. P., Schneider, S. L., & Gaeth, G. J. (1998). All frames are not created equal: A typology and critical analysis of framing effects. Organizational Behavior and Human Decision Processes, 76(2), 149-188. https://doi.org/10.1006/obhd.1998.2804"
sources_replication:
  - "Klein, R. A., et al. (2014). Investigating Variation in Replicability: A 'Many Labs' Replication Project. Social Psychology, 45(3), 142-152. https://doi.org/10.1027/1864-9335/a000178"
  - "Steiger, A., & Kühberger, A. (2018). A meta-analytic re-appraisal of the framing effect. Zeitschrift für Psychologie, 226(1), 45-55. https://doi.org/10.1027/2151-2604/a000321"
  - "Chong, D., & Druckman, J. N. (2007). Framing theory. Annual Review of Political Science, 10, 103-126. https://doi.org/10.1146/annurev.polisci.10.072805.103054"
last_audited: "2026-12"
---

# Framing Effect (Equivalence & Attribute Framing)

## Mechanism
Describing objectively equivalent outcomes in gain terms ("90% survival") versus loss terms ("10% mortality") shifts the reader's reference point and alters both risk appetite and valence evaluation. Levin, Schneider, and Gaeth (1998) separate three distinct forms: **risky-choice framing** (reversing risk preferences across identical gambles), **attribute framing** (evaluating a single trait via positive vs. negative labels), and **goal framing** (highlighting gains of acting vs. losses of not acting). Beyond strict equivalence, everyday prose relies on **emphasis framing**—elevating one subset of considerations so readers weight it more heavily (Chong & Druckman, 2007).

## Everyday Language Cues
- **One-sided complements:** Reporting "98% customer satisfaction" or "85% five-year survival" while hiding the 2% escalation rate or 15% mortality.
- **Tilted option tables:** Describing Option A as "locks in $2M savings" and Option B as "accepts a $500K shortfall" when both represent comparable expected values.
- **Selective metric swaps:** Calling a fee a "cash discount" versus a "credit-card surcharge," or a layoff "headcount optimization" versus "cutting 12% of engineering."
- **Single-axis issue framing:** Presenting a zoning, AI, or privacy proposal purely through one value lens while treating the competing value as nonexistent.

## Boundary Conditions & Ethical Line
- **Empirical limits:** Bias-corrected meta-analyses confirm a reliable risky-choice effect ($d = 0.52$; Steiger & Kühberger, 2018) and strong multi-lab replication (Klein et al., 2014). However, goal-framing effects are nuanced: Gallagher and Updegraff (2012) found gain framing slightly outperformed loss framing for health prevention behaviors, refuting the myth that "loss frames always win." Balanced dual framing substantially neutralizes unilateral persuasion (Chong & Druckman, 2007).
- **Ethical line:** Every sentence requires a frame—neutrality is impossible. **Ethical framing** matches the audience's decision goal and exposes key complements on high-stakes trade-offs. **Manipulative framing** uses asymmetric valence across rival options or buries downside complements so readers choose differently than they would under transparent numbers.

## Real-World Examples
- **Tversky & Kahneman's Asian Disease problem (1981):** Switching between "200 people will be saved" and "400 people will die" flipped respondents from choosing the sure program (72%) to gambling on the risky program (78%).
- **Consumer & marketing reframing:** Ground beef labeled "75% lean" consistently tastes better and rates higher than identical beef labeled "25% fat" (Levin et al., 1998). Rory Sutherland notes how reframing a train journey around "Wi-Fi-enabled productive work time" rather than "minutes shaved off transit" transforms perceived value without laying a single mile of track.
- **Medical informed consent:** Patients consent at markedly higher rates to surgery framed as "90% survival at 30 days" than "10% mortality at 30 days," prompting modern risk-communication standards to state both figures together.

## Before & After Rewrites
**1. Clinical / Product Reliability Claim**
- *Original:* "Our new deployment pipeline achieves a 94% clean-release rate."
- *Rewrite:* "Our new deployment pipeline ships cleanly on 94 of 100 releases, with 6 requiring a rollback or hotfix."
- *Why it works:* Dual-frame symmetry preserves the positive headline while letting engineering leaders immediately weigh the operational cost of the 6% failure tail.

**2. Executive Decision Memo**
- *Original:* "Option A preserves 80% of our enterprise margin; Option B risks wiping out 20% of revenue if churn spikes."
- *Rewrite:* "Option A trades upside for predictability (80% margin floor, capped growth); Option B offers higher upside with a 20% downside tail if enterprise churn doubles."
- *Why it works:* Removes covert gain-vs.-loss asymmetry so executives compare risk profiles on an even footing instead of reacting to emotional verbs ("preserves" vs. "wiping out").

## Socratic Coaching Questions
- If you flip this proportion to its exact complement (e.g., failure rate instead of success rate), does your recommendation still feel just as compelling?
- Are your rival options described in the same emotional valence—or did your preferred choice get gain words while the alternative got loss words?
- What competing value axis would a thoughtful critic use to frame this exact same set of facts?

## Primary Sources & Further Reading
- Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. *Science*, 211(4481), 453–458. https://doi.org/10.1126/science.7455683
- Levin, I. P., Schneider, S. L., & Gaeth, G. J. (1998). All frames are not created equal: A typology and critical analysis of framing effects. *OBHDP*, 76(2), 149–188. https://doi.org/10.1006/obhd.1998.2804
- Steiger, A., & Kühberger, A. (2018). A meta-analytic re-appraisal of the framing effect. *Zeitschrift für Psychologie*, 226(1), 45–55. https://doi.org/10.1027/2151-2604/a000321
- Gallagher, K. M., & Updegraff, J. A. (2012). Health message framing effects on attitudes, intentions, and behavior: A meta-analytic review. *Annals of Behavioral Medicine*, 43(1), 101–116. https://doi.org/10.1007/s12160-011-9308-7
- Kahneman, D. (2011). *Thinking, Fast and Slow*. Farrar, Straus and Giroux.
