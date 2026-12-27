# WARNET GACHA MONSTER 3D — Release Candidate

Checkpoint 36 packages the browser game, Android/Capacit​​or web bundle, 3D assets, build instructions, and verification tools into one reproducible handoff.

## Run in a browser

1. Extract the complete ZIP.
2. Serve the project root with a local HTTP server (recommended; do not open `index.html` as `file://`).
3. Open the served `index.html` in a modern WebGL-capable browser.
4. Internet access is currently required for Three.js/GLTFLoader CDN dependencies used by the game.

Example with Python:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Android project preparation

Requirements: Node.js LTS, npm, Android Studio, Android SDK, and a compatible JDK/Gradle toolchain.

```bash
npm install
npm run android:add
npm run android:sync
npm run android:open
```

Build from Android Studio, or after the native `android/` platform has been generated:

```bash
npm run android:build:debug
npm run android:build:release
```

A release APK/AAB is **not included** in this source package. Release signing, application ID review, store assets, privacy disclosures, and physical-device testing remain release-owner tasks.

## Final content integration (Tahap 103)

After launching the game, open DevTools Console and run `window.wgmFinalContentAuditV103()`. The opt-in audit checks the existing content catalogs and reports a `passed` flag plus individual checks. It is read-only with respect to gameplay state and existing saves. It does not replace hands-on gameplay testing.

## Verify the package

```bash
npm run verify:release
```

The verifier checks JSON configuration, browser/Android HTML parity, checkpoint entrypoint parity, asset-manifest paths, GLB container headers, inline JavaScript syntax, and legacy save-key preservation, and Tahap 103 final-content integration presence.

## Important limitations

- This is a source release candidate, not a store-certified or device-certified build.
- Android native project generation and APK compilation require the toolchain above.
- Browser/device gameplay, WebGL rendering, performance, audio, offline operation, and save recovery still require manual runtime acceptance testing.
- CDN-hosted libraries and any remote assets require network connectivity.
