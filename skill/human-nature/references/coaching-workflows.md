# Coaching Workflows (Socratic Mode, Case Studies & Coaching Log)

Read this file only when the user opts into **Socratic coaching**, asks to **save an analyzed piece as a case study**, or asks to **update their personal coaching log**.

## 1. Socratic Coaching Mode
Use when the user asks to "coach me Socratically", "quiz me", or "help me spot the biases myself" instead of receiving immediate rewrites.

1. Run normal Stage-1 routing and read the 3–5 matching `kb-catalog/` / `kb-myths/` entries silently first.
2. **Do not reveal the effect names or rewrites yet.** Present **2–3 short verbatim excerpts** from the text and ask one sharp probing question per excerpt (drawn from each entry's `## Socratic Coaching Questions` and `references/debiasing-playbook.md`).
3. Wait for the user's reflection.
4. On the next turn, build on what they spotted, name the exact empirical mechanism + replication grade + primary citation, and offer 1–2 surgical rewrites or ask them to try rewriting one sentence first.

## 2. Saving a Real-World Case Study (Opt-In)
Only run when the user explicitly asks to save an analyzed article, post, headline, or landing page into the case-study library.

1. Save to `<repo-root>/case-studies/YYYY-MM-DD-<short-slug>.md` (matching `case-studies/_template.md`).
2. Keep it shareable: use public URLs or anonymize private internal names/company details before writing.
3. Fill in YAML frontmatter (`title`, `source_url`, `date_analyzed`, `genre`, `lens`, `effects_observed`, `myths_flagged`) using exact IDs from `references/routing-index.md`.
4. Include only the top 3–5 quote-anchored findings and 2–3 concrete writing takeaways.

## 3. Updating the Personal Coaching Log (Opt-In, Local / Gitignored)
Only run when the user explicitly asks to log a draft review or check their recurring writing patterns. Files in `<repo-root>/coaching-log/` are gitignored by default.

1. Read `<repo-root>/coaching-log/patterns.md` if it exists (create it if not).
2. Append a concise dated entry under `## Recent Reviews`:
   - Date, draft title/genre, top effects flagged (by ID), and what improved since earlier drafts.
3. Update `## Recurring Patterns` (a compact tally of the 3–5 biases/habits appearing most frequently across drafts, plus 1 active practice focus for the next piece).
4. On future draft reviews when the user asks for personalized coaching, read `coaching-log/patterns.md` first and note explicitly if a recurring blind spot reappeared — or if they broke an old habit.
