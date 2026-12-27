# Tahap 80 — Monster Battle Status Strategy & Counterplay

## Implementasi
- Menambahkan aksi Cleanse pada kontrol arena battle.
- Cleanse menghapus satu status negatif dari monster aktif dan menghabiskan aksi/giliran pemain; monster tanpa status tidak dapat membuang giliran lewat aksi ini dan mendapat toast informatif.
- Cleanse tidak memberi damage, tidak memulihkan HP, dan menghapus guard yang sedang disimpan agar tidak terjadi kombinasi pertahanan tak terduga.
- Status dan data koleksi tetap battle-local; aksi Attack, Skill, Ultimate, Guard, elemental status, resistensi, serta AI counter tetap dipertahankan.
- Tombol tersedia pada panel arena dan memiliki tooltip ringkas.
- Main HTML disinkronkan ke Android WebView.

## QA
- Inline JavaScript syntax check: dilakukan.
- Main/Android HTML parity: dilakukan.
- ZIP integrity: dilakukan.
- Interaksi browser dan Android fisik: belum diuji.
