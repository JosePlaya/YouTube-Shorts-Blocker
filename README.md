# YouTube Shorts Blocker (Chrome Extension)

Blocks/Removes YouTube “Shorts” tiles/shelves from the YouTube website and provides a toolbar toggle to enable/disable the blocker.

> Manifest V1 – Content Script + Popup Toggle.

## Features
- Removes Shorts shelves/tiles from YouTube Home (and most feeds where Shorts are rendered as `/shorts/...` links).
- Optional redirect when navigating to `/shorts/*` (can be disabled in code).
- Popup toggle (ON/OFF) persisted with `chrome.storage.local`.

## Screenshots
Add your screenshots here:
- `docs/images/screenshot-toolbar.png`
- `docs/images/screenshot-popup.png`

## Install (Developer Mode)
1. Download/clone this repository.
2. Open `chrome://extensions/`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the project folder
6. Open https://www.youtube.com and click the extension icon to toggle.

## Build / Packaging
This project currently ships as plain files (no bundler):
- Source: `src/`
- Optional package output: `dist/` (not required)

To package for distribution:
1. Ensure `manifest.json` and assets are correct.
2. Use Chrome’s **Pack extension** feature or zip the `manifest.js`+`src/` folder.

## Configuration
### Redirect when opening Shorts
In `src/content.js`, the function `kickOutIfInShorts()` redirects to Home when URL starts with `/shorts/`.
You can comment it out if you only want to hide Shorts in feeds.

## Permissions
- `storage`: to persist the enabled/disabled state.

## Troubleshooting
- If the toggle “resets” after refresh, make sure you pressed **Reload** in `chrome://extensions/` after editing `manifest.json`.
- YouTube is a SPA; the extension uses MutationObserver and URL change detection.

## Roadmap (optional)
- [ ] Options page (fine-grained rules by route)
- [ ] Badge ON/OFF and icon grayscale when disabled
- [ ] Firefox port (MV3 differences)

## Contributing
PRs welcome. Please open an issue describing the change and include reproducible steps if it’s a bug.

## License
MIT