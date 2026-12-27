// Perabot Kenney Furniture Kit (CC0). Layar PC dan area ketuk asli dipertahankan.
(() => {
  if (typeof scene === 'undefined' || !THREE.GLTFLoader) return;
  const loader = new THREE.GLTFLoader();
  // Muat lalu paskan ke ukuran [lebar, tinggi, dalam]; alas di y=0, titik tengah di x/z
  const put = (name, size, parent, x, y, z, ry = 0) => new Promise((ok, no) => loader.load(`assets/furniture/${name}.glb`, file => {
    const m = file.scene, box = new THREE.Box3().setFromObject(m), s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const k = Math.min(size[0] / s.x, size[1] / s.y, size[2] / s.z);
    m.position.set(-c.x, -box.min.y, -c.z);
    m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    const g = new THREE.Group(); g.add(m); g.scale.setScalar(k); g.position.set(x, y, z); g.rotation.y = ry;
    parent.add(g); ok(g);
  }, undefined, no));
  const warn = e => console.warn('Perabot gagal dimuat', e);

  const stations = [];
  scene.traverse(o => { if (o.children.some(c => c.userData.type === 'pc')) stations.push(o); });
  stations.forEach(grp => {
    const find = w => grp.children.find(c => c.isMesh && c.geometry.parameters && c.geometry.parameters.width === w);
    const desk = find(2.1), chair = find(0.75);
    if (desk) put('desk', [2.1, 0.9, 1.2], grp, 0, 0, 0).then(g => {
      desk.visible = false;
      const top = new THREE.Box3().setFromObject(g).max.y - grp.position.y;
      put('computerKeyboard', [0.7, 0.2, 0.3], grp, -0.1, top, 0.2).catch(warn);
      put('computerMouse', [0.2, 0.15, 0.25], grp, 0.5, top, 0.2).catch(warn);
    }).catch(warn);
    if (chair) put('chairDesk', [0.8, 1.15, 0.8], grp, chair.position.x, 0, chair.position.z, Math.PI).then(() => { chair.visible = false; }).catch(warn);
  });

  // Dekorasi di tepi ruangan
  [['loungeSofa', [2.2, 1, 1], -7.25, 3.2, Math.PI / 2], ['tableCoffee', [1, 0.45, 0.7], -6.2, 3.2, Math.PI / 2], ['speaker', [0.6, 1.3, 0.6], -7.4, 1.4, Math.PI / 2],
   ['bookcaseOpen', [1.4, 2, 0.5], -6.2, -6.5, 0], ['kitchenFridgeSmall', [0.9, 1.3, 0.8], 7.35, 0.4, -Math.PI / 2], ['trashcan', [0.45, 0.7, 0.45], 7.45, 1.6, 0],
   ['pottedPlant', [0.8, 1.3, 0.8], -7.3, -6.3, 0], ['pottedPlant', [0.8, 1.3, 0.8], 7.3, -6.3, 0], ['pottedPlant', [0.8, 1.3, 0.8], -7.3, 6.2, 0], ['pottedPlant', [0.8, 1.3, 0.8], 7.3, 6.2, 0]
  ].forEach(([n, size, x, z, ry]) => put(n, size, scene, x, 0, z, ry).catch(warn));
})();
