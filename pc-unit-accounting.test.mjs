import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('../', import.meta.url).pathname;
const html = readFileSync(join(root, 'index.html'), 'utf8');
const android = readFileSync(join(root, 'android-web/index.html'), 'utf8');
test('PC units carry separate lifetime billing, session and repair counters', () => {
  assert.match(html, /lifetimeRevenue: 0, completedSessions: 0, repairCount: 0/);
  assert.match(html, /pc\.lifetimeRevenue = Math\.max\(0, Number\(pc\.lifetimeRevenue\) \|\| 0\) \+ pc\.billDue/);
  assert.match(html, /pc\.completedSessions = Math\.max\(0, Number\(pc\.completedSessions\) \|\| 0\) \+ 1/);
  assert.match(html, /pc\.repairCount = Math\.max\(0, Number\(pc\.repairCount\) \|\| 0\) \+ 1/);
});
test('legacy saves migrate missing PC accounting values safely', () => {
  assert.match(html, /state\.pcs\[i\]\.lifetimeRevenue = Math\.max\(0, Number\(state\.pcs\[i\]\.lifetimeRevenue\) \|\| 0\)/);
  assert.match(html, /state\.pcs\[i\]\.completedSessions = Math\.max\(0, Number\(state\.pcs\[i\]\.completedSessions\) \|\| 0\)/);
  assert.match(html, /state\.pcs\[i\]\.repairCount = Math\.max\(0, Number\(state\.pcs\[i\]\.repairCount\) \|\| 0\)/);
});
test('warnet management UI displays per-PC lifetime performance', () => {
  assert.match(html, /Total billing:/);
  assert.match(html, /Sesi selesai:/);
  assert.match(html, /Perbaikan:/);
});
test('Android WebView source remains byte-identical to main game', () => assert.equal(android, html));
