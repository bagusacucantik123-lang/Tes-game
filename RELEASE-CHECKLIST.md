# Release Acceptance Checklist

## Source package
- [ ] Run `npm install` and `npm run verify:release` on a clean machine.
- [ ] Confirm all third-party library licenses and asset redistribution rights.
- [ ] Review application name, package ID, version, icon, splash screen, and orientation.
- [ ] Confirm privacy policy, data collection disclosures, and support contact before distribution.

## Content integration (Tahap 103)
- [ ] Run `window.wgmFinalContentAuditV103()` in browser DevTools and review every check.
- [ ] Confirm monster, pack probability, evolution, daily quest, dungeon, and raid catalogs against intended game design.
- [ ] Play through representative gacha, collection, evolution, breeding/fusion, quest, dungeon, raid, and battle flows.

## Browser runtime
- [ ] Launch using HTTP(S), not `file://`.
- [ ] Test main menu, navigation, world rendering, all monster models, NPCs, gacha, inventory, battle, audio, and graphics profiles.
- [ ] Test save/load, corrupted-save recovery, quota errors, and fresh-install behavior.
- [ ] Test Chrome, Firefox, and Safari where supported; test touch and keyboard controls.
- [ ] Measure FPS, memory, long-session stability, and thermal behavior on target hardware.

## Android runtime
- [ ] Generate native project with `npm run android:add` and sync it.
- [ ] Build debug APK and install on at least one low/mid-range and one current Android device.
- [ ] Test launch, rotation, safe areas, system back, app pause/resume, WebGL context loss, and storage persistence.
- [ ] Test network loss/CDN failure and verify the user-facing behavior.
- [ ] Build signed release APK/AAB with production keystore managed outside this repository.
- [ ] Verify package ID, version code/name, permissions, target SDK, signing, and Play Console requirements.

## Sign-off
- [ ] All critical and high severity defects closed.
- [ ] Runtime test evidence attached.
- [ ] Release owner approves the final signed artifact.
