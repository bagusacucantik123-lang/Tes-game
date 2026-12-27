# Checkpoint 11 — Advanced Monster AI

## Basis proyek
- Dilanjutkan langsung dari ZIP Checkpoint 10 — Rival Business Simulation.
- Mempertahankan HTML game, aset, sistem Gacha/koleksi, Arena/Liga/Boss, rival dan ekonomi bisnis rival. `index.html` diarahkan ke build Checkpoint 11.
- Key save dan versi save tidak diubah (`warnetGachaMonster3D_save_v1`, version 1); properti AI baru dimigrasikan dengan default merge pada roster rival.

## Implementasi
- AI rival menyimpan XP, adaptasi, elemen yang dipelajari dari pemain, strategi, jumlah rekrut, jumlah evolusi, dan pelajaran duel terakhir.
- Perkembangan monster bertahap: XP duel menaikkan level rival; monster utama berevolusi pada level 5 dan 12, monster pendukung ikut berkembang satu tahap di bawahnya; bonus permanen dibatasi.
- Rekrutmen monster otomatis mulai level 3 dan setiap ambang level ketiga berikutnya, maksimal 6 monster dan maksimal 3 rekrut baru.
- Pemilihan monster rival mempertimbangkan kekuatan, elemen yang dipelajari, kepribadian, varian, dan progres adaptasi.
- Komposisi tim memengaruhi kekuatan penantang Liga; strategi AI (Agresif, Defensif, Adaptif, Kolektor, Seimbang) memberi pengali ringan.
- Hasil pertandingan memperbarui statistik rival dan memicu pembelajaran baik saat rival menang maupun kalah.
- UI profil Arena menampilkan ukuran tim, evolusi, strategi, XP, rekrutmen, rating, dan rekor pertandingan.
- Pemrosesan terjadi saat pertandingan selesai; tidak menambah beban AI per frame.

## Pengujian
- JavaScript inline syntax: diperiksa dengan ekstraksi script dan `node --check`.
- Migrasi save lama: pemeriksaan statis nested merge AI; versi/key save tetap.
- Pemeriksaan string integrasi: team power, pemilihan monster, evolusi, rekrutmen, adaptive strategy, UI profil.
- Manifest dan referensi aset lokal: diperiksa terhadap file proyek.
- ZIP integrity: diuji setelah pengemasan.
- Browser runtime, simulasi pertandingan interaktif, save/load runtime, Android APK, perangkat fisik, FPS, dan penggunaan memori: belum diuji.

## Batasan
- Strategi dan adaptasi merupakan sistem angka ringan pada pipeline Arena yang sudah ada; tidak ada pertarungan monster otonom real-time yang baru.
- Tidak ada klaim APK dibangun atau performa Android terverifikasi.
