# CHECKPOINT 15 — Advanced Monster Life & Evolution

## Basis and compatibility
- Continued from Checkpoint 14 full project; no replacement prototype.
- Existing game systems, HTML structure, assets, rival AI, Arena/Liga/Boss, Gacha, economy, world activities, NPCs and companion care are retained.
- Existing `SAVE_KEY` and `SAVE_VERSION` remain unchanged. New monster fields (`level`, `xp`, `ageDays`, `bond`, `care`, `evolutionCount`, `lastEvolutionDay`) are additive and initialized lazily for old monster records.

## Implemented
- Owned monsters gain persistent level, XP, in-game age, bond and care fields.
- Companion ages gradually using in-game time; no real-world timers or background tasks.
- XP is earned through play, training, and daily warnet assistance.
- Evolution stages unlock at levels 5, 10 and 18; evolution updates stage metadata and companion 3D appearance (crest, horns, aura and modest scale increase).
- Companion training costs in-game currency and consumes energy.
- Monster-to-monster social interaction requires a second owned monster and is limited to once per game day. Both monsters gain bond and XP.
- Companion can help the warnet once per game day for a modest reward and XP.
- Companion UI displays level, XP, life stage, age, evolution path, and new actions.
- Evolution is visual/procedural; it does not replace the monster species ID or alter inventory ownership.

## QA
- Inline JavaScript syntax checked with `node --check`.
- Asset manifest JSON parsed and all referenced asset paths checked.
- ZIP archive integrity checked after packaging.
- Browser/WebGL interactive runtime, actual save/load round-trip, Android device performance, and APK build are not claimed as tested.

## Known limitations
- Evolution changes the procedural companion mesh rather than swapping to species-specific evolved GLB models.
- Aging is a persistent in-game age indicator; no death/negative lifecycle mechanic is included.
- Monster interactions are menu-triggered rather than autonomous pathfinding/social simulation.
