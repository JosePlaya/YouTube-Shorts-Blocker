const KEY = "enabled";

function setStatus(enabled) {
  const el = document.getElementById("status");
  el.textContent = enabled ? "Estado: ACTIVADO (bloqueando Shorts)" : "Estado: DESACTIVADO";
}

async function getEnabled() {
  const data = await chrome.storage.sync.get({ [KEY]: true });
  return Boolean(data[KEY]);
}

async function setEnabled(value) {
  await chrome.storage.sync.set({ [KEY]: Boolean(value) });

  // Notifica al content script en la pestaña activa para aplicar al tiro (sin esperar polling)
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id) {
    chrome.tabs.sendMessage(tab.id, { type: "SHORTS_BLOCKER_TOGGLE", enabled: Boolean(value) })
      .catch(() => {}); // si no hay content script en esa pestaña, ignore
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const toggle = document.getElementById("toggle");

  const enabled = await getEnabled();
  toggle.checked = enabled;
  setStatus(enabled);

  toggle.addEventListener("change", async () => {
    await setEnabled(toggle.checked);
    setStatus(toggle.checked);
  });
});