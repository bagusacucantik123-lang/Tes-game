# Tahap 107 — Release Candidate & QA Readiness

## Automated readiness gates
- [ ] `node scripts/release-candidate-readiness.mjs`
- [ ] `node scripts/verify-release.mjs`
- [ ] `npm run test:install` (server test dependency setup)
- [ ] `npm test`
- [ ] `node scripts/android-preflight.mjs`
- [ ] Build debug APK in an environment with Android SDK/Gradle configured
- [ ] Install and smoke-test APK on a real Android device

## Release blockers / known environment gaps
- The automated test runner currently reports missing/incomplete `server/node_modules/ws`; install server dependencies using `npm run test:install`, then rerun the full suite.
- Android preflight reports Android SDK environment/native project setup as pending. Java is present, but that alone does not prove APK can be built.
- No physical Android runtime, touch, offline transition, save recovery, FPS, or crash test is certified by this checkpoint.

## Release decision
This is a **readiness checkpoint**, not a declaration that the game is bug-free or production-ready. Proceed to full bug audit and regression testing after dependency setup and native build/runtime tests.
