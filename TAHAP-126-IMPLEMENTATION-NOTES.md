# Tahap 126 — Customer Daily Requests, NPC Quest Chains & Town Reputation Rewards

- Permintaan warga harian memiliki target aktivitas tertentu, hadiah uang, dan reputasi.
- Penyelesaian target hanya dihitung sekali per hari game.
- Setiap tiga permintaan selesai memberi milestone rantai komunitas dengan hadiah uang bertingkat dan reputasi.
- UI menampilkan permintaan hari ini, target, reward, dan progres chain.
- Sistem memakai state `worldActivities` yang sudah ada; save lama kompatibel melalui default aditif.
