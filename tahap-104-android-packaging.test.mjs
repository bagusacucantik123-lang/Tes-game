import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = p => fs.readFileSync(new URL('../'+p, import.meta.url),'utf8');
const pkg=JSON.parse(read('package.json'));
const cap=JSON.parse(read('capacitor.config.json'));

test('Capacitor Android application identity and web bundle are stable',()=>{
  assert.equal(cap.appId,'id.warnet.gachamonster3d');
  assert.equal(cap.webDir,'android-web');
  assert.ok(fs.existsSync(new URL('../android-web/index.html',import.meta.url)));
  assert.ok(fs.existsSync(new URL('../android-web/assets/asset-manifest.json',import.meta.url)));
});
test('Android build and diagnostics commands are available',()=>{
  for(const s of ['android:add','android:sync','android:doctor','android:build:debug','android:build:release']) assert.ok(pkg.scripts[s],`missing ${s}`);
});
test('Build script performs preflight before native Gradle build',()=>{
  const s=read('scripts/android-build.mjs');
  assert.match(s,/android-preflight\.mjs/);
  assert.match(s,/assembleDebug/);
  assert.match(s,/assembleRelease/);
});
test('Preflight checks Java, SDK, Capacitor and native wrapper',()=>{
  const s=read('scripts/android-preflight.mjs');
  for(const token of ['ANDROID_HOME','ANDROID_SDK_ROOT','java','android/gradlew','@capacitor/cli']) assert.ok(s.includes(token),`missing ${token}`);
});
test('Android packaging guide clearly documents generated native project workflow',()=>{
  const s=read('ANDROID-PACKAGING-GUIDE.md');
  for(const token of ['npm install','npm run android:add','npm run android:sync','npm run android:build:debug','ANDROID_HOME']) assert.ok(s.includes(token),`missing ${token}`);
});
