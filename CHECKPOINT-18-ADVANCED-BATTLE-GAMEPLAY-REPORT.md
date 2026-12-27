# CHECKPOINT 18 — ADVANCED BATTLE GAMEPLAY & COMBAT AI

## Implementasi
- Mengubah duel arena dari pengurangan HP otomatis berbasis waktu menjadi pertarungan berbasis giliran.
- Aksi pemain: Serang, Skill, Bertahan, dan Ultimate.
- Energi ultimate bertambah melalui penggunaan skill; ultimate memerlukan 100% energi.
- AI lawan membalas setiap aksi pemain dan menargetkan anggota tim pemain yang HP-nya paling rendah.
- Strategi rival memengaruhi bobot damage AI; boss memiliki tekanan serangan lebih tinggi.
- Damage mengubah HP tim secara langsung; monster tumbang otomatis diganti dengan anggota tim hidup saat diperlukan.
- Kemenangan/kekalahan ditentukan oleh kondisi HP seluruh anggota tim, bukan perbandingan PWR acak.
- Duel tidak lagi dimulai otomatis oleh event spawn; pemain memulai pertandingan secara sadar.
- Liga, Boss, hadiah, reputasi, rival progression, tim snapshot, dan save key/version lama dipertahankan.

## Batasan
- Aksi AI dieksekusi langsung setelah aksi pemain (tanpa delay animasi terjadwal) agar alur stabil pada perangkat mobile.
- Skill/ultimate menggunakan damage tier gameplay generik; belum ada animasi skill spesifik tiap elemen.
- Model visual fallback dan keterbatasan model GLB dari Checkpoint 17 tetap berlaku.
- Belum membangun APK atau mengukur FPS/memori pada perangkat Android fisik.
