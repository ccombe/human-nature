#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Compiles extension/src/*.ts -> extension/dist/src/*.js via strict TypeScript
// and assembles all static MV3 assets into extension/dist/ ready for Chrome/Edge.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const EXT_DIR = path.join(ROOT, "extension");
const DIST_DIR = path.join(EXT_DIR, "dist");
const TSC_BIN = path.join(ROOT, "node_modules", ".bin", "tsc");

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function main() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  // 1. Strict TypeScript compile into extension/dist/src/
  execFileSync(TSC_BIN, ["-p", path.join(EXT_DIR, "tsconfig.json")], {
    cwd: ROOT,
    stdio: "inherit",
  });

  // 2. Copy static MV3 assets into extension/dist/
  for (const item of ["manifest.json", "PRIVACY.md", "sidepanel", "icons", "data"]) {
    const src = path.join(EXT_DIR, item);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing required extension asset: ${path.relative(ROOT, src)}`);
    }
    copyRecursive(src, path.join(DIST_DIR, item));
  }

  // 3. Classic-script normalization & guardrail for page-bridge.js:
  // tsc emits a trailing empty `export {};` when `import type` is used under isolatedModules.
  // Strip that empty marker and assert zero real ES import/export statements remain
  // so chrome.scripting.executeScript can inject page-bridge.js as a classic script.
  const bridgePath = path.join(DIST_DIR, "src", "page-bridge.js");
  const rawBridgeJs = fs.readFileSync(bridgePath, "utf8");
  const bridgeJs = rawBridgeJs.replace(/\r?\nexport\s*\{\s*\};\s*$/, "\n");
  if (bridgeJs !== rawBridgeJs) {
    fs.writeFileSync(bridgePath, bridgeJs, "utf8");
  }
  if (/^\s*(?:import|export)\b/m.test(bridgeJs)) {
    throw new Error(
      "extension/dist/src/page-bridge.js contains ES import/export; use `import type` only in page-bridge.ts!"
    );
  }

  console.log(`Built MV3 extension bundle -> ${path.relative(ROOT, DIST_DIR)}/`);
}

main();
