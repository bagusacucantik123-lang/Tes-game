# TAHAP 216 — Automated Simulation Save Adapters & Shared World Migration Validation

## Implementasi
- Adapter manifest untuk save-key simulasi yang dikenali dari tahapan 194–215.
- Deteksi keberadaan data dan parsing JSON secara aman.
- Pembungkusan record ke envelope domain, versi sumber, timestamp, dan mode copy-only.
- Validasi ID, domain, dan payload sebelum registry disimpan.
- Registry `wgm_unified_migration216` menggabungkan record berdasarkan ID tanpa menghapus save sumber.
- Panel scan/validasi, copy ke registry, serta ekspor laporan JSON.
- Modul disematkan pada `index.html` dan `android-web/index.html`.

## Batasan
Migrasi hanya berlaku pada key yang terdaftar dan data JSON yang valid di browser yang menjalankan game. Ini tidak mengubah semua modul lama agar memakai shared live economy, tidak menyinkronkan perangkat berbeda, dan bukan bukti gameplay end-to-end. Data asli dipertahankan.
