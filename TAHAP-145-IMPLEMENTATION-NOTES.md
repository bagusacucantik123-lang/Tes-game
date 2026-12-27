# TAHAP 145 — NPC Career Progression, Town Social Network & Multi-Stage Personal Questlines

## Implementasi
- Added five NPC career tracks: Kurator Monster, Duta Gacha, Pelatih Turnamen, Mentor Pedagang, and Koordinator Relawan.
- Each track has three sequential interactive quest stages, gated by NPC bond and town reputation.
- Quest stages award money/reputation and raise NPC trust; completing a track adds a completion reward.
- Added town social-network overview with NPC trust/connectivity, career completions, personal-story count, and community-event count.
- Added persistent `worldActivities.npcCareerQuestSteps`, claim counters, and career completion counters; old saves receive defaults and are not reset.
- Updated main HTML and Android WebView mirror identically.

## Scope note
These are gameplay state, quest progression, and interactive UI additions in the existing HTML game. They do not add new animated 3D cutscenes, voice acting, or 3D assets. Browser gameplay, Android device runtime, and APK build were not tested in this pass.
