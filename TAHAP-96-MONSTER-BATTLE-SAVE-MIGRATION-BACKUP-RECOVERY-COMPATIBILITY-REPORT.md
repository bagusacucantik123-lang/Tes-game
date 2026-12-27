# Tahap 96 — Save Migration, Backup Recovery & Data Compatibility

## Implementasi
- Parser save menerima envelope legacy versi 0 dan memigrasikannya ke schema save versi 1 saat dimuat.
- Save dengan versi lebih tinggi dari versi aplikasi tetap ditolak demi mencegah data future-schema merusak state.
- Setelah pemulihan backup/staging atau migrasi legacy, snapshot current-schema dipromosikan melalui staging dan diverifikasi sebelum staging dibersihkan.
- Backup lama tetap dipertahankan sebagai fallback; validasi state dan post-load integrity Tahap 95 tetap berjalan.
- Catatan integritas menyertakan versi laporan 2 dan sumber/migrasi.
- Android WebView HTML disinkronkan dengan HTML utama.

## QA yang dijalankan
- Pemeriksaan sintaks JavaScript inline melalui ekstraksi script dan `node --check`.
- Perbandingan byte HTML utama dan Android.
- Verifikasi integritas arsip ZIP.

## Batas QA
Tidak dilakukan simulasi browser interaktif, pengujian skenario localStorage rusak secara runtime, maupun uji perangkat Android fisik.
