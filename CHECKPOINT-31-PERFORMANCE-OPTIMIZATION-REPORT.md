# Checkpoint 31 — Performance Optimization

## Basis
Checkpoint 30 — Audio & Immersion. Existing Three.js renderer, single animation loop, asset loader, NPC/battle systems and audio manager were retained.

## Implemented
- Added persistent Low / Medium / High graphics profiles, stored separately from game save data (`warnetGachaMonster3D_graphics_v1`).
- Profiles apply real renderer pixel-ratio caps, shadow-map enablement, directional-light shadow casting and shadow-map resolution.
- Frame pacing target follows the selected profile (30 / 45 / 60 FPS caps); this is a scheduling cap, not a measured FPS claim.
- Default selection is Low on constrained/touch devices and Medium otherwise; users can change profile from the new Grafis dock.
- Re-applies renderer size and profile on selection; existing resize/context restore paths remain in place.
- Added backup `CHECKPOINT-30-BACKUP-before-31.html`.
- Existing frustum culling defaults, model reuse, animation loop and particle lifecycle were retained; no unsafe bulk rewrite of shared geometry/material ownership was attempted.

## Compatibility invariants
- Game save key unchanged: `warnetGachaMonster3D_save_v1`.
- Save version unchanged: `SAVE_VERSION = 1`.
- Graphics preference uses a separate localStorage key.
- No second render/game loop introduced.

## Verification
- Inline JavaScript syntax: PASS (`node --check`).
- Named checkpoint and `index.html` byte-identical: PASS.
- Save key/version invariant: PASS.
- Graphics profile controls and renderer bindings present: PASS.
- GLB inventory: 28 model files retained in package.
- Browser visual/FPS profiling, GPU memory, thermal behavior and Android physical-device testing: NOT TESTED.
