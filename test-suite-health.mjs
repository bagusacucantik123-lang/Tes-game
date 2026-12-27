import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root = path.resolve(new URL('..', import.meta.url).pathname);
const testDir = path.join(root, 'tests');
const blocked = new Set(['multiplayer.test.mjs', 'social.test.mjs']);
const files = fs.readdirSync(testDir).filter(f => f.endsWith('.test.mjs') && !blocked.has(f));
const wsEntry = path.join(root, 'server', 'node_modules', 'ws', 'wrapper.mjs');
console.log(`CORE TEST MODE: ${files.length} test files; excluding ${[...blocked].join(', ')} until ws dependency is installed.`);
console.log(`WebSocket dependency: ${fs.existsSync(wsEntry) ? 'READY' : 'MISSING (server/package.json requires ws@8.18.0)'}`);
const result = spawnSync(process.execPath, ['--test', ...files.map(f => path.join('tests', f))], { cwd: root, stdio: 'inherit' });
if (result.error) { console.error(result.error); process.exit(1); }
if (result.status !== 0) process.exit(result.status ?? 1);
if (!fs.existsSync(wsEntry)) {
  if (process.argv.includes('--core-only')) {
    console.warn('CORE-ONLY MODE: core tests passed; multiplayer/social suite remains pending ws install.');
    process.exit(0);
  }
  console.warn('\nCORE SUITE PASSED, but full suite is INCOMPLETE: multiplayer/social tests require ws.');
  console.warn('Install dependency with: npm ci --prefix server --registry=https://registry.npmjs.org/');
  console.warn('Then run: npm test');
  process.exit(2);
}
console.log('\nDependency present. Run full suite with npm test for release gate.');
