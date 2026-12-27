# Checkpoint 30 — Audio & Immersion

## Audit
- Sebelumnya sudah ada synthesizer Web Audio sederhana dengan efek coin/beep/alert/gacha.
- Belum ada bus volume terpisah, musik/ambient berkelanjutan, panel pengaturan audio, atau siklus lifecycle audio yang terpusat.

## Implementasi
- Mengganti synthesizer terpisah menjadi satu pengelola Web Audio dengan master, music, SFX, dan ambient gain bus.
- Menambahkan musik latar sintetis ambient bertempo lambat dan ambience dengung halus warnet; hanya satu scheduler musik dan satu set ambience yang dapat aktif.
- Menambahkan panel audio dengan slider Master, Musik, Efek Suara, Suasana Warnet, serta tombol aktivasi audio.
- Preferensi disimpan di localStorage dengan key terpisah `warnetGachaMonster3D_audio_v1`; format save game tidak disentuh.
- Audio dimulai setelah gesture pengguna untuk memenuhi kebijakan autoplay browser; audio disuspend saat tab tersembunyi dan dilanjutkan saat kembali.
- Efek khusus ditautkan ke aksi gacha, battle/skill/ultimate, reward, UI, dan interaksi NPC.
- Tidak menggunakan file audio eksternal; seluruh suara dibangkitkan melalui Web Audio API.

## Kompatibilitas & batasan
- Browser tanpa Web Audio tetap menjalankan game; audio dinonaktifkan secara graceful.
- Musik adalah soundscape sintetis minimal, bukan rekaman musik atau voice-over NPC/monster.
- Pengujian audio fisik lintas browser, speaker, headphone, dan Android belum dilakukan.
