# Changelog Tahap 121 — Customer Complaint Resolution, Service Recovery & Satisfaction Improvement

## Basis proyek
Dilanjutkan langsung dari ZIP Tahap 120 FULL; seluruh aset, versi historis, fitur dan struktur sebelumnya dipertahankan.

## Implementasi
- Tambah state persisten `customerComplaints`, `customerComplaintHistory`, dan `dailyComplaintRecovery` dengan default aman untuk save lama.
- Rating layanan di bawah 60 membuka keluhan pelanggan yang dikenal; mencegah keluhan ganda untuk pelanggan yang sama pada hari yang sama.
- Keluhan diberi tingkat normal/high/severe berdasar rating.
- Saat tutup hari, sistem melakukan service recovery: permintaan maaf, kompensasi proporsional terhadap transaksi, batas kompensasi per keluhan, dan tidak membuat saldo menjadi negatif.
- Profil pelanggan yang tersimpan mendapat pemulihan kepuasan dan loyalty setelah keluhan ditangani.
- Riwayat recovery dibatasi 100 catatan; ringkasan harian menampilkan keluhan yang ditangani, keluhan terbuka, biaya kompensasi dan poin kepuasan yang dipulihkan.
- Mirror Android disinkronkan dari HTML utama.

## QA
- Pemeriksaan sintaks JavaScript inline, integrasi state/function/daily close/UI, kesamaan mirror, dan integritas ZIP dijalankan setelah packaging.
- Browser runtime, gameplay visual, serta build APK tidak dijalankan pada tahap ini.
