import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = process.cwd();
const main = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const webview = fs.readFileSync(path.join(root, 'android-web/index.html'), 'utf8');
const checks = [
  ['Android WebView HTML parity', main === webview],
  ['Responsive viewport declaration', /<meta\s+name=["']viewport["'][^>]*width=device-width/i.test(main)],
  ['Safe-area viewport support', /viewport-fit=cover/i.test(main)],
  ['Canvas touch gesture handling', /#game-canvas\s*\{[^}]*touch-action:\s*none/i.test(main)],
  ['Button touch optimization', /button,\s*\[role="button"\][^}]*touch-action:\s*manipulation/i.test(main)],
  ['Mobile dynamic viewport modal limit', /max-height:\s*88dvh/i.test(main)],
  ['Safe-area bottom control positioning', /env\(safe-area-inset-bottom\)/i.test(main)],
  ['Scrollable modal touch support', /-webkit-overflow-scrolling:\s*touch/i.test(main)],
  ['Mobile viewport CSS media query', /@media\s*\([^)]*(max-width|min-width)/i.test(main)],
];
let failed = 0;
for (const [name, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'} | ${name}`); if (!ok) failed++; }
console.log(`\n${checks.length - failed}/${checks.length} Android QA preflight checks passed.`);
if (failed) process.exitCode = 1;
