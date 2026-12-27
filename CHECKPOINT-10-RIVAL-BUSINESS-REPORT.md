# Checkpoint 10 — Rival Business Simulation

## Basis proyek
- Melanjutkan ZIP Checkpoint 9 — Rival NPC System.
- Mempertahankan satu HTML utama, struktur aset lokal, sistem Arena/Liga, Gacha, koleksi monster, ekonomi pemain, dan key save `warnetGachaMonster3D_save_v1` versi 1.
- Tidak menambahkan dependensi eksternal baru.

## Implementasi
- Keenam rival kini memiliki warnet sendiri dengan nama, kas, reputasi, jumlah PC, tier PC, fasilitas, display monster, level bisnis, pangsa pasar, total pendapatan/biaya, profit terakhir, dan jumlah upgrade.
- Data bisnis ditambahkan sebagai properti nested pada setiap rival sehingga save Checkpoint 8/9 yang belum memiliki properti bisnis dimigrasikan melalui default merge.
- Simulasi ekonomi berjalan sekali setiap pergantian hari game, bukan setiap frame.
- Pendapatan dipengaruhi kapasitas PC, tier, reputasi, fasilitas, display monster, serta tekanan kompetisi dari bisnis pemain.
- Biaya operasional dipotong dari kas bisnis rival. Reputasi dan pangsa pasar ikut diperbarui.
- AI dapat melakukan paling banyak satu investasi per rival per hari, dengan probabilitas terbatas dan pemeriksaan kas/batas upgrade.
- Upgrade AI: tambah PC, upgrade tier PC, fasilitas premium, dan Arena Monster Mini.
- Menu `Bisnis Rival` menampilkan keenam warnet, kas, profit, PC/tier, reputasi, fasilitas, estimasi pendapatan/biaya, statistik kumulatif, dan pangsa pasar.
- Snapshot save yang sudah ada otomatis menyimpan properti `rivalNPCs.business`; key dan versi save tidak berubah.

## Pengujian
- JavaScript inline `node --check`: PASS.
- Pemeriksaan keberadaan integrasi UI, daily tick, dan nested save migration: PASS.
- Pemeriksaan struktur manifest aset: PASS.
- Pemeriksaan referensi aset lokal terhadap file dalam proyek: PASS (hasil dicatat di laporan QA ringkas).
- Integritas ZIP: PASS.
- Browser headless smoke test: proses Chromium mencapai batas waktu tool dan tidak menghasilkan hasil yang dapat dipastikan; status runtime tetap NOT VERIFIED.
- Save/load runtime dan migrasi save lama: belum diuji pada browser; jalur migrasi diperiksa secara statis.
- Android APK build, perangkat fisik, FPS, dan penggunaan memori: NOT RUN.

## Catatan
- Pendapatan rival merupakan simulasi abstrak harian dan bukan simulasi pelanggan 3D individual.
- AI ekonomi dibuat ringan untuk menjaga beban perangkat Android.
- Tidak ada klaim bahwa game bebas lag atau telah lolos pengujian perangkat Android.
