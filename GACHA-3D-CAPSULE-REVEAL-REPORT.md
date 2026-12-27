# Gacha 3D Capsule Reveal — Checkpoint Update

## Implemented
- Replaced the previous text-symbol-only capsule slot in the gacha result panel with a dedicated Three.js viewport.
- Loads and clones the existing `assets/models/gacha_capsule_mesh.glb` from the shared GLB cache; no duplicate asset download is required.
- Adds local lighting and a compact camera to display the actual polygon capsule model.
- Animates the capsule shake, then rotates the existing `capsule_top` node open and adds a subtle base movement.
- Respects `prefers-reduced-motion` by rendering the capsule without the reveal animation.
- Disposes the previous mini renderer and cancels its animation frame before mounting a replacement to reduce WebGL context/resource leaks when the modal rerenders.
- Does not change rarity selection, variant selection, inventory, market value, reputation, or save data.

## Asset inspection
The source GLB contains nodes named `world`, `capsule_body`, `capsule_top`, `capsule_base`, `capsule_window`, `capsule_emblem`, and `capsule_neck`. The top node is a separate mesh node. Its authored local pivot is used for the opening rotation; the hinge alignment has not yet been visually confirmed in a running browser.

## Validation
- Extracted inline JavaScript: `node --check` passed.
- Static source inspection: viewport mount, GLB cache usage, reduced-motion branch, renderer disposal, and top-node animation are present.
- Browser/WebGL visual test: not completed in this environment.
- Android performance and APK test: not completed.

## Remaining refinement
If visual testing shows the top rotating around an unsuitable pivot, create a hinge pivot at the capsule seam and reparent the top mesh while preserving its world transform. Also validate canvas sizing and WebGL support on target Android devices.
