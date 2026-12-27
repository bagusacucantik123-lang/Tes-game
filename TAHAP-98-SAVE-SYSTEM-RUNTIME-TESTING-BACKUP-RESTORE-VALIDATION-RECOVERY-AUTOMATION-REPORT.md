# Tahap 98 — Save System Runtime Testing, Backup Restore Validation & Recovery Automation

## Implementasi
- Ditambahkan entry point QA opsional `window.wgmSaveRecoveryQAV98()` untuk memeriksa save utama, backup, dan staging tanpa memodifikasi data aslinya.
- Memvalidasi kandidat save melalui parser schema saat ini dan mencatat status masing-masing sumber.
- Menguji penolakan JSON rusak dan save dengan versi masa depan yang tidak didukung.
- Memverifikasi urutan pemilihan recovery: primary, backup, staging, lalu tidak ada kandidat.
- Menjalankan temporary storage round-trip pada key QA khusus dan membersihkannya pada `finally`.
- Membandingkan primary/backup/staging sebelum dan sesudah probe untuk memastikan tidak berubah.
- Menyimpan ringkasan QA di `wgm_save_recovery_qa_v98` (jika storage memungkinkan) dan mengirim event `save:recovery-qa`.
- Probe hanya berjalan saat dipanggil manual; tidak otomatis saat startup/gameplay.
- Main HTML disalin ke `android-web/index.html`.

## QA dilakukan pada paket
- Inline JavaScript syntax check.
- Main HTML dan Android WebView mirror parity.
- ZIP integrity check.

## Batas pengujian
- Entry point runtime ditambahkan tetapi belum dijalankan di browser nyata dalam sesi ini.
- Pemulihan save pada kondisi storage quota penuh dan pengujian Android fisik belum dilakukan.
