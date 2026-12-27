# Mesh 3D Expansion & Integration — Checkpoint 5

## Pekerjaan pada kelanjutan checkpoint ini

- Jumlah model GLB bertambah dari 9 menjadi **28 model polygon 3D**.
- Dibuat 4 model NPC dengan bagian tubuh terpisah (mesh limbs) untuk animasi jalan sederhana.
- Dibuat model Dragon Steak, Evolution Berry, Lucky Charm, Overdrive Serum, dan Viral Promo Banner.
- Dibuat model kapsul Aqua/Flora, Shadow Storm, Mythic Dragon.
- Dibuat varian Rock Monster Foil/Holo dan Dragon Evolution Stage I/II.
- Dibuat 3 room-shell environment GLB: Cybercafe, Gacha Shop, Monster Arena.
- Semua GLB dicatat di `assets/models/mesh-manifest.json`.

## Integrasi source HTML

- `GAME_MESH_PATHS` sekarang memuat 28 file GLB dan menggunakan cache loader yang sudah ada.
- NPC di scene memakai model GLB sesuai tipe karakter; PNG tetap tersedia untuk UI/fallback. Pergerakan NPC lama dipertahankan. Animasi jalan memutar bagian kaki dan lengan yang terpisah.
- Showcase memilih model Normal/Foil/Holo dan Evolution Stage I/II sesuai data monster.
- Kapsul Gacha memakai empat model polygon terpisah.
- Item operasional dan consumable mendapat instance mesh visual di dunia game.
- PNG billboard yang sudah digantikan mesh disembunyikan ketika model GLB terkait selesai dimuat.
- Sistem ekonomi, antrean, AI waypoint, arena, save/load, dan data gameplay tidak sengaja diubah.

## Validasi yang berhasil

- **28/28 GLB** berhasil dibuka kembali dengan trimesh dan memiliki geometri/face.
- Semua 28 path GLB yang dirujuk source HTML ditemukan.
- Manifest JSON valid; 38 PNG tetap tercatat, 23 PNG mempunyai tautan model mesh terkait.
- JavaScript inline utama berhasil melewati `node --check`.
- Dokumentasi katalog dan manifest diperbarui.

## Validasi yang belum berhasil / batasan

- Browser smoke test tidak dapat diselesaikan: lingkungan tidak dapat menyelesaikan DNS ke `cdn.jsdelivr.net`, sementara source game yang diwarisi memuat Three.js dan GLTFLoader dari CDN. Ini bukan bukti bahwa scene runtime berhasil.
- Belum ada pengujian perangkat Android, profiling FPS/GPU, atau pengujian interaksi save/load secara langsung.
- NPC memiliki bagian mesh terpisah dan swing animation sederhana, **belum memakai skeletal armature/skin weights**.
- Tiga interior GLB sudah dibuat sebagai room-shell terpisah, tetapi HTML masih memakai satu scene bersama dengan tiga zona lantai bertema; belum ada transisi scene/interior terpisah.
- Model monster yang tersedia adalah model dasar dan varian dari concept sheet, bukan model unik untuk seluruh katalog monster game yang jumlahnya jauh lebih banyak.
