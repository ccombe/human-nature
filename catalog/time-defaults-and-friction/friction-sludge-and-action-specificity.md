---
id: friction-sludge-and-action-specificity
name: "Friction, Sludge & Action-Specificity (Channel Factors)"
aliases:
  - "Sludge"
  - "Channel Factors"
  - "Behavioral Friction"
  - "Action Specificity"
domain: behavioral-economics
cluster: time-defaults-and-friction
epistemic_type: empirical-effect
evidence_grade: robust
usage_mode: coach-and-decode
lenses:
  - debias
  - decode
  - apply-ethically
mechanism_debated: false
effect_attenuation: true
thinkers:
  - "Howard Leventhal"
  - "Richard Thaler"
  - "Cass Sunstein"
  - "Stefano DellaVigna"
  - "Elizabeth Linos"
books:
  - "Cass Sunstein — Sludge: What Stops Us from Getting Things Done and What to Do about It (2021)"
  - "Richard Thaler & Cass Sunstein — Nudge: The Final Edition (2021)"
  - "Katy Milkman — How to Change (2021)"
pairings:
  - status-quo-and-default-effect
  - present-bias
  - bystander-effect
  - inflated-nudge-and-scarcity-priming
linguistic_cues:
  - "High-emotion persuasion ('this is urgent and critical!') paired with zero concrete instructions on where, when, or how to act"
  - "Asymmetric administrative friction ('sign up in one click; cancel by calling support Mon-Fri 9-4')"
  - "Multi-hop instructions forcing readers to hunt across separate links, logins, or forms to complete a simple step"
  - "Vague action verbs ('reach out', 'coordinate', 'prioritize') replacing a concrete channel (exact link, pre-filled template, time window)"
boundary_conditions:
  - "Structural friction removal and concrete action channels reliably move behavior, whereas light informational wording nudges alone average just ~1.4 percentage points at scale (DellaVigna & Linos, 2022) and show severe publication bias in academic meta-analyses (Maier et al., 2022)."
  - "Adding deliberate friction ('speed bumps') can be protective in high-stakes, irreversible actions (e.g., wire transfers, deleting production databases), whereas hidden friction on cancellations or benefits is harmful sludge (Sunstein, 2020)."
sources_foundational:
  - "Leventhal, H., Singer, R., & Jones, S. (1965). Effects of fear and specificity of recommendation upon attitudes and behavior. Journal of Personality and Social Psychology, 2(1), 20-29. https://doi.org/10.1037/h0022089"
  - "Thaler, R. H. (2018). Nudge, not sludge. Science, 361(6401), 431. https://doi.org/10.1126/science.aau9241"
  - "Sunstein, C. R. (2020). Sludge audits. Behavioural Public Policy, 6(4), 654-673. https://doi.org/10.1017/bpp.2019.32"
sources_replication:
  - "DellaVigna, S., & Linos, E. (2022). RCTs to scale: Comprehensive evidence from two nudge units. Econometrica, 90(1), 81-116. https://doi.org/10.3982/ECTA18709"
  - "Maier, M., Bartoš, F., Stanley, T. D., Shanks, D. R., Harris, A. J. L., & Wagenmakers, E.-J. (2022). No evidence for nudging after adjusting for publication bias. Proceedings of the National Academy of Sciences, 119(31), e2200300119. https://doi.org/10.1073/pnas.2200300119"
last_audited: "2026-12"
---

# Friction, Sludge & Action-Specificity (Channel Factors)

## Mechanism
Small procedural hurdles, ambiguous next steps, or administrative hoops (**sludge**) dramatically suppress follow-through even among people who already agree with your message (Thaler, 2018; Sunstein, 2020). Conversely, pairing motivation with an explicit, low-friction **channel factor**—exact location, link, time, and first step—converts latent intention into action. In Leventhal, Singer, and Jones's (1965) classic study, cranking up fear about tetanus changed *attitudes* without moving vaccination rates (3%), whereas adding a simple campus map and clinic hours lifted vaccination nearly tenfold (28%), regardless of fear level.

