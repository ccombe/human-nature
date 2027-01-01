# Chrome Web Store & Edge Add-ons Submission Guide

Everything needed to publish **`human-nature`** to the Chrome Web Store (and Microsoft Edge Add-ons Store) and automate future releases via GitHub Actions.

---

## 1. One-Time Store Setup

1. Sign in to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) with a 2FA-enabled Google account.
2. Pay the one-time **$5 USD** registration fee and verify your publisher email on the **Account** tab.
3. Build the release `.zip` locally (or download the artifact from GitHub Actions):
   ```bash
   npm test
   npm run package
   ```
   Upload `release/human-nature-v0.1.0.zip` as your initial item. *(Chrome requires the very first version to be created manually in the dashboard to mint your permanent Extension ID; all subsequent releases can publish automatically from GitHub Actions.)*

---

## 2. Store Listing Copy (Copy-Paste Ready)

- **Title:** `human-nature — Behavioral Science Writing & Reading Coach`
- **Short Summary (121 / 132 chars):**
  `Decode cognitive biases, framing effects, and replication myths in any webpage or highlighted text with inline citations.`
- **Category:** `Productivity` *(or `Education`)*
- **Language:** `English`
- **Homepage URL:** `https://github.com/ccombe/human-nature`
- **Support URL:** `https://github.com/ccombe/human-nature/issues`
- **Privacy Policy URL:** `https://github.com/ccombe/human-nature/blob/main/extension/PRIVACY.md`

### Detailed Description
```text
Spot cognitive biases, framing effects, and debunked pop-psychology claims on any webpage — or coach your own drafts — backed by peer-reviewed papers and explicit replication grades.

WHAT HUMAN-NATURE DOES
• Inline HTML Highlights & Citation Popovers: Scan any article or highlighted passage to mark matched quotes directly on the page with color-coded evidence badges (Robust, Context-Dependent, or Myth) and numbered [1] reference pills.
• Clickable Findings Index: Jump straight between the Side Panel index, detailed mechanism cards, and highlighted passages on the page.
• Replication-Graded Knowledge Base (44 Entries): Built-in searchable offline catalog of 36 empirical behavioral science & behavioral economics effects plus 8 quarantined replication myths (including ego depletion, power posing, social priming, and the retracted "signing at the top" honesty study) — every entry linked to primary and replication DOIs.
• Three Coaching Lenses + Socratic Mode:
  - Decode: Expose anchors, relative-risk framing, social-proof levers, and sludge in articles you read.
  - De-bias: Audit your own drafts for unintended heuristics with lightweight, voice-preserving rewrites.
  - Apply Ethically: Improve clarity and action-specificity without deceptive dark patterns.
  - Socratic Mode: Hides bias names behind probing questions so you sharpen your own judgment first.
• Right-Click Activation: Highlight any paragraph on a webpage and right-click "Analyze selection with human-nature."

PRIVACY-FIRST & ON-DEVICE BY DEFAULT
• Works with zero API key using Chrome Built-in AI (Gemini Nano / Prompt API) on-device plus an instant offline pre-scanner.
• Need help enabling Chrome Built-in AI on desktop Chrome 138+? Step-by-step setup & troubleshooting guide (including chrome://flags, chrome://components, and chrome://on-device-internals) is built right into the Side Panel and documented at https://github.com/ccombe/human-nature/blob/main/docs/chrome-built-in-ai-setup.md.
• Optional Bring-Your-Own-Key (BYOK) support for OpenAI, Anthropic (Claude), Google Gemini, or local Ollama — keys stay in local browser storage and requests go directly from your browser to your selected provider.
• No backend server, no browsing history tracking, no ads, and no upfront <all_urls> permission.
• 100% open source (MIT): https://github.com/ccombe/human-nature
```

---

## 3. Store Visual Assets (All Pre-Generated & Exact Dimensions)

- **Store Icon (`128×128`):** `extension/icons/icon-128.png`
- **Small Promo Tile (`440×280`):** `store-assets/small-promo-440x280.png`
- **Screenshots (`1280×800`, upload all 4):**
  1. `store-assets/screenshot-1-inline-highlights.png` — Inline color-coded highlights (`[1]`, `[2]`, `[3]`), citation popover with DOI, Chrome Built-in AI status, and clickable **Jump to highlight** index.
  2. `store-assets/screenshot-2-debias-rewrites.png` — **De-bias** coaching lens with voice-preserving rewrites, trade-offs, verified DOIs, and right-click *"Analyze selection with human-nature"*.
  3. `store-assets/screenshot-3-catalog-explorer.png` — Searchable offline **Catalog (44)** with `robust`, `context-dependent`, and `myth` grades + boundary conditions.
  4. `store-assets/screenshot-4-socratic-and-privacy.png` — **Socratic Mode** coaching preview + local-first Chrome Built-in AI & optional BYOK Settings.
  *(Regenerate anytime with `node scripts/generate-store-screenshots.mjs`.)*

