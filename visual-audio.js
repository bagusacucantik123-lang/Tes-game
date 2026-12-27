// Suara Kenney (CC0) lewat bus SFX lama, jadi volume dan tombol senyap tetap berlaku.
(() => {
  if (typeof sfx === 'undefined') return;
  const data = {}, buffers = {}, names = { beep: 'click', coin: 'coin', gacha: 'gacha' };
  Object.values(names).forEach(n => { data[n] = fetch(`assets/audio/${n}.ogg`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)); data[n].catch(() => {}); });
  const decode = () => Object.values(names).forEach(n => {
    if (buffers[n] !== undefined) return;
    buffers[n] = null;
    data[n].then(a => sfx.ctx.decodeAudioData(a)).then(b => { buffers[n] = b; }).catch(() => {});
  });
  Object.entries(names).forEach(([method, file]) => {
    const original = sfx[method].bind(sfx);
    sfx[method] = () => {
      sfx.unlock(); if (!sfx.ctx) return;
      decode();
      if (!buffers[file]) return original(); // belum siap: pakai nada lama
      const src = sfx.ctx.createBufferSource(); src.buffer = buffers[file];
      src.connect(sfx.sfxBus); src.start();
    };
  });
  addEventListener('pointerdown', () => { sfx.init(); if (sfx.ctx) decode(); }, { once: true });
})();
