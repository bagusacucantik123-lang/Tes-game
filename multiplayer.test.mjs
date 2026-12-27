import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import WebSocket from '../server/node_modules/ws/wrapper.mjs';
import { startServer, validateProfile, monsterIds } from '../server/server.mjs';

const dataFile = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'wgm-')), 'p.json');
const good = { name: 'Budi', day: 2, reputation: 15, monsters: [{ uid: 'a', monsterId: 'm1', variant: 'Normal', level: 3, evoStage: 0 }] };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn) => { for (let i = 0; i < 200; i++) { if (fn()) return; await sleep(25); } throw new Error('timeout'); };
const boot = (port = 0) => new Promise((r) => { const s = startServer({ port, dataFile }); s.on('listening', () => r(s)); });
const stop = (s) => new Promise((r) => { s.clients.forEach((c) => c.terminate()); s.close(r); });
async function client(port) {
  const ws = new WebSocket(`ws://127.0.0.1:${port}`);
  await new Promise((r) => ws.on('open', r));
  return { ws, ask: (o) => new Promise((r) => { ws.once('message', (d) => r(JSON.parse(d))); ws.send(JSON.stringify(o)); }) };
}

test('validasi menolak manipulasi', () => {
  const ids = monsterIds();
  assert.equal(validateProfile(good, ids), null);
  const m = good.monsters[0];
  for (const bad of [[m, m], [{ ...m, level: 99 }], [{ ...m, monsterId: 'hack' }]]) assert.ok(validateProfile({ ...good, monsters: bad }, ids));
});

test('login, sinkron, token, dan sesi ganda', async () => {
  const s = await boot(), port = s.address().port;
  const a = await client(port);
  assert.ok((await a.ask({ type: 'sync', profile: good })).message);
  const w = await a.ask({ type: 'hello' });
  assert.equal((await a.ask({ type: 'sync', profile: good })).rev, 1);
  const closed = new Promise((r) => a.ws.on('close', r));
  const b = await client(port);
  assert.equal((await b.ask({ type: 'hello', token: w.token })).id, w.id);
  assert.equal(await closed, 4001);
  const c = await client(port);
  assert.equal((await c.ask({ type: 'hello', token: 'palsu' })).code, 'BAD_TOKEN');
  assert.ok(!fs.readFileSync(dataFile, 'utf8').includes(w.token));
  await stop(s);
});

test('klien game: offline, sinkron, reconnect setelah server mati', async () => {
  let s = await boot(); const port = s.address().port;
  const mem = {};
  const el = () => { const cache = {}; return { style: {}, addEventListener() {}, get children() { return (cache.c ||= [el(), el()]); }, querySelectorAll: () => (cache.q ||= [el(), el()]), querySelector: () => (cache.s ||= el()) }; };
  let sockets = 0;
  const ctx = { window: {}, document: { createElement: el, body: { appendChild() {} } }, setTimeout, clearTimeout, setInterval, clearInterval,
    localStorage: { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } },
    WebSocket: class extends WebSocket { constructor(u) { super(u); sockets++; } },
    state: { day: 1, reputation: 5, inventoryMonsters: [{ uid: 'x', monsterId: 'm2' }], showcaseSlots: [null], arenaChampion: null } };
  vm.runInNewContext(fs.readFileSync(new URL('../js/mp-client.js', import.meta.url), 'utf8'), ctx);
  const mp = ctx.window.WGMOnline;
  assert.equal(sockets, 0);
  mp.connect(`ws://127.0.0.1:${port}`, 'Sari');
  await until(() => mp.status.includes('rev 1'));
  await stop(s);
  await until(() => mp.status.startsWith('Terputus'));
  s = await boot(port);
  await until(() => mp.status.includes('rev 2'));
  assert.equal(Object.keys(JSON.parse(fs.readFileSync(dataFile))).length, 2);
  mp.disconnect();
  await stop(s);
});