## Everyday Language Cues
- **All persuasion, no channel:** Five paragraphs arguing why a policy matters, ending with *"please take action soon"* and no link, form, or template.
- **Asymmetric sludge:** Effortless enrollment copy (*"Join in 10 seconds!"*) paired with buried, multi-step exit instructions (*"submit a notarized request 30 days prior"*).
- **Scavenger-hunt memos:** Telling busy readers *"check the Q3 folder in Drive and locate the updated sheet"* instead of linking directly to the exact tab.
- **Hype over mechanics:** Over-polishing emotional adjectives while leaving the reader unsure *what* to click or *how long* the step takes.

## Boundary Conditions & Ethical Line
Keep the replication nuance sharp: **structural friction removal and action-specificity are robust**, while purely cosmetic wording nudges are routinely overhyped—DellaVigna and Linos (2022) found government nudge-unit RCTs averaged **1.4 percentage points** at scale (one-sixth of published academic averages), and Maier et al. (2022) documented heavy publication bias in nudge meta-analyses. **Ethical line:** removing unnecessary sludge—or adding transparent "protective friction" before irreversible, high-stakes actions—serves the user; deploying asymmetric sludge to trap subscribers or block legitimate benefits is predatory (Sunstein, 2020).

## Real-World Examples
- **Tetanus clinic maps:** Students who received a map and clinic schedule acted at vastly higher rates than students given terrifying medical warnings without logistics (Leventhal et al., 1965).
- **Subscription cancellation sludge:** Services that allow one-click online signup but require a phone call during business hours to cancel exploit friction to retain reluctant payers.
- **Internal tooling & surveys:** Embedding a one-click pre-filled form link and stating *"takes 90 seconds"* routinely outperforms three reminder emails urging employees to *"prioritize sharing feedback."*

## Before & After Rewrites
- **Before (High urgency, zero channel):** "Security is everyone's top priority! Failure to enroll in hardware MFA puts our entire customer base at risk. Please make sure you set this up ASAP."
- **After (Specific, low-friction channel):** "Please enable hardware MFA before Friday (takes 3 minutes): 1) plug in your YubiKey, 2) open `sso.internal/mfa-setup`, and 3) click *Register Key*. If you need a key mailed, reply with your desk/address and IT ships one today."
- **Before (Sludgy customer policy):** "To manage billing preferences, contact our retention specialists via the account portal inquiry queue."
- **After (Symmetric, transparent access):** "Cancel or pause anytime in two clicks at *Settings > Billing > Cancel Plan*—no phone call required."

## Socratic Coaching Questions
- Suppose your reader is already 100% convinced by paragraph two—what exact friction could still stop them from acting in the next 60 seconds?
- Have you supplied the exact link, time estimate, and concrete first step, or are you trying to overpower missing logistics with louder persuasion?
- Is there any asymmetric friction in your process—easy to enter, hard to exit—that fails a "sludge audit"?

## Primary Sources & Further Reading
- Leventhal, H., Singer, R., & Jones, S. (1965). Effects of fear and specificity of recommendation upon attitudes and behavior. *Journal of Personality and Social Psychology*, 2(1), 20–29. [doi:10.1037/h0022089](https://doi.org/10.1037/h0022089)
- Thaler, R. H. (2018). Nudge, not sludge. *Science*, 361(6401), 431. [doi:10.1126/science.aau9241](https://doi.org/10.1126/science.aau9241)
- Sunstein, C. R. (2020). Sludge audits. *Behavioural Public Policy*, 6(4), 654–673. [doi:10.1017/bpp.2019.32](https://doi.org/10.1017/bpp.2019.32)
- DellaVigna, S., & Linos, E. (2022). RCTs to scale: Comprehensive evidence from two nudge units. *Econometrica*, 90(1), 81–116. [doi:10.3982/ECTA18709](https://doi.org/10.3982/ECTA18709)
- Maier, M., Bartoš, F., Stanley, T. D., Shanks, D. R., Harris, A. J. L., & Wagenmakers, E.-J. (2022). No evidence for nudging after adjusting for publication bias. *PNAS*, 119(31), e2200300119. [doi:10.1073/pnas.2200300119](https://doi.org/10.1073/pnas.2200300119)
- Sunstein, C. R. (2021). *Sludge: What Stops Us from Getting Things Done and What to Do about It*. MIT Press.
