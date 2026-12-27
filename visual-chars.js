// Ganti karakter kotak dengan karakter Kenney (CC0). Gameplay tetap memakai objek asli.
(() => {
  if (typeof scene === 'undefined' || !THREE.GLTFLoader) return;
  const DIR = 'assets/characters/', loader = new THREE.GLTFLoader();
  const load = f => new Promise((ok, no) => loader.load(DIR + f, ok, undefined, no));
  const MODELS = ['medium', 'feminine', 'large', 'small'];
  const SKINS = { medium:['adventurer','skater-masculine','criminal-masculine'], feminine:['skater-feminine','cyborg-feminine'], large:['criminal-masculine','adventurer'], small:['skater-masculine','skater-feminine'] };
  const textures = {}, done = new WeakSet(), active = new Set(), here = new THREE.Vector3(), v = new THREE.Vector3();
  const skin = name => textures[name] || (textures[name] = Object.assign(new THREE.TextureLoader().load(`${DIR}${name}.png`), { flipY: false, encoding: THREE.sRGBEncoding }));
  let count = 0;

  Promise.all([load('idle.glb'), load('walk.glb')]).then(files => {
    const [idle, walk] = files.map((f, i) => f.animations.find(c => new RegExp(i ? 'walk' : 'idle', 'i').test(c.name)) || f.animations[f.animations.length - 1]);

    async function dress(grp) {
      done.add(grp);
      const n = count++, type = MODELS[n % MODELS.length];
      const model = (await load(`character-${type}.glb`)).scene;
      const map = skin(SKINS[type][n % SKINS[type].length]);
      model.traverse(o => { if (o.isMesh) { o.material = new THREE.MeshStandardMaterial({ map, skinning: true, roughness: 0.8 }); o.castShadow = true; o.frustumCulled = false; } });
      const mixer = new THREE.AnimationMixer(model);
      const acts = { idle: mixer.clipAction(idle), walk: mixer.clipAction(walk) };
      acts.idle.play(); mixer.update(0); model.updateMatrixWorld(true);
      // Ukur tinggi dari vertex setelah rangka diterapkan
      const box = new THREE.Box3();
      model.traverse(o => {
        if (!o.isSkinnedMesh) return;
        o.skeleton.update();
        const p = o.geometry.attributes.position;
        for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i); o.boneTransform(i, v); box.expandByPoint(v.applyMatrix4(o.matrixWorld)); }
      });
      const k = (type === 'small' ? 1.15 : 1.4) / (box.max.y - box.min.y || 1);
      const holder = new THREE.Group(); model.scale.multiplyScalar(k); model.position.y = -box.min.y * k; holder.add(model);
      // Sembunyikan kotak lama; tetap ada supaya ketukan masih terdeteksi
      grp.children.forEach(c => { if (!c.isSprite) c.visible = false; });
      grp.add(holder);
      if (state.pcs.some(p => p.playerMesh === grp)) { sit(grp, holder, model); active.add({ grp, holder, seated: true }); return; }
      active.add({ grp, holder, mixer, acts, state: 'idle', last: grp.getWorldPosition(new THREE.Vector3()), still: 0 });
    }

    // Pose duduk dihitung dari arah tulang, jadi tidak bergantung pada sumbu rig
    function aim(model, name, dir) {
      const bone = model.getObjectByName(name), child = bone && bone.children.find(c => c.isBone);
      if (!child) return;
      model.updateMatrixWorld(true);
      const from = child.getWorldPosition(new THREE.Vector3()).sub(bone.getWorldPosition(new THREE.Vector3())).normalize();
      const delta = new THREE.Quaternion().setFromUnitVectors(from, dir.clone().normalize());
      const parent = bone.parent.getWorldQuaternion(new THREE.Quaternion());
      bone.quaternion.premultiply(parent.clone().invert().multiply(delta).multiply(parent));
    }
    // Sosok pemain PC bawaan game (pc.playerMesh) diposekan duduk di kursi
    function sit(grp, holder, model) {
      const fwd = new THREE.Vector3(0, -0.05, -1), down = new THREE.Vector3(0, -1, -0.05);
      holder.quaternion.copy(grp.getWorldQuaternion(new THREE.Quaternion()).invert()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI));
      model.updateMatrixWorld(true);
      for (const side of ['Left', 'Right']) {
        aim(model, side + 'UpLeg', fwd); aim(model, side + 'Leg', down);
        aim(model, side + 'Arm', new THREE.Vector3(0, -0.8, -0.5)); aim(model, side + 'ForeArm', new THREE.Vector3(0, -0.1, -1));
      }
      holder.updateMatrixWorld(true);
      const hip = model.getObjectByName('LeftUpLeg'), station = grp.parent;
      const hipUp = hip ? hip.getWorldPosition(new THREE.Vector3()).y - holder.getWorldPosition(new THREE.Vector3()).y : 0.6;
      const chair = station.children.find(c => c.isMesh && c.geometry.parameters && c.geometry.parameters.width === 0.75);
      const target = station.localToWorld(new THREE.Vector3(0, 0, chair ? chair.position.z - 0.05 : 0.6));
      target.y += 0.55 - hipUp;
      holder.position.copy(grp.worldToLocal(target));
    }

    const scan = () => scene.traverse(o => { if (o.userData.limbs && !done.has(o)) dress(o).catch(e => console.warn('Karakter gagal dimuat', e)); });
    scan(); setInterval(scan, 1000);

    let prev = performance.now();
    (function tick(now) {
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0, (now - prev) / 1000)); prev = now;
      active.forEach(a => {
        if (!a.grp.parent) { active.delete(a); done.delete(a.grp); return; }
        a.grp.children.forEach(c => { if (c !== a.holder && !c.isSprite) c.visible = false; });
        if (a.seated) return;
        a.grp.getWorldPosition(here);
        a.still = here.distanceToSquared(a.last) > 1e-6 ? 0 : a.still + dt; a.last.copy(here);
        const next = a.still < 0.2 ? 'walk' : 'idle';
        if (next !== a.state) { a.acts[next].reset().fadeIn(0.2).play(); a.acts[a.state].fadeOut(0.2); a.state = next; }
        a.mixer.update(dt);
      });
    })(prev);
  }).catch(e => console.warn('Animasi karakter gagal dimuat, memakai karakter lama', e));
})();
