# Tahap 41 — Advanced Monster Fusion

## Implementasi
- Menambahkan tombol dan modal Advanced Fusion pada game utama dan Android web copy.
- Pemain memilih dua monster berbeda yang dimiliki; validasi UID/ownership dan saldo.
- Biaya fusion Rp250.000.
- Dua monster bahan dikonsumsi saat fusion sukses; hasil menjadi monster baru di koleksi.
- Hasil memilih spesies dari kumpulan yang selaras dengan elemen induk, rarity naik satu tingkat (Common/Rare/Epic/Legendary/Mythic, maksimum Mythic), level meningkat, evoStage dan permBonus mendapat bonus.
- Variant Holo diwariskan jika salah satu bahan Holo; selain itu ada peluang Foil.
- Catatan lineage fusion dan riwayat disimpan di save state.
- UI menampilkan pilihan pasangan, ringkasan aturan, dan riwayat fusion.

## Verifikasi
- Pemeriksaan sintaks inline JavaScript dilakukan dengan ekstraksi script dan `node --check`.
- Tes Tahap 40 breeding dan tes PvP dijalankan terpisah.
- Tes social/multiplayer penuh memerlukan dependency `ws` di server; belum diklaim lulus.
- Belum dilakukan uji browser interaktif, perangkat Android, atau build APK.
