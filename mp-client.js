// Multiplayer opsional (Tahap 37). Tidak tersambung sebelum pemain menekan "Hubungkan".
(() => {
  const KEY = 'warnetGachaMonster3D_online_v1';
  let cfg = {};
  try { cfg = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (_) {} };
  let ws = null, wanted = false, tries = 0, retry = null, syncTimer = null, ready = false, last = '', statusEl = null;
  const status = (t) => { api.status = t; if (statusEl) statusEl.textContent = t; };

  function profile() {
    const all = [...state.inventoryMonsters, ...state.showcaseSlots, state.arenaChampion].filter(Boolean);
    const unique = new Map(all.map((m) => [String(m.uid), m]));
    return {
      name: cfg.name, day: Math.max(1, Math.floor(state.day)), reputation: Math.max(0, state.reputation),
      monsters: [...unique.values()].slice(0, 500).map((m) => ({
        uid: String(m.uid), monsterId: m.monsterId, variant: String(m.variant || 'Normal'),
        level: Math.min(30, Math.max(1, Math.floor(m.level || 1))), evoStage: Math.min(3, Math.max(0, Math.floor(m.evoStage || 0)))
      }))
    };
  }
  function sync() {
    if (!ready || ws.readyState !== 1) return;
    const p = profile(), json = JSON.stringify(p);
    if (json === last) return;
    last = json;
    ws.send(JSON.stringify({ type: 'sync', profile: p }));
  }
  function open() {
    clearTimeout(retry);
    status('Menghubungkan…');
    let sock;
    try { sock = new WebSocket(cfg.url); } catch (_) { wanted = false; return status('Alamat server tidak valid'); }
    ws = sock;
    sock.onopen = () => sock.send(JSON.stringify({ type: 'hello', token: (cfg.tokens || {})[cfg.url] }));
    sock.onmessage = (e) => {
      if (sock !== ws) return;
      let m; try { m = JSON.parse(e.data); } catch (_) { return; }
      if (m.type === 'welcome') {
        cfg.tokens = { ...cfg.tokens, [cfg.url]: m.token }; store();
        ready = true; tries = 0; last = ''; api.id = m.id; status(`Online • ${m.online} pemain`); sync(); api.send({ type: 'state' });
      } else if (m.type === 'synced') status(`Online • tersinkron ${m.monsters} monster (rev ${m.rev})`);
      else if (m.type !== 'error') api.onMessage?.(m);
      else {
        if (m.code === 'BAD_TOKEN') { wanted = false; sock.close(); }
        status('Ditolak server: ' + m.message);
      }
    };
    sock.onclose = (e) => {
      if (sock !== ws) return;
      ready = false;
      if (e.code === 4001) { wanted = false; return status('Akun dipakai di perangkat lain'); }
      if (!wanted) return;
      const wait = Math.min(30000, 1000 * 2 ** tries++);
      status(`Terputus. Mencoba lagi dalam ${wait / 1000} dtk (mode offline tetap jalan)`);
      retry = setTimeout(open, wait);
    };
    sock.onerror = () => {};
  }
  function connect(url, name) {
    if (!/^wss?:\/\/\S+$/.test(url)) return status('Alamat harus diawali wss:// atau ws://');
    if (!/^[\p{L}\p{N} _-]{3,16}$/u.test(name)) return status('Nama harus 3-16 huruf/angka');
    disconnect(); cfg.url = url; cfg.name = name; store(); wanted = true; tries = 0;
    syncTimer = setInterval(sync, 5000); open();
  }
  function disconnect() {
    wanted = false; ready = false; clearTimeout(retry); clearInterval(syncTimer);
    if (ws) { const s = ws; ws = null; s.close(); }
    status('Offline'); api.onMessage?.({ type: 'offline' });
  }
  const send = (o) => { if (ready && ws.readyState === 1) ws.send(JSON.stringify(o)); else status('Belum online'); };
  const api = window.WGMOnline = { connect, disconnect, sync, send, status: 'Offline' };

  function mount() {
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:45%;z-index:25;font:13px sans-serif;color:#fff';
    box.innerHTML = '<button type="button" style="min-width:44px;min-height:44px;border-radius:12px;background:#0f172acc;border:1px solid #38bdf8" aria-label="Menu online">🌐</button>' +
      '<div hidden style="position:fixed;left:60px;top:8px;max-height:calc(100% - 36px);overflow-y:auto;width:260px;padding:10px;border-radius:12px;background:#0f172af2;border:1px solid #334155;display:none;flex-direction:column;gap:6px">' +
      '<b>Online (opsional)</b><input placeholder="Nama pemain" maxlength="16"><input placeholder="wss://server-kamu" inputmode="url">' +
      '<button type="button">Hubungkan</button><button type="button">Putuskan</button><small aria-live="polite"></small></div>';
    const [toggle, panel] = box.children, [name, url] = box.querySelectorAll('input'), [join, leave] = panel.querySelectorAll('button');
    panel.querySelectorAll('input,button').forEach((el) => { el.style.cssText = 'min-height:38px;border-radius:8px;padding:0 8px;background:#1e293b;color:#fff;border:1px solid #475569'; });
    name.value = cfg.name || ''; url.value = cfg.url || '';
    toggle.onclick = () => { panel.style.display = panel.style.display === 'none' ? 'flex' : 'none'; panel.hidden = false; };
    join.onclick = () => connect(url.value.trim(), name.value.trim());
    leave.onclick = disconnect;
    // Cegah tombol ketik ikut menggerakkan karakter.
    ['keydown', 'keyup'].forEach((t) => box.addEventListener(t, (e) => e.stopPropagation()));
    statusEl = panel.querySelector('small'); statusEl.textContent = api.status;
    document.body.appendChild(box);
    api.panel = panel;
  }
  mount();
})();
