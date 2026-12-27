# TAHAP 217 — Unified Simulation Live Runtime Adoption & Regression

## Perubahan
- Menambahkan runtime state bersama versi 217 dengan revision tracking, treasury virtual, indikator lima region, domain registry, dan ledger.
- Menyediakan preview/adopsi snapshot save lama secara read-only; tidak menulis balik atau menghapus key sumber.
- Menambahkan transaksi investasi virtual tervalidasi untuk green, capacity, dan stability pada region terpilih.
- Menambahkan event log lokal serta CustomEvent `wgm:world-event`.
- Menyediakan dashboard dan regression checks yang dapat dijalankan pengguna di browser.
- Menyisipkan modul pada `index.html` dan `android-web/index.html`.

## Batasan
Runtime ini merupakan integrasi baru dan contoh API bersama. Modul legacy belum otomatis dimigrasikan semua; snapshot yang diadopsi tetap read-only. Penyimpanan berbasis localStorage per browser/perangkat, bukan server cloud atau multiplayer sync. AI eksternal tidak digunakan.

## QA dijalankan
- Node syntax check untuk modul runtime: PASS.
- Uji terisolasi melalui Node terhadap defaults, transaksi normal, overspend rejection, region validation, snapshot preview dan event append: PASS.
- HTML utama dan Android mirror identik: PASS.
- ZIP CRC/integrity test: PASS.
- Browser UI, WebGL/gameplay, APK build, Android fisik, dan full end-to-end legacy adoption: BELUM DIUJI.
