# Changelog Tahap 120 — Customer Service Quality, VIP Benefits & Satisfaction Management

## Basis proyek
Dilanjutkan dari ZIP Tahap 119 Customer Memory & VIP Returning Customers. Proyek dan struktur arsip sebelumnya dipertahankan.

## Implementasi
- Tambah state persisten `customerServiceHistory` dan state harian `dailyCustomerService`.
- Tambah kalkulasi kualitas layanan dari kebersihan, moral staf, suhu, PC rusak, status listrik, dan antrean kasir.
- Semua kunjungan pelanggan yang sudah direkam oleh sistem Tahap 119 kini juga menghasilkan rating layanan yang dipengaruhi kondisi fasilitas.
- Rating memengaruhi kepuasan pada profil pelanggan, menambah catatan insiden layanan buruk, dan mengubah reputasi saat laporan harian diselesaikan.
- VIP yang menerima layanan baik mendapatkan benefit cashback kecil yang nyata; dibatasi maksimum Rp15.000 per transaksi dan Rp20.000 per pelanggan per hari.
- Bonus VIP meningkatkan loyalty/satisfaction, terhubung ke customer memory dan loyalty progression.
- Laporan akhir hari menampilkan kualitas, rating rata-rata, jumlah rating, insiden, benefit VIP, grade layanan, dan delta reputasi.
- Mirror `android-web/index.html` disinkronkan dengan HTML utama.
- Data tambahan disimpan melalui mekanisme snapshot state yang sudah digunakan proyek; field baru punya default saat inisialisasi sehingga save sebelumnya tetap dapat dibuka.

## QA
- Inline JavaScript syntax check: PASS untuk seluruh 4 inline script.
- Main HTML dan Android web mirror byte-identical: PASS.
- Static integration assertions: PASS (state, quality function, customer rating, VIP daily cap, daily report, UI card, history).
- ZIP integrity: diuji setelah packaging.
- Browser/device runtime, gameplay visual QA, dan APK build: belum dijalankan dalam lingkungan ini.
