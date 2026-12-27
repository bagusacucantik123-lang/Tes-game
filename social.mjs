// Teman (disimpan) dan room (di memori server).
import crypto from 'node:crypto';
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const code = (n) => Array.from({ length: n }, () => ABC[crypto.randomInt(ABC.length)]).join('');

export function createSocial({ players, persist, online, sendTo, graceMs = 60000 }) {
  const rooms = new Map(), inRoom = new Map(), timers = new Map();
  // Economy server-authoritative: balances/listings are stored in players and persisted.
  const listings = players.marketListings ||= {};
  const wallet = (id) => { players[id].wallet ??= 500000; return players[id].wallet; };
  const marketState = (id) => sendTo(id, { type: 'economy_state', wallet: wallet(id), listings: Object.values(listings).filter(x => x.status === 'active').map(x => ({ ...x })) });
  const economyFail = (id, message) => sendTo(id, { type: 'notice', message });
  const tier = (points) => points >= 2500 ? 'Legend' : points >= 1500 ? 'Master' : points >= 800 ? 'Diamond' : points >= 400 ? 'Platinum' : points >= 150 ? 'Gold' : points >= 50 ? 'Silver' : 'Bronze';
  const competitiveState = (id) => { const p = P(id); p.competitive ||= { points: 0, wins: 0, losses: 0, streak: 0, bestStreak: 0 }; sendTo(id, { type: 'competitive_state', ...p.competitive, tier: tier(p.competitive.points), leaderboard: Object.entries(players).filter(([pid,x]) => x.profile).map(([pid, x]) => ({ id: pid, name: x.profile?.name || 'Pemain', points: x.competitive?.points || 0, tier: tier(x.competitive?.points || 0), wins: x.competitive?.wins || 0 })).sort((a,b) => b.points-a.points).slice(0,50) }); };
  const awardMatch = (winner, loser) => { const w = P(winner), l = P(loser); w.competitive ||= { points: 0, wins: 0, losses: 0, streak: 0, bestStreak: 0 }; l.competitive ||= { points: 0, wins: 0, losses: 0, streak: 0, bestStreak: 0 }; w.competitive.points += 25; w.competitive.wins++; w.competitive.streak++; w.competitive.bestStreak = Math.max(w.competitive.bestStreak, w.competitive.streak); l.competitive.points = Math.max(0, l.competitive.points - 10); l.competitive.losses++; l.competitive.streak = 0; persist(); competitiveState(winner); competitiveState(loser); };
  const P = (id) => {
    const p = players[id];
    p.friends ||= []; p.requests ||= [];
    if (!p.code) { p.code = code(8); persist(); }
    return p;
  };
  const who = (id) => ({ id, name: players[id].profile?.name || 'Pemain', online: online.has(id) });
  const social = (id) => sendTo(id, { type: 'social', code: P(id).code, friends: P(id).friends.map(who), requests: P(id).requests.map(who) });
  const view = (r) => r && { code: r.code, owner: r.owner, max: r.max, locked: r.locked, members: r.members.map(who), battle: r.battle || null };
  const broadcast = (r) => r.members.forEach((m) => sendTo(m, { type: 'room', room: view(r) }));
  const fail = (id, message) => sendTo(id, { type: 'notice', message });
  function leave(id) {
    const r = rooms.get(inRoom.get(id));
    clearTimeout(timers.get(id)); inRoom.delete(id);
    sendTo(id, { type: 'room', room: null });
    if (!r) return;
    r.members = r.members.filter((m) => m !== id); r.invited.delete(id);
    if (!r.members.length) return rooms.delete(r.code);
    if (r.owner === id) r.owner = r.members.find((m) => online.has(m)) || r.members[0];
    broadcast(r);
  }
  function join(id, r) {
    if (!r) return fail(id, 'Room tidak ditemukan');
    if (r.members.includes(id)) return broadcast(r);
    if (r.locked && !r.invited.has(id)) return fail(id, 'Room terkunci');
    if (r.members.length >= r.max) return fail(id, 'Room penuh');
    leave(id); r.members.push(id); inRoom.set(id, r.code); broadcast(r);
  }
  function presence(id) {
    clearTimeout(timers.get(id));
    if (!online.has(id) && inRoom.has(id)) timers.set(id, setTimeout(() => leave(id), graceMs));
    const r = rooms.get(inRoom.get(id));
    if (r) broadcast(r);
    P(id).friends.filter((f) => online.has(f)).forEach(social);
  }
  const handlers = {
    state(id) { social(id); sendTo(id, { type: 'room', room: view(rooms.get(inRoom.get(id))) || null }); presence(id); },
    economy_state(id) { marketState(id); },
    competitive_state(id) { competitiveState(id); },
    market_list(id, m) {
      const p = players[id].profile, uid = String(m.uid || ''), price = Number(m.price);
      if (!p || !Array.isArray(p.monsters) || !p.monsters.some(x => x.uid === uid)) return economyFail(id, 'Monster tidak ditemukan di koleksi akunmu');
      if (!Number.isSafeInteger(price) || price < 1000 || price > 100000000) return economyFail(id, 'Harga harus Rp1.000–Rp100.000.000');
      if (Object.values(listings).some(x => x.status === 'active' && x.seller === id && x.uid === uid)) return economyFail(id, 'Monster ini sudah dipasang di market');
      const listingId = crypto.randomUUID();
      listings[listingId] = { id: listingId, seller: id, sellerName: p.name, uid, monster: { ...p.monsters.find(x => x.uid === uid) }, price, status: 'active', createdAt: Date.now() };
      persist(); marketState(id); sendTo(id, { type: 'economy_notice', message: 'Monster berhasil dipasang di market' });
    },
    market_buy(id, m) {
      const item = listings[String(m.id || '')];
      if (!item || item.status !== 'active') return economyFail(id, 'Listing tidak tersedia');
      if (item.seller === id) return economyFail(id, 'Tidak bisa membeli monster sendiri');
      if (wallet(id) < item.price) return economyFail(id, 'Saldo tidak cukup');
      const seller = players[item.seller]; if (!seller || !seller.profile) return economyFail(id, 'Penjual tidak tersedia');
      if (seller.wallet == null) seller.wallet = 500000;
      if (seller.profile.monsters.some(x => x.uid === item.uid) === false) return economyFail(id, 'Monster penjual sudah tidak tersedia');
      players[id].profile ||= { name: 'Pemain', day: 1, reputation: 0, monsters: [] };
      if (!Array.isArray(players[id].profile.monsters)) players[id].profile.monsters = [];
      if (players[id].profile.monsters.some(x => x.uid === item.uid)) return economyFail(id, 'UID monster sudah ada di akun pembeli');
      players[id].wallet -= item.price; seller.wallet += item.price;
      seller.profile.monsters = seller.profile.monsters.filter(x => x.uid !== item.uid);
      players[id].profile.monsters.push({ ...item.monster, uid: crypto.randomUUID() });
      item.status = 'sold'; item.buyer = id; item.soldAt = Date.now(); persist();
      marketState(id); marketState(item.seller); sendTo(id, { type: 'economy_notice', message: 'Pembelian berhasil; monster masuk koleksi online' });
    },
    market_cancel(id, m) { const item = listings[String(m.id || '')]; if (!item || item.seller !== id || item.status !== 'active') return economyFail(id, 'Listing tidak dapat dibatalkan'); item.status = 'cancelled'; persist(); marketState(id); },
    friend_add(id, m) {
      const other = Object.keys(players).find((k) => players[k].code === String(m.code).toUpperCase());
      if (!other || other === id) return fail(id, 'Kode teman tidak ditemukan');
      const t = P(other);
      if (t.friends.includes(id)) return fail(id, 'Sudah berteman');
      if (P(id).requests.includes(other)) return handlers.friend_accept(id, { id: other });
      if (!t.requests.includes(id) && t.requests.length < 50) { t.requests.push(id); persist(); }
      social(other); fail(id, 'Permintaan terkirim');
    },
    friend_accept(id, m) {
      const me = P(id);
      if (!me.requests.includes(m.id)) return fail(id, 'Permintaan tidak ada');
      const t = P(m.id);
      if (me.friends.length >= 100 || t.friends.length >= 100) return fail(id, 'Daftar teman penuh');
      me.requests = me.requests.filter((x) => x !== m.id); t.requests = t.requests.filter((x) => x !== id);
      me.friends.push(m.id); t.friends.push(id); persist(); social(id); social(m.id);
    },
    friend_remove(id, m) {
      const me = P(id);
      me.requests = me.requests.filter((x) => x !== m.id);
      if (me.friends.includes(m.id)) { me.friends = me.friends.filter((x) => x !== m.id); P(m.id).friends = P(m.id).friends.filter((x) => x !== id); social(m.id); }
      persist(); social(id);
    },
    room_create(id) {
      leave(id);
      let c; do { c = code(6); } while (rooms.has(c));
      const r = { code: c, owner: id, max: 2, locked: false, members: [id], invited: new Set(), battle: null };
      rooms.set(c, r); inRoom.set(id, c); broadcast(r);
    },
    room_join(id, m) { join(id, rooms.get(String(m.code).toUpperCase())); },
    room_leave(id) { leave(id); },
    room_start(id) {
      const r = rooms.get(inRoom.get(id));
      if (!r || r.owner !== id) return fail(id, 'Hanya pemilik room yang bisa memulai PvP');
      if (r.members.length !== 2 || r.members.some((m) => !online.has(m))) return fail(id, 'PvP membutuhkan 2 pemain online di room');
      if (r.battle && !r.battle.finished) return fail(id, 'Pertandingan sedang berlangsung');
      const roster = r.members.map((pid) => {
        const mons = players[pid].profile?.monsters || [];
        if (!mons.length) return null;
        const m = mons.slice().sort((a,b) => b.level-a.level)[0];
        return { playerId: pid, name: players[pid].profile?.name || 'Pemain', monsterId: m.monsterId, level: m.level, hp: 100 + m.level * 5, maxHp: 100 + m.level * 5 };
      });
      if (roster.some((x) => !x)) return fail(id, 'Kedua pemain harus menyinkronkan minimal satu monster');
      r.battle = { turn: 0, activePlayer: r.members[0], fighters: roster, log: ['PvP dimulai!'], finished: false };
      broadcast(r);
    },
    battle_move(id, m) {
      const r = rooms.get(inRoom.get(id)), b = r?.battle;
      if (!b || b.finished) return fail(id, 'Tidak ada pertandingan aktif');
      if (b.activePlayer !== id) return fail(id, 'Bukan giliranmu');
      if (!['attack','guard','skill'].includes(m.action)) return fail(id, 'Aksi tidak valid');
      const me = b.fighters.find((f) => f.playerId === id), foe = b.fighters.find((f) => f.playerId !== id);
      const damage = m.action === 'attack' ? 14 + me.level * 2 : m.action === 'skill' ? 22 + me.level * 2 : 0;
      if (m.action === 'guard') me.hp = Math.min(me.maxHp, me.hp + 12);
      else foe.hp = Math.max(0, foe.hp - damage);
      b.log.push(`${me.name}: ${m.action === 'skill' ? 'Skill' : m.action === 'guard' ? 'Bertahan (+12 HP)' : 'Serangan'}${damage ? ` • ${damage} damage` : ''}`);
      b.turn++;
      if (foe.hp <= 0) { b.finished = true; b.winner = id; b.log.push(`${me.name} menang!`); awardMatch(id, foe.playerId); }
      else b.activePlayer = foe.playerId;
      broadcast(r);
    },
    room_invite(id, m) {
      const r = rooms.get(inRoom.get(id));
      if (!r || r.owner !== id) return fail(id, 'Hanya pemilik room yang bisa mengundang');
      if (!P(id).friends.includes(m.id) || !online.has(m.id)) return fail(id, 'Teman tidak online');
      r.invited.add(m.id); sendTo(m.id, { type: 'invite', code: r.code, from: who(id).name }); fail(id, 'Undangan terkirim');
    },
    room_settings(id, m) {
      const r = rooms.get(inRoom.get(id));
      if (!r || r.owner !== id) return fail(id, 'Hanya pemilik room');
      if (Number.isInteger(m.max) && m.max >= Math.max(2, r.members.length) && m.max <= 4) r.max = m.max;
      if (typeof m.locked === 'boolean') r.locked = m.locked;
      broadcast(r);
    },
    room_kick(id, m) {
      const r = rooms.get(inRoom.get(id));
      if (!r || r.owner !== id || m.id === id || !r.members.includes(m.id)) return fail(id, 'Tidak bisa mengeluarkan');
      leave(m.id); fail(m.id, 'Kamu dikeluarkan dari room');
    },
  };
  return {
    handle(id, m) { if (!Object.hasOwn(handlers, m?.type)) return false; P(id); handlers[m.type](id, m); return true; },
    presence,
    stop() { timers.forEach(clearTimeout); },
  };
}
