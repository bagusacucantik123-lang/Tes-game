import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const checks = [];
const check = (name, ok, detail = '') => {
  checks.push({ name, ok: !!ok, detail });
  if (!ok) errors.push(`${name}${detail ? `: ${detail}` : ''}`);
};
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const exists = (rel) => fs.existsSync(path.join(root, rel));

try {
  const pkg = readJson('package.json');
  const cap = readJson('capacitor.config.json');
  check('Package metadata', pkg.name === 'warnet-gacha-monster-3d' && !!pkg.version, 'package.json metadata');
  check('Capacitor config', cap.appId === 'id.warnet.gachamonster3d' && cap.webDir === 'android-web', 'appId/webDir');
} catch (e) { check('JSON configuration', false, e.message); }

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check('Android web entrypoint parity', fs.readFileSync(path.join(root, 'android-web/index.html'), 'utf8') === html);
check('Checkpoint 36 baseline archive preserved', exists('Warnet-Gacha-Monster-3D-Checkpoint-36-Ultimate-Final-Release.html'));
check('Checkpoint 36 baseline remains distinct from updated release', exists('Warnet-Gacha-Monster-3D-Checkpoint-36-Ultimate-Final-Release.html') && fs.readFileSync(path.join(root, 'Warnet-Gacha-Monster-3D-Checkpoint-36-Ultimate-Final-Release.html'), 'utf8') !== html);

let manifest;
try {
  manifest = readJson('assets/asset-manifest.json');
  const paths = [];
  for (const item of (manifest.assets || [])) {
    if (item.file) paths.push(item.file);
    if (item.meshFile) paths.push(item.meshFile);
  }
  for (const model of ((manifest['3d_models'] || {}).models || [])) if (model.file) paths.push(model.file);
  const missing = [...new Set(paths)].filter(p => !exists(p));
  check('Asset manifest paths', missing.length === 0, missing.join(', '));
  const models = (manifest['3d_models'] || {}).models || [];
  const actualGlbs = fs.readdirSync(path.join(root, 'assets/models')).filter(f => f.toLowerCase().endsWith('.glb')).map(f => `assets/models/${f}`);
  check('3D model manifest inventory', models.length === actualGlbs.length && manifest.modelCount === actualGlbs.length && actualGlbs.every(p => models.some(m => m.file === p)), `manifest ${models.length}; files ${actualGlbs.length}`);
  let badGlb = [];
  for (const rel of actualGlbs) {
    if (!exists(rel)) { badGlb.push(`${rel} missing`); continue; }
    const b = fs.readFileSync(path.join(root, rel));
    if (b.length < 12 || b.toString('ascii', 0, 4) !== 'glTF' || b.readUInt32LE(4) !== 2 || b.readUInt32LE(8) !== b.length) badGlb.push(`${rel} invalid GLB header`);
  }
  check('GLB container headers', badGlb.length === 0, badGlb.join('; '));
} catch (e) { check('Asset manifest', false, e.message); }

const scriptMatches = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
let inlineCount = 0, syntaxErrors = [];
for (const m of scriptMatches) {
  if (/\bsrc\s*=/.test(m[1])) continue;
  const source = m[2].trim();
  if (!source) continue;
  inlineCount++;
  const tmp = path.join(os.tmpdir(), `wgm3d-release-${process.pid}-${inlineCount}.js`);
  fs.writeFileSync(tmp, source);
  const result = spawnSync(process.execPath, ['--check', tmp], { encoding: 'utf8' });
  fs.rmSync(tmp, { force: true });
  if (result.status !== 0) syntaxErrors.push((result.stderr || result.stdout || `script ${inlineCount}`).trim());
}
check('Inline JavaScript syntax', syntaxErrors.length === 0, `${inlineCount} inline scripts; ${syntaxErrors.join(' | ')}`);

const saveKey = html.includes('warnetGachaMonster3D_save_v1');
check('Legacy save key preserved', saveKey);
check('Tahap 102 integration audit present', html.includes('window.wgmV2IntegrationAuditV102 = runV2IntegrationAuditV102') && exists('TAHAP-102-V2-FEATURE-INTEGRATION-REPORT.md'));
check('Tahap 103 final content integration present', html.includes('window.wgmFinalContentAuditV103 = runFinalContentAuditV103') && exists('TAHAP-103-FINAL-CONTENT-INTEGRATION-REPORT.md') && exists('tests/tahap-103-final-content-integration.test.mjs'));
check('Android packaging scripts and guide', exists('scripts/android-preflight.mjs') && exists('ANDROID-PACKAGING-GUIDE.md') && exists('TAHAP-104-ANDROID-BUILD-SYSTEM-REPORT.md'));
check('Android build commands', !!(JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).scripts || {})['android:doctor'] && !!JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).scripts['android:build:debug'] && !!JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).scripts['android:build:release']);
check('Release documentation present', exists('RELEASE-README.md') && exists('RELEASE-CHECKLIST.md') && exists('CHECKPOINT-36-RELEASE-REPORT.md') && exists('CHECKPOINT-36-QA-RESULTS.md'));

for (const item of checks) console.log(`${item.ok ? 'PASS' : 'FAIL'} | ${item.name}${item.detail ? ` | ${item.detail}` : ''}`);
console.log(`\n${checks.filter(x => x.ok).length}/${checks.length} checks passed.`);
if (errors.length) process.exit(1);
