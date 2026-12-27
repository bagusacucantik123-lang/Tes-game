# TAHAP 212 — Unified Simulation Economy Transactions, Regional State Synchronization & Cross-System Gameplay Integration

## Implementasi
- Menambahkan API `window.WGMStage212` untuk transaksi ekonomi bersama, receipt ledger, scan sinkronisasi legacy, dan event notification.
- Transaksi tervalidasi: jumlah, treasury, engine tersedia; memakai `WGMSharedSimulation209.invest()` sehingga saldo/index regional dan global diubah engine shared.
- Menyediakan 3 investasi contoh: energi bersih, mobilitas regional, dan pertukaran budaya.
- Menyimpan receipt transaksi terpisah dengan batas 150 record; memancarkan event melalui Stage 211 dan `wgm:stage212-transaction`.
- Scan legacy memeriksa inventory/domain; tidak mengklaim migrasi otomatis dan tidak mengubah save legacy.
- Dashboard dapat dibuka dari tombol tetap; ditambahkan ke HTML utama dan Android mirror.

## Batasan
- Ini integrasi transaksi contoh ke engine Stage 209, bukan migrasi otomatis seluruh sistem lama.
- Sinkronisasi berlaku dalam origin/browser yang sama; tidak ada cloud, multiplayer, atau antar-perangkat.
- Browser runtime, APK, dan gameplay end-to-end belum diuji.

## QA
- Node syntax check pada script tahap baru.
- Main HTML dan Android mirror identik.
- ZIP CRC integrity diperiksa.
