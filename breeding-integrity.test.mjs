import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
test('Tahap 40 breeding entrypoint and persistent save fields exist', () => {
  assert.match(html, /ui\.openModal\('breeding'\)/);
  assert.match(html, /breedingEggs:\s*\[\]/);
  assert.match(html, /breedingHistory:\s*\[\]/);
  assert.match(html, /function startMonsterBreeding\(/);
  assert.match(html, /function hatchMonsterEgg\(/);
});
test('breeding validates distinct owned parents, cost, incubator capacity and hatch timer', () => {
  assert.match(html, /String\(a\.uid\)===String\(b\.uid\)/);
  assert.match(html, /state\.money<BREEDING_COST/);
  assert.match(html, /getBreedingEggs\(\)\.length>=3/);
  assert.match(html, /Date\.now\(\)<Number\(egg\.hatchAt\)/);
});
test('hatching adds a child with parent lineage while keeping parents in inventory', () => {
  assert.match(html, /state\.inventoryMonsters\.push\(child\)/);
  assert.match(html, /parentA:egg\.parentA,parentB:egg\.parentB/);
  assert.match(html, /state\.breedingEggs= getBreedingEggs\(\)\.filter/);
});
test('Android web copy matches the main game source', () => {
  const android = readFileSync(new URL('../android-web/index.html', import.meta.url), 'utf8');
  assert.equal(android, html);
});
