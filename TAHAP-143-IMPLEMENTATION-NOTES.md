# Tahap 143 — Dynamic Town NPC Schedules, Community Reputation & Living World Reactions

## Implementasi
- NPC kota memiliki jadwal aktivitas bergilir lima hari dengan waktu dan lokasi aktivitas.
- Panel jadwal menampilkan narasi aktivitas dan reaksi komunitas yang berubah berdasarkan reputasi pemain, event komunitas yang diselesaikan, serta kenangan museum yang direkam.
- Pemain dapat menemui NPC terjadwal dan membantu aktivitasnya sekali per hari untuk memperoleh uang dan reputasi.
- Interaksi tersimpan pada `state.worldActivities`; sistem menginisialisasi objek dasar sehingga save lama tetap dapat dipakai.
- UI dan logika disinkronkan ke `android-web/index.html`.

## Batasan
Jadwal dan reaksi saat ini berupa sistem gameplay/UI berbasis hari game, bukan simulasi NPC berjalan bebas di scene 3D atau cutscene bersuara. Browser gameplay, perangkat Android, dan build APK belum diuji.
