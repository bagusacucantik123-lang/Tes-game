# Android Build Guide — Checkpoint 34

## Status
This checkpoint prepares the web game for a native Android wrapper using Capacitor 6.2.1. The Android Gradle project and APK are intentionally not included: generating/signing them requires Android SDK/Gradle tooling and a local signing identity. No APK/device test is claimed.

## Requirements
- Node.js 20 or newer and npm
- Android Studio with Android SDK installed
- JDK 17 (use the JDK bundled with Android Studio if configured)
- Internet for initial npm dependencies and the game's current CDN-hosted Three.js, GLTFLoader and Tailwind resources

## First-time setup (Windows PowerShell)
```powershell
npm install
npx cap add android
npx cap sync android
npx cap open android
```

In Android Studio, allow Gradle sync and install the required Android SDK platform/build-tools. Select a connected device or emulator, then Run.

## Build a debug APK
```powershell
npm install
npx cap sync android
cd android
.\gradlew.bat assembleDebug
```
Output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Build a release APK (unsigned unless signing is configured)
```powershell
npm install
npx cap sync android
cd android
.\gradlew.bat assembleRelease
```
Configure a private release keystore in Android Studio/Gradle before distribution. Never commit keystore files or passwords.

## After changing game files
Copy the latest `index.html` and `assets/` into `android-web/`, then run `npx cap sync android`. In this checkpoint, `android-web/` is a packaged copy of the active Checkpoint 33 web build.

## QA checklist on a real Android device
- [ ] Install and launch in landscape; verify first-run orientation prompt/landscape behavior.
- [ ] Confirm Three.js scene and GLB models load; verify CDN access.
- [ ] Test touch controls, camera dock, menus, modal scrolling and graphics selector.
- [ ] Background and resume app; verify save persistence.
- [ ] Rotate device / split-screen / show keyboard; verify viewport and HUD.
- [ ] Trigger WebGL context loss if test tooling allows; verify restoration and graphics profile.
- [ ] Test Low / Medium / High on a low-memory device and monitor heat/battery.
- [ ] Verify app back behavior and Android permission prompts (none should be unexpected).
- [ ] Test fresh install, upgrade install and offline launch behavior.

## Known limitations
- Three.js r128, GLTFLoader and Tailwind are currently loaded from public CDNs; initial launch and some UI/3D features require network access. This is not an offline-first package.
- A signed release APK/AAB, emulator run, and physical-device run have not been produced or verified in this environment.
- Keep the web `index.html` entrypoint and game save key/schema unchanged when updating the Android web bundle.
