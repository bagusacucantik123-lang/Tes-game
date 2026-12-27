import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { createSocial } from './social.mjs';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
// Daftar monster sah diambil dari game, agar tidak ada data ganda.
export function monsterIds(file = here('../index.html')) {
  const block = fs.readFileSync(file, 'utf8').match(/const MONSTERS = \[([\s\S]*?)\n\s*\];/);
  if (!block) throw new Error('MONSTERS tidak ditemukan');
  return new Set([...block[1].matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]));
}
const int = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
export function validateProfile(p, ids) {
  if (!p || typeof p.name !== 'string' || !/^[\p{L}\p{N} _-]{3,16}$/u.test(p.name)) return 'Nama harus 3-16 huruf/angka';
  if (!int(p.day, 1, 100000) || !Number.isFinite(p.reputation) || p.reputation < 0 || p.reputation > 1e6) return 'Progres tidak valid';
  if (!Array.isArray(p.monsters) || p.monsters.length > 500) return 'Daftar monster tidak valid';
  const seen = new Set();
  for (const m of p.monsters) {
    if (!m || typeof m.uid !== 'string' || !m.uid || m.uid.length > 64 || seen.has(m.uid)) return 'UID monster ganda/tidak valid';
    if (!ids.has(m.monsterId)) return 'Monster tidak dikenal';
    if (!int(m.level, 1, 30) || !int(m.evoStage, 0, 3) || typeof m.variant !== 'string' || m.variant.length > 20) return 'Atribut monster tidak valid';
    seen.add(m.uid);
  }
  return null;
}
const hash = (t) => crypto.createHash('sha256').update(t).digest('hex');

export function startServer({ port = 8787, dataFile = here('./players.json'), heartbeatMs = 15000, graceMs = 60000 } = {}) {
  const ids = monsterIds();
  let players = {};
  if (fs.existsSync(dataFile)) players = JSON.parse(fs.readFileSync(dataFile, 'utf8')); // file rusak = berhenti, jangan ditimpa
  const persist = () => { fs.writeFileSync(dataFile + '.tmp', JSON.stringify(players)); fs.renameSync(dataFile + '.tmp', dataFile); };
  const wss = new WebSocketServer({ port, maxPayload: 128 * 1024 });
  const online = new Map();
  const sendTo = (pid, o) => { const s = online.get(pid); if (s?.readyState === 1) s.send(JSON.stringify(o)); };
  const social = createSocial({ players, persist, online, sendTo, graceMs });
  let closing = false;
  wss.on('connection', (ws) => {
    let id = null, count = 0, windowStart = Date.now();
    ws.alive = true;
    ws.on('pong', () => { ws.alive = true; });
    ws.on('error', () => {});
    const send = (o) => ws.readyState === 1 && ws.send(JSON.stringify(o));
    ws.on('message', (raw) => {
      if (Date.now() - windowStart > 10000) { windowStart = Date.now(); count = 0; }
      if (++count > 30) return ws.close(4008, 'Terlalu banyak pesan');
      let msg;
      try { msg = JSON.parse(raw); } catch { return send({ type: 'error', message: 'JSON tidak valid' }); }
      if (msg?.type === 'hello' && !id) {
        let token = typeof msg.token === 'string' ? msg.token : null;
        if (token) {
          id = Object.keys(players).find((k) => players[k].tokenHash === hash(token)) || null;
          if (!id) return send({ type: 'error', code: 'BAD_TOKEN', message: 'Sesi tidak dikenal' });
        } else {
          id = crypto.randomUUID(); token = crypto.randomBytes(32).toString('hex');
          players[id] = { tokenHash: hash(token), rev: 0, profile: null }; persist();
        }
        online.get(id)?.close(4001, 'Masuk dari perangkat lain');
        online.set(id, ws);
        return send({ type: 'welcome', id, token, rev: players[id].rev, online: online.size });
      }
      if (!id || online.get(id) !== ws) return send({ type: 'error', message: 'Belum login' });
      if (msg?.type === 'sync') {
        const error = validateProfile(msg.profile, ids);
        if (error) return send({ type: 'error', code: 'INVALID', message: error });
        const { name, day, reputation, monsters } = msg.profile;
        const clean = { name, day, reputation, monsters: monsters.map(({ uid, monsterId, variant, level, evoStage }) => ({ uid, monsterId, variant, level, evoStage })) };
        players[id].profile = clean; players[id].rev += 1; persist();
        return send({ type: 'synced', rev: players[id].rev, monsters: clean.monsters.length, online: online.size });
      }
      if (social.handle(id, msg)) return;
      send({ type: 'error', message: 'Perintah tidak dikenal' });
    });
    ws.on('close', () => { if (online.get(id) !== ws) return; online.delete(id); if (!closing) social.presence(id); });
  });
  const timer = setInterval(() => wss.clients.forEach((ws) => { if (!ws.alive) return ws.terminate(); ws.alive = false; ws.ping(); }), heartbeatMs);
  const close = wss.close.bind(wss);
  wss.close = (cb) => { closing = true; social.stop(); clearInterval(timer); close(cb); };
  return wss;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  startServer({ port: Number(process.env.PORT) || 8787 }).on('listening', () => console.log('Server WGM aktif'));
}
