# Tahap 156 — Regional Tourism, Travel Destinations & Visitor Economy

## Implementasi
- Menambahkan 4 destinasi wisata ekonomi: Pasar Kolektor, Pelabuhan Wisata, Resor Dataran Tinggi, dan Pusat Festival Kota.
- Setiap destinasi dapat dibangun dan ditingkatkan sampai Level 3 dengan biaya progresif.
- Persyaratan destinasi tertentu terhubung dengan level jaringan transportasi Tahap 155.
- Visitor Index dihitung dari level transportasi, infrastruktur publik, dan indeks ekonomi kota.
- Destinasi menghasilkan pendapatan pengunjung yang dapat diklaim sekali per hari game.
- Klaim memberi uang dan reputasi; investasi/level tercatat di `state.worldActivities`.
- Save lama kompatibel melalui default lazy pada pembacaan state.
- `index.html` dan `android-web/index.html` disinkronkan.

## Batas implementasi
Simulasi ekonomi dan UI/state. Belum menambahkan destinasi/map 3D, perjalanan realtime, atau NPC wisatawan aktif. Browser gameplay, Android fisik, dan APK belum diuji.
