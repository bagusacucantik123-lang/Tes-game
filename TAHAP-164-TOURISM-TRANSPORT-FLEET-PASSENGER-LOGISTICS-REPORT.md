# Tahap 164 — Tourism Transport Fleet & Passenger Logistics

## Fitur
- Empat tipe armada: Tour Van, Tour Minibus, Premium Coach, Coastal Shuttle.
- Pembelian armada mengurangi uang game bila `window.money` tersedia.
- Kapasitas kendaraan dihitung secara kumulatif dan menjadi syarat keberangkatan tur.
- Jalankan empat paket tur, hitung jumlah penumpang, pemasukan, biaya paket serta biaya operasi tiap kendaraan.
- Rekap perjalanan, penumpang, pendapatan bersih, biaya operasi, dan riwayat lokal tersimpan di localStorage.
- UI panel baru, tombol peluncur, dan salinan `android-web/index.html` disinkronkan.

## Batasan & QA
- Sistem ini simulasi UI/ekonomi lokal; belum menghubungkan NPC wisatawan bergerak, pathfinding 3D, fuel real-time, atau layanan backend.
- Pemeriksaan sintaks inline JavaScript, kesamaan HTML utama/Android, dan integritas ZIP dilakukan pada build ini.
- Browser, perangkat Android, dan APK belum diuji.
