import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const android = readFileSync(new URL('../android-web/index.html', import.meta.url), 'utf8');
test('Tahap 65 adds persistent separate monster storage rack count and bounded capacity helpers', () => {
  assert.match(html, /monsterStorageRacks:\s*0/);
  assert.match(html, /MONSTER_STORAGE_BASE_CAPACITY\s*=\s*100/);
  assert.match(html, /MONSTER_STORAGE_RACK_CAPACITY\s*=\s*50/);
  assert.match(html, /MONSTER_STORAGE_RACK_COST\s*=\s*180000/);
  assert.match(html, /function getMonsterStorageCapacity\(/);
  assert.match(html, /function purchaseMonsterStorageRack\(/);
  assert.match(html, /racks >= 100/);
});
test('monster collection and egg hatch respect upgraded capacity and show purchase UI', () => {
  assert.match(html, /inventoryMonsters\.length>=getMonsterStorageCapacity\(\)/);
  assert.match(html, /Beli Rak/);
  assert.match(html, /getMonsterStorageCapacity\(\)/);
});
test('save validation accepts legacy absence and validates rack count when present', () => {
  assert.match(html, /parsed\.state\.monsterStorageRacks !== undefined/);
  assert.match(html, /monsterStorageRacks < 0 \|\| parsed\.state\.monsterStorageRacks > 100/);
});
test('Android WebView game source matches main HTML', () => assert.equal(android, html));
