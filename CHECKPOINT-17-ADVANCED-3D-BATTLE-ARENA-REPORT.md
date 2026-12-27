# CHECKPOINT 17 — ADVANCED 3D BATTLE ARENA

## Basis pengembangan
Melanjutkan penuh proyek Warnet Gacha Monster 3D dari Checkpoint 16. Sistem arena, Liga, Boss, skill, rival, ekonomi, world/NPC, companion, evolusi, dan format save lama dipertahankan.

## Implementasi
- Arena menyiapkan roster snapshot hingga 3 monster pemain dan 3 monster lawan.
- Enam instance model GLB ditempatkan pada formasi 3v3. Instance memakai cache clone yang sudah ada; aset GLB yang belum tersedia menggunakan fallback model rock/dragon yang tersedia.
- Animasi idle, lunge, recoil, dan emissive hit berjalan per model dengan phase berbeda.
- Panel pertandingan menampilkan HP individual, monster aktif, target lawan, nomor giliran, serta kontrol pergantian monster dan pemilihan target.
- HP panel bergerak mengikuti progres duel; ini merupakan state presentasi arena dan belum menggantikan perhitungan hasil/skill inti menjadi simulasi damage per aksi.
- Efek partikel benturan mengikuti target lawan yang dipilih.
- Snapshot tim tidak mengonsumsi monster dari inventori. Save key dan versi save tidak diubah.

## Batasan yang diketahui
- Proyek hanya menyediakan model GLB monster rock dan dragon/evolution; model individu lain masih memakai fallback visual tersebut. Identitas/nama/roster tetap dibedakan di data tim.
- Pergantian aktif dan target saat ini mengatur pilihan/presentasi arena; belum menjadi sistem turn-based penuh yang memindahkan giliran skill ke monster terpilih.
- Kamera sinematik ultimate dan animasi victory/defeat khusus per anggota tim belum ditambahkan.
- Belum membuat APK atau mengukur FPS/memori di perangkat Android fisik.
