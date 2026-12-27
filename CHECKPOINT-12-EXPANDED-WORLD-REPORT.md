# CHECKPOINT 12 — Expanded World & Activities

## Basis dan kompatibilitas
- Dilanjutkan dari paket Checkpoint 11 Advanced Monster AI.
- Mempertahankan HTML utama, seluruh aset lokal, sistem Gacha/koleksi, Arena/Liga/Boss, Rival NPC, ekonomi bisnis rival, dan AI monster.
- SAVE_KEY dan SAVE_VERSION tidak diubah. Properti `worldActivities` dimigrasikan melalui default merge untuk save lama.

## Implementasi
- Menu baru Dunia & Aktivitas pada action bar.
- Hub aktivitas harian: Alun-alun Monster, Pasar Kolektor, Game Center, dan Taman Monster.
- Hadiah uang dan reputasi; bonus kecil mengikuti reputasi pemain.
- Kunjungan harian ke warnet keenam rival dengan reward wawasan pasar.
- Statistik eksplorasi, kunjungan, dan tantangan disimpan.
- Aktivitas hanya dapat diklaim sekali per hari game dan direset saat pergantian hari.
- Reward aktivitas memberi activity XP ringan pada arena champion bila tersedia.
- Tidak menambah loop AI per-frame atau dependensi baru.

## Pengujian
- Inline JavaScript diekstrak dan diperiksa dengan `node --check`.
- Manifest JSON dan seluruh referensi aset lokal diverifikasi.
- Pemeriksaan integritas ZIP dilakukan setelah pengemasan.
- Browser runtime, WebGL, save/load interaktif, Android APK, perangkat fisik, FPS, dan memori belum diuji.

## Batasan jujur
- Fitur ini adalah hub aktivitas terintegrasi pada UI, bukan peta kota 3D bebas-jelajah atau sistem streaming world baru.
- Tidak ada klaim APK atau performa Android telah diverifikasi.
