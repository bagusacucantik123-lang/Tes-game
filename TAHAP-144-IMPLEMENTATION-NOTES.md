# TAHAP 144 — NPC Relationship Bonds, Town Reputation Tiers & Personalized Community Story Events

## Implementasi
- Added five city reputation tiers (Pendatang, Kenalan Kota, Sahabat Komunitas, Pilar Kota, Legenda Kota), driven by existing reputation (0–100).
- Added five NPC-specific personal story events for Budi, Rina, Dimas, Siska, and Pak RT.
- Personal story unlock requires NPC trust/bond >=20 and town reputation >=20; each story can be claimed once.
- Completing a personal story grants cash/reputation and +10 NPC trust. At reputation >=70, a bonus reward is applied.
- Added status/progress cards, tier progress, story narration, unlock/claimed states in the existing Town/World activities UI.
- Uses existing `state.townNPCs` trust and `state.worldActivities` claim records. Existing saves are default-merged and remain compatible.
- Synchronized `android-web/index.html` with the main game page.

## Scope note
These are interactive narrative/UI systems and state logic, not newly authored animated 3D cutscenes, voice acting, or new 3D assets.
