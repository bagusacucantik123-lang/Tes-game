import test from 'node:test';
import assert from 'node:assert/strict';
import { createSocial } from '../server/social.mjs';

test('Tahap 39: room 2 pemain memulai PvP, giliran divalidasi, HP dan pemenang dihitung server', () => {
  const players = {
    a: { profile: { name: 'Alpha', monsters: [{ monsterId: 'm1', level: 5 }] } },
    b: { profile: { name: 'Bravo', monsters: [{ monsterId: 'm2', level: 4 }] } },
  };
  const online = new Map([['a',{}],['b',{}]]);
  const messages = { a: [], b: [] };
  const social = createSocial({ players, persist() {}, online, sendTo(id, msg) { messages[id].push(msg); } });
  social.handle('a', { type: 'room_create' });
  const code = messages.a.filter(x => x.type === 'room' && x.room).at(-1)?.room?.code;
  assert.ok(code);
  social.handle('b', { type: 'room_join', code });
  social.handle('a', { type: 'room_start' });
  let battle = messages.a.filter(x => x.type === 'room').at(-1).room.battle;
  assert.equal(battle.fighters.length, 2);
  assert.equal(battle.activePlayer, 'a');
  social.handle('b', { type: 'battle_move', action: 'attack' });
  assert.match(messages.b.at(-1).message, /giliran/);
  social.handle('a', { type: 'battle_move', action: 'skill' });
  battle = messages.a.filter(x => x.type === 'room').at(-1).room.battle;
  assert.equal(battle.activePlayer, 'b');
  assert.equal(battle.fighters.find(x => x.playerId === 'b').hp, 100 + 4 * 5 - (22 + 5 * 2));
  for (let i = 0; i < 20 && !battle.finished; i++) {
    const active = battle.activePlayer;
    social.handle(active, { type: 'battle_move', action: 'attack' });
    battle = messages.a.filter(x => x.type === 'room').at(-1).room.battle;
  }
  assert.equal(battle.finished, true);
  assert.ok(battle.winner);
});
