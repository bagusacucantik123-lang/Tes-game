# Tahap 161 — Tourism Booking System, Guest Reservations & Hotel Occupancy Management

- Menambahkan panel reservasi kamar Standard, Deluxe, dan Suite.
- Menampilkan kapasitas, tamu check-in, okupansi, pendapatan booking, dan okupansi puncak.
- Alur reservasi → check-in → check-out dengan pembayaran berbasis malam menginap.
- Kapasitas kamar dapat ditambah 2 unit dengan biaya investasi.
- Proteksi kapasitas penuh dan status booking; progres tersimpan di localStorage.
- Tidak menghapus tahap 140–160; HTML Android disinkronkan.

QA: inline script diperiksa dengan node --check; mirror dibandingkan identik; ZIP diuji dengan unzip -t. Browser/device/APK tidak diuji. Booking masih simulasi UI/state, bukan backend online atau NPC wisatawan realtime.
