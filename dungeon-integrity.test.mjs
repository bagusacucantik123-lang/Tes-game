import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('Tahap 42 dungeon UI, five rooms, persisted progression and reward flow exist',()=>{
 assert.match(html,/openModal\('dungeon'\)/);
 assert.match(html,/DUNGEON_ROOMS=.*Nexus Boss/s);
 assert.match(html,/function getDungeonState\(\)/);
 assert.match(html,/state\.dungeonProgress/);
 assert.match(html,/function dungeonFight\(uid\)/);
 assert.match(html,/function resetDungeon\(\)/);
 assert.match(html,/state\.money\+=room\.reward/);
 assert.match(html,/mon\.xp=.*room\.power/);
});
test('Android web source mirrors main HTML',()=>{
 assert.equal(readFileSync(new URL('../android-web/index.html',import.meta.url),'utf8'),html);
});
