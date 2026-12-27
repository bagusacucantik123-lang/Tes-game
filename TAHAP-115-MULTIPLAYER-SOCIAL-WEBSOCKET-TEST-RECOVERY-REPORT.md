# Tahap 115 — Multiplayer & Social WebSocket Test Recovery

## Perubahan
- Menambahkan `scripts/test-dependency-recovery.mjs` sebagai recovery runner untuk menginstall dependency server dari lockfile, memverifikasi entry point `ws`, lalu menjalankan full test runner.
- Menambahkan `npm run test:dependency:recover`.
- Runner memeriksa bahwa `ws@8.18.0` konsisten dipin di `server/package.json` dan `server/package-lock.json`.
- Timeout npm dapat diatur melalui `WGM_NPM_TIMEOUT_MS` (default 90 detik); kegagalan instalasi ditampilkan jelas dan tidak dilaporkan sebagai test pass.

## Pemeriksaan pada lingkungan pengerjaan
- Dependency/lockfile pin check: PASS.
- `npm ci --prefix server --ignore-scripts --no-audit --no-fund` dicoba, tetapi proses timeout setelah 120 detik di lingkungan ini.
- Karena instalasi tidak selesai, multiplayer/social test belum bisa dijalankan di sini. Tidak mengklaim full suite lulus.

## Cara melanjutkan di lingkungan dengan akses npm registry
Dari root project:

```bash
npm run test:dependency:recover
```

Jika jaringan lambat, misalnya:

```bash
WGM_NPM_TIMEOUT_MS=180000 npm run test:dependency:recover
```

## Batas QA
Belum dilakukan build APK atau pengujian langsung di perangkat Android. Ini adalah perbaikan tooling pemulihan dependency dan eksekusi tes, bukan sertifikasi bebas bug.
