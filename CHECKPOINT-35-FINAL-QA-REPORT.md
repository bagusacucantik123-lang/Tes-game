# Checkpoint 35 — Final QA & Bug Fixing

## Scope
Final source audit and targeted stability fixes for the Checkpoint 34 project.

## Fixes applied
- Added top-level save-state type validation before applying parsed data. This rejects malformed values that could overwrite numeric, boolean, string, array, or object state with incompatible types.
- Added bounds for PC records, monster inventory entries, and discovered-dex entries to reject implausibly large/corrupt payloads.
- Preserved save key and schema version (`warnetGachaMonster3D_save_v1`, version `1`) and retained backup/staging recovery.
- Fixed Android visual-viewport resize handling so the camera projection matrix is updated after aspect-ratio changes.
- Synchronized `android-web/index.html` with the active root `index.html`.

## Compatibility notes
This is a source-level QA pass. It does not claim emulator/device runtime validation, APK compilation, store signing, or measured performance.
