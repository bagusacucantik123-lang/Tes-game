# CHECKPOINT 14 — Monster Companion & Pet System

## Basis
- Dilanjutkan langsung dari ZIP Checkpoint 13, bukan membuat proyek baru.
- Mempertahankan HTML utama, aset lokal, Gacha/koleksi, Arena/Liga/Boss, Rival NPC, bisnis rival, aktivitas dunia, dan warga NPC.
- SAVE_KEY `warnetGachaMonster3D_save_v1` serta SAVE_VERSION `1` tidak diubah.
- Properti `companion` ditambahkan secara aditif; save lama tetap dapat dimuat dan default companion adalah tidak aktif.

## Implementasi
- Pemain dapat memilih satu monster milik sendiri dari tas koleksi sebagai companion aktif.
- Companion tampil sebagai karakter 3D prosedural ringan di area warnet; warna mengikuti elemen monster.
- Animasi idle menggunakan gerakan bobbing dan sway ringan, tanpa loop atau dependensi baru.
- Status kenyang, energi, dan ikatan tersimpan; kebutuhan berubah perlahan mengikuti waktu game.
- Interaksi memberi makan (3 pilihan), bermain, beristirahat, dan melepas companion.
- Makanan memakai sistem biaya uang game; bermain meningkatkan ikatan dan mengonsumsi energi.
- Jika monster companion tidak lagi ada di inventori, status companion dibersihkan secara aman.
- Companion tidak menghapus atau memindahkan monster dari inventori, etalase, maupun Arena.

## QA
- Inline JavaScript: PASS (`node --check`).
- JSON asset manifest: PASS.
- Referensi aset dalam manifest: 65 diperiksa, 0 hilang.
- ZIP integrity: diperiksa setelah pengemasan.
- Chromium headless dicoba tetapi timeout; browser/WebGL runtime belum terverifikasi. Interaksi save/load aktual, perangkat Android fisik, FPS/memori, dan APK belum diuji/dibangun.

## Batasan
- Model companion saat ini adalah mesh prosedural sederhana dengan warna berdasarkan elemen, bukan model GLB unik untuk masing-masing spesies.
- Companion berada pada area warnet yang terlihat kamera; belum ada sistem pathfinding kompleks atau interaksi sosial companion dengan NPC.
