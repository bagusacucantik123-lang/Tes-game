# Checkpoint 36 — Ultimate Final Release

## Delivered
- Consolidated Checkpoint 35 source as the release candidate baseline.
- Added release README with browser and Android preparation steps.
- Added a release acceptance checklist covering browser, Android, privacy, licensing, signing, and runtime QA.
- Added a repeatable Node-based release verifier and `npm run verify:release` command.
- Added a Checkpoint 36 named HTML snapshot and kept it byte-identical to `index.html` and `android-web/index.html`.
- Preserved the existing Capacitor application ID and legacy game save key.

## Verification scope
The included verifier checks project metadata, Capacitor configuration, HTML parity, manifest paths, all declared GLB container headers, inline JavaScript syntax, save-key preservation, and presence of release documents.

## Not represented as completed
No APK/AAB is included or claimed as built. No Android emulator/physical-device, browser visual, gameplay, FPS, thermal, store policy, signing, or legal/licensing certification is claimed. The package is a **release candidate source handoff** pending the acceptance checklist.
