# Tahap 57 — Mobile Performance System

## Perubahan
- Deteksi perangkat terbatas diperluas dengan low-memory, jumlah core, pointer coarse, viewport kecil, save-data, dan DPR tinggi.
- Profil grafis Low/Medium/High ditata ulang dengan batas pixel ratio lebih hemat pada perangkat terbatas.
- Adaptive render scaling lebih konservatif: penurunan resolusi bertahap lebih kecil, batas bawah 0.58, pemulihan bertahap.
- Preferensi reduced-motion mengurangi gerakan idle companion tertentu.
- `index.html` disinkronkan ke `android-web/index.html`.
- Ditambahkan empat regression tests untuk fitur mobile performance Tahap 57.

## Hasil validasi
- Release verification: 11/11 lulus.
- Existing test suite: 18 lulus, 2 gagal import karena `server/node_modules/ws/wrapper.mjs` tidak tersedia.
- Tahap 57 mobile-performance tests: 4/4 lulus.
- Inline JavaScript syntax: 6 script blocks diperiksa, lulus.
- Main HTML dan Android Web HTML: identik.
- ZIP integrity: lulus.

## Batasan
Belum ada pengujian FPS di perangkat Android fisik. Browser runtime dan test multiplayer/social belum tervalidasi karena dependency WebSocket belum terpasang.
