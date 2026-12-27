# Checkpoint 32 — Save & Stability Report

## Implementasi
- Mempertahankan `SAVE_KEY` dan `SAVE_VERSION = 1` agar kompatibel dengan progres versi sebelumnya.
- Menambahkan pemeriksaan struktur payload, versi, array monster/PC, dan batas ukuran payload sebelum dipakai.
- Menambahkan backup save valid (`warnetGachaMonster3D_backup_v1`) sebelum mengganti save utama.
- Menambahkan staging save (`warnetGachaMonster3D_staging_v1`) dan verifikasi tulis-baca sebelum transaksi dianggap berhasil.
- Saat save utama tidak valid, loader mencoba backup lalu staging; data hasil pemulihan dimuat dan dipulihkan ke key utama bila penyimpanan memungkinkan.
- Membersihkan key backup/staging saat fungsi hapus save dijalankan.
- Mencegah interval autosave ganda dalam satu halaman.
- Menjaga field runtime Three.js agar tidak dimasukkan ke payload.

## Batasan
Validasi sintaks dan struktur dilakukan secara lokal. Pengujian browser nyata, simulasi kuota localStorage, pemadaman tab saat transaksi, serta uji lintas perangkat belum dilakukan.
