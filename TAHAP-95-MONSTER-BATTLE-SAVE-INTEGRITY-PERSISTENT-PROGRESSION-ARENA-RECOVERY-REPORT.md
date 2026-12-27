# Tahap 95 — Save Integrity, Persistent Progression & Arena Recovery

## Implementasi
- Menambahkan guard pasca-load untuk memvalidasi nilai uang dan hari agar finite/non-negative serta day minimum 1.
- Memastikan daftar koleksi monster dan item berupa array.
- Menyaring entri monster yang malformed atau kehilangan UID/monster ID.
- Menyimpan catatan pemeriksaan integritas progres di localStorage dengan key `wgm_progression_integrity_v95`.
- Mengirim event `progression:integrity-checked` berisi versi, sumber save, jumlah monster, uang, dan hari.
- Arena aktif tetap dibersihkan saat load oleh mekanisme existing, sehingga tidak melanjutkan state battle transient yang rawan korup.
- Menyamakan HTML utama dan Android WebView.

## QA otomatis
- Inline JavaScript syntax check: dilakukan setelah ekstraksi script.
- Main/Android parity: diverifikasi.
- ZIP integrity: diverifikasi.

## Batas QA
Belum menjalankan gameplay interaktif di browser atau perangkat Android fisik. Pemeriksaan ini bukan jaminan semua save lama atau data hasil modifikasi dapat dipulihkan.
