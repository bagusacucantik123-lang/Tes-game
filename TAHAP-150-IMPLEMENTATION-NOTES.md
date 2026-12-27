# Tahap 150 — Regional Trade Wars, Business Reputation, Merchant Alliances & Economic Rival AI

## Implementasi
- Tiga merchant alliance: Silver Merchants, Wild Traders, Neon Consortium; akses ditentukan reputasi.
- Pemain memilih satu aliansi per campaign; pilihan tersimpan di `state.worldActivities.townMerchantAlliance`.
- Skor kekuatan ekonomi pemain dihitung dari usaha yang dimiliki, reputasi, indeks ekonomi, dan bonus aliansi.
- Skor AI rival regional berputar berdasarkan hari game dan indeks ekonomi.
- Persaingan dapat dimainkan sekali per hari game, memberi uang, reputasi, dan influence aliansi.
- UI menampilkan pilihan aliansi, skor pemain/rival, catatan kemenangan, dan tombol duel.
- Data disimpan pada `worldActivities`; fungsi menggunakan default lazy untuk kompatibilitas save lama.
- Main HTML dan Android mirror disinkronkan.

## Batasan
Simulasi AI berbasis aturan/state dan panel UI, bukan agen ekonomi independen atau NPC 3D realtime.
