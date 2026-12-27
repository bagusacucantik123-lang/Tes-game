# TAHAP 152 — Regional Monopoly & Territory Control

## Implementasi
- Lima zona ekonomi kota: Distrik Pasar, Pelabuhan Pesisir, Dataran Tinggi, Koridor Arcade, dan Distrik Ibu Kota.
- Claim wilayah memerlukan reputasi, pengaruh merchant, jumlah usaha, urutan ekspansi, dan dana.
- Rival guild menghasilkan tekanan wilayah berdasarkan level rival dan tier zona; nilai deterministik.
- Wilayah yang dikuasai memberi pendapatan yang dapat diklaim satu kali per hari game serta bonus pengaruh ekonomi.
- Panel UI menampilkan status owner, tekanan, persyaratan, biaya, income, dan aksi klaim/pengambilan.
- Save lama kompatibel: data baru dibuat secara lazy di `state.worldActivities`.

## Batasan jujur
Sistem ini merupakan simulasi ekonomi dan UI/state. Belum ada peta zona 3D baru, NPC rival yang bergerak/menaklukkan wilayah secara realtime, atau build APK.
