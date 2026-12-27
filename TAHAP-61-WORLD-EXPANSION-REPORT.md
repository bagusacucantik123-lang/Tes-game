# Tahap 61 — Ekspansi Dunia Warnet / Monster

## Implementasi
- Memperluas hub aktivitas kota yang sudah ada dengan tiga lokasi: Klinik Monster, Pelabuhan Kolektor, dan Laboratorium Riset.
- Lokasi memakai mekanisme aktivitas harian existing: satu kali per hari, hadiah uang, reputasi, exploration counter, XP champion opsional, serta save progres.
- Laboratorium menjadi aktivitas challenge sehingga menambah counter eventWins sesuai sistem existing.
- HTML utama disalin identik ke android-web/index.html.
- Tidak mengganti arsitektur game atau menghapus konten yang ada.

## QA aktual
- `node scripts/verify-release.mjs`: 11/11 lulus.
- `node --test tests/*.test.mjs`: 34 lulus, 2 gagal saat import karena `server/node_modules/ws/wrapper.mjs` tidak tersedia (multiplayer/social). Test fitur world expansion ditambahkan.
- Browser runtime dan perangkat Android fisik belum diuji.
