# Tahap 86 — Monster Battle AI Team Coordination, Multi-Target Pressure & Advanced Boss Tactics

## Implementasi
- AI battle menghitung jumlah anggota tim lawan yang masih hidup.
- AI membaca jumlah monster pemain yang sedang rentan (HP rendah) atau terkena status.
- Saat kondisi koordinasi terpenuhi, AI dapat memilih aksi `TEAM COORDINATION` dengan bonus damage ringan 10%; pada keputusan terkoordinasi lain diberi bonus kecil 4%.
- Boss memiliki peluang lebih tinggi untuk mengambil aksi koordinasi.
- Battle Log menampilkan penanda koordinasi ketika AI menekan target rentan.
- Damage fairness cap tahap sebelumnya tetap menjadi batas akhir; status, Guard, personality, fase Boss, dan aksi lainnya tetap terintegrasi.
- Perhitungan bersifat battle-local, tidak mengubah koleksi monster atau save data.
- `android-web/index.html` disalin dari HTML utama agar parity terjaga.

## QA yang dilakukan
- Pemeriksaan sintaks JavaScript inline dengan Node.js.
- Pemeriksaan parity HTML utama dan Android WebView.
- Pemeriksaan integritas ZIP.

## Batas QA
Browser gameplay interaktif dan perangkat Android fisik belum dijalankan; laporan ini tidak menyatakan runtime QA telah lulus.
