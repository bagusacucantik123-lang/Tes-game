# Mesh Animation Checkpoint Update

## Changes in this checkpoint
- Added idle float and slow yaw rotation to GLB monster models instantiated in the showcase.
- Added subtle vertical bob and slow display rotation to the four GLB gacha capsule display models.
- Added part-based procedural NPC movement: alternating leg/arm swing while walking, plus subtle torso/head motion while idle.
- Connected the existing NPC GLB torso and head parts to the procedural animation layer; fallback primitive characters now also have arms and use the same animation interface.
- Added a cached environment-shell activation helper for the three room GLBs; this helper is not yet wired to a player-facing scene selector.

## Important technical limitation
- NPC GLBs contain separate rigid meshes, not a true skeletal armature or skin weights. The new motion is procedural rotation of individual parts; it is not skeletal deformation and should not be described as a complete rig.
- Arm/leg pivots are the origins authored in the GLB files. Visual polish of those pivots still needs browser inspection.

## Validation performed
- Extracted inline JavaScript from the HTML and ran `node --check`: PASS.
- Confirmed the referenced GLB paths exist: see `assets/models/mesh-manifest.json`.
- Static source checks for the NPC part-animation hooks: PASS.
- Browser/WebGL runtime, visual appearance, mobile touch, save/load, and Android APK build have NOT been executed in this environment.

## Remaining work
- Add proper skeletal rigs and animation clips for NPCs and monsters.
- Wire environment selection into the UI after browser visual verification of room shell scale/orientation/collision.
- Upgrade the staged capsule reveal into a physically split 3D capsule with animated shell halves and particle effects.
- Perform browser and Android device QA.
