# Tahap 78 — Monster Status Resistance, Cleanse & Battle Recovery System

## Implementasi
- Status effect tetap battle-local dan tidak masuk ke data monster permanen.
- Defender yang memiliki elemen sama dengan elemen status serangan memperoleh resistensi status: peluang aplikasi turun dari 24% menjadi 12%.
- Combat log memberi tanda `Elemental Status RESIST` saat status gagal karena resistensi elemen.
- Monster yang sedang Guard membersihkan status negatif aktif sebelum status tick.
- Recovery alami memiliki peluang 12% pada giliran status untuk menghapus debuff aktif.
- Durasi dan damage status Tahap 77 tetap dibatasi; tidak ada stacking status tanpa batas.
- Main HTML disalin identik ke Android WebView.

## QA
- Inline JavaScript syntax: PASS jika pemeriksaan Node sukses.
- Main/Android HTML parity: diperiksa dengan cmp.
- ZIP integrity: diperiksa dengan unzip -t.
- Browser dan perangkat Android fisik: NOT RUN.
