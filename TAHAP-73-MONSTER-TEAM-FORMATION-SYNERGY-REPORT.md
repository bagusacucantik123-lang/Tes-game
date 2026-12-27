# Tahap 73 — Monster Team Formation & Synergy System

## Implementasi
- HUD launcher `🧩 Monster Team` dan panel formasi.
- Pilih maksimal 3 monster dari collection/monsters yang tersedia.
- Simpan roster terpisah ke localStorage `wgm_monster_team_v73`.
- Team Bond simulatif muncul saat minimal 2 anggota dipilih; Full Squad saat 3 anggota.
- Menangani koleksi kosong, pembatasan tiga slot, dan data roster yang tidak valid.
- Tidak mengubah battle stats, battle outcomes, atau format save utama.
- `index.html` dan `android-web/index.html` disamakan.

## QA statis
- JavaScript syntax check: dilakukan pada inline script utama.
- Android HTML parity: diperiksa dengan `cmp`.
- ZIP integrity: diperiksa dengan `unzip -t`.
- Browser interaction dan perangkat Android fisik: belum diuji.

## Batas fitur
Sinergi saat ini adalah roster/presentasi simulasi; belum memberikan buff nyata pada battle engine.
