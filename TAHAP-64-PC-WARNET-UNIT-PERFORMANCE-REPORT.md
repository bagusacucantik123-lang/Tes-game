# Tahap 64 — PC Warnet Unit Performance & Accounting

## Basis
Diteruskan dari paket Tahap 63 yang diberikan. Game tetap memakai empat slot PC yang telah ada; tahap ini tidak menambah bilik fisik baru karena layout 3D saat ini hanya memiliki empat posisi PC.

## Perubahan
- Setiap unit PC sekarang menyimpan statistik terpisah: total pendapatan billing sepanjang permainan (`lifetimeRevenue`), jumlah sesi selesai (`completedSessions`), dan jumlah perbaikan (`repairCount`).
- Statistik billing dan sesi bertambah ketika sesi pelanggan selesai dan tagihan dibayarkan.
- Counter perbaikan bertambah ketika pemain memperbaiki PC yang mengalami Blue Screen.
- UI manajemen warnet menampilkan total billing, sesi selesai, dan jumlah perbaikan untuk setiap PC.
- Save lama dimigrasikan dengan nilai default aman untuk counter yang belum ada.
- Source `android-web/index.html` disamakan dengan `index.html`.
- Menambahkan empat regression tests khusus Tahap 64.

## QA
- `node scripts/verify-release.mjs`: 11/11 lulus.
- `node --test tests/*.test.mjs`: 48 lulus, 2 gagal saat import karena `server/node_modules/ws/wrapper.mjs` tidak tersedia (multiplayer/social). Tidak menghapus test tersebut.
- Browser runtime dan perangkat Android fisik belum diuji.
- ZIP integrity diperiksa terpisah.

## Batas tahap
Tahap ini memperkuat akuntansi dan identitas performa per-PC di empat slot yang sudah ada. Penambahan jumlah unit PC di dunia 3D memerlukan tahap lanjutan yang menambah layout, mesh, posisi, interaksi, serta migrasi save secara menyeluruh.
