# TAHAP 153 — Regional Governance & Territory Upgrade

- Panel 5 wilayah: Pasar, Pesisir, Dataran Tinggi, Arcade, Ibu Kota.
- Klaim membutuhkan reputasi, kepemilikan usaha, pengaruh merchant, dan uang; biaya dipengaruhi tier dan rival.
- Territory upgrade level 0–3 meningkatkan income dan kontrol; biaya serta pengaruh diperiksa.
- Pendapatan harian wilayah dipotong biaya upkeep berdasarkan tier dan hanya bisa diklaim sekali per hari game.
- Simpanan berada di state.worldActivities; lazy initialization kompatibel dengan save lama.

## QA
- Script inline akan diperiksa dengan Node.js `node --check`.
- index.html dan android-web/index.html disinkronkan.
- Sistem merupakan simulasi state/UI; belum berupa wilayah 3D atau rival NPC realtime.
- Browser gameplay, Android device, dan APK belum diuji.
