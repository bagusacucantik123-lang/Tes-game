# Tahap 119 — Customer Memory & VIP Returning Customers

## Basis dan cakupan
- Melanjutkan proyek lengkap Tahap 118 Customer Loyalty & Reputation.
- Mempertahankan seluruh file, asset, fitur, dan struktur proyek sebelumnya.
- Menambahkan profil pelanggan persisten dengan identitas berbasis nama yang dinormalisasi.

## Implementasi
- `customerMemory` menyimpan profil, hari pertama/terakhir, jumlah kunjungan, kunjungan toko/warnet, total belanja, loyalty, kepuasan, streak, dan status VIP.
- Transaksi kasir mencatat kunjungan, pengeluaran, dan kepuasan pelanggan.
- Pelanggan warnet tercatat saat masuk dan saat sesi selesai; nama pelanggan warnet yang baru dikenal dapat kembali melalui pemilihan pelanggan berulang.
- VIP membutuhkan setidaknya 5 hari kunjungan, loyalty 100, dan kepuasan 65; status dihitung dari perkembangan aktivitas, bukan sekadar label UI.
- Retensi memberi bonus pendapatan harian terukur, dibatasi maksimum 6% dari pendapatan toko + warnet.
- Laporan harian menampilkan pelanggan kembali, VIP aktif, jumlah profil tersimpan, bonus retensi, dan daftar VIP teratas.
- Riwayat ringkasan retensi dibatasi 60 hari. Data baru menggunakan mekanisme snapshot state existing sehingga bersifat aditif untuk save lama.
- Sinkronisasi mirror Android `android-web/index.html` dengan `index.html`.

## Validasi
- 4 blok JavaScript inline diekstrak dan diperiksa menggunakan `node --check`: PASS.
- Pemeriksaan keberadaan implementasi dan panel laporan Tahap 119: PASS.
- Mirror Android sama dengan halaman utama: PASS.
- Save schema lama tidak diubah; data baru ditambahkan pada state: PASS (statis).
- ZIP integrity check: dilakukan setelah packaging.

## Belum diverifikasi
- Browser runtime, interaksi 3D aktual, simulasi pelanggan end-to-end, dan tampilan visual pada perangkat Android.
- Pengujian save/load langsung dalam browser.
- APK Android belum dibuild.
