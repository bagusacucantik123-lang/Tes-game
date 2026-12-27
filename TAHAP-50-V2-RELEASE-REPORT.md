# Tahap 50 — V2.0 Release Package Preparation

## Delivered
- Added release package README with web play, Android local build, and Android-phone/GitHub Actions instructions.
- Added `.github/workflows/android-debug-apk.yml` to build a Capacitor debug APK in GitHub Actions and upload it as a 14-day artifact.
- Workflow supports manual `workflow_dispatch` and pushes to `main` / `master`.
- Kept original game, assets, and project reports in the checkpoint archive.

## Verification in this environment
- Stage 49 ZIP integrity: passed before editing.
- `node scripts/verify-release.mjs`: **11/11 passed** on Stage 49 source.
- Release workflow YAML/source created and reviewed; not run on GitHub from this environment.
- APK: **not built here**.
- Device install/play test: **not performed**.

## Known release blockers / caveats
- GitHub Actions first run is required to confirm remote APK build.
- Prior Final QA report notes 2 multiplayer/social test suites blocked by incomplete `ws` dependency.
- CDN-dependent libraries/resources mean fully offline startup is not guaranteed.
- This is a development/debug release package, not a signed store-ready release.

## Status
V2.0 release development package assembled; remote APK build and physical-device QA remain pending.
