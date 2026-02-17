const KEY = "enabled";
let enabled = true;
let observer = null;
let urlTimer = null;
let lastUrl = location.href;

function log(...args) {
  // console.log("[YT Shorts Blocker]", ...args);
}

async function loadEnabled() {
  const data = await chrome.storage.sync.get({ [KEY]: true });
  enabled = Boolean(data[KEY]);
}

function removeShortsShelves(root = document) {
  const anchors = root.querySelectorAll('a[href^="/shorts/"]');
  anchors.forEach(a => {
    const shelf =
      a.closest("ytd-rich-section-renderer") ||
      a.closest("ytd-reel-shelf-renderer") ||
      a.closest("ytd-rich-shelf-renderer") ||
      a.closest("ytd-item-section-renderer");

    if (shelf) shelf.remove();
    else {
      const card =
        a.closest("ytd-rich-item-renderer") ||
        a.closest("ytd-video-renderer") ||
        a.closest("ytd-grid-video-renderer");
      if (card) card.remove();
    }
  });
}

function removeShortsItems(root = document) {
  const items = root.querySelectorAll(
    "ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer"
  );
  items.forEach(item => {
    const a = item.querySelector('a[href^="/shorts/"]');
    if (a) item.remove();
  });
}

function kickOutIfInShorts() {
  if (location.pathname.startsWith("/shorts/")) {
    location.href = "https://www.youtube.com/";
  }
}

function runBlockers(root = document) {
  if (!enabled) return;
  kickOutIfInShorts();
  removeShortsShelves(root);
  removeShortsItems(root);
}

function start() {
  if (observer) return;

  runBlockers();

  observer = new MutationObserver(mutations => {
    if (!enabled) return;
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType === 1) runBlockers(node);
      }
    }
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });

  urlTimer = setInterval(() => {
    if (!enabled) return;
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      runBlockers();
    }
  }, 500);

  log("started");
}

function stop() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  if (urlTimer) {
    clearInterval(urlTimer);
    urlTimer = null;
  }
  log("stopped");
}

// Mensajes desde popup.js (aplica instantáneo)
chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type === "SHORTS_BLOCKER_TOGGLE") {
    enabled = Boolean(msg.enabled);
    if (enabled) {
      start();
      runBlockers();
    } else {
      stop();
    }
  }
});

// Init
(async function init() {
  await loadEnabled();
  if (enabled) start();
})();