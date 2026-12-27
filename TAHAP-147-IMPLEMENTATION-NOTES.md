# Tahap 147 — Living Town Economy, NPC Business Ownership & Regional Trade Network

## Implementasi
- Tambah lima usaha komunitas yang dapat dibeli permanen berdasarkan indeks ekonomi dan reputasi kota: Kios Pasar, Galeri Monster, Pusat Latihan, Kafe Komunitas, Koperasi Kota.
- Setiap usaha memiliki biaya investasi, pengelola NPC, deskripsi, pendapatan dasar harian, dan syarat progres.
- Pendapatan usaha dapat dikumpulkan sekali per hari game; total pendapatan dan hari klaim disimpan.
- Tambah empat rute regional: Hutan Monster, Pesisir, Dataran Tinggi, dan Ibu Kota. Rute dikunci oleh indeks ekonomi/reputasi dan dapat diselesaikan maksimal tiga kali.
- Trade route memberi uang dan reputasi; semua state tambahan ditempatkan di `state.worldActivities` untuk kompatibilitas save lama.
- UI Tahap 147 dimasukkan ke panel aktivitas kota dan disalin identik ke `android-web/index.html`.

## Batasan
Ini simulasi ekonomi lewat sistem UI/game state, bukan peta regional 3D baru, NPC business AI berjalan di background, atau cutscene baru.
