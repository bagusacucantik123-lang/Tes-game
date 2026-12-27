# V2.0 Tahap 37: Multiplayer Foundation

## Menjalankan server
    cd server && npm install && npm start      (port 8787, atau PORT=...)
    node --test tests/multiplayer.test.mjs     (dari folder proyek, setelah npm install)

Server memakai index.html (folder induk) sebagai daftar monster sah. Unggah seluruh folder proyek ke hosting Node.
Di game: tekan 🌐, isi nama dan alamat server, lalu Hubungkan.
APK membutuhkan wss:// (HTTPS), karena mixed content dimatikan. ws:// hanya untuk uji lokal di browser.

## Ada
Login tamu bertoken (server hanya menyimpan hash), sinkron monster/progres, reconnect otomatis,
heartbeat, batas pesan, validasi server. Offline tetap default; save V1.0 tidak diubah.

## Keterbatasan
- Sinkron satu arah (perangkat ke server); belum ada pemulihan progres ke perangkat lain.
- Gacha masih berjalan di perangkat: server hanya memeriksa kewajaran data, bukan keaslian monster.
  Ini harus diselesaikan sebelum PvP berhadiah dan marketplace (Tahap 39 dan 46).
- Uang belum disinkronkan dan belum ada transaksi.
- Penyimpanan server berupa file JSON, cukup untuk skala kecil.
- Token terikat alamat server; hapus data aplikasi = akun tamu baru.
- Belum diuji di browser sungguhan, perangkat Android, atau APK.
