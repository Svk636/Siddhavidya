# Siddhavidya
Offline practice tracker.

## Deploy on GitHub Pages
1. Create a repository and upload all these files to its root.
2. Settings > Pages > Deploy from a branch > main, / (root) > Save.
3. Open the Pages address, then use the browser's Install / Add to Home screen.

## Updating
Upload the changed files. If you add or rename files, edit FILES and raise the CACHE version in sw.js.

## Data
Stored only in the browser on each device. Export JSON from Settings regularly.

## Releasing an update
Raise APP_VERSION in index.html, version.json and CACHE in sw.js together, then upload all files to the same repository. Open apps show an Update now prompt.
