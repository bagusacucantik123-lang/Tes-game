# TAHAP 209 — Unified Simulation State Engine, Cross-System Economy & Shared World Event Integration

## Perubahan
- Menambahkan API lokal `window.WGMSharedSimulation209` untuk membaca state, mem-post event, investasi, advance cycle, dan reset.
- Shared treasury, 5 regional capacity index, 4 world index, cycle counter, event ledger, dan investment ledger.
- Dashboard overlay dari tombol Shared Simulation; tiga investasi demo mengubah treasury/indikator secara nyata.
- State disimpan pada satu key localStorage: `wgm_unified_sim_state_v209`; save tiap modul lama tidak dihapus atau dimigrasikan paksa.
- Tersedia integrasi eksplisit melalui API untuk modul lain, namun modul lama belum otomatis tersambung kecuali memanggil API ini.

## Batasan
- Offline local rule-based simulation, bukan AI eksternal, live data, multiplayer atau cloud sync.
- Belum membuktikan seluruh tahap 117–208 otomatis berbagi state; ini menyediakan fondasi dan demo ekonomi bersama.

## QA
- Script baru diperiksa dengan Node syntax check.
- Main HTML dan Android mirror disalin identik.
- ZIP integrity diperiksa dengan `ZipFile.testzip()`.
- Browser runtime, APK build, perangkat Android, serta end-to-end integrasi gameplay belum diuji.
