# Tahap 71 — Monster Growth, Experience & Bond Progression System

## Implementasi
- Menambahkan ringkasan progres XP dan progress bar menuju level berikutnya pada panel companion aktif.
- Menampilkan target tahap evolusi berikutnya (Remaja Lv.5, Dewasa Lv.10, Ascended Lv.18) atau status level maksimum Lv.30.
- Menampilkan tier ikatan berdasarkan bond: Kenalan, Mulai Dekat, Sahabat, Sangat Akrab, dan Soulmate.
- Menunjukkan sisa bond menuju 100; memakai data level/XP/evolusi/bond yang sudah ada, tanpa membuat sistem penyimpanan paralel.
- Fitur bersifat UI tambahan dan tidak mengubah XP reward, battle stats, atau save schema.
- Main HTML disalin identik ke Android WebView HTML.

## Pemeriksaan teknis
- Inline JavaScript syntax check: PASS (node --check).
- Main/Android file parity: PASS.
- ZIP integrity: PASS.
- Browser runtime dan perangkat Android fisik belum diuji.
