# Tahap 148 — Regional Town Expansion, Business Supply Chains & Dynamic Market Prices

- Menambahkan indeks harga pasar dinamis berbasis hari game dan pulse ekonomi (deterministik agar reload tidak mengacak ulang harga).
- Lima jenis usaha Tahap 147 memiliki barang suplai, harga pembelian, kapasitas gudang, kebutuhan stok per hari, dan estimasi pendapatan.
- Pemain dapat membeli suplai hingga 5 paket per aksi; biaya dipengaruhi indeks harga.
- Pengumpulan pendapatan mengonsumsi stok operasional dan memengaruhi hasil usaha: stok habis/kurang menurunkan pendapatan.
- UI menampilkan harga pasar, trend, stok, kebutuhan harian, proyeksi pendapatan, serta tombol restock.
- Data baru disimpan di `state.worldActivities`; save lama kompatibel dengan default stok kosong.
- `android-web/index.html` disinkronkan dengan `index.html`.
