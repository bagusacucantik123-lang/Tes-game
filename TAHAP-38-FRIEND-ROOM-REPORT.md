# V2.0 Tahap 38: Friend & Room System

## Cara pakai
Jalankan ulang server (`cd server && npm install && npm start`). Di game: 🌐, Hubungkan,
lalu tukar kode teman (8 karakter) atau kode room (6 karakter).

## Ada
Permintaan/terima/tolak/hapus teman, status online/offline, buat/gabung/keluar room, undangan,
kembali otomatis ke room jika tersambung lagi dalam 60 detik, pemilik room (kunci, kapasitas 2-4,
keluarkan pemain, pemilik berpindah otomatis).

## Pengujian
`node --test tests/*.test.mjs`: 4/4. `node scripts/verify-release.mjs`: 10/10.
UI diuji dengan DOM tiruan, bukan browser sungguhan atau HP.

## Batasan
Room disimpan di memori, hilang jika server dimulai ulang (daftar teman tetap tersimpan).
Belum ada chat. Kick tidak memblokir permanen: kunci room agar pemain itu tidak bisa masuk lagi.
Room belum memulai pertandingan (Tahap 39).
