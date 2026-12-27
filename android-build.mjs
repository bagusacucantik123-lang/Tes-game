import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mode = process.argv[2];
if (!['debug', 'release'].includes(mode)) {
  console.error('Usage: node scripts/android-build.mjs <debug|release>'); process.exit(2);
}
const win = process.platform === 'win32';
const run = (cmd,args,cwd=root) => {
  const r=spawnSync(cmd,args,{cwd,stdio:'inherit',shell:win});
  if (r.error) console.error(r.error.message);
  return r.status ?? 1;
};
if (run(process.execPath,[path.join(root,'scripts/android-preflight.mjs'),'--require-native'])!==0) {
  console.error('Android build preflight failed. Resolve the setup items above before building.');
  process.exit(2);
}
const cap = path.join(root,'node_modules','@capacitor','cli','bin','cap');
if (run(process.execPath,[cap,'sync','android'])!==0) process.exit(1);
const wrapper=path.join(root,'android',win?'gradlew.bat':'gradlew');
if (!win) fs.chmodSync(wrapper,0o755);
const task=mode==='debug'?'assembleDebug':'assembleRelease';
process.exit(run(wrapper,[task],path.join(root,'android')));
