# Tahap 82 — Monster Battle AI Difficulty Scaling & Fairness Balancing

## Perubahan
- Menambahkan batas damage balasan AI berdasarkan max HP target aktual.
- Pertarungan normal dibatasi 18% max HP per balasan; Boss dibatasi 23%.
- Batas diterapkan setelah bonus critical dan sebelum mitigasi Guard, sehingga multiplier tidak menghasilkan burst mendadak yang tidak proporsional.
- Log battle memberi penanda saat damage menyentuh batas fairness.
- Status effect, strategi adaptif, combo, cleanse, dan sistem duel lama tetap dipertahankan.
- Main HTML disalin ke Android WebView.

## QA
- JavaScript syntax checks, HTML parity, dan ZIP integrity dilakukan pada paket.
- Runtime browser dan perangkat Android fisik belum diuji.
