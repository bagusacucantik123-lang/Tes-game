# Tahap 159 — Tourism Workforce, Hotel Staff & Service Operations

## Implementasi
- Panel Hotel Staff terpisah, dapat dibuka dari tombol HUD.
- Empat kategori tenaga kerja: resepsionis, housekeeping, koki/F&B, manajer hotel.
- Rekrutmen dengan biaya awal dan validasi saldo.
- Pelatihan layanan berlevel dengan biaya progresif.
- Indikator jumlah staf, service quality, kepuasan operasional, dan upah harian.
- Operasi harian menghasilkan pendapatan bersih setelah upah; klaim dibatasi satu kali per hari game.
- Data progres disimpan pada localStorage key `wgm_tourism_workforce_v159`, terpisah dan aman bagi save lama.
- UI dan fungsi tersedia di index.html dan android-web/index.html.

## QA
- Semua blok JavaScript inline diperiksa dengan `node --check`.
- `index.html` dan `android-web/index.html` dibandingkan identik.
- ZIP diuji dengan `unzip -t`.

## Batasan
Sistem ini adalah simulasi staf, ekonomi, dan UI. Belum ada NPC staf 3D, animasi kerja, atau integrasi otomatis dengan hotel 3D. Browser gameplay, perangkat Android, dan APK belum diuji.
