# Changelog — Checkpoint 32

- Save/load diperkuat dengan validasi payload dan pemeriksaan versi.
- Ditambahkan backup save dan staging transaction untuk recovery.
- Ditambahkan jalur pemulihan otomatis dari backup/staging.
- Penghapusan save kini membersihkan seluruh artefak save terkait.
- Autosave interval dijaga agar tidak terpasang ganda.
