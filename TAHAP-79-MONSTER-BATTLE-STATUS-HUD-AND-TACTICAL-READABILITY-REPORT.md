# Tahap 79 — Monster Battle Status HUD & Tactical Readability

## Implementasi
- Kartu setiap monster dalam panel duel kini menampilkan badge status effect aktif beserta sisa giliran.
- Tooltip badge menampilkan nama status dan damage status per giliran (0 untuk debuff tanpa damage).
- Monster tanpa status menampilkan indikator Status normal, agar pemain mudah membedakan unit yang terkena efek.
- Status tampil untuk tim pemain maupun tim lawan; data status tetap membaca objek battle yang sudah digunakan Tahap 77–78.
- Tidak mengubah probabilitas status, durasi, damage, resistensi, guard cleanse, recovery, maupun data monster permanen.
- Main HTML disalin identik ke Android WebView.

## QA
- Pemeriksaan sintaks semua inline JavaScript dengan Node: dijalankan.
- Main/Android HTML parity (`cmp`): dijalankan.
- ZIP integrity (`unzip -t`): dijalankan.
- Browser interaction dan perangkat Android fisik: NOT RUN.
