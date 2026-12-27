// Menu ringkas dan momen gacha layar penuh: tampilan saja.
(() => {
  const css = document.createElement('style');
  css.textContent = `
  .wgm-bar:not(.open)>button:nth-of-type(n+5):not(.wgm-more){display:none!important}
  .wgm-more{background:#15173a;border:1px solid #ffffff1f;border-bottom:3px solid #67e8f9;border-radius:12px;padding:8px 14px;font-weight:800;font-size:12px}
  #wgm-stage{position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#07051cf2;overflow:auto;padding:16px;text-align:center}
  #wgm-stage:before{content:'';position:absolute;width:160vmax;height:160vmax;left:calc(50% - 80vmax);top:calc(50% - 80vmax);z-index:-1;background:repeating-conic-gradient(#e879f926 0 8deg,transparent 8deg 24deg);animation:wgm-spin 14s linear infinite}
  #wgm-stage>.gacha-reveal{width:min(440px,92vw);flex:none;transform:scale(1.05)}
  #wgm-stage>button{background:#e879f9;color:#1e1b4b;font-weight:900;border-radius:14px;padding:11px 34px}
  #wgm-stage>.wgm-cap{background:none;padding:0}
  .wgm-cap img{height:min(48vh,260px);display:block}
  .wgm-hint{font-weight:800;color:#fff}
  .wgm-card{height:min(34vh,300px);max-width:80vw;object-fit:contain}
  .wgm-rarity{font-size:26px;font-weight:900;color:var(--r);text-shadow:0 0 18px var(--r)}
  .wgm-row{display:flex;gap:10px}
  .wgm-row button{background:#e879f9;color:#1e1b4b;font-weight:900;border-radius:14px;padding:11px 28px}
  .wgm-row button[hidden]{display:none}
  .wgm-flash{position:fixed;inset:0;background:var(--r);pointer-events:none}
  .wgm-dot{position:fixed;left:50%;top:45%;width:10px;height:10px;border-radius:50%;background:var(--r);pointer-events:none}
  @media(orientation:landscape) and (max-height:520px){#wgm-stage{flex-flow:row wrap;align-content:center}#wgm-stage>.gacha-reveal{width:min(360px,48vw);transform:none}.wgm-rarity,.wgm-row{width:100%;justify-content:center}.wgm-card{height:46vh}#wgm-stage>.wgm-hint{width:100%}#wgm-stage>.wgm-cap{width:100%;display:flex;justify-content:center}}
  @keyframes wgm-spin{to{transform:rotate(360deg)}}
  @media(prefers-reduced-motion:reduce){#wgm-stage:before{animation:none}}`;
  document.head.appendChild(css);

  const bar = document.querySelector('.hud-layer > .flex:last-child > .glass-panel:last-child');
  if (bar && bar.querySelectorAll('button').length > 4) {
    bar.classList.add('wgm-bar');
    const more = document.createElement('button');
    more.type = 'button'; more.className = 'wgm-more'; more.textContent = '☰ Lainnya';
    more.setAttribute('aria-expanded', 'false');
    more.onclick = () => {
      const open = bar.classList.toggle('open');
      more.textContent = open ? '✕ Tutup' : '☰ Lainnya';
      more.setAttribute('aria-expanded', String(open));
    };
    bar.appendChild(more);
  }

  const seen = new Set();
  const COLOR = { Common:'#94a3b8', Rare:'#38bdf8', Epic:'#c084fc', Legendary:'#facc15' };
  const CAP = { common:'basic_beast_capsule', rare:'aqua_flora_capsule', epic:'shadow_storm_capsule', legendary:'mythic_dragon_capsule' };
  const EL = { Fire:'20_Element_Fire', Volt:'21_Element_Lightning', Wind:'22_Element_Air', Water:'23_Element_Water', Frost:'23_Element_Water', Shadow:'24_Element_Dark', Earth:'25_Element_Earth', Nature:'25_Element_Earth', Steel:'25_Element_Earth' };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const note = (f, d, type) => { try { sfx.play(f, type || 'triangle', d, .07); } catch (_) {} };
  const buzz = ms => { try { navigator.vibrate?.(ms); } catch (_) {} };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  const show = card => {
    document.getElementById('wgm-stage')?.remove();
    const { mon, variant, packId } = ui.lastPull;
    const color = COLOR[mon.rarity];
    const stage = el('div'); stage.id = 'wgm-stage'; stage.style.setProperty('--r', color);

    // Babak 1: kapsul diketuk 3 kali sampai pecah
    const cap = el('button', 'wgm-cap'); cap.type = 'button'; cap.setAttribute('aria-label', 'Ketuk kapsul');
    const pic = el('img'); pic.alt = ''; pic.src = `assets/capsules/${CAP[packId] || CAP.common}.webp`; cap.appendChild(pic);
    const hint = el('p', 'wgm-hint', 'Ketuk kapsul 3x');
    const skip = el('button', '', 'Lewati'); skip.type = 'button';
    stage.append(cap, hint, skip);
    let taps = 0, opened = false;

    const reveal = () => {
      if (opened) return; opened = true;
      const copy = card.cloneNode(true);
      copy.classList.remove('gacha-reveal-source'); copy.querySelectorAll('[id],button').forEach(n => n.remove()); copy.removeAttribute('id');
      const img = el('img', 'wgm-card'); img.alt = `Kartu elemen ${mon.elem}`;
      img.src = `assets/cards/${EL[mon.elem] || '30_Wizard'}.png`; img.onerror = () => img.remove();
      const label = el('h2', 'wgm-rarity', `${mon.rarity.toUpperCase()}${variant === 'Normal' ? '' : ' • ' + variant.toUpperCase()}!`);
      const again = el('button', '', 'Buka lagi'); again.type = 'button';
      again.onclick = () => { stage.remove(); game.openPackFromWarehouse(packId); };
      again.hidden = !(state.warehouse[packId] > 0);
      const ok = el('button', '', 'Lanjut'); ok.type = 'button'; ok.onclick = () => stage.remove();
      const row = el('div', 'wgm-row'); row.append(again, ok);
      stage.replaceChildren(label, img, copy, row);
      const rank = Object.keys(COLOR).indexOf(mon.rarity);
      [523, 659, 784, 1047, 1319].slice(0, rank + 2).forEach((f, i) => setTimeout(() => note(f, .25), i * 110));
      buzz(rank > 1 ? [80, 60, 160] : 50);
      if (calm()) return;
      img.animate([{ transform: 'scale(.2) rotateY(180deg)', opacity: 0 }, { transform: 'scale(1) rotateY(0)', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,1.4,.4,1)' });
      const flash = el('div', 'wgm-flash'); stage.appendChild(flash);
      flash.animate([{ opacity: 1 }, { opacity: 0 }], 500).onfinish = () => flash.remove();
      for (let i = 0; i < 14 + rank * 16; i++) {
        const dot = el('i', 'wgm-dot'); stage.appendChild(dot);
        const a = Math.random() * 6.28, d = 120 + Math.random() * 260;
        dot.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(0)`, opacity: 0 }], { duration: 700 + Math.random() * 600, easing: 'ease-out' }).onfinish = () => dot.remove();
      }
    };
    cap.onclick = () => {
      if (opened || taps >= 3) return;
      taps++; note(220 + taps * 160, .15, 'square'); buzz(30 * taps);
      cap.style.filter = `drop-shadow(0 0 ${taps * 18}px ${color})`;
      hint.textContent = ['Retak…', 'Sedikit lagi!', 'Pecah!'][taps - 1];
      if (!calm()) cap.animate([0, -1, 1, -1, 1, 0].map(k => ({ transform: `rotate(${k * taps * 7}deg) scale(${1 + taps * .08})` })), { duration: 320 });
      if (taps === 3) setTimeout(reveal, 450);
    };
    skip.onclick = reveal;
    document.body.appendChild(stage);
  };
  new MutationObserver(() => {
    document.querySelectorAll('.gacha-reveal').forEach(card => { const id = card.dataset.reveal; if (!seen.has(id)) { seen.add(id); show(card); } });
  }).observe(document.body, { childList: true, subtree: true });
})();
