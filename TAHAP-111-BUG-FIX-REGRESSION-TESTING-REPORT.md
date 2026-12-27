# Tahap 111 — Bug Fix & Regression Testing

## Basis
Dilanjutkan dari paket Tahap 110 yang diberikan. Proyek/source dipertahahankan; tidak ada fitur gameplay yang dihapus untuk menutupi kegagalan test.

## Perbaikan dan penanganan blocker
- Audit ulang konfigurasi `server/package.json` dan `server/package-lock.json`: `ws@8.18.0` telah dideklarasikan sebagai dependency server.
- Dikonfirmasi bahwa penyebab dua test gagal adalah dependency lokal belum terpasang (`server/node_modules/ws/wrapper.mjs` tidak ada), bukan assertion gameplay yang gagal.
- Script `scripts/run-tests.mjs` sudah ada dan memberikan instruksi setup dependency (`npm run test:install`) sebelum menjalankan suite; dipertahankan sebagai gate agar test tidak dianggap lulus jika dependency hilang.
- Dicoba `npm ci --ignore-scripts --no-audit --no-fund` di folder server; proses install timeout pada lingkungan kerja ini, sehingga dependency tidak berhasil dipulihkan dan test multiplayer/social belum dapat dijalankan.

## Regression checks aktual
- `node scripts/verify-release.mjs`: **15/15 PASS**.
- `node scripts/android-device-qa-preflight.mjs`: **9/9 PASS**.
- `node --check scripts/run-tests.mjs`: PASS.
- `index.html` vs `android-web/index.html`: byte-identical.
- `node --test tests/*.test.mjs`: **76 total, 74 PASS, 2 test file gagal import** karena `ws/wrapper.mjs` hilang. Assertion di dua file tersebut belum berjalan.
- ZIP integrity: PASS.

## Batasan
Tidak mengklaim bug gameplay telah semuanya diperbaiki atau regression suite penuh lulus. Browser end-to-end, APK build/install, dan perangkat Android fisik tidak diuji dalam tahap ini. Blocker prioritas tetap memasang dependency server dan mengulang seluruh test.
