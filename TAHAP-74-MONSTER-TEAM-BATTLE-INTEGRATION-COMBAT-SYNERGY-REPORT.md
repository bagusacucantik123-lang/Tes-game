# Tahap 74 — Monster Team Battle Integration & Combat Synergy

## Implementasi
- Team yang disimpan pada Tahap 73 (`wgm_monster_team_v73`) sekarang dibaca saat Arena Battle membentuk roster pemain.
- ID roster divalidasi terhadap monster inventory; data tidak valid dilewati.
- Roster battle tetap maksimal 3 monster dan monster tas tidak dikonsumsi.
- Team 2 anggota memberi power multiplier 1.025; full team 3 anggota memberi 1.05.
- Bonus power diterapkan pada `playerPwr` yang dipakai untuk kalkulasi pertandingan, bukan hanya label UI.
- Jika roster belum diset/valid, fallback roster champion + monster terkuat tetap dipakai.
- HTML utama dan Android WebView diperbarui.

## QA statis
- JavaScript syntax check inline script: dilakukan.
- HTML utama/Android parity: diperiksa.
- ZIP integrity: diperiksa.
- Battle runtime/browser dan Android fisik: belum diuji.

## Catatan
Sinergi ini merupakan bonus power global roster berdasarkan jumlah anggota; belum ada bonus elemental/trait spesifik atau animasi combo tim.
