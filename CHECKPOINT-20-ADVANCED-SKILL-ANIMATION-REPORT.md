# CHECKPOINT 20 — ADVANCED SKILL ANIMATION & CINEMATIC ULTIMATE

## Implementasi
- Menambahkan VFX partikel 3D ringan untuk aksi serangan dan skill berdasarkan elemen monster.
- Ultimate menggunakan burst partikel lebih besar dan ring energi yang berkembang.
- Serangan balasan AI memunculkan VFX pada sisi lawan.
- Menambahkan animasi banner Victory/Defeat ketika kondisi pertandingan berakhir.
- Efek memakai geometri sementara dan dibersihkan setelah selesai untuk mencegah penumpukan resource GPU.
- Mempertahankan alur turn-based, roster 3v3, elemental matchup, critical hit, reward/progression, dan save key/version.

## QA dan batasan
- JavaScript inline syntax, JSON manifest, asset paths, dan integritas ZIP diperiksa.
- Belum diverifikasi pada browser interaktif atau perangkat Android fisik; belum ada pengukuran FPS/memori dan build APK.
- Efek dibuat dengan Three.js procedural primitives; bukan animasi skeletal khusus tiap model monster.
