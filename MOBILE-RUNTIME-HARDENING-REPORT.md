# Mobile Runtime Hardening — Checkpoint 5

## Perubahan
- Profil renderer adaptif berdasarkan petunjuk kemampuan perangkat (hardware concurrency, device memory, dan coarse pointer).
- Perangkat terbatas memakai pixel ratio maksimum 1.15, menonaktifkan antialias, memilih `low-power`, dan menonaktifkan shadow map untuk mengurangi beban GPU.
- Perangkat lain tetap memakai pixel ratio maksimum 1.5 dan shadow map.
- Penanganan `webglcontextlost` menyimpan progres sebagai upaya pengamanan dan menampilkan pemberitahuan pemulihan.
- Penanganan `webglcontextrestored` mengatur ulang ukuran renderer dan shadow map.
- Game loop melewati update/render ketika dokumen berada di background; `lastTime` disinkronkan agar simulasi tidak mengejar waktu tersembunyi ketika kembali.
- Tidak mengubah rumus ekonomi, gacha, duel, inventory, maupun format save.

## Pemeriksaan
- JavaScript inline `node --check`: PASS.
- Pemeriksaan referensi aset statis: 64 path unik, 0 tidak ditemukan.
- Browser/WebGL runtime: NOT VERIFIED (Chromium smoke run sebelumnya timeout; CDN eksternal juga dibutuhkan).
- FPS, temperatur, dan penggunaan memori pada Android fisik: NOT VERIFIED.
- APK: NOT BUILT.

## Batasan
Deteksi perangkat adalah heuristik. Menonaktifkan shadow map pada perangkat terbatas merupakan kompromi visual untuk mengurangi beban GPU. Perlu diuji pada ponsel nyata dan dapat disetel ulang jika perangkat mampu. Penanganan context loss mengandalkan mekanisme pemulihan WebGL/Three.js browser; keberhasilannya belum diuji secara visual.
