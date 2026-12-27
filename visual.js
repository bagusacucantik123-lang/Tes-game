// Lapisan visual "neon warnet": hanya tampilan, tidak menyentuh gameplay/save.
(() => {
  const css = document.createElement('style');
  css.textContent = `
  .hud-layer .glass-panel{background:linear-gradient(180deg,rgba(30,27,75,.92),rgba(10,12,32,.94));border:1px solid rgba(103,232,249,.35);box-shadow:0 0 18px rgba(34,211,238,.16),inset 0 1px 0 rgba(255,255,255,.08)}
  #hud-money,#hud-time,#hud-rep{font-variant-numeric:tabular-nums;text-shadow:0 0 10px currentColor}
  .hud-layer .uppercase{text-transform:none;letter-spacing:0}
  .hud-layer>.flex:last-child>.glass-panel:last-child button{--n:#67e8f9;background:#15173a;color:#f8fafc;border:1px solid #ffffff1f;border-bottom:3px solid var(--n);transition:transform .1s,box-shadow .15s}
  .hud-layer>.flex:last-child>.glass-panel:last-child button:hover{box-shadow:0 0 14px var(--n)}
  .hud-layer>.flex:last-child>.glass-panel:last-child button:active{transform:translateY(2px)}
  button.bg-indigo-600{--n:#818cf8!important} button.bg-fuchsia-600{--n:#e879f9!important} button.bg-pink-600{--n:#f472b6!important}
  button.bg-orange-600,button.bg-amber-600{--n:#fbbf24!important} button.bg-lime-700,button.bg-emerald-600,button.bg-emerald-700{--n:#4ade80!important} button.bg-violet-600{--n:#a78bfa!important}
  #modal-content{border-top:3px solid #e879f9;background:rgba(14,15,40,.97)}
  body:after{content:'';position:fixed;inset:0;z-index:2;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(3,2,18,.6))}`;
  document.head.appendChild(css);
  if (typeof scene === 'undefined' || typeof worldFloor === 'undefined') return;

  const tex = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'));
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  };
  // Lantai keramik
  const tile = tex(128, 128, g => {
    g.fillStyle = '#10142c'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#252b52'; g.fillRect(2, 2, 60, 60); g.fillRect(66, 66, 60, 60);
    g.fillStyle = '#1c2144'; g.fillRect(66, 2, 60, 60); g.fillRect(2, 66, 60, 60);
  });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(8, 7);
  worldFloor.material.map = tile; worldFloor.material.color.set(0xffffff);
  worldFloor.material.roughness = 0.35; worldFloor.material.needsUpdate = true;
  scene.background.set(0x0a0820); scene.fog.color.set(0x0a0820);

  const deco = new THREE.Group(); scene.add(deco);
  const flat = (w, h, opt) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, ...opt }));
    deco.add(m); return m;
  };
  // Papan neon di dinding belakang
  flat(4.8, 0.9, { map: tex(1024, 192, g => {
    g.font = '900 92px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#f0abfc'; g.shadowBlur = 34; g.fillStyle = '#fdf4ff';
    for (let i = 0; i < 3; i++) g.fillText('WARNET GACHA', 512, 96);
  }) }).position.set(3.6, 2.7, -6.82);
  // Strip LED di puncak dinding
  const led = (w, d, color, x, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), new THREE.MeshBasicMaterial({ color, toneMapped: false }));
    m.position.set(x, 3.24, z); deco.add(m);
  };
  led(16.4, 0.34, 0x22d3ee, 0, -7); led(0.34, 14, 0xe879f9, -8, 0); led(0.34, 14, 0xe879f9, 8, 0);
  // Pantulan cahaya di lantai
  const glow = tex(128, 128, g => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  });
  [[5.2, -3.9, 0x0ea5e9], [2.2, -3.9, 0xa855f7], [4.2, -1.5, 0xf59e0b], [4.8, 3.2, 0x10b981], [-5, -2, 0x38bdf8], [-5, 3, 0xe879f9]].forEach(([x, z, color]) => {
    const p = flat(4, 4, { map: glow, color, opacity: 0.3, blending: THREE.AdditiveBlending });
    p.rotation.x = -Math.PI / 2; p.position.set(x, 0.035, z);
  });
  // Partikel debu bercahaya
  const pos = new Float32Array(90 * 3);
  for (let i = 0; i < pos.length; i += 3) pos.set([Math.random() * 15 - 7.5, Math.random() * 3, Math.random() * 13 - 6.5], i);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  deco.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xa5f3fc, size: 0.045, transparent: true, opacity: 0.6, depthWrite: false })));

  // Poster di dinding samping
  const poster = (title, emoji, color) => tex(256, 340, g => {
    g.fillStyle = color; g.fillRect(0, 0, 256, 340);
    g.strokeStyle = '#fff'; g.lineWidth = 12; g.strokeRect(6, 6, 244, 328);
    g.textAlign = 'center'; g.fillStyle = '#fff';
    g.font = '130px system-ui'; g.fillText(emoji, 128, 190);
    g.font = '900 36px system-ui'; g.fillText(title, 128, 290);
  });
  [['TURNAMEN', '🏆', '#7c3aed', -1, -3.5], ['GACHA', '🔮', '#db2777', -1, 1.5], ['MABAR', '🎮', '#0369a1', 1, -2], ['KOPI', '☕', '#b45309', 1, 2.5]].forEach(([t, e, c, side, z]) => {
    const p = flat(1.3, 1.7, { map: poster(t, e, c) });
    p.position.set(side * 7.83, 1.75, z); p.rotation.y = -side * Math.PI / 2;
  });

  // Penanda lokasi melayang (selalu tampil, tidak menghalangi ketukan)
  const marks = [['📦 Gudang', 5.2, 2.75, -5.2], ['🔮 Etalase', 4.2, 1.95, -1.5], ['💰 Kasir', 4.8, 2.15, 3.2], ['⚡ MCB', -1.5, 2.85, -6.4]].map(([label, x, y, z]) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, toneMapped: false, map: tex(384, 128, g => {
      g.fillStyle = '#fff'; g.beginPath();
      g.moveTo(40, 8); g.arcTo(376, 8, 376, 96, 40); g.arcTo(376, 96, 8, 96, 40);
      g.lineTo(212, 96); g.lineTo(192, 122); g.lineTo(172, 96);
      g.arcTo(8, 96, 8, 8, 40); g.arcTo(8, 8, 376, 8, 40); g.fill();
      g.fillStyle = '#1e1b4b'; g.font = '800 46px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(label, 192, 54);
    }) }));
    s.scale.set(1.8, 0.6, 1); s.position.set(x, y, z); s.renderOrder = 10; scene.add(s);
    return { s, y };
  });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) (function bob(now) {
    marks.forEach((m, i) => { m.s.position.y = m.y + Math.sin(now / 400 + i) * 0.08; });
    requestAnimationFrame(bob);
  })(0);

  // Angka uang melayang saat kas berubah
  const money = document.getElementById('hud-money');
  const read = () => Number(money.textContent.replace(/[^\d-]/g, '')) || 0;
  let before = read();
  new MutationObserver(() => {
    const now = read(), diff = now - before; before = now;
    if (!diff) return;
    const box = money.getBoundingClientRect(), el = document.createElement('div');
    el.textContent = (diff > 0 ? '+' : '−') + 'Rp ' + Math.abs(diff).toLocaleString('id-ID');
    el.style.cssText = `position:fixed;z-index:25;pointer-events:none;left:${box.left}px;top:${box.bottom}px;font:900 18px system-ui;text-shadow:0 2px 4px #000;color:${diff > 0 ? '#4ade80' : '#fb7185'}`;
    document.body.appendChild(el);
    el.animate([{ transform: 'translateY(0) scale(1.3)', opacity: 1 }, { transform: 'translateY(34px) scale(1)', opacity: 0 }], 1100).onfinish = () => el.remove();
  }).observe(money, { childList: true, characterData: true, subtree: true });

  // Ikut profil grafis: disembunyikan pada Low
  environmentDetailGroups.push(deco);
  deco.visible = graphicsLevel !== 'low';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = 0;
  (function drift(now) {
    requestAnimationFrame(drift);
    if (still || !deco.visible || document.hidden || now - last < 50) return;
    last = now;
    for (let i = 1; i < pos.length; i += 3) pos[i] = (pos[i] + 0.008) % 3;
    geo.attributes.position.needsUpdate = true;
  })(0);
})();
