# Checkpoint 28 — NPC & World Intelligence

## Implementasi
- Audit memastikan NPC shopper sudah memiliki waypoint steering, separation, pause/observe timer, animasi prosedural, dan NPC kota dengan data trust/chat/mood. Sistem tersebut dipertahankan; tidak dibuat pathfinding atau game loop duplikat.
- Ditambahkan rutinitas berbasis peran dan jam game untuk kolektor monster, penggemar gacha, gamer, pedagang, dan pengurus komunitas. Label rutinitas ditampilkan pada panel warga.
- Ditambahkan gestur idle kecil berbasis peran pada rig prosedural NPC yang sudah ada.
- Companion merespons kondisi energi dan kelaparan melalui bobbing, gerak kepala, ekor, dan postur yang lebih tenang ketika lelah/lapar.
- Semua perilaku berjalan pada game loop yang sudah ada dan memakai mesh yang sudah tersedia. Tidak ada perubahan rumus ekonomi, battle, atau save key/version.

## Batasan
- NPC warga masih menggunakan sistem roaming di interior warnet; tidak ada navigasi bebas antarbangunan atau pathfinding navmesh.
- Visual runtime, WebGL/GPU, dan perangkat Android belum diuji secara langsung.
