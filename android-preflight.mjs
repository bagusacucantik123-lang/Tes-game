import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requireNative = process.argv.includes('--require-native');
const checks = [];
const add = (name, ok, detail='') => checks.push({name, ok:!!ok, detail});
const exists = p => fs.existsSync(path.join(root,p));
let pkg, cap;
try { pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')); add('Package metadata', !!pkg.scripts?.['android:sync'] && !!pkg.dependencies?.['@capacitor/android']); }
catch(e) { add('Package metadata',false,e.message); }
try { cap=JSON.parse(fs.readFileSync(path.join(root,'capacitor.config.json'),'utf8')); add('Capacitor configuration',cap.appId==='id.warnet.gachamonster3d' && cap.webDir==='android-web'); }
catch(e) { add('Capacitor configuration',false,e.message); }
add('Android web entrypoint', exists('android-web/index.html'));
add('Android web assets', exists('android-web/assets/asset-manifest.json'));
const java = spawnSync('java',['-version'],{encoding:'utf8'});
add('Java runtime',java.status===0,(java.stderr||java.stdout||'JDK not found').split('\n')[0]);
const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
add('Android SDK environment',!!sdk,sdk||'Set ANDROID_HOME or ANDROID_SDK_ROOT in the build environment.');
add('Native Android project',exists('android/gradlew')||exists('android/gradlew.bat'),exists('android/gradlew')||exists('android/gradlew.bat')?'Gradle wrapper found':'Run npm run android:add after installing dependencies and Android SDK.');
if (requireNative) {
  add('Capacitor CLI installed',exists('node_modules/@capacitor/cli/bin/cap'));
  add('Native Gradle wrapper',exists('android/gradlew')||exists('android/gradlew.bat'));
}
for (const c of checks) console.log(`${c.ok?'PASS':'INFO'} | ${c.name}${c.detail?' | '+c.detail:''}`);
const failed = checks.filter(c=>!c.ok && (requireNative || !['Java runtime','Android SDK environment','Native Android project'].includes(c.name)));
console.log(`\n${checks.filter(c=>c.ok).length}/${checks.length} checks passed; ${checks.filter(c=>!c.ok).length} environment/setup item(s) need attention.`);
if (failed.length) process.exit(1);
if (requireNative && checks.some(c=>!c.ok)) process.exit(2);
