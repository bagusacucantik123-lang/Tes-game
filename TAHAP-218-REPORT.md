# TAHAP 218 — Legacy Gameplay Module Integration & Cross-Module Regression

## Implementasi
- Menambahkan Stage 218 adapter/bridge ke Stage 217 unified runtime.
- Memindai localStorage object-save secara non-destructive dan mengklasifikasikan domain (economy, tourism, infrastructure, logistics, civilization, energy, mobility).
- Menyalin snapshot legacy ke `runtime.domains` dengan namespace `v218:<source-key>`, metadata adapter, source hash, timestamp, dan flag read-only/source-preserved.
- Menambahkan ledger bridge, revision increment, serta event `wgm:world-event` untuk bridge commit.
- Dashboard scan, commit snapshot, adapter regression tests, dan export report.
- Dipasang pada HTML utama dan `android-web/index.html`.

## QA yang dijalankan
- Node syntax check modul Stage 218: PASS.
- Uji terisolasi classifier, stable hash, runtime compatibility, preview: PASS.
- Uji idempotency bridge (source key namespace mencegah duplikasi): PASS.
- Uji preservasi source save: PASS (adapter hanya membaca key sumber; write ke runtime key).
- HTML utama dan Android mirror identik: PASS.
- ZIP integrity / CRC: PASS.

## Batasan
Ini adalah snapshot bridge untuk save yang terdeteksi; tidak otomatis menulis ulang seluruh gameplay module atau mengalihkan setiap ekonomi lama ke API bersama. Uji UI browser, gameplay/WebGL, APK, Android fisik, dan end-to-end semua subsystem belum dilakukan. Runtime lokal browser, bukan server sync/multiplayer.
