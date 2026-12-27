import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import WebSocket from '../server/node_modules/ws/wrapper.mjs';
import { startServer } from '../server/server.mjs';

const until = async (fn) => { for (let i = 0; i < 200; i++) { if (fn()) return; await new Promise((r) => setTimeout(r, 15)); } throw new Error('timeout'); };
const el = () => ({ style: {}, kids: [], append(...a) { this.kids.push(...a); }, replaceChildren() { this.kids = []; }, addEventListener() {},
  get children() { return (this.c ||= [el(), el()]); }, querySelectorAll() { return (this.q ||= [el(), el()]); }, querySelector() { return (this.s ||= el()); } });
function player(port, name) {
  const mem = {};
  const ctx = { window: {}, document: { createElement: el, body: { appendChild() {} } }, setTimeout, clearTimeout, setInterval, clearInterval, WebSocket,
    localStorage: { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } },
    state: { day: 1, reputation: 5, inventoryMonsters: [], showcaseSlots: [], arenaChampion: null } };
  vm.createContext(ctx);
  for (const f of ['mp-client.js', 'mp-social.js']) vm.runInContext(fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8'), ctx);
  const mp = ctx.window.WGMOnline;
  const go = () => mp.connect(`ws://127.0.0.1:${port}`, name);
  go();
  return { mp, go, d: mp.data };
}

test('teman, room, undangan, reconnect, pemilik', async () => {
  const s = startServer({ port: 0, graceMs: 250, dataFile: path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'wgm-')), 'p.json') });
  await new Promise((r) => s.on('listening', r));
  const port = s.address().port;
  const a = player(port, 'Andi'), b = player(port, 'Bela'), c = player(port, 'Cici');
  await until(() => a.d.social && b.d.social && c.d.social);
  a.mp.send({ type: 'friend_add', code: b.d.social.code });
  await until(() => b.d.social.requests.length === 1);
  b.mp.send({ type: 'friend_accept', id: a.mp.id });
  await until(() => a.d.social.friends[0]?.online);
  a.mp.send({ type: 'room_create' });
  await until(() => a.d.room);
  a.mp.send({ type: 'room_settings', locked: true });
  await until(() => a.d.room.locked);
  c.mp.send({ type: 'room_join', code: a.d.room.code });
  await until(() => c.d.note === 'Room terkunci');
  a.mp.send({ type: 'room_invite', id: b.mp.id });
  await until(() => b.d.invite);
  b.mp.send({ type: 'room_join', code: b.d.invite.code });
  await until(() => a.d.room.members.length === 2);
  b.mp.send({ type: 'room_kick', id: a.mp.id });
  await until(() => b.d.note === 'Tidak bisa mengeluarkan');
  b.mp.disconnect();
  await until(() => a.d.room.members[1]?.online === false && a.d.social.friends[0].online === false);
  b.go();
  await until(() => b.d.room?.members.length === 2 && a.d.room.members[1].online);
  a.mp.disconnect();
  await until(() => b.d.room.members.length === 1 && b.d.room.owner === b.mp.id);
  b.mp.disconnect(); c.mp.disconnect();
  await new Promise((r) => s.close(r));
});
