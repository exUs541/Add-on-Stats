import { fetchDetails } from "./lib/store.js";

// The store has no CORS headers for Partner Center, so the worker fetches.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== "store-details") return false;
  fetchDetails(message.id).then(
    (details) => sendResponse({ ok: true, details }),
    (error) => sendResponse({ ok: false, error: error.message })
  );
  return true;
});
