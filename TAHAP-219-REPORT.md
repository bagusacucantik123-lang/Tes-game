# TAHAP 219 — Live Gameplay Hooks & Unified Economy Adoption

## Implementasi
- Menambahkan `simulation-gameplay-hooks-stage219.js` dan memuatnya di HTML utama serta Android mirror.
- Mengekspos API opt-in `window.WGMGameplayHooks219`: `registerModule`, `observe`, `invest`, `report`, `tests`, `open`.
- Registrasi modul memvalidasi ID/domain dan menyimpan mode observe atau live.
- Hook investasi live menggunakan shared runtime v217, memvalidasi region, jenis investasi, jumlah dan saldo, memperbarui treasury/indikator/ledger/revision, lalu memancarkan world event.
- Registry dan log terpisah, ekspor laporan JSON, dashboard runtime, serta compatibility checks.
- Modul lama tidak diubah diam-diam; pengembang perlu memanggil API secara eksplisit untuk integrasi live.

## QA aktual
- `node --check` modul Stage 219: PASS.
- Uji Node dengan localStorage/window mock: registry, register, observe, live investment, treasury debit, revision, event, serta reject invalid domain/overspend: PASS.
- HTML utama dan Android mirror identik setelah pemasangan script: PASS.
- ZIP CRC/integrity: PASS.

## Batasan
Ini adapter integrasi opt-in di runtime browser lokal, bukan konversi otomatis seluruh modul lama. Browser/WebGL gameplay, APK build, perangkat Android fisik, multiplayer/server sync dan full end-to-end semua subsystem belum diuji.
