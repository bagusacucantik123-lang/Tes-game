# TAHAP 210 — Legacy Simulation Migration, Unified World Economy & Cross-Module Event Synchronization

## Implementasi nyata dalam tahap ini
- Menambahkan Legacy Simulation Migration Bridge di halaman utama dan Android web mirror.
- Inventarisasi key localStorage yang tersedia, ukuran data perkiraan, dan JSON/raw status.
- Pengelompokan kasar key save berdasarkan nama domain (tourism, trade/logistics, world/civilization, infrastructure, crisis/events).
- Snapshot non-destruktif semua key save ke manifest bridge Stage 210. Key asli tidak dihapus atau ditimpa.
- UI menampilkan jumlah key, estimasi karakter, jumlah snapshot, dan keberadaan shared engine Stage 209.

## Batasan
Ini adalah inventarisasi dan jembatan migrasi aman, bukan migrasi schema otomatis untuk setiap sistem. Modul lama belum dijamin sinkronisasi live atau berbagi ekonomi/event tanpa adapter khusus per modul. Snapshot localStorage berlaku pada browser/device yang sama; tidak ada cloud sync.

## QA
- Script Stage 210 diperiksa dengan Node syntax check.
- Main HTML dan Android mirror dibuat identik.
- ZIP CRC integrity diperiksa.
- Browser runtime, gameplay end-to-end, APK, dan perangkat fisik belum diuji.
