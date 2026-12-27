# TAHAP 211 — Legacy Module Schema Adapters, Shared Economy Migration & Unified World Event Bus

## Implementasi
- Menambahkan API `window.WGMStage211` pada HTML utama dan Android mirror.
- Inventarisasi key save legacy dan klasifikasi domain (tourism, trade, infrastructure, civilization, crisis, other).
- Adapter copy-only: snapshot JSON/raw data ke registry terpisah tanpa mengubah atau menghapus key asli.
- Adaptasi per key atau per domain melalui dashboard UI; hanya atas pilihan pengguna.
- Event bus lokal dengan ledger capped 100 event, `CustomEvent` `wgm:simulation-event`, serta notifikasi ke Stage 209 shared engine bila tersedia.
- Laporan runtime via API: inventory, registry, jumlah event, dan keberadaan shared engine.

## Keamanan dan batasan
- Tidak melakukan merge otomatis data ekonomi atau menulis kembali save lama; tiap sistem memiliki schema dan semantik berbeda.
- Snapshot tetap berada di localStorage browser/device; bukan cloud sync atau multiplayer.
- Event bus berjalan pada origin/tab yang sama; sinkronisasi antar tab/perangkat belum disediakan.
- Klasifikasi domain berbasis pola nama key, sehingga perlu review manual untuk data yang ambigu.

## QA yang dilakukan
- JavaScript file Stage 211 diperiksa dengan `node --check`.
- HTML utama dan Android mirror diverifikasi identik.
- ZIP CRC integrity diverifikasi.
- Browser runtime, APK, perangkat Android, dan migrasi end-to-end belum diuji.
