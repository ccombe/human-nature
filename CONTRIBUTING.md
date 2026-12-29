# Contributing to `human-nature`

Contributions are welcome — especially new replication-audited behavioral effects, updated meta-analyses, anonymized/public case studies, and improvements to the writing-coach skill or browser extension.

## Adding or Updating a Knowledge-Base Entry

1. **Stay empirically grounded:** Every active entry in `catalog/` must have experimental or field-empirical evidence (`epistemic_type: empirical-effect`) with verified primary and replication/meta-analysis DOIs. Discredited or failed-to-replicate classics belong in `myths/` with `usage_mode: warn-on-citation`.
2. **Write original prose only:** Follow [`ATTRIBUTION.md`](ATTRIBUTION.md) — summarize mechanisms in your own words, never copy verbatim abstracts, book passages, or third-party bias libraries, and never paste full external articles into `case-studies/`.
3. **Validate & rebuild before opening a PR:**
   ```bash
   node scripts/build-catalog.mjs
   ```
   This checks YAML frontmatter against `schema/entry.schema.json`, verifies required Markdown sections and `pairings` links, and regenerates `dist/catalog.json` and `skill/human-nature/references/routing-index.md`.

## License

By contributing to `human-nature`, you agree that your contributions are licensed under the repository's [MIT License](LICENSE).
