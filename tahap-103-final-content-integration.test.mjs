import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const html = fs.readFileSync(new URL('index.html', root), 'utf8');
const android = fs.readFileSync(new URL('android-web/index.html', root), 'utf8');
const manifest = JSON.parse(fs.readFileSync(new URL('assets/asset-manifest.json', root), 'utf8'));

test('Tahap 103 exposes an opt-in final content audit', () => {
  assert.match(html, /function runFinalContentAuditV103\(\)/);
  assert.match(html, /window\.wgmFinalContentAuditV103 = runFinalContentAuditV103/);
  assert.match(html, /v2:final-content-audit/);
});

test('final content audit covers core catalogs and progression', () => {
  for (const key of ['monsterCatalog', 'packCatalog', 'evolutionCatalog', 'dailyQuestCatalog',
    'dungeonCatalog', 'raidCatalog', 'gameplayEntryPoints']) assert.match(html, new RegExp(key + ':'));
});

test('catalog definitions required by the final audit remain present', () => {
  for (const token of ['const PACK_TYPES =', 'const MONSTERS =', 'const EVO_TIERS =',
    'const DAILY_QUESTS =', 'const DUNGEON_ROOMS=', 'const RAID_BOSSES=']) assert.ok(html.includes(token), token);
  assert.ok(manifest.assets?.length > 0, 'asset manifest has entries');
  const paths = (manifest.assets || []).flatMap(a => [a.file, a.meshFile]).filter(Boolean);
  for (const rel of paths) assert.ok(fs.existsSync(new URL(rel, root)), `missing asset: ${rel}`);
});

test('final integration does not replace existing save data or old audit', () => {
  assert.match(html, /window\.wgmV2IntegrationAuditV102 = runV2IntegrationAuditV102/);
  assert.match(html, /warnetGachaMonster3D_save_v1/);
  assert.match(html, /wgm_v2_final_content_audit_v103/);
});

test('Android WebView entrypoint matches browser entrypoint exactly', () => assert.equal(android, html));
