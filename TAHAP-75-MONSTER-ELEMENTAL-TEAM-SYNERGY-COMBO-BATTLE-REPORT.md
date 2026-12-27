# Tahap 75 — Monster Elemental Team Synergy & Combo Battle System

## Implementasi
- Menghubungkan komposisi elemen roster aktif di Arena Battle dengan kalkulasi damage aksi pemain.
- Dua elemen non-Neutral berbeda memberi multiplier sinergi 1.06; tiga atau lebih memberi 1.12.
- Meter combo meningkat saat pemain menyerang dan mencapai 100 akan memicu Elemental Burst x1.15, lalu meter direset.
- Sinergi dan meter dicatat pada state match aktif saja; tidak mengubah data monster permanen atau save schema.
- Damage tetap melewati elemental matchup, critical, dan boost yang sudah ada.
- Main HTML dan Android WebView disinkronkan.

## QA statis
- JavaScript inline syntax check: dilakukan.
- HTML utama/Android parity: diperiksa.
- ZIP integrity: diperiksa.
- Browser runtime dan Android fisik: belum diuji.

## Catatan
Elemental diversity dihitung dari elemen monster dalam roster battle yang hidup. Bila roster hanya berisi satu elemen non-Neutral, multiplier tim tidak aktif.
