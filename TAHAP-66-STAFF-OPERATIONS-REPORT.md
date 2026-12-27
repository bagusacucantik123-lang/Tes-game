# Tahap 66 — Staff, Job Assignment & Warnet Operations

## Implementasi
- Menambahkan properti save-compatible `staffCount`, `staffWagePerDay`, dan `staffMorale` pada state utama.
- Panel operasional Warnet menampilkan jumlah pegawai, batas rekrutmen 5 orang, dan upah harian.
- Rekrut pegawai sebagai aksi interaktif: biaya Rp180.000 sekali rekrut, validasi uang, batas pegawai, toast, refresh UI/HUD, dan save.
- Payroll dipotong pada pemanggilan laporan akhir hari; morale pegawai disesuaikan dengan kondisi kas.
- HTML utama disalin ke Android WebView.

## QA yang dilakukan
- `node --check` pada JavaScript inline: lulus.
- Pemeriksaan struktur ZIP input dan output: lulus.
- Sinkronisasi HTML utama dan Android: diperiksa.
- Browser runtime dan Android fisik: belum diuji.
- Full test suite: belum dijalankan pada tahap ini; dependency WebSocket sebelumnya dilaporkan belum lengkap.

## Batasan
Pegawai saat ini berupa simulasi manajemen sederhana dengan headcount, payroll harian, dan morale; belum ada NPC pegawai 3D atau job assignment granular.
