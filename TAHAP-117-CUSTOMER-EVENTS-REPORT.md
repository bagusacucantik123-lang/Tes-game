# Tahap 117 — Customer Events

## Implementasi
- Menambahkan lima event pelanggan bergilir deterministik: Pesanan Khusus, Meetup Kolektor Monster, Kunjungan VIP, Hari Umpan Balik, dan Pelanggan Langka.
- Efek nyata pada laporan pendapatan toko/warnet, saldo uang, dan reputasi (reputasi dibatasi 0–100).
- Event ditampilkan dalam laporan akhir hari dengan deskripsi dan reward.
- Riwayat event dicatat pada state save utama, dibatasi 50 entri untuk mencegah pertumbuhan tanpa batas.
- Sistem event bisnis Tahap 67 dan semua fitur sebelumnya tetap dipertahankan.

## Validasi
- Source-level test Tahap 117 dibuat: `tests/tahap-117-customer-events.test.mjs`.
- Tes memverifikasi 5 skenario, dampak ekonomi/reputasi, tampilan laporan, dan riwayat.
- Build APK / perangkat Android tidak dijalankan pada lingkungan ini.
