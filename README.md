# Model Mesh 3D (GLB)

Folder ini berisi model polygon 3D sungguhan dalam format glTF Binary (.glb), bukan gambar PNG yang ditempel pada plane. Setiap GLB memiliki geometri mesh dan material PBR. Statistik vertex/triangle dan status validasi tercatat di `mesh-manifest.json`.

## Kelompok model

- **Kapsul:** Basic Beast, Aqua & Flora, Shadow Storm, Mythic Dragon.
- **Monster:** Rock Normal, Foil, Holo, Legendary Dragon, Evolution Stage I dan II.
- **NPC:** Gamer, Gacha Collector, Mischievous Kid, Enforcer. Model NPC memiliki bagian tubuh terpisah untuk swing animasi sederhana; belum memakai armature skeletal Blender.
- **Food & item:** Dragon Steak, Evolution Berry, Lucky Charm, Overdrive Serum, Viral Promo Banner.
- **Props:** Gaming PC, Gacha Shelf, Battle Arena Table, AC, MCB, Fiber Turbo Router.
- **Environment:** Cybercafe, Gacha Shop, Monster Arena room shells.

## Runtime

HTML memuat GLB melalui Three.js `GLTFLoader`, memakai cache model, kemudian mengkloning scene untuk setiap instance. PNG tetap digunakan untuk thumbnail/UI dan fallback. Pastikan folder `assets/` berada di direktori yang sama dengan file HTML dan jalankan melalui HTTP server lokal/hosting, bukan memindahkan HTML sendirian.

## Batasan

- NPC belum memiliki skeletal armature/skin weights; animasi berjalan adalah rotasi bagian mesh terpisah.
- Environment GLB tersedia sebagai room shell terpisah, tetapi HTML saat ini tetap memakai satu scene bersama dengan tiga zona bertema.
- Belum ada verifikasi browser/WebGL atau perangkat Android pada checkpoint ini.
