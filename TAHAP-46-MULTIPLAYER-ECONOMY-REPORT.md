# Tahap 46 — Multiplayer Economy

## Implementasi
- Melanjutkan checkpoint Tahap 45; fitur offline game yang ada dipertahankan.
- Menambahkan protokol server online `economy_state`, `market_list`, `market_buy`, dan `market_cancel`.
- Wallet online awal Rp500.000 dan saldo/listing disimpan pada data server pemain.
- Pemain dapat memasang monster tersinkron miliknya pada marketplace dengan harga Rp1.000–Rp100.000.000.
- Listing aktif dicek kepemilikan, listing duplikat dicegah, pembelian diri sendiri ditolak, saldo pembeli divalidasi, dan transaksi memindahkan monster serta saldo seller/buyer.
- UID monster pada akun pembeli diganti untuk mencegah tabrakan identitas.
- Listing tersimpan di server, status active/sold/cancelled, dan endpoint state memberi saldo serta daftar listing aktif.
- `index.html` dan `android-web/index.html` disamakan.

## Batasan penting
- Ini merupakan inti protokol ekonomi multiplayer server, belum ada panel marketplace visual yang terhubung di UI game.
- Data roster masih menerima sinkronisasi profil dari client pada protokol multiplayer lama. Untuk ekonomi bernilai kompetitif/produksi, perlu tahap berikutnya: server-authoritative inventory, audit anti-duplikasi, escrow, pajak/fee, dan persistensi transaksi yang lebih kuat.
- Listing dan wallet tersimpan di file data server; room PvP tetap in-memory sesuai sistem sebelumnya.

## QA
- `node --check server/social.mjs`: lulus.
- `index.html` dan Android web copy identik: lulus.
- ZIP integrity: diperiksa setelah paket dibuat.
- Tes integrasi WebSocket belum dijalankan karena dependency `ws` tidak tersedia dan instalasi dependency timeout.
- Belum diuji langsung di Android atau APK.
