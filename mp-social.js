// UI teman & room (Tahap 38). Semua teks dari server dipasang lewat textContent.
(() => {
  const mp = window.WGMOnline;
  const data = { social: null, room: null, invite: null, note: '' };
  const make = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
  const css = 'min-height:38px;border-radius:8px;padding:0 8px;margin:2px;background:#1e293b;color:#fff;border:1px solid #475569';
  const root = make('div'), view = make('div');
  const button = (label, msg) => { const b = make('button', label); b.type = 'button'; b.style.cssText = css; b.onclick = () => mp.send(typeof msg === 'function' ? msg() : msg); return b; };
  const row = (...items) => { const d = make('div'); d.append(...items); view.append(d); };
  // Kolom ketik dibuat sekali agar isinya tidak hilang saat daftar digambar ulang.
  const field = (hint, label, type) => {
    const i = make('input'), d = make('div'); i.placeholder = hint; i.maxLength = 8; i.style.cssText = css + ';width:130px';
    d.append(i, button(label, () => ({ type, code: i.value.trim() }))); return d;
  };
  root.append(field('Kode teman', 'Tambah', 'friend_add'), field('Kode room', 'Gabung', 'room_join'), view);
  function render() {
    view.replaceChildren();
    const { social, room, invite, note } = data;
    root.hidden = !social;
    if (!social) return;
    if (note) row(make('small', note));
    if (invite) row(make('b', `${invite.from} mengundang kamu `), button('Terima', () => { data.invite = null; return { type: 'room_join', code: invite.code }; }));
    if (room) {
      const owner = room.owner === mp.id;
      row(make('b', `Room ${room.code} (${room.members.length}/${room.max})${room.locked ? ' 🔒' : ''}`));
      room.members.forEach((m) => row(make('span', `${m.online ? '🟢' : '⚪'} ${m.name}${m.id === room.owner ? ' 👑' : ''} `), ...(owner && m.id !== mp.id ? [button('Keluarkan', { type: 'room_kick', id: m.id })] : [])));
      if (owner) row(button(room.locked ? 'Buka kunci' : 'Kunci', { type: 'room_settings', locked: !room.locked }), button('Kapasitas +', { type: 'room_settings', max: room.max >= 4 ? Math.max(2, room.members.length) : room.max + 1 }));
      row(button('Keluar room', { type: 'room_leave' }));
    } else row(button('Buat room', { type: 'room_create' }));
    row(make('b', `Kode teman kamu: ${social.code}`));
    social.requests.forEach((f) => row(make('span', `${f.name} ingin berteman `), button('Terima', { type: 'friend_accept', id: f.id }), button('Tolak', { type: 'friend_remove', id: f.id })));
    social.friends.forEach((f) => row(make('span', `${f.online ? '🟢' : '⚪'} ${f.name} `), ...(room && room.owner === mp.id && f.online ? [button('Undang', { type: 'room_invite', id: f.id })] : []), button('Hapus', { type: 'friend_remove', id: f.id })));
  }
  mp.onMessage = (m) => {
    if (m.type === 'social') data.social = m;
    else if (m.type === 'room') data.room = m.room;
    else if (m.type === 'invite') data.invite = m;
    else if (m.type === 'notice') data.note = m.message;
    else if (m.type === 'offline') Object.assign(data, { social: null, room: null, invite: null, note: '' });
    else return;
    render();
  };
  mp.data = data;
  render();
  mp.panel?.append(root);
})();
