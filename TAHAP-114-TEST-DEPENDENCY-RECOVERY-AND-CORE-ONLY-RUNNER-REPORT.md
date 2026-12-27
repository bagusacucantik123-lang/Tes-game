# TAHAP 114 — Test Dependency Recovery & Core-Only Runner

## Perubahan
- Tambah perintah `npm run test:core:only` untuk menjalankan 20 file test non-multiplayer/social dan mengembalikan exit code sukses jika seluruh core suite lulus.
- Runner tetap memberi peringatan jelas bahwa multiplayer/social belum termasuk; tidak menyamarkan core suite sebagai full suite.
- Full release gate tetap `npm test`, yang akan meminta dependency `ws` tersedia.
- Panduan install dependency: `npm ci --prefix server --registry=https://registry.npmjs.org/`.

## Hasil yang diverifikasi pada paket ini
- `node scripts/test-suite-health.mjs`: 74/74 assertions passed pada 20 file core test.
- WebSocket `ws@8.18.0` belum terpasang. Percobaan `npm ci --prefix server --ignore-scripts --no-audit --no-fund` timeout pada lingkungan build ini, jadi multiplayer/social runtime tests belum bisa dijalankan.
- Perubahan runner diuji dengan `node scripts/test-suite-health.mjs --core-only`: core suite tetap lulus dan exit code 0 dengan status pending dependency yang tercetak.
- APK build dan uji fisik Android tidak dilakukan pada tahap ini.

## Perintah
- Core saja: `npm run test:core:only`
- Install dependency: `npm run test:install`
- Full suite setelah install berhasil: `npm test`
