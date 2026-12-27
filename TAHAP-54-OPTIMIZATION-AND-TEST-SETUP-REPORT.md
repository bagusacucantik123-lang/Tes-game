# Tahap 54 — Optimization & Test Setup Hardening

## Perubahan nyata
- Menurunkan render pixel ratio pada profil Low dari 0.85 menjadi 0.75 untuk perangkat lemah.
- Profil Medium memakai pixel ratio 0.95 dan target 40 FPS pada perangkat terdeteksi terbatas (45 FPS perangkat lainnya).
- Profil High dibatasi 1.25 pixel ratio; perangkat terbatas memakai 50 FPS dan shadow map 512px, serta shadow tetap nonaktif pada perangkat terbatas agar pilihan High tidak memaksa beban shadow besar.
- Menambahkan `npm run test:install` untuk memasang dependency server dari lockfile.
- Menambahkan `npm test` wrapper yang memeriksa dependency WebSocket terlebih dahulu dan memberi instruksi setup yang jelas jika folder `ws` tidak lengkap, alih-alih error import yang membingungkan.
- Menyalin main HTML terbaru ke `android-web/index.html` agar sumber web Android sinkron.

## Verifikasi dilakukan
- ZIP Tahap 53 diekstrak dan source utama ditinjau.
- `node --test tests/*.test.mjs`: 18 pass, 2 test file gagal load karena `server/node_modules/ws/wrapper.mjs` tidak tersedia.
- Dependency tidak dapat dipulihkan dari registry pada sesi ini; tidak mengklaim test multiplayer/social lulus.
- `npm ci` belum selesai dalam environment sebelumnya; perlu dijalankan pada workspace Copilot/Node yang memiliki akses registry.
- Browser click-through runtime dan Android device QA belum dilakukan.

## Batas klaim
Perubahan grafis mengurangi beban render pada profil tertentu berdasarkan konfigurasi, tetapi belum ada benchmark FPS di perangkat nyata. Ini bukan klaim bebas bug atau APK teruji.
