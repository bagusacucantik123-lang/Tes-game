# Game Assets

Folder ini berisi PNG transparan 1024×1024 untuk thumbnail/UI/fallback dan model mesh 3D GLB di `assets/models/`. Manifest gambar: `asset-manifest.json`; manifest mesh: `models/mesh-manifest.json`; katalog manusia: `ASSET-CATALOG.md`.

HTML checkpoint mengharapkan folder `assets/` berada di sebelah file HTML. Pertahankan struktur folder saat mengekstrak ZIP atau meng-host game. Jalankan melalui HTTP server lokal/hosting agar GLTFLoader dapat membaca file GLB.

Tiga environment GLB sudah disediakan sebagai aset terpisah. HTML saat ini masih menggunakan satu scene bersama dengan tiga zona lantai bertema; belum ada scene transition terpisah.
