# Tahap 83 — Monster Battle AI Personality, Behavior & Boss Phase System

## Implementasi
- AI battle membaca profil perilaku yang tersedia (`rivalPersonality` atau fallback `rivalStrategy`): agresif/berserk, defensif/guardian, status-control, atau balanced.
- Kepribadian memengaruhi damage tendency, peluang bertahan, dan peluang menerapkan status; efek tetap dibatasi oleh sistem fairness tahap 82.
- Boss Arena mempunyai 3 fase berdasarkan rasio HP tim lawan: fase awal (>60%), awakened (30–60%), dan enraged (≤30%).
- Perubahan fase dicatat satu kali saat transisi, bukan setiap aksi.
- Fase boss memodifikasi keputusan AI secara terbatas; damage cap, guard, status, cleanse, dan sistem battle sebelumnya tetap berlaku.
- Fitur battle-local, tidak mengubah data permanen monster koleksi atau save schema.
- Main HTML disalin ke Android WebView untuk parity.

## QA
- Syntax check seluruh inline JavaScript: dilakukan.
- Main/Android HTML parity: dilakukan.
- ZIP integrity: dilakukan.
- Browser gameplay dan perangkat Android fisik: belum diuji.
