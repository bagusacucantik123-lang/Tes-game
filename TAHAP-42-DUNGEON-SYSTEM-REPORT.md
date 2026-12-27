# Tahap 42 — Dungeon System

## Implementasi
- Menambahkan tombol Dungeon ke game utama dan Android web copy.
- Dungeon solo/offline berisi 5 lantai berurutan: Gerbang Kristal, Gua Bayangan, Ruang Penjaga, Kuil Inti, Nexus Boss.
- Setiap lantai memiliki power penjaga dan hadiah uang serta XP.
- Pemain memilih monster yang masih dimiliki; power dihitung dari level, bonus permanen, stage evolusi, dan nilai dasar spesies.
- Validasi monster milik pemain, progres lantai, dan kemenangan; progres serta log run disimpan pada `state.dungeonProgress`.
- Penyelesaian run dapat direset untuk run berikutnya; UI menampilkan lantai aktif dan log hadiah.

## Verifikasi yang dilakukan
- `node --check` pada JavaScript inline hasil ekstraksi dari `index.html`: lulus.
- Tes integritas breeding, fusion, PvP, dan dungeon: 11/11 lulus.
- ZIP diuji dengan `unzip -t`.

## Batas QA
- Belum diuji secara interaktif di browser/Android nyata dan belum dibuat APK.
- Dungeon merupakan mekanik solo berbasis power-check dan probabilitas menang, bukan pertarungan animasi turn-by-turn.
- Multiplayer/server test penuh tidak diklaim; uji PvP core terpilih lulus.
