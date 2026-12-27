# Tahap 55 — Engine Performance Optimization

## Basis
Melanjutkan source dari paket Tahap 54; bukan proyek baru. File utama `index.html` dan salinan Android `android-web/index.html` diperbarui bersamaan.

## Perubahan
- Menambahkan adaptive render scaling berdasarkan moving average biaya render WebGL.
- Ketika render berat terdeteksi beberapa sampel berturut-turut, pixel ratio diturunkan bertahap 10%, sampai batas skala adaptif 0.62.
- Ketika beban render stabil dalam periode lebih panjang, skala dinaikkan perlahan 5% sampai kembali ke profil kualitas pengguna.
- Perubahan profil grafis me-reset skala adaptif agar pilihan Low/Medium/High tetap menjadi baseline yang jelas.
- Tidak mengubah gameplay state, save format, fitur monster, atau data progres.
- Mempertahankan game loop tunggal dan mekanisme pause ketika tab/app disembunyikan.

## Validasi
- Pemeriksaan sinkronisasi HTML utama dan Android dilakukan.
- Release verification dan test suite dicoba pada environment paket.
- Hasil serta keterbatasan test dicatat; benchmark FPS pada perangkat Android fisik belum dilakukan.
