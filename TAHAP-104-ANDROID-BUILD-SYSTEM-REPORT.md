# TAHAP 104 — APK Build System & Android Packaging

## Implemented
- Added `scripts/android-preflight.mjs` and `npm run android:doctor` to inspect Capacitor metadata, Android web bundle, Java, Android SDK environment variables, and generated native Gradle wrapper.
- Hardened `scripts/android-build.mjs`: preflight is required, Capacitor sync runs before Gradle, and debug/release tasks are explicit.
- Added Android packaging guide with first-time Capacitor project generation, SDK/JDK requirements, build commands, APK output location, signing safety, and troubleshooting.
- Added automated contract tests for packaging configuration and build workflow.
- Preserved app ID `id.warnet.gachamonster3d`, app name, `android-web` bundle, source game, and existing save data contract.

## Verification
- Release verifier: **15/15 PASS**.
- Direct Node test run: **69/71 PASS**. The two blocked suites are multiplayer and social; both cannot import the optional `ws` dependency because `server/node_modules/ws` is not installed in this environment.
- Android preflight: Capacitor metadata and web bundle pass. Java is detected, but Android SDK environment variables and generated native project are absent.

## Explicit limitations
- The archive does not contain a generated `android/` native project. This is generated on the developer machine using `npm run android:add`.
- An APK has **not** been built or signed here. Android SDK/JDK availability and physical-device installation cannot be certified from source-only checks.
- Release signing credentials must remain local and must never be committed.
