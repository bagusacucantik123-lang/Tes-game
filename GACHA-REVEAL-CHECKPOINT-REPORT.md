# Gacha Capsule Reveal Checkpoint Update

## Implemented
- Added a staged visual reveal to the existing warehouse capsule-opening result: capsule shake, glowing burst, and monster pop-in.
- Added a reduced-motion fallback for users who prefer less animation.
- Kept all existing random rarity/variant selection, inventory insertion, discovery, reputation, money, and save data logic unchanged. The reveal is presentation-only.
- The animation is part of the existing gacha result panel and does not add a separate gameplay currency or alter drop rates.

## Validation performed
- Extracted inline JavaScript and ran `node --check`: PASS.
- Static source checks confirmed the reveal class, animation keyframes, and reduced-motion fallback are present.
- ZIP integrity checks are recorded after packaging below.

## Not yet verified
- Browser visual appearance, timing on actual devices, touch interaction, save/load regression, and Android APK build.
- The GLB capsule meshes still use idle display motion; this update does not add a physically split animated capsule shell or skeletal animation clip.
- Environment shell selection remains unwired because the room GLB scale/orientation/collision has not been visually verified.
