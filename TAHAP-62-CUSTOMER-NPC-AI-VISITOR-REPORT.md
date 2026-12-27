# Tahap 62 — Customer NPC & AI Visitor System

## Implementasi
- Menambahkan enam archetype pelanggan (collector, gacha fan, casual, community, premium, young gamer) dengan toleransi harga, preferensi pack, patience, dan intent.
- Metadata tipe, mood awal, intent, dan patience disimpan pada objek antrean kasir runtime; tidak mengubah schema save game.
- Mempertahankan alur stok, pembayaran cash/QRIS, antrean, visual NPC, dan sistem reputasi yang sudah ada.
- Menyalin entry HTML utama ke `android-web/index.html`.

## QA aktual
- `node scripts/verify-release.mjs`: 11/11 lulus.
- Test baru customer NPC: 3/3 lulus.
- Full suite: belum dijalankan pada tahap ini; dependency WebSocket sebelumnya diketahui belum tersedia, perlu instalasi `npm run test:install`.
- Browser runtime dan perangkat Android fisik belum diuji.
