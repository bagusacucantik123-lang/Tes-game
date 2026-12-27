# Tahap 149 — Regional Business Contracts, Wholesale Orders & Town Supply Logistics

- Menambahkan 3 kontrak suplai harian berputar menurut hari game: pesanan pasar, distributor regional, dan pesanan grosir kota.
- Kontrak mengharuskan usaha dimiliki dan stok mencukupi; penyelesaian mengonsumsi stok, membayar hadiah serta reputasi.
- Klaim kontrak tersimpan per hari dan per jenis, mencegah pengambilan hadiah berulang pada hari yang sama.
- Pesanan grosir membuka restock hingga 3 paket dengan diskon 8%, mensyaratkan indeks ekonomi minimal 25 serta ruang gudang dan uang mencukupi.
- UI Tahap 149 ditambahkan ke panel aktivitas kota dan menampilkan syarat, stok, hadiah, status klaim serta tombol tindakan.
- Data baru berada di `state.worldActivities`, menggunakan default lazy agar save lama tetap kompatibel.
- `android-web/index.html` disinkronkan dengan HTML utama.
- Ini adalah simulasi logistik melalui sistem ekonomi/UI; bukan kurir NPC realtime atau map/animasi 3D baru.
