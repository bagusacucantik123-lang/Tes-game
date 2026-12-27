# Tahap 40 — Monster Breeding & Incubator

## Implementasi
- Menambahkan menu **Breeding Monster** di UI game dan Android web copy.
- Pemain memilih dua monster berbeda yang sudah dimiliki.
- Biaya breeding Rp100.000; maksimal tiga telur di inkubator.
- Inkubasi berlangsung tiga menit nyata. Waktu mulai, waktu menetas, induk, spesies anak, rarity, dan variant disimpan dalam data telur.
- Hasil anak ditetapkan saat breeding dimulai, jadi reload tidak mengacak ulang hasil.
- Anak mewarisi kecenderungan elemen dari induknya; rarity/variant memiliki peluang variasi.
- Menetas menambahkan monster baru ke koleksi dan menyimpan lineage induk dalam record anak serta riwayat breeding.
- Monster induk tidak dikonsumsi atau dihapus. Save data baru bersifat aditif dan tetap memakai sistem save lama.
- Validasi mencakup kepemilikan induk, induk berbeda, saldo, kapasitas inkubator, timer, data spesies, dan batas koleksi.

## Verifikasi yang dilakukan
- JavaScript inline dari `index.html`: `node --check` lulus.
- Tes integritas Tahap 40: 4/4 lulus.
- Tes PvP Tahap 39 terisolasi: lulus.
- Tes multiplayer/social yang ada tidak dapat dijalankan karena dependensi `ws` belum terpasang di folder server (`ERR_MODULE_NOT_FOUND`).
- Belum dilakukan uji browser interaktif, perangkat Android, atau build APK. Ini checkpoint source dengan implementasi breeding, bukan klaim APK siap rilis.
