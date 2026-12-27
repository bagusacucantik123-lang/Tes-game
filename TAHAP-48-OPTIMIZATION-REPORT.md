# Tahap 48 — Optimization Report

## Perubahan
- Render loop Three.js sekarang dihentikan ketika tab/game masuk background; sebelumnya `requestAnimationFrame` tetap dijadwalkan dan hanya keluar lebih awal saat halaman tersembunyi.
- Saat halaman kembali terlihat, loop dimulai kembali dengan satu frame terjadwal, dan timestamp/HUD clock di-reset untuk mencegah lonjakan delta waktu.
- Frame scheduler melacak ID frame untuk menghindari loop duplikat ketika status visibility berubah.
- Source `index.html` dan salinan `android-web/index.html` disinkronkan.
- Fitur existing graphics profiles (Low/Medium/High), device-constrained rendering, autosave, dan game systems dipertahankan.

## QA
- `node --check` pada script inline utama: lulus.
- `node --check server/social.mjs`: lulus.
- Automated suite: 14 test pass; 2 test file gagal dimuat karena paket `ws` dalam arsip memiliki folder `node_modules` tidak lengkap (`server/node_modules/ws/wrapper.mjs` hilang). Ini masalah dependency/package test environment, bukan kegagalan assertion pada optimization.
- Main HTML dan Android web copy identik: lulus.
- ZIP integrity: diperiksa setelah pengarsipan.

## Batas verifikasi
- Belum dilakukan benchmark FPS atau pengujian fisik di Android.
- Perubahan mengurangi render scheduling saat aplikasi di background; tidak menjanjikan FPS tertentu ketika game aktif.
