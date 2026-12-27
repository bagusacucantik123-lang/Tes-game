# Android Packaging Guide — WARNET GACHA MONSTER 3D V2.0

This repository ships the Capacitor configuration and repeatable build scripts. The generated native `android/` project is intentionally not fabricated in this source archive; generate it with the installed Capacitor CLI on the machine that has Android Studio/SDK.

## Requirements
- Node.js 20 LTS recommended (Node.js 18+ supported by the current Capacitor 6 toolchain).
- Java JDK 17.
- Android Studio with Android SDK Platform, Build Tools, and platform-tools installed.
- `ANDROID_HOME` or `ANDROID_SDK_ROOT` pointing to the SDK directory.

## First-time setup
```bash
npm install
npm run android:doctor
npm run android:add
npm run android:sync
```
Open the generated project with `npm run android:open`, or open `android/` in Android Studio.

## Build
```bash
npm run android:build:debug
npm run android:build:release
```
The build script performs an environment/native-project preflight, syncs the `android-web/` bundle through Capacitor, then invokes the Gradle wrapper. Debug APK output is normally `android/app/build/outputs/apk/debug/app-debug.apk`.

A release build is not automatically signed for distribution. Configure a private signing key in the local Android/Gradle environment; never commit keystores, passwords, or signing properties. Verify the resulting APK signature and test installation on physical devices before distribution.

## Troubleshooting
- `ANDROID_HOME` missing: configure it in the shell/IDE environment and rerun `npm run android:doctor`.
- Java mismatch: select JDK 17 in Android Studio and `JAVA_HOME`.
- Missing `android/gradlew`: run `npm run android:add` once.
- Web content changes: run `npm run android:sync` (the build scripts also sync automatically).
- For a clean rebuild, use Android Studio's Clean Project / Rebuild Project after backing up local signing configuration.

## Scope and verification
This stage establishes Android packaging configuration, diagnostics, and repeatable build entry points. It does **not** claim that an APK was built, signed, installed, or device-tested in this environment. Native Gradle output depends on the local Android SDK/JDK and generated project.
