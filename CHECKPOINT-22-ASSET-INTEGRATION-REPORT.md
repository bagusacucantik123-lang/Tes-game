# WARNET GACHA MONSTER 3D — CHECKPOINT 22
## Advanced 3D Asset Integration

Tanggal: 16 Desember 2026  
Basis: Checkpoint 21 — Advanced Monster Animation

## Ringkasan audit dan implementasi

Checkpoint 22 melanjutkan source Checkpoint 21. Aset GLB yang sudah terintegrasi tidak dibuat ulang. Audit menemukan 28 model GLB dalam `assets/models/mesh-manifest.json`, dengan total 22.732 vertex dan 44.404 triangle menurut manifest aset.

Sistem runtime Checkpoint 21 sudah memiliki cache `GLTFLoader`, daftar `GAME_MESH_PATHS`, cloning model, tiga environment shell (warnet, gacha, arena), model NPC, props, kapsul, dan model monster. Implementasi tersebut dipertahankan.

## Perubahan Checkpoint 22

1. Menambahkan resolver `resolveArenaMonsterMesh(member)` untuk memilih model arena berdasarkan data monster, variant, rarity, dan evolution stage.
2. Model Bumipup (`m1`) menggunakan GLB Rock Normal / Foil / Holo sesuai variant.
3. Evolution stage 1 menggunakan model evolved dragon stage 1.
4. Evolution stage 2 dan seterusnya menggunakan model evolved dragon stage 2.
5. Monster Legendary tanpa model individual menggunakan shared Legendary Dragon GLB.
6. Spesies lain yang belum memiliki GLB individual menggunakan Rock Monster sebagai fallback sementara; status fallback dicatat pada `userData.meshFallback` dan `userData.meshResolution`.
7. Snapshot tim arena sekarang membawa `variant` dan `evoStage` agar pemilihan visual tidak kehilangan informasi. Perubahan hanya pada snapshot runtime pertandingan, bukan struktur save.
8. `index.html` disinkronkan dengan file checkpoint aktif.

## Sistem lama yang dipertahankan

- Sistem bisnis warnet, NPC, gacha, collection, battle 3v3, progression, reward, dan UI.
- Rumus damage dan aturan pertarungan tidak diubah.
- Save key `warnetGachaMonster3D_save_v1` dan `SAVE_VERSION = 1` tidak diubah.
- Folder aset dan checkpoint sebelumnya tetap dipertahankan.

## Cakupan aset yang sudah ada

- Monster: Rock Normal/Foil/Holo, Legendary Dragon, Evolution Stage 1 dan 2.
- NPC: Gamer, Gacha Collector, Mischievous Kid, Enforcer.
- Props: Gaming PC, Gacha Shelf, Battle Table, AC, MCB, Router.
- Environment: Cybercafe, Gacha Shop, Monster Arena.
- Gacha: kapsul Basic, Aqua, Shadow, Mythic.
- Item: Steak, Berry, Lucky Charm, Overdrive Serum, Banner.

## Keterbatasan yang diketahui

- Belum tersedia GLB individual untuk setiap spesies monster. Fallback rock dipakai secara eksplisit untuk spesies non-Legendary yang belum memiliki model khusus.
- Asset loader masih mengambil Three.js r128 dan GLTFLoader melalui CDN; offline-first belum terpenuhi.
- Belum ada verifikasi visual browser/WebGL, Android emulator, atau perangkat fisik dalam lingkungan ini.
- Tidak ada klaim bahwa seluruh model memiliki skeletal rig atau animation clips.

## Status

Checkpoint 22 menyelesaikan pemetaan visual arena dan integrasi data variant/evolution ke pemilihan model, serta mempertahankan integrasi GLB dunia yang sudah ada. Status runtime WebGL tetap NOT VERIFIED sampai diuji di browser nyata.
