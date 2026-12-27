# CHECKPOINT 13 — Advanced World Interaction & NPC Life

## Basis
- Dilanjutkan langsung dari paket Checkpoint 12.
- Mempertahankan HTML utama, seluruh folder aset, ekonomi pemain, Gacha/koleksi, Arena/Liga/Boss, rival NPC, bisnis rival, AI monster, dan aktivitas harian.
- `SAVE_KEY` (`warnetGachaMonster3D_save_v1`) dan `SAVE_VERSION` (`1`) tidak diubah.
- Properti `townNPCs` ditambahkan secara aditif; save lama otomatis memperoleh roster awal tanpa reset progres.

## Implementasi
- Lima warga kota persisten: Budi Kolektor, Rina Gacha, Dimas Gamer, Siska Holo, dan Pak RT.
- Setiap warga memiliki peran, dialog, suasana hati yang mengikuti waktu game, jumlah obrolan, tingkat keakraban, dan hari interaksi terakhir.
- Menu Dunia menampilkan profil warga, indikator keakraban, suasana hati, serta tombol interaksi harian.
- Interaksi memberi dialog, reward uang kecil, reputasi, dan peningkatan keakraban.
- NPC pelanggan yang berjalan di dalam warnet sekarang dihubungkan dengan identitas warga; pemain dapat menyentuh/klik karakter di canvas untuk berinteraksi.
- NPC menggunakan mesh/animasi yang sudah ada; tidak menambah loop berat atau dependensi baru.
- Hubungan warga tersimpan melalui snapshot save yang sudah ada.

## Pengujian
- Inline JavaScript diekstrak dan lolos `node --check`.
- JSON manifest valid.
- 65 path aset dalam manifest diverifikasi; tidak ada path hilang.
- Marker integrasi UI dan raycast NPC diperiksa secara statis.
- ZIP diuji integritasnya setelah pengemasan.
- Chromium headless dicoba, tetapi proses melewati batas waktu pada lingkungan ini; browser runtime/WebGL belum dapat dinyatakan lulus.
- Save/load interaktif, perangkat Android fisik, FPS/memori, dan APK belum diuji/dibangun.

## Batasan
- Interaksi sosial berlangsung melalui NPC yang berjalan di area warnet dan panel hub Dunia. Checkpoint ini belum membuat kota 3D bebas-jelajah atau sistem perpindahan antarbangunan.
