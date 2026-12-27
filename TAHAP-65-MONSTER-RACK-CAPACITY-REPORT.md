# Tahap 65 — Monster Rack, Collection Capacity & Placement System

## Implementasi
- Kapasitas koleksi monster dasar ditetapkan 100.
- Rak penyimpanan tambahan dibeli sebagai unit terpisah seharga Rp180.000 per unit.
- Setiap rak menambah 50 slot koleksi; batas unit rak tambahan 100.
- Panel Companion/Koleksi menampilkan jumlah monster, kapasitas, jumlah rak, biaya dan tombol pembelian.
- Pembelian mengurangi uang, menyimpan progres, memperbarui HUD dan modal.
- Gacha/breeding hatch yang menambah monster memeriksa kapasitas baru; kapasitas penuh menolak penambahan dengan pesan.
- Save lama tetap kompatibel ketika properti jumlah rak belum ada; nilai jumlah rak tervalidasi saat save dibaca.
- Source utama dan Android WebView disinkronkan.

## QA
- Release verification: 11/11 lulus.
- Tahap 65 regression tests: 4/4 lulus.
- Full test suite: 48 lulus, 2 gagal saat import karena `server/node_modules/ws/wrapper.mjs` tidak tersedia (multiplayer/social); test tidak dihapus.
- ZIP integrity diperiksa.
- Browser runtime dan Android fisik belum diuji.

## Catatan
Tahap ini menambah kapasitas penyimpanan koleksi melalui unit rak tambahan. Visual 3D rack placement yang bisa dipindahkan bebas belum diterapkan; tahap berikutnya dapat menambahkan model rak dan sistem posisi/interaksi di dunia.
