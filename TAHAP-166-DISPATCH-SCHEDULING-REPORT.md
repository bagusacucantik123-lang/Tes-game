# TAHAP 166 — TOURISM FLEET DISPATCH SCHEDULING & ROUTE ASSIGNMENT

## Implementasi
- Tombol panel Tour Dispatch dan UI jadwal keberangkatan.
- Empat paket tur sinkron dengan nama dan jumlah penumpang agensi Tahap 163.
- Rute tematik per paket, pilihan hari dan jam.
- Penugasan kendaraan yang dimiliki dan pemeriksaan kapasitas.
- Dispatch mengonsumsi fuel sesuai tipe kendaraan dan mengurangi condition sesuai wear.
- Kendaraan dengan condition <25% atau fuel kurang ditolak sampai perawatan/isi ulang.
- Jadwal, statistik penumpang, dan log dispatch disimpan pada localStorage dengan key unik v166.
- Update inventaris dan kondisi armada melalui API Tahap 164/165; HTML utama dan Android mirror disamakan.

## QA
- Node syntax check pada inline scripts: dijalankan setelah patch.
- Main HTML dan android-web/index.html: byte-identical.
- ZIP integrity: testzip.
- Browser, Android device, dan APK: belum diuji.

## Batasan
Simulasi jadwal dan dispatch lokal; belum ada GPS/pathfinding, NPC penumpang real-time, atau backend multiplayer.
