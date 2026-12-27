// Model monster prosedural per jenis nama; file .glb dapat menggantikannya.
(() => {
  if (typeof rebuildCompanionVisual !== 'function') return;
  // Akhiran nama monster -> model Quaternius di assets/monsters3d/
  const MODELS = { 'aetherlynx':'Ninja', 'glacierwing':'Birb', 'thornmaw':'Cactoro', 'voltseraph':'BlueDemon', 'tidewarden':'Fish', 'duskfang':'Demon', 'solaris rex':'Dino', 'ironbloom':'MushroomKing', 'cinderclast':'Orc', 'quakehorn':'Yeti', 'prismara':'Alien', 'frostveil':'Yeti', 'eclipse monarch':'MushroomKing', 'aurora colossus':'Tribal', 'starforge dragon':'Dino', 'tempest oracle':'Birb', 'abyssal crown':'Orc_Skull', pup:'Monkroose', kit:'Bunny', rat:'Frog', fin:'Fish', hound:'Orc', owl:'Birb', isk:'Cactoro', reaper:'Orc_Skull', gorilla:'Yeti', draco:'Dino', fox:'Ninja', titan:'MushroomKing', ling:'Alien', cub:'Tribal', drake:'Demon', moth:'BlueDemon', claw:'Dino', spark:'Birb', mite:'MushroomKing', golem:'Yeti' };
  let mixer = null, prev = 0;
  (function tick(now) {
    if (mixer) mixer.update(Math.min(0.05, (now - prev) / 1000 || 0));
    prev = now; requestAnimationFrame(tick);
  })(0);
  // Tinggi diukur dari vertex hasil rangka agar skala tiap model seragam
  function bounds(model) {
    const box = new THREE.Box3(), v = new THREE.Vector3();
    model.updateMatrixWorld(true);
    model.traverse(o => {
      if (!o.isMesh) return;
      const p = o.geometry.attributes.position;
      for (let i = 0; i < p.count; i += 4) {
        v.fromBufferAttribute(p, i);
        if (o.isSkinnedMesh) { o.skeleton.update(); o.boneTransform(i, v); }
        box.expandByPoint(v.applyMatrix4(o.matrixWorld));
      }
    });
    return box;
  }
  const TINT = { Fire:0xf97316, Water:0x38bdf8, Earth:0xa16207, Nature:0x22c55e, Volt:0xfacc15, Wind:0x67e8f9, Shadow:0x6d28d9, Crystal:0xc4b5fd, Steel:0x94a3b8, Light:0xfef08a, Frost:0x93c5fd, Cosmic:0xe879f9 };
  const mat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, flatShading: true, ...extra });

  function build(mon, stage) {
    const g = new THREE.Group(), main = mat(TINT[mon.elem] || 0x94a3b8), dark = mat(0x1e1b4b), pale = mat(0xfff7ed);
    const add = (geo, m, x, y, z, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
      const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); o.scale.set(sx, sy, sz); o.castShadow = true; g.add(o); return o;
    };
    const ball = r => new THREE.IcosahedronGeometry(r, 1), cone = (r, h) => new THREE.ConeGeometry(r, h, 7);
    const is = (...k) => k.some(n => mon.name.toLowerCase().endsWith(n));
    const bulky = is('golem', 'titan', 'gorilla'), flyer = is('owl', 'moth', 'reaper', 'spark', 'mite'), fish = is('fin'), lizard = is('draco', 'drake', 'isk', 'ling');
    const w = bulky ? 1.3 : 1, lift = flyer || fish ? 0.3 : 0, hy = 0.95 + lift;
    add(ball(0.4), main, 0, 0.52 + lift, 0, 0, 0, w, bulky ? 1.1 : 0.9, lizard || fish ? 1.3 : 1);
    add(ball(0.25), pale, 0, 0.45 + lift, 0.22, 0, 0, w, 1, 0.8);
    add(ball(0.33), main, 0, hy, 0.14);
    for (const s of [-1, 1]) {
      add(ball(0.085), pale, s * 0.13, hy + 0.05, 0.42);
      add(ball(0.045), dark, s * 0.13, hy + 0.05, 0.5);
      if (is('pup', 'hound', 'cub')) add(ball(0.13), dark, s * 0.3, hy + 0.08, 0.08, 0, s * 0.4, 0.6, 1.4, 0.6);
      else if (is('kit', 'fox', 'rat')) add(cone(0.14, is('rat') ? 0.2 : 0.38), main, s * 0.2, hy + 0.36, 0.08, 0, -s * 0.3);
      else if (lizard || bulky) add(cone(0.08, 0.3), pale, s * 0.2, hy + 0.3, 0.02, -0.3, -s * 0.4);
      if (flyer || is('draco', 'drake')) add(cone(0.28, 0.7), mat(TINT[mon.elem], { transparent: true, opacity: 0.8 }), s * 0.6, 0.72 + lift, -0.1, 0, s * 1.75, 1, 1, 0.2);
      if (bulky || is('claw')) add(ball(is('claw') ? 0.17 : 0.2), is('claw') ? pale : main, s * 0.55, 0.38, 0.15);
      if (!flyer && !fish) add(ball(0.14), dark, s * 0.22, 0.13, 0.05, 0, 0, 1, 0.7, 1.3);
    }
    if (fish) { add(cone(0.2, 0.42), main, 0, 1.32, -0.05, -0.4, 0, 0.25, 1, 1); add(cone(0.3, 0.35), main, 0, 0.82, -0.68, Math.PI / 2, 0, 1, 1, 0.3); }
    else if (!flyer && !bulky) add(cone(0.12, is('fox') ? 0.75 : 0.45), is('fox') ? pale : main, 0, 0.6, -0.52, -1.1);
    if (is('owl')) add(cone(0.07, 0.16), mat(0xf59e0b), 0, hy - 0.08, 0.5, Math.PI / 2);
    if (is('moth')) for (const s of [-1, 1]) add(cone(0.025, 0.4), dark, s * 0.14, hy + 0.45, 0.14, 0, -s * 0.4);
    // Ciri rarity dan evolusi
    const tier = ['Common', 'Rare', 'Epic', 'Legendary'].indexOf(mon.rarity);
    for (let i = 0; i < tier; i++) add(new THREE.OctahedronGeometry(0.09), mat(0xffffff, { emissive: TINT[mon.elem], emissiveIntensity: 0.9 }), (i - (tier - 1) / 2) * 0.24, hy + 0.55, 0);
    if (tier === 3 || stage >= 3) add(new THREE.TorusGeometry(0.68, 0.03, 6, 32), mat(0xfbbf24, { emissive: 0xb45309 }), 0, 0.08, 0, Math.PI / 2);
    g.scale.setScalar(0.9 + stage * 0.1);
    return g;
  }

  window.wgmModels = { MODELS, TINT, bounds };
  const original = rebuildCompanionVisual, loader = THREE.GLTFLoader && new THREE.GLTFLoader();
  window.rebuildCompanionVisual = function () {
    original();
    const item = getActiveCompanionMonster(); if (!item) return;
    const mon = MONSTERS.find(m => m.id === item.monsterId), old = companionMesh;
    if (!mon || !old) return;
    const next = build(mon, Number(item.evoStage) || 0);
    next.name = old.name; next.position.copy(old.position); next.rotation.copy(old.rotation); next.userData = old.userData;
    scene.remove(old); scene.add(next); companionMesh = next;
    mixer = null;
    const key = Object.keys(MODELS).find(k => mon.name.toLowerCase().endsWith(k));
    if (!key || !loader) return;
    loader.load(`assets/monsters3d/${MODELS[key]}.gltf`, file => {
      if (companionMesh !== next) return;
      const model = file.scene, tint = new THREE.Color(0xffffff).lerp(new THREE.Color(TINT[mon.elem] || 0xffffff), 0.35);
      model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; o.material = o.material.clone(); o.material.color.multiply(tint); } });
      const box = bounds(model), k = 1.3 / (box.max.y - box.min.y || 1);
      model.scale.multiplyScalar(k); model.position.y = -box.min.y * k;
      next.clear(); next.add(model);
      const idle = THREE.AnimationClip.findByName(file.animations, 'CharacterArmature|Idle') || file.animations.find(c => /idle$/i.test(c.name));
      if (idle) { mixer = new THREE.AnimationMixer(model); mixer.clipAction(idle).play(); }
    }, undefined, () => console.warn('Model gagal dimuat, memakai model cadangan:', MODELS[key]));
  };
  window.rebuildCompanionVisual();
})();
