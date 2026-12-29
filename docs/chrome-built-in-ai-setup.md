# Chrome Built-in AI (Gemini Nano) Setup & Troubleshooting

`human-nature` uses Chrome's built-in on-device **Gemini Nano** model (via the [Prompt API / `LanguageModel`](https://developer.chrome.com/docs/ai/prompt-api)) automatically when available — giving you semantic coaching with **zero API key** and **zero data leaving your device**.

If the Side Panel says **"Chrome Built-in AI · Not enabled yet"** or on-device analysis fails, follow the steps below.

---

## 1. Requirements

Chrome's on-device model is managed by Google Chrome itself and requires:

- **Browser:** Desktop **Google Chrome 138+** (Windows, macOS, Linux, or ChromeOS).
  - *Note:* Microsoft Edge, Brave, Arc, Firefox, and mobile browsers do **not** expose Chrome's Gemini Nano `LanguageModel` API. On those browsers, use **Offline Pre-Scan**, a **BYOK API key**, or **local Ollama** (see Section 5).
- **Profile:** A standard Chrome profile (not Incognito or Guest mode, where Chrome disables on-device model downloads).
- **Storage:** At least **22 GB of free disk space** on the drive containing your Chrome profile (Chrome removes the model automatically if free space drops below its threshold).
- **Hardware:** At least **4 GB GPU VRAM** *or* **16 GB RAM with 4+ CPU cores** (you can bypass strict hardware gating during setup via the flag in Step 1 below).
- **Network:** Unmetered internet connection for the one-time **~1–2 GB** model download.

---

## 2. Enable Gemini Nano in Chrome (4 Steps)

Because Chrome blocks extensions from opening `chrome://` URLs directly, copy and paste these addresses into a new Chrome tab:

1. **Enable the on-device model manager:**
   - Open `chrome://flags/#optimization-guide-on-device-model`
   - Set it to **`Enabled BypassPerfRequirement`**
2. **Enable the Prompt API (`LanguageModel`):**
   - Open `chrome://flags/#prompt-api-for-gemini-nano`
   - Set it to **`Enabled`** *(or `Enabled Multilingual` if shown)*
3. **Fully relaunch Chrome:**
   - Click the blue **Relaunch** button at the bottom of `chrome://flags` (closing a single tab is not enough).
4. **Download / verify the model weights:**
   - Reopen the `human-nature` Side Panel and click **Re-check Availability**.
   - If the status bar shows **Ready to download**, click **Download** inside the Side Panel (progress displays live from `0%` to `100%`).
   - Alternatively, open `chrome://components`, find **Optimization Guide On Device Model**, and click **Check for update** until its version changes from `0.0.0.0` to a real version number.

---

## 3. Inspect Detailed Status (`chrome://on-device-internals`)

If Chrome still reports the model as unavailable or stuck downloading:

1. Open `chrome://on-device-internals` in a new tab.
2. Click the **Model Status** tab.
3. Check:
   - **On-device model state:** Should read `Ready` (or show active download progress).
   - **Eligibility / Criteria:** Lists the exact reason if Chrome blocked the download (e.g., low disk space, metered connection, unsupported GPU/CPU, or enterprise policy).
   - **Crash count:** If Chrome disabled the model after repeated crashes, click **Reset** (or relaunch Chrome after updating GPU drivers).

You can also open DevTools on any tab and run in the Console:
```js
await LanguageModel.availability()
```
Expected result when ready: `"available"` (or `"downloadable"` before clicking Download).

---

## 4. Common Issues & Fixes

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| Status stays **"Not enabled yet"** after setting flags | Chrome wasn't fully restarted, Chrome < 138, or using Edge/Brave | Update Chrome (`chrome://settings/help`), fully quit & relaunch Chrome, then click **Re-check Availability**. |
| `Optimization Guide On Device Model` stays at `0.0.0.0` | Waiting for first model request, metered network, or < 22 GB free disk space | Free disk space, switch off metered Wi-Fi, click **Download** in the Side Panel (to trigger `LanguageModel.create()`), then click **Check for update** in `chrome://components`. |
| Works in regular window but unavailable in Incognito | Chrome disables on-device AI downloads in Incognito/Guest profiles | Run scans in a standard Chrome profile, or use Offline Pre-Scan / BYOK. |
| Analysis times out or truncates a long article | Gemini Nano has a compact on-device context window (~4K tokens) and slower inference on CPU-only laptops | Highlight 2–5 paragraphs and click **Scan Selection** (or right-click **Analyze selection with human-nature**), or configure a cloud BYOK key in **Settings**. |
| Corporate / managed Chrome blocks download | Enterprise admin disabled `GenAILocalFoundationalModelSettings` policy | Check `chrome://policy`; if restricted, use Offline Pre-Scan or BYOK API. |

---

## 5. Alternatives (If You Don't Want to Use Gemini Nano)

`human-nature` never locks you into Chrome Built-in AI. Open the **Settings** tab in the Side Panel to pick any engine:

1. **Offline Pre-Scan (`Offline Pre-Scan only`):** Runs instantaneously in any Chromium browser (Chrome, Edge, Brave, Arc) with zero model download and zero API key — detects cited replication myths and high-precision framing/risk triggers against all 44 verified entries.
2. **BYOK Cloud API (`BYOK API / Local Ollama`):** Plug in your own **OpenAI**, **Anthropic (Claude)**, or **Google Gemini API** key for full long-article analysis and richer voice-preserving rewrites. Keys stay strictly in `chrome.storage.local` and requests go directly from your browser to the provider.
3. **Local Ollama (100% private desktop LLM):**
   - Select **Local Ollama / OpenAI-Compatible** in Settings (default `http://localhost:11434/v1/chat/completions`) and click **Save Settings** (which requests narrow permission for `http://localhost/*`).
   - If Ollama rejects browser CORS requests, start Ollama with:
     ```bash
     OLLAMA_ORIGINS="chrome-extension://*" ollama serve
     ```
