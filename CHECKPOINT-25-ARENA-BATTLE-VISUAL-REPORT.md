# Checkpoint 25 — Arena & Battle Visual Polish

## Implementasi
- Mempertahankan arena 3D, model tim, elemental VFX, hit particles, ultimate camera, serta panel victory/defeat yang sudah tersedia.
- VFX kini mengambil posisi monster target/penyerang aktif jika model tersedia, bukan selalu memakai koordinat tetap.
- Menambahkan shockwave ring berlapis dengan animasi terpisah untuk memberi feedback impact/ultimate yang lebih terbaca.
- Jumlah partikel dibatasi adaptif untuk perangkat terbatas; geometri/material VFX tetap dibuang setelah efek selesai.
- Menambahkan camera shake singkat dengan intensitas lebih kuat untuk ultimate dan hasil pertandingan.
- Framing ultimate camera menyesuaikan portrait/landscape.
- Tidak mengubah rumus damage, critical chance, elemental multiplier, energi ultimate, giliran, reward, maupun save schema.

## Batasan
Efek visual masih procedural Three.js; tidak ditambahkan aset animasi eksternal. Browser/WebGL visual QA dan pengujian perangkat Android belum dijalankan di lingkungan ini.
