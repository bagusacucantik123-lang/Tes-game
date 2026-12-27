import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const serverDir = path.join(root, 'server');
const lockPath = path.join(serverDir, 'package-lock.json');
const pkgPath = path.join(serverDir, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
if (pkg.dependencies?.ws !== '8.18.0' || lock.packages?.['node_modules/ws']?.version !== '8.18.0') {
  console.error('FAIL: ws dependency and lockfile must both pin 8.18.0');
  process.exit(1);
}
console.log('PASS: ws@8.18.0 is pinned in package.json and package-lock.json');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const install = spawnSync(npm, ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], {
  cwd: serverDir, stdio: 'inherit', timeout: Number(process.env.WGM_NPM_TIMEOUT_MS || 90000),
});
if (install.error) {
  console.error(`INSTALL BLOCKED: ${install.error.message}`);
  console.error('Check network access to registry.npmjs.org, then rerun: npm run test:dependency:recover');
  process.exit(2);
}
if (install.status !== 0) {
  console.error(`INSTALL FAILED: npm exited ${install.status}`);
  process.exit(2);
}
const wsEntry = path.join(serverDir, 'node_modules', 'ws', 'wrapper.mjs');
if (!fs.existsSync(wsEntry)) {
  console.error('FAIL: ws wrapper.mjs not found after successful npm ci');
  process.exit(1);
}
console.log('PASS: ws package installed and wrapper entry exists');
const run = spawnSync(process.execPath, ['scripts/run-tests.mjs'], { cwd: root, stdio: 'inherit' });
process.exit(run.status ?? 1);
