# Tahap 84 — Monster Battle AI Skill Rotation, Ultimate Timing & Tactical Decision System

## Implementasi
- AI memilih variasi aksi battle-log: ATTACK, TACTICAL SKILL, STATUS COUNTER, BOSS BURST, atau GUARD SETUP.
- Tactical Skill muncul terbatas ketika pemain memiliki tekanan combo/ultimate; Status Counter dapat dipilih AI status-control saat target terkena status.
- Boss fase Enraged memiliki peluang terbatas melakukan Boss Burst.
- AI defensif dapat memilih Guard Setup pada kondisi yang tidak kritis.
- Semua modifier damage tetap melewati fairness cap Tahap 82 dan sistem Guard yang sudah ada.
- Sistem battle-local; tidak menambahkan data permanen/save schema atau mengubah roster koleksi.
- Main HTML disalin ke Android WebView.

## QA
- Inline JavaScript syntax check: dijalankan.
- Main/Android HTML parity: dijalankan.
- ZIP integrity: dijalankan.
- Browser gameplay dan perangkat Android fisik: belum diuji.
