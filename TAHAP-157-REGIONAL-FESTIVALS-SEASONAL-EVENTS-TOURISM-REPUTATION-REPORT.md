# Tahap 157 — Regional Festivals, Seasonal Events & Tourism Reputation

## Implementasi
- Menambahkan kalender festival regional empat fase yang berputar deterministik setiap 7 hari game.
- Festival Kolektor, Pekan Maritim, Festival Alam, dan Grand Festival Kota.
- Event terkait destinasi wisata yang harus dimiliki untuk membuka klaim.
- Hadiah uang dihitung dari indeks pengunjung dan level destinasi; klaim menambah reputasi dan pengaruh merchant.
- Statistik total festival, revenue, reputasi festival, dan streak tersimpan di `state.worldActivities`.
- Batas satu klaim per hari game, validasi destinasi, serta kompatibilitas save lama melalui default lazy.
- `index.html` dan `android-web/index.html` disinkronkan.

## QA
- Pemeriksaan sintaks semua blok JavaScript inline dengan Node.js.
- Pemeriksaan kesamaan file HTML utama dan Android mirror.
- Tes integritas ZIP.

## Batas implementasi
Simulasi event, ekonomi, reputasi, dan UI/state. Belum ada NPC festival 3D realtime, animasi event khusus, atau build APK. Browser gameplay dan perangkat Android belum diuji.
