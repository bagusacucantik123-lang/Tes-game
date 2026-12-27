# TAHAP 123 — NPC RELATIONSHIP MILESTONES & PERSONALIZED WORLD TIPS

## Implementasi
- Memperluas interaksi warga yang sudah ada dengan milestone keakraban pada 25, 50, dan 75.
- Setiap milestone memberikan hadiah uang dan reputasi; hadiah disimpan dalam `npc.relationshipRewards` agar hanya diklaim sekali per NPC.
- Obrolan menampilkan petunjuk aktivitas berdasarkan peran NPC, seperti pedagang, kolektor, pelatih, mekanik, atau gamer.
- Hadiah interaksi tetap mengikuti formula dasar sebelumnya; milestone ditambahkan sebagai bonus satu kali.
- Penjelasan panel warga diperbarui dan HTML utama disalin ke mirror Android.
- Semua perubahan memakai state NPC yang sudah tersimpan, tanpa mengganti sistem save/load atau game loop.

## QA statis
- Inline JavaScript: diperiksa dengan `node --check` (hasil dilampirkan pada proses paket).
- `index.html` dan `android-web/index.html`: identik.
- ZIP: diuji CRC/integritas setelah dibuat.

## Batasan
- Belum diuji browser interaktif/WebGL, save/load runtime, atau perangkat Android.
- APK belum dibangun.
