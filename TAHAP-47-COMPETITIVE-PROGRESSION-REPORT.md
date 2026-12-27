# Tahap 47 — Competitive Progression

## Fitur
- Peringkat server-authoritative: Bronze, Silver, Gold, Platinum, Diamond, Master, Legend.
- Poin, kemenangan, kekalahan, streak, dan best streak disimpan pada record pemain.
- Hasil PvP memberi +25 poin dan kemenangan; pihak kalah -10 poin (minimum 0), menambah loss dan reset streak.
- Request `competitive_state` mengirim statistik pribadi dan leaderboard 50 pemain teratas.
- Data disimpan melalui callback persist server.

## QA
- `node --check server/social.mjs`: lulus.
- `node --test tests/competitive.test.mjs`: 3/3 lulus.
- ZIP diuji dengan `unzip -t`.
- Belum ada uji browser/Android/APK; leaderboard dan rank adalah server API, belum UI game.
