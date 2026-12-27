# TAHAP 101 — Browser Runtime QA Preparation, Save/Load Regression & Critical Bug Repair

## Perbaikan
- Memperbaiki `parseSavePayload(raw)`: variabel hasil `JSON.parse` diubah dari `const` menjadi `let` karena migrasi payload legacy versi 0 mengganti objek hasil parse. Sebelumnya, jalur migrasi tersebut dapat melempar `TypeError` saat mencoba menetapkan ulang variabel `const`.
- Memperbarui regresi save-load agar sesuai dengan kontrak yang memang diterapkan proyek: payload versi 0 dimigrasikan, versi di atas `SAVE_VERSION` ditolak, dan payload malformed/oversized tetap ditolak.
- Menyalin perubahan ke `android-web/index.html` agar kedua entry point tetap identik.

## Validasi yang dijalankan
- `node --test` pada 18 file tes yang tidak membutuhkan dependensi eksternal WebSocket: **55/55 subtes PASS**.
- 8 blok inline JavaScript diperiksa dengan `node --check`: **PASS**.
- `index.html` dan `android-web/index.html` identik byte-per-byte: **PASS**.
- Pemeriksaan ZIP akhir: **PASS**.

## Tes yang belum dapat dijalankan
- `tests/multiplayer.test.mjs` dan `tests/social.test.mjs` memerlukan paket `ws` pada `server/node_modules`. Paket belum tersedia di arsip. Percobaan instalasi dependensi terhenti karena batas waktu lingkungan, jadi dua suite tersebut belum diverifikasi.
- Browser nyata / interaksi DOM end-to-end, perangkat Android fisik, performa FPS/memori, dan build APK belum dijalankan.
- Karena itu, hasil 55/55 hanya mencakup suite yang dapat dijalankan tanpa dependensi tersebut; ini bukan klaim seluruh game bebas bug atau APK siap rilis.

## Pemeriksaan manual lanjutan
Setelah dependency server tersedia, jalankan `npm run test:install` lalu `npm test`. Untuk validasi browser, buka game dan uji load save versi 0, versi saat ini, versi masa depan, JSON rusak, serta recovery dari backup/staging dengan salinan data uji.
