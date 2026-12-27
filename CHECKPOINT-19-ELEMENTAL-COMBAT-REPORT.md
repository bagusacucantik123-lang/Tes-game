# CHECKPOINT 19 — ELEMENTAL COMBAT & BATTLE FEEDBACK

## Implementasi
- Menambahkan relasi elemen untuk Fire, Nature, Water, Volt, Earth, Wind, Light, Shadow, Steel, dan Crystal.
- Keunggulan elemen memberi bonus damage 25%; elemen yang dirugikan menghasilkan damage 18% lebih rendah. Elemen tanpa relasi tetap netral.
- Peluang critical hit pemain 12%; critical AI 8% (14% untuk boss).
- AI dengan strategi defensif sesekali memilih posisi bertahan, sementara strategi agresif mempertahankan tekanan damage lebih tinggi.
- Riwayat pertarungan ringkas menampilkan hingga lima aksi terakhir pada panel arena.
- Aksi turn-based, kondisi menang/kalah, reward, liga, boss, rival, dan save key/version tetap dipertahankan.

## QA dan batasan
- Validasi sintaks JavaScript dan referensi aset dilakukan pada paket hasil.
- Belum diverifikasi melalui browser interaktif, perangkat Android fisik, FPS/memori, atau build APK.
- Relasi elemen adalah aturan gameplay generik dan dapat disesuaikan untuk balancing berikutnya.
