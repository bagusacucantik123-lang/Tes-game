# WARNET GACHA MONSTER 3D V2.0 — Tahap 39: PvP Battle Core

## Implementasi
- Room 2 pemain dapat dimulai pemilik room setelah kedua pemain online dan masing-masing sudah menyinkronkan minimal satu monster.
- Server membuat lineup dari monster tersinkron pemain (monster level tertinggi yang tersedia).
- Battle state, HP, giliran, aksi, log, dan winner dihitung serta disiarkan oleh server.
- Aksi: attack, skill, guard (pemulihan 12 HP).
- Server menolak aksi dari pemain yang bukan giliran, aksi tidak dikenal, dan start dari room yang tidak valid.
- UI room menampilkan lineup, HP, log, tombol aksi, dan pemenang.
- Tidak menambah reward/ranking dulu agar tidak memberi hadiah berdasarkan profil/gacha yang belum sepenuhnya server-authoritative.

## Pengujian
- Ditambahkan `tests/pvp.test.mjs` untuk room 2 pemain, giliran, damage, dan kondisi kemenangan.
- Jalankan `node --test tests/*.test.mjs` setelah dependensi `ws` tersedia.

## Batasan
- Battle adalah core PvP turn-based berbasis server, bukan animasi real-time frame-by-frame.
- Monster dipilih otomatis berdasarkan level tertinggi; pemilihan lineup UI dan atribut skill lengkap belum tersedia.
- Server Tahap 37 masih menerima profil/gacha dari klien dan hanya memvalidasi kewajaran. Jangan tambahkan reward bernilai ekonomi sebelum otoritas monster server diperkuat.
- Room tetap hilang saat server restart (batas Tahap 38).
- Belum diuji pada browser nyata, Android, atau APK.
