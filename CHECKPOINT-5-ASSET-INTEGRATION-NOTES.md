# Checkpoint 5 — Asset & Mesh Expansion

The checkpoint includes the original HTML game, 38 transparent PNG assets, and 28 GLB polygon models. The HTML and `assets/` folder must stay together.

## Run

Serve this directory with a local HTTP server or static hosting. Do not open only the HTML file after separating it from `assets/`. Three.js and GLTFLoader are currently imported from jsDelivr CDN, so an internet connection to that CDN is required.

## Included

- 28 GLB models: capsules, monsters/variants/evolution, NPCs, props/items, and three room-shell environments.
- Cached GLTFLoader model loading and cloning.
- NPC GLB model replacement with separated limb meshes and simple walk swing.
- Monster showcase selection for Normal/Foil/Holo and Evolution Stage I/II.
- Mesh instances for capsules, props, and consumables.
- PNG thumbnails/UI/fallback assets and updated manifests/catalog.

## Known limitations

- NPCs are not yet rigged with a skeletal armature or skin weights.
- Room-shell GLBs exist but are not yet used as separate selectable scenes; the game retains one shared room with three themed zones.
- Browser/WebGL, Android, gameplay regression, and save/load tests remain unverified because CDN DNS was unavailable in the validation environment.
