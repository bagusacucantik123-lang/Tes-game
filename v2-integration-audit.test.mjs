import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const android = fs.readFileSync(new URL('../android-web/index.html', import.meta.url), 'utf8');

test('Tahap 102 exposes an opt-in V2.0 integration audit', () => {
  assert.match(html, /function runV2IntegrationAuditV102\(\)/);
  assert.match(html, /window\.wgmV2IntegrationAuditV102 = runV2IntegrationAuditV102/);
  assert.match(html, /v2:integration-audit/);
});

test('integration audit covers core gameplay and mobile systems', () => {
  for (const key of ['savePipeline', 'worldSimulation', 'monsterProgression', 'breedingAndFusion',
    'dungeonAndRaid', 'battlePresentation', 'mobileSettings', 'multiplayerClient', 'essentialInterface']) {
    assert.match(html, new RegExp(key + ':'));
  }
});

test('integration audit is non-destructive to primary, backup and staging saves', () => {
  assert.match(html, /saveKeys\.map\(key => localStorage\.getItem\(key\)\)/);
  assert.match(html, /saveCandidatesUnchanged = saveKeys\.every/);
  assert.match(html, /localStorage\.setItem\('wgm_v2_integration_audit_v102'/);
});

test('Android WebView entrypoint stays byte-identical to browser entrypoint', () => {
  assert.equal(android, html);
});
