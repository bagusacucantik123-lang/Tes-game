# Checkpoint 33 — Android Compatibility

## Implementasi
- Memperluas konfigurasi viewport dengan `viewport-fit=cover` dan `interactive-widget=resizes-content` untuk browser mobile modern.
- Menambahkan metadata warna tema dan mode web-app untuk pengalaman browser Android/iOS yang lebih konsisten.
- Menambahkan fallback tinggi `100vh` dan `100dvh` serta aturan safe-area yang sudah digunakan HUD/dock.
- Menyatukan sinkronisasi ukuran renderer dan kamera untuk event `resize`, `orientationchange`, dan `visualViewport` (resize/scroll). Sinkronisasi dijadwalkan melalui `requestAnimationFrame` dan diulang setelah rotasi.
- Mempertahankan profil grafis pengguna ketika WebGL context dipulihkan, alih-alih kembali ke batas DPR hard-coded.
- Menambahkan penyimpanan saat `pagehide` sebagai jalur tambahan ketika Android menangguhkan atau menutup tab.
- Memperbarui identitas build aktif ke Checkpoint 33 dan menyimpan backup HTML Checkpoint 32.

## Kompatibilitas dan batasan
Perubahan menargetkan Android Chrome/WebView modern yang mendukung Pointer Events, `visualViewport`, dan WebGL. Fallback tetap tersedia ketika `visualViewport` tidak ada. Game tetap dirancang untuk landscape pada ponsel; gate orientasi yang sudah ada dipertahankan.

Tidak ada klaim pengujian pada perangkat Android fisik, WebView OEM, atau distribusi APK pada checkpoint ini. Pengujian tersebut masuk ruang lingkup checkpoint Android Build & Testing.
