# Tahap 43 — Boss Raid

## Implementasi
- Menambahkan akses Boss Raid pada game utama dan Android web copy.
- Tiga boss: Ember Titan, Void Dragon, dan Celestial Core dengan power, HP tampilan, hadiah uang, serta shard berbeda.
- Pemain memilih monster koleksi; kepemilikan dan kebutuhan power divalidasi.
- Kemenangan memberi uang, XP, Raid Shards; kemenangan berulang dan riwayat disimpan dalam `state.bossRaid`.
- UI menampilkan boss, power, hadiah, catatan kemenangan, shards, daftar monster, dan histori raid.
- Fitur offline/solo, tidak mengubah server multiplayer atau menghapus sistem dungeon/breeding/fusion.

## QA
- JavaScript inline di `index.html` dan `android-web/index.html` diperiksa dengan `node --check`.
- ZIP diuji dengan `unzip -t`.

## Batas QA
- Belum dilakukan browser/Android fisik atau APK build.
- Raid combat saat ini memakai power-check dan probabilitas kemenangan; bukan simulasi HP boss turn-by-turn atau animasi raid. Field HP boss adalah nilai informasi/UI.
