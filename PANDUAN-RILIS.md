# Panduan rilis Play Store

## Teks toko
Judul: Warnet Gacha Monster 3D
Deskripsi singkat: Kelola warnet, buka kapsul gacha, dan adu monster koleksimu!
Deskripsi panjang:
Bangun warnet kecilmu jadi tempat nongkrong paling ramai. Layani pelanggan, rawat PC, isi rak kapsul, buka gacha, koleksi monster, dan bertarung di arena. Semua mata uang adalah mata uang permainan.

## Sebelum upload
1. Isi nama dan email di kebijakan-privasi.html (salin juga ke android-web), lalu hosting di URL publik (misalnya GitHub Pages).
2. Buat upload key: keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
3. Simpan di GitHub Secrets: KEYSTORE_B64 (hasil: base64 -w0 upload.jks), KEYSTORE_PASS, KEY_ALIAS. Simpan cadangan upload.jks.
4. Jalankan workflow "Build Android Release AAB".
5. Di Play Console: isi Data safety, rating konten, target audiens, ikon (store/icon-512.png), feature graphic 1024x500, minimal 2 screenshot.
6. Akun pribadi yang dibuat setelah 13 November 2023: closed test minimal 12 penguji selama 14 hari berturut-turut.
7. Cek lisensi semua model 3D, gambar, dan suara di folder assets.
8. Ganti appId di capacitor.config.json jika mau; setelah rilis tidak bisa diubah.
