# Warnet Gacha Monster 3D V2.0 — Tahap 118 Customer Loyalty & Reputation

## Basis dan pelestarian
- Basis: ZIP `Warnet-Gacha-Monster-3D-V2.0-TAHAP-117-CUSTOMER-EVENTS-FULL.zip`.
- Proyek dikembangkan secara inkremental; struktur folder, asset, fitur, data, dan file tahap sebelumnya dipertahankan.
- File gameplay utama yang diubah: `index.html` dan mirror Android `android-web/index.html`.
- Save snapshot sudah menyimpan properti state baru secara otomatis. Parser save memvalidasi jenis data sesuai baseline state; save Tahap 117 yang tidak memiliki field loyalty baru menggunakan nilai default.

## Fitur yang diimplementasikan
- Loyalty Points persisten yang dihitung pada laporan akhir hari berdasarkan revenue bisnis, event pelanggan, dan reputasi, dengan batas earning harian.
- Lima tier loyalitas: Pengunjung (0), Silver (100), Gold (350), Platinum (800), Elite (1600).
- Bonus pendapatan tier aktif masing-masing 0%, 2%, 4%, 6%, 8%.
- Reward milestone satu kali pada 100/350/800/1600 poin berupa uang dan reputasi.
- Progress menuju tier berikutnya, total poin, poin harian, bonus tier, milestone reward, dan kenaikan tier ditampilkan pada laporan akhir hari.
- Riwayat loyalty harian tersimpan dengan batas 60 catatan.
- Sistem terhubung dengan event pelanggan Tahap 117 dan reputation state yang ada.
- Implementasi disinkronkan ke HTML utama dan Android web mirror.

## QA yang dijalankan
- Node inline JavaScript syntax check pada HTML utama: PASS (4 script inline).
- Node inline JavaScript syntax check pada Android mirror: PASS (4 script inline).
- Pemeriksaan statis kontrak state loyalty, resolver, tier bonus, milestone: PASS pada kedua build.
- Save compatibility: default field baru ada pada state awal dan save snapshot mengambil seluruh field non-transient; inspeksi statis PASS.
- Browser visual/runtime, balancing playtest, Android device QA, dan APK build: NOT VERIFIED.

## Catatan
- Loyalty points diberikan saat resolusi laporan akhir hari, sehingga proses earning tidak berjalan berulang per frame.
- Milestone ditandai claimed sebelum reward berikutnya dapat diberikan, dan hanya sekali per profil save.
- Semua klaim QA di atas adalah pemeriksaan yang benar-benar dijalankan; tidak diklaim sebagai full runtime test.
