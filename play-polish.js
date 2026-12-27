/* Retensi & onboarding: tutorial, bonus login harian, pendapatan offline. */
(() => {
  'use strict';
  const KEY = 'wgm_play_polish_v1';
  let d = {};
  try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (_) {} };
  const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
  const dayKey = t => new Date(t).toDateString();

  const queue = [];
  let open = false;
  function popup(icon, title, text, label, done) {
    queue.push({ icon, title, text, label, done });
    if (!open) next();
  }
  function next() {
    const p = queue.shift();
    if (!p) return;
    open = true;
    const el = document.createElement('div');
    el.id = 'pp-popup';
    el.setAttribute('role', 'dialog');
    el.innerHTML = `<div class="pp-card"><div class="pp-icon">${p.icon}</div><h2>${p.title}</h2><p>${p.text}</p><button type="button">${p.label}</button></div>`;
    el.querySelector('button').onclick = () => { el.remove(); open = false; if (p.done) p.done(); next(); };
    document.body.appendChild(el);
  }
  function reward(amount) { state.money += amount; saveGame(false); }

  // Level warnet: dihitung dari kemajuan nyata, tidak pernah turun.
  const NEED = [0, 40, 120, 260, 480, 800, 1200, 1700, 2400, 3300];
  const UNLOCK = { 2: 'Bilik PC ke-3, Companion', 3: 'Kapsul Shadow Storm, Breeding, Fusion, Dunia', 4: 'Bilik PC ke-4, Bisnis Rival, Dungeon', 5: 'Kapsul Mythic Dragon, Boss Raid' };
  // Menu muncul bertahap supaya pemain baru tidak kewalahan.
  const MENU = { companion: 2, breeding: 3, fusion: 3, world: 3, monsterWorld: 3, rivalBusiness: 4, dungeon: 4, bossRaid: 5 };
  const xpNow = () => Math.max(0, state.reputation - 15) + state.discoveredDex.size * 8 + state.tournamentWins * 15
    + state.pcs.reduce((a, p) => a + (p.completedSessions || 0) * 10, 0);

  function startLevels() {
    if (!loadedExistingSave) { delete d.level; delete d.xp; }
    const host = document.getElementById('hud-rep')?.parentElement?.parentElement;
    const chip = document.createElement('div');
    chip.id = 'pp-level';
    chip.innerHTML = '<b></b><div><i></i></div><small></small>';
    host?.appendChild(chip);
    const level = () => d.level || 1;
    const tick = () => {
      d.xp = Math.max(d.xp || 0, xpNow());
      const reached = NEED.filter(n => d.xp >= n).length;
      // Save lama langsung ke level yang sesuai, tanpa rentetan hadiah.
      if (!d.level) d.level = loadedExistingSave ? reached : 1;
      if (reached > d.level && !open && !document.getElementById('wgm-stage')) {
        const lv = d.level + 1, cash = lv * 50000;
        d.level = lv; reward(cash); store();
        popup('🏆', `Warnet naik ke Level ${lv}!`, `Hadiah <b>${rp(cash)}</b>${UNLOCK[lv] ? `<br>Terbuka: <b>${UNLOCK[lv]}</b>` : ''}`, 'Mantap');
      }
      for (const [key, need] of Object.entries(MENU))
        document.querySelectorAll(`.hud-layer button[onclick="ui.openModal('${key}')"]`).forEach(x => x.classList.toggle('pp-locked', level() < need));
      const lv = level(), from = NEED[lv - 1], to = NEED[lv];
      chip.querySelector('b').textContent = `Level ${lv}`;
      chip.querySelector('i').style.width = to ? `${Math.min(100, (d.xp - from) / (to - from) * 100)}%` : '100%';
      chip.querySelector('small').textContent = UNLOCK[lv + 1] ? `Lv ${lv + 1}: ${UNLOCK[lv + 1]}` : '';
    };
    const lock = (name, needFor) => {
      const original = game[name];
      game[name] = function (arg) {
        const need = needFor(arg);
        if (level() < need) return ui.toast(`Terkunci. Naikkan warnet ke Level ${need} dulu.`, 'amber');
        return original.apply(this, arguments);
      };
    };
    lock('buyBox', id => ({ epic: 3, legendary: 5 })[id] || 1);
    lock('unlockOrUpgradePC', id => state.pcs[id].unlocked ? 1 : ({ 2: 2, 3: 4 })[id] || 1);
    tick(); store();
    setInterval(tick, 1000);
  }

  // Peluang gacha ditampilkan di layar beli dan buka kapsul.
  function showOdds() {
    const render = ui.renderModalBody;
    ui.renderModalBody = function () {
      const out = render.apply(this, arguments);
      const body = document.getElementById('modal-body');
      if (!body || body.querySelector('#pp-odds') || !body.querySelector('[onclick*="openPackFromWarehouse"],[onclick*="buyBox"]')) return out;
      const rows = PACK_TYPES.map(p => {
        const { Rare = 0, Epic = 0, Legendary = 0 } = p.weights;
        return `<tr><td>${p.name}</td><td>${100 - Rare - Epic - Legendary}%</td><td>${Rare}%</td><td>${Epic}%</td><td>${Legendary}%</td></tr>`;
      }).join('');
      body.insertAdjacentHTML('beforeend', `<details id="pp-odds" class="text-xs"><summary style="padding:10px 0;font-weight:800">ℹ️ Peluang isi kapsul</summary>
        <table style="width:100%;text-align:left"><tr><th>Kapsul</th><th>Common</th><th>Rare</th><th>Epic</th><th>Legendary</th></tr>${rows}</table>
        <p>Varian: Holo 8%, Foil 20%, Normal 72%. Dengan Lucky Charm: Holo 16%, Foil 40%, Normal 44%.</p>
        <p><a href="kebijakan-privasi.html" style="text-decoration:underline">Kebijakan Privasi</a></p></details>`);
      return out;
    };
  }

  function start() {
    if (typeof state === 'undefined') return;
    const now = Date.now();

    if (!d.tutorialDone) {
      [['🖥️', 'Selamat datang, Bos!', 'Warnet ini milikmu. Ketuk pelanggan di kasir untuk melayani dan ketuk PC yang bermasalah untuk memperbaiki.'],
       ['📦', 'Isi rak', 'Buka <b>Rak & Gudang</b> untuk memajang kapsul. Kapsul di rak bisa dibeli pelanggan.'],
       ['🔮', 'Buru monster', 'Buka <b>Gacha & Etalase</b>, buka kapsul, lalu jual monster atau adu di <b>Arena</b>.']]
        .forEach((s, i) => popup(s[0], s[1], s[2], i < 2 ? 'Lanjut' : 'Mulai main', i < 2 ? null : () => { d.tutorialDone = true; store(); }));
    }

    // Pendapatan offline: per menit nyata, maksimal 4 jam.
    const mins = d.lastSeen ? Math.min(240, Math.floor((now - d.lastSeen) / 60000)) : 0;
    if (mins >= 5) {
      const pcs = state.pcs.filter(p => p.unlocked && !p.broken).length;
      const earned = Math.round(mins * pcs * state.hourlyRate / 20);
      if (earned > 0) popup('💤', 'Warnet tetap jalan', `Selama ${mins} menit kamu pergi, penjaga warnet mengumpulkan <b>${rp(earned)}</b>.`, 'Ambil', () => reward(earned));
    }
    d.lastSeen = now;

    // Bonus login harian, siklus 7 hari. Bolos sehari mengulang dari hari 1.
    const today = dayKey(now);
    if (d.claimDay !== today) {
      const y = new Date(now); y.setDate(y.getDate() - 1);
      const streak = d.claimDay === dayKey(y) ? (d.streak % 7) + 1 : 1;
      const cash = [25000, 35000, 50000, 65000, 80000, 100000, 200000][streak - 1];
      popup('🎁', `Bonus harian ${streak}/7`, `<b>${rp(cash)}</b>${streak === 7 ? ' + 2 Kapsul Aqua & Flora' : ''}<br><small>Datang lagi besok, hadiahnya naik.</small>`, 'Klaim', () => {
        if (d.claimDay === today) return;
        d.claimDay = today; d.streak = streak; store();
        if (streak === 7) state.warehouse.rare += 2;
        reward(cash);
      });
    }
    store();

    startLevels();
    showOdds();

    const seen = () => { d.lastSeen = Date.now(); store(); };
    setInterval(seen, 30000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) seen(); });
  }
  window.addEventListener('load', start);
})();
