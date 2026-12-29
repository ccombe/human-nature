// SPDX-License-Identifier: MIT
// MV3 service worker: side panel activation, right-click context menus,
// and lightweight message relay between active tab highlights and the side panel.

import type { PendingIntent, RuntimeBroadcastMessage } from "./types.js";

const MENU_ANALYZE_SELECTION = "hn-analyze-selection";
const MENU_ANALYZE_PAGE = "hn-analyze-page";

function registerContextMenus(): void {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ANALYZE_SELECTION,
      title: "Analyze selection with human-nature",
      contexts: ["selection"],
    });
    chrome.contextMenus.create({
      id: MENU_ANALYZE_PAGE,
      title: "Analyze page with human-nature",
      contexts: ["page"],
    });
  });
}

chrome.runtime.onInstalled.addListener(() => {
  registerContextMenus();
  chrome.sidePanel?.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
});

chrome.runtime.onStartup.addListener(() => {
  chrome.sidePanel?.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab?.id) return;
  if (
    info.menuItemId !== MENU_ANALYZE_SELECTION &&
    info.menuItemId !== MENU_ANALYZE_PAGE
  ) {
    return;
  }

  // Open side panel synchronously within the user-gesture callback.
  chrome.sidePanel?.open({ tabId: tab.id }).catch(() => {});

  // Pre-inject the page bridge immediately while the context-menu activeTab grant is fresh.
  if (tab.url && /^https?:/i.test(tab.url)) {
    chrome.scripting
      .executeScript({ target: { tabId: tab.id }, files: ["src/page-bridge.js"] })
      .catch(() => {});
  }

  const intent: PendingIntent = {
    mode: info.menuItemId === MENU_ANALYZE_SELECTION ? "selection" : "page",
    selectionText: info.selectionText ?? "",
    tabId: tab.id,
    url: tab.url ?? info.pageUrl ?? "",
    title: tab.title ?? "",
    createdAt: Date.now(),
  };

  const store = chrome.storage.session ?? chrome.storage.local;
  store.set({ hnPendingIntent: intent }, () => {
    const msg: RuntimeBroadcastMessage = { type: "HN_PENDING_INTENT", intent };
    chrome.runtime.sendMessage(msg).catch(() => {
      // Side panel may still be initializing; it reads hnPendingIntent on mount.
    });
  });
});

chrome.runtime.onMessage.addListener((msg: RuntimeBroadcastMessage, sender) => {
  if (msg?.type === "HN_PAGE_HIGHLIGHT_CLICKED") {
    const relay: RuntimeBroadcastMessage = {
      type: "HN_FOCUS_CARD",
      index: msg.index,
      tabId: sender?.tab?.id ?? null,
    };
    chrome.runtime.sendMessage(relay).catch(() => {});
  }
});
