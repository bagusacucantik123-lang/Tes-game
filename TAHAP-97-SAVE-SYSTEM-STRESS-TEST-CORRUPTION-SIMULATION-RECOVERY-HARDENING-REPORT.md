# Tahap 97 — Save System Stress Test, Corruption Simulation & Recovery Hardening

## Implementasi
- Ditambahkan `runSaveStressProbe()` sebagai pemeriksaan non-destruktif untuk snapshot aktif, batas ukuran payload, parse save, round-trip storage, dan cleanup key sementara.
- Probe menggunakan key sementara unik dan tidak mengubah save utama, backup, atau staging.
- Seluruh langkah storage dibungkus try/catch dan cleanup berjalan di finally untuk menghadapi error storage/quota.
- Hasil probe dapat dibaca dari return value, event `warnet-core-event` bertipe `save:stress-probe`, dan ringkasan `wgm_save_stress_probe_v97`.
- Entry point QA opsional: `window.wgmSaveStressProbe()`; tidak dijalankan otomatis saat gameplay.
- Main HTML disalin ke `android-web/index.html` untuk menjaga parity.

## QA yang dilakukan
- Inline JavaScript syntax check dilakukan setelah perubahan.
- Main HTML dan Android WebView mirror dibandingkan.
- ZIP integrity diperiksa.

## Batas pengujian
- Probe ditambahkan sebagai alat runtime QA, tetapi belum dieksekusi di browser nyata pada sesi ini.
- Simulasi localStorage quota/corruption dan perangkat Android fisik belum dilakukan.
