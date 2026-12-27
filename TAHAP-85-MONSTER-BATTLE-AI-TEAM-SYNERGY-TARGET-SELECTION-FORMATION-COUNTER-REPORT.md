# Tahap 85 — Monster Battle AI Team Synergy, Target Selection & Formation Counter

## Implementasi
- AI memilih target tim pemain berdasarkan kombinasi peluang finishing, ancaman statistik daya monster, status aktif, target aktif, dan counter elemen formasi.
- Personality agresif/status-control dan Boss memberi bobot lebih besar pada unit dengan threat tinggi.
- Bonus finishing meningkat saat target berada di HP rendah; bonus status dan target aktif terbatas.
- Sedikit variasi acak memecah pola target yang terlalu kaku.
- Pemilihan target bersifat battle-local dan tidak mengubah koleksi/save.
- Sistem damage fairness cap, status, Cleanse, guard, skill/ultimate, serta boss phase tetap ada.
- Main HTML disalin ke `android-web/index.html` agar kedua build sinkron.

## QA yang dijalankan
- Inline JavaScript diekstrak dan diperiksa dengan `node --check`.
- Main HTML dan Android WebView HTML dibandingkan untuk parity.
- ZIP integrity diperiksa.
- Browser gameplay dan perangkat Android fisik tidak diuji.
