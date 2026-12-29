---
id: omission-bias
name: "Omission Bias"
aliases:
  - "Action-inaction asymmetry"
  - "Commission-omission asymmetry"
  - "Doing-nothing bias"
domain: behavioral-science
cluster: risk-loss-and-value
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
  - "Ilana Ritov"
  - "Jonathan Baron"
  - "Gilad Feldman"
books:
  - "Thinking and Deciding (5th ed.) — Jonathan Baron (2023)"
  - "Nudge: The Final Edition — Richard H. Thaler & Cass R. Sunstein (2021)"
pairings:
  - status-quo-and-default-effect
  - loss-aversion
  - certainty-and-zero-risk-bias
  - framing-effect
linguistic_cues:
  - "Treating 'doing nothing' or 'waiting for more data' as a neutral, zero-cost baseline in a decision memo"
  - "Asymmetric burden of proof where a proposed change must prove near-zero risk while current ongoing harms go unquantified"
  - "Blame-focused phrasing emphasizing active disruption ('if this migration breaks checkout, it's on us') while ignoring quiet daily churn"
  - "Cautionary slogans ('first, do no harm' or 'better safe than sorry') invoked without comparing expected harm of inaction"
boundary_conditions:
  - "Preregistered meta-analysis confirms reliable omission-commission asymmetries across moral judgments and risk decisions (Yeung, Yay, & Feldman, 2022)."
  - "Attenuates when the decision-maker holds an explicit fiduciary or protective duty (e.g., safety officer, parent) where failing to intervene is itself viewed as an active breach."
  - "Making the expected harm of inaction concrete, quantified, and directly side-by-side with the risk of action significantly reduces the asymmetry."
sources_foundational:
  - "Ritov, I., & Baron, J. (1990). Reluctance to vaccinate: Omission bias and ambiguity. Journal of Behavioral Decision Making, 3(4), 263-277. https://doi.org/10.1002/bdm.3960030404"
sources_replication:
  - "Yeung, S. K., Yay, T., & Feldman, G. (2022). Action and inaction in moral judgments and decisions: Meta-analysis of omission bias omission-commission asymmetries. Personality and Social Psychology Bulletin, 48(10), 1499-1515. https://doi.org/10.1177/01461672211042315"
last_audited: "2026-12"
---

# Omission Bias

## Mechanism
People judge harms caused by an active choice (**commission**) as more blameworthy, regrettable, and unacceptable than equal—or even substantially larger—harms caused by passive inaction (**omission**; Ritov & Baron, 1990). Psychologically, action creates a vivid causal link ("my move broke it") and attracts direct social blame, whereas inaction blends invisibly into the background ("that's just what happened"). As a result, writers and organizations routinely under-act even when standing still carries a higher expected cost than moving.

## Everyday Language Cues
- **Invisible baseline costs:** Strategy memos listing three pages of risks for "Launch Feature X" and zero lines quantifying the cost of "Delay 6 months."
- **Asymmetric safety bars:** "We can't ship the automated fraud filter if it has a 0.2% false-positive rate"—ignoring that the current manual queue lets 8% of fraud through.
- **Passive-voice absolution:** Attributing losses from inaction to external weather ("churn ticked up this quarter") while attributing any stumble from a new initiative to reckless execution.
- **Deferral disguised as prudence:** "Let's hold off until we have 100% clarity," framing delay as risk-free caution rather than an active bet on the status quo.

## Boundary Conditions & Ethical Line
- **Empirical limits:** Yeung, Yay, and Feldman's (2022) preregistered meta-analysis confirmed robust omission–commission asymmetries in both moral evaluation and personal decision-making. However, the bias weakens when a role carries an explicit **duty of care** (making inaction look like negligence) or when both "Act" and "Do Not Act" are forced onto the same quantified risk table.
- **Ethical line:** **Ethical persuasion** surfaces the real, unmeasured cost of doing nothing so readers compare two actual futures rather than "risky action vs. imaginary safety." **Manipulative urgency** exaggerates the cost of waiting to rush a reader past genuine due diligence or irreversible downside risks.

## Real-World Examples
- **Ritov & Baron's vaccination study (1990):** When told a disease killed 10 in 10,000 children and a vaccine eliminated the disease while carrying a smaller side-effect fatality risk (e.g., 5 in 10,000), a striking share of respondents refused the vaccine—preferring a higher total death risk through inaction over a smaller death risk caused by their own decision.
- **Regulatory and medical approval delays:** Approving a drug that causes rare visible side effects triggers intense scrutiny and blame, whereas delaying approval of a life-saving therapy for two years causes far larger, statistically invisible mortality that rarely generates headlines.
- **Corporate "no one gets fired for waiting" culture:** Executives frequently block a pricing or infrastructure update because a visible bug on launch day is career-limiting, while quietly forfeiting millions in slow-bleed margin erosion every quarter.

## Before & After Rewrites
**1. Technical / Product Risk Memo**
- *Original:* "Rolling out automated fraud rules carries a 0.3% false-decline risk for legitimate buyers, so we recommend staying with manual review until accuracy hits 99.99%."
- *Rewrite:* "Automated rules carry a ~0.3% false-decline risk (~30 orders/month), whereas staying on manual review costs us ~$45K/month in uncaught chargebacks and 18-hour approval delays. Even accounting for support outreach on false declines, shipping now with a fast-appeal path is net positive."
- *Why it works:* Places the hidden harm of inaction right next to the visible risk of action in the exact same monthly units, ending the illusion that waiting is free.

**2. Policy & Editorial Commentary**
- *Original:* "New housing zoning reform could disrupt neighborhood traffic patterns, so city council should pause the vote indefinitely."
- *Rewrite:* "Approving zoning reform brings near-term construction and parking strain; pausing it locks in our current 4,000-unit annual shortage and rising rents. Both voting yes and doing nothing reshape the neighborhood—council should compare both sets of costs openly."
- *Why it works:* Names inaction as an active policy choice with concrete consequences rather than a neutral default.

## Socratic Coaching Questions
- What is the exact, measurable cost of doing nothing for another quarter—and is it stated in the same units as the risks of acting?
- Would you judge this trade-off differently if the current baseline were the "new proposal" and the new proposal were the status quo?
- Who bears the hidden cost if we delay, and why is their loss less visible in this draft than the risk of acting?

## Primary Sources & Further Reading
- Ritov, I., & Baron, J. (1990). Reluctance to vaccinate: Omission bias and ambiguity. *Journal of Behavioral Decision Making*, 3(4), 263–277. https://doi.org/10.1002/bdm.3960030404
- Yeung, S. K., Yay, T., & Feldman, G. (2022). Action and inaction in moral judgments and decisions: Meta-analysis of omission bias omission-commission asymmetries. *Personality and Social Psychology Bulletin*, 48(10), 1499–1515. https://doi.org/10.1177/01461672211042315
- Baron, J. (2023). *Thinking and Deciding* (5th ed.). Cambridge University Press.
