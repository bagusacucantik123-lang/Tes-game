# Tahap 105 — Android APK Size & Loading Optimization

## Scope
- Added `scripts/android-size-audit.mjs` to measure the Capacitor `android-web` payload, categorize bytes by file extension, and list possible unreferenced assets for manual review.
- Audit is non-destructive: it does not delete assets or alter runtime loading behavior because asset manifest entries and dynamic JavaScript references may be used indirectly.
- Confirms packaging uses `android-web` as the configured web directory (see `capacitor.config.json` / Android preflight).

## Run
`node scripts/android-size-audit.mjs`

## QA
- Script syntax check: run during packaging.
- Audit execution: run during packaging; output records actual payload sizes and candidate list.
- Release verification and existing tests are reported separately; no claim of a real Android APK build or device benchmark is made here.

## Next
Review potential asset candidates, then consider safe image/audio compression and lazy-loading only after runtime references and visual quality are validated. Actual APK size is known only after a native Gradle build.
