# TAHAP 221 — Direct Legacy Module Shared Economy Bridge & Save Migration Preview

## Implementasi
- Menambahkan `simulation-legacy-bridge-stage221.js` ke halaman utama dan mirror Android.
- API `window.WGMStage221.register/emit/invest` menjadi adapter opt-in untuk modul lama menuju API hook Stage 219.
- Default registrasi `observe`; investasi ekonomi bersama hanya melalui modul `live` yang telah didaftarkan di Stage 219 dan tetap mengikuti validasi Stage 219.
- Payload event dibatasi jumlah field, panjang key/string, dan tipe data primitif agar lebih aman untuk log/event bus.
- Preview migrasi localStorage JSON menginventarisasi kandidat save; tidak menulis ulang atau menghapus save lama. Status review hanya metadata.
- Panel UI untuk register, preview save, tandai review, cek kompatibilitas dan ekspor report JSON.

## QA
- `node --check` modul Stage 221: PASS.
- Node mock checks: Stage 219 API presence, domain list, payload sanitizer, registry schema, preview-only migration, legacy-save preservation.
- HTML utama dan Android mirror identik: PASS.
- ZIP CRC integrity: PASS.

## Batasan
- Ini adapter API yang harus dipanggil secara eksplisit oleh modul gameplay lama; bukan auto-rewrite semua file/module.
- Migrasi save berupa preview/inventory dan tidak mengonversi format save secara otomatis.
- Tes menggunakan mock runtime, bukan browser/WebGL full gameplay, APK, perangkat Android, multiplayer atau E2E fisik.
