// Model Quaternius untuk arena duel dan potret kartu.
(() => {
  const api = window.wgmModels;
  if (!api || !THREE.GLTFLoader) return;
  const loader = new THREE.GLTFLoader(), mixers = new Map();
  const info = id => {
    const mon = MONSTERS.find(m => m.id === id);
    const key = mon && Object.keys(api.MODELS).find(k => mon.name.toLowerCase().endsWith(k));
    return key ? { file: api.MODELS[key], elem: mon.elem } : null;
  };
  // Muat model yang sudah diwarnai, berpose Idle, tinggi = height, kaki di y=0
  const load = ({ file, elem }, height) => new Promise((ok, no) => loader.load(`assets/monsters3d/${file}.gltf`, g => {
    const model = g.scene, tint = new THREE.Color(0xffffff).lerp(new THREE.Color(api.TINT[elem] || 0xffffff), 0.35);
    model.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiply(tint); o.frustumCulled = false; } });
    const mixer = new THREE.AnimationMixer(model), idle = g.animations.find(c => /idle$/i.test(c.name));
    if (idle) { mixer.clipAction(idle).play(); mixer.update(0); }
    const box = api.bounds(model), k = height / (box.max.y - box.min.y || 1);
    model.scale.multiplyScalar(k); model.position.y = -box.min.y * k;
    const holder = new THREE.Group(); holder.add(model);
    ok({ holder, mixer, clips: g.animations });
  }, undefined, no));

  if (typeof buildArenaDuelModels === 'function') {
    const original = buildArenaDuelModels, hidden = new THREE.MeshBasicMaterial({ visible: false });
    window.buildArenaDuelModels = function () {
      original();
      arenaDuelTeamModels.forEach(slot => {
        const data = !slot.userData.wgm && info(slot.userData.duelMonsterId);
        if (!data) return;
        slot.userData.wgm = true;
        load(data, 0.75).then(({ holder, mixer, clips }) => {
          if (!slot.parent) return;
          slot.traverse(o => { if (o.isMesh) o.material = hidden; });
          holder.scale.setScalar(1 / (slot.scale.y || 1));
          slot.add(holder); mixers.set(slot, { mixer, clips, state: 'IDLE', action: mixer.clipAction(clips.find(c => /idle$/i.test(c.name))) });
        }).catch(e => console.warn('Model arena gagal', e));
      });
    };
    let prev = performance.now();
    (function tick(now) {
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0, (now - prev) / 1000)); prev = now;
      mixers.forEach((a, slot) => {
        if (!slot.parent) return mixers.delete(slot);
        const state = slot.userData.duelAnimState || 'IDLE';
        if (state !== a.state) {
          a.state = state;
          const want = { ATTACK: 'Punch', SKILL: 'Weapon', ULTIMATE: 'Jump', HIT: 'HitReact', DEFEAT: 'Death' }[state] || 'Idle';
          const clip = a.clips.find(c => c.name.split('|').pop() === want);
          if (clip) {
            const next = a.mixer.clipAction(clip).reset();
            next.setLoop(state === 'IDLE' ? THREE.LoopRepeat : THREE.LoopOnce); next.clampWhenFinished = true;
            if (next !== a.action) a.action.fadeOut(0.1);
            next.fadeIn(0.1).play(); a.action = next;
          }
        }
        a.mixer.update(dt);
      });
    })(prev);
  }

  // Potret: dipotret sekali per model+elemen, lalu disimpan di memori
  if (typeof getMonsterAssetHtml !== 'function') return;
  const shots = new Map(), queued = new Set();
  let renderer, chain = Promise.resolve();
  const apply = () => document.querySelectorAll('[data-wgm-shot]').forEach(el => {
    const url = shots.get(el.dataset.wgmShot);
    if (!url) return;
    const img = new Image(); img.src = url; img.alt = el.dataset.name;
    img.width = img.height = Number(el.dataset.size);
    el.replaceWith(img);
  });
  const shoot = (key, data) => {
    if (shots.has(key) || queued.has(key)) return;
    queued.add(key);
    chain = chain.then(() => load(data, 1)).then(({ holder }) => {
      if (!renderer) { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); renderer.setSize(192, 192); renderer.outputEncoding = THREE.sRGBEncoding; }
      const stage = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
      const sun = new THREE.DirectionalLight(0xffffff, 0.9); sun.position.set(2, 3, 4);
      stage.add(holder, sun, new THREE.HemisphereLight(0xffffff, 0x475569, 0.9));
      holder.rotation.y = -0.35; cam.position.set(0, 0.7, 2.4); cam.lookAt(0, 0.5, 0);
      renderer.render(stage, cam);
      shots.set(key, renderer.domElement.toDataURL('image/png'));
      apply();
    }).catch(e => console.warn('Potret gagal', e)).finally(() => queued.delete(key));
  };
  const originalHtml = getMonsterAssetHtml;
  window.getMonsterAssetHtml = function (item, size = 76) {
    const old = originalHtml(item, size), id = item && (item.monsterId || item.id), data = info(id);
    if (!data) return old;
    const key = `${data.file}-${data.elem}`, name = MONSTERS.find(m => m.id === id).name;
    shoot(key, data);
    return `<span data-wgm-shot="${key}" data-size="${size}" data-name="${name}">${old}</span>`;
  };
  new MutationObserver(apply).observe(document.body, { childList: true, subtree: true });
})();
