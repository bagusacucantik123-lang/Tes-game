import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const android=readFileSync(new URL('../android-web/index.html',import.meta.url),'utf8');
test('Fusion UI and entrypoint exist',()=>{assert.match(html,/ui\.openModal\('fusion'\)/);assert.match(html,/function fuseMonsters\(/);});
test('Fusion validates ownership, unique parents and money',()=>{assert.match(html,/if\(!a\|\|!b\)return ui\.toast/);assert.match(html,/String\(a\.uid\)===String\(b\.uid\)/);assert.match(html,/state\.money<FUSION_COST/);});
test('Fusion consumes two ingredients and adds lineage child/history',()=>{assert.match(html,/state\.inventoryMonsters=state\.inventoryMonsters\.filter/);assert.match(html,/state\.inventoryMonsters\.push\(child\)/);assert.match(html,/fusionHistory\.unshift/);});
test('Android copy is identical to main game',()=>assert.equal(android,html));
