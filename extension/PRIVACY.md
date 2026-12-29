# Privacy Policy — `human-nature` Browser Extension

*Last updated: 2026-12-29*

`human-nature` is designed as a **local-first, user-initiated** behavioral science writing and reading coach.

## What Data Is Accessed — and When
- **Strictly on-demand (`activeTab`):** The extension reads text from your active browser tab **only** when you explicitly click **Scan Page**, **Scan Selection**, or right-click and choose **Analyze selection/page with human-nature**. It never runs background scrapers or monitors your browsing history.
- **Chrome Built-in On-Device AI (Gemini Nano) & Offline Pre-Scan:** All text analysis runs 100% locally inside your browser using Chrome's built-in `LanguageModel` API and the bundled open-source `catalog.json`. Zero bytes leave your device.
- **Bring-Your-Own-Key (BYOK) LLM Mode (opt-in):** If you save an API key in Settings (OpenAI, Anthropic, Google Gemini, or a local Ollama/OpenAI-compatible endpoint), the extension sends only the text you chose to analyze directly from your browser over HTTPS (or localhost) to your selected provider. `human-nature` operates **no backend server** and never sees, logs, or stores your API key or page text.

## Storage
- Extension preferences and any optional API key are stored exclusively on your device using `chrome.storage.local`.
- Temporary right-click selection triggers use ephemeral `chrome.storage.session` and are deleted immediately upon execution.

## Third-Party Content & Limited Use
- The extension never stores, caches, or republishes third-party webpage content to any remote server, and never circumvents paywalls or authentication gates.
- No personal data is ever sold, shared with advertisers or data brokers, or used to train models on our behalf. (If you enable a third-party BYOK API provider, that provider's own API data policy applies.)

## Contact & Source Code
`human-nature` is 100% open source under the MIT License:
`https://github.com/ccombe/human-nature`