---

## 4. Privacy Practices & Permission Justifications

Enter these exact answers on the **Privacy practices** tab in the Developer Dashboard:

- **Single Purpose Description:**
  > Analyzes user-selected text or the active webpage on demand to identify empirical cognitive biases, framing effects, and replication myths, highlighting matched quotes inline with primary academic citations.

- **Permission Justifications:**
  - **`activeTab`:** Grants temporary access to the active tab strictly when the user invokes the extension via the toolbar icon or context menu.
  - **`scripting`:** Injects the on-demand text extractor and inline `<mark>` quote highlighter into the active tab only after explicit user action.
  - **`tabs`:** Reads the active tab's URL and title so the Side Panel can display source attribution and request narrow per-site optional permission only when needed.
  - **`sidePanel`:** Renders the coaching Side Panel, clickable Findings Index, and offline 44-entry behavioral science catalog.
  - **`contextMenus`:** Adds right-click *"Analyze selection with human-nature"* and *"Analyze page with human-nature"* menu items.
  - **`storage`:** Stores user preferences and any optional BYOK API key locally in `chrome.storage.local`, and transient right-click selection triggers in `chrome.storage.session`.
  - **`host_permissions` (`api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`):** Used solely for direct browser-to-provider HTTPS requests when a user explicitly configures their own BYOK API key in Settings.
  - **`optional_host_permissions` (`https://*/*`, `http://*/*`):** Requested per-origin only on explicit user click when `activeTab` has expired on a tab or when a user configures a custom/local endpoint (such as Ollama).

- **Remote Code:** **No, I am not using remote code.** (All TypeScript is compiled locally into `extension/dist/src/*.js` and bundled inside the `.zip`.)
- **Data Usage Disclosure:**
  - Check **Website content** *(ephemeral, user-initiated analysis only; stays 100% on-device in Chrome Built-in AI and Offline Pre-Scan modes, or sent directly to the user's chosen BYOK API provider)*.
  - Certify all **Limited Use** declarations (no selling data, no ads, no unrelated use, no creditworthiness use).

---

## 5. Automated GitHub Actions Build & Release Setup

Two workflows are already configured in `.github/workflows/`:

1. **[`ci.yml`](../.github/workflows/ci.yml)** *(runs on every push & PR to `main`)*:
   - Runs `npm test` (strict `tsc --noEmit` + 44-entry catalog validation + `extension/dist/` build + all 8 test suites).
   - Runs `npm run package` and uploads `release/human-nature-v<version>.zip` as a build artifact.
2. **[`release-extension.yml`](../.github/workflows/release-extension.yml)** *(runs on pushing a version tag like `v0.1.0`, or manual dispatch)*:
   - Verifies the tag matches `extension/manifest.json` and `package.json`.
   - Runs `npm test` and `npm run package`.
   - Publishes a **GitHub Release** with `human-nature-v<version>.zip` attached.
   - **Auto-uploads to Chrome Web Store** automatically once you configure the 4 repository secrets below (otherwise cleanly skips the CWS step without failing the GitHub Release).

### How to Enable Automated Chrome Web Store Publishing on GitHub
After your first manual upload (`v0.1.0`) gives you your Extension ID:

1. In [Google Cloud Console](https://console.cloud.google.com/), enable the **Chrome Web Store API**, create an OAuth 2.0 Desktop Client ID (`CHROME_CLIENT_ID` + `CHROME_CLIENT_SECRET`), and generate a refresh token (`CHROME_REFRESH_TOKEN`) for scope `https://www.googleapis.com/auth/chromewebstore`.
2. Add these 4 **Repository Secrets** in GitHub (*Settings → Secrets and variables → Actions*):
   - `CHROME_EXTENSION_ID`
   - `CHROME_CLIENT_ID`
   - `CHROME_CLIENT_SECRET`
   - `CHROME_REFRESH_TOKEN`
3. To ship any future release:
   ```bash
   # Bump version in package.json and extension/manifest.json, then:
   git commit -am "Release v0.1.1"
   git tag v0.1.1
   git push origin main --tags
   ```
   GitHub Actions will type-check, test, package, create the GitHub Release, upload the `.zip` to Chrome Web Store, and submit it for review automatically.

---

## 6. Microsoft Edge Add-ons Store (Free Bonus)
The exact same `release/human-nature-v<version>.zip` works unmodified in Microsoft Edge:
1. Register for free ($0) at [Microsoft Partner Center — Edge Add-ons](https://partner.microsoft.com/dashboard/microsoftedge).
2. Upload the same `.zip`, store copy, icon, and Privacy Policy URL.
