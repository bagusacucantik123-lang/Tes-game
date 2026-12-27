# Checkpoint 9 — Rival NPC System

## Basis proyek
- Melanjutkan `index.html` dari Checkpoint 8; tidak mengganti game atau menghapus aset.
- Mempertahankan seluruh key dan versi save (`warnetGachaMonster3D_save_v1`, version 1).

## Implementasi
- Menambahkan enam rival permanen: Raka Duelist, Nadia Tamer, Bima Arena, Vex Collector, Sora Beastmaster, dan Kiro Tactician.
- Setiap rival memiliki identitas, kepribadian, gaya bermain, rating, level, statistik menang/kalah, progres perkembangan, tiga monster koleksi, serta monster andalan.
- Pertandingan Liga memakai roster dan kekuatan rival yang tersimpan, bukan nama/monster acak seperti sistem sebelumnya.
- Rival yang mengalahkan pemain memperoleh rating dan progres; secara berkala naik level dan mengembangkan monster andalannya.
- Kemenangan pemain memperbarui statistik rival terkait.
- Menambahkan panel profil rival di UI Arena yang menampilkan koleksi, monster andalan, PWR, rating, level, dan statistik.
- Data rival ikut masuk ke snapshot save. Save Checkpoint 8 dimigrasikan otomatis dengan membuat roster awal jika data rival belum ada; versi save tidak dinaikkan.
- Pertandingan normal dan Boss Arena tetap memakai alur yang sudah ada.

## Pengujian
- JavaScript inline `node --check`: PASS.
- Pemeriksaan struktur JSON manifest aset: PASS.
- Pemeriksaan referensi aset lokal: PASS (dijalankan terhadap path aset yang dirujuk pada source HTML).
- Integritas ZIP hasil: PASS.
- Browser/WebGL visual test: NOT RUN.
- Save/load interaktif di browser: NOT RUN; kompatibilitas legacy diperiksa secara statis melalui jalur migrasi dan tidak diklaim sebagai uji runtime.
- Android device / APK build / FPS profiling: NOT RUN.

## Batasan tersisa
- AI rival berjalan berbasis progres deterministik ringan, bukan simulasi background penuh saat game ditutup.
- Rival belum memiliki warnet/ekonomi; itu menjadi lingkup Checkpoint 10.
- Belum ada pengujian visual atau performa pada perangkat Android fisik.
