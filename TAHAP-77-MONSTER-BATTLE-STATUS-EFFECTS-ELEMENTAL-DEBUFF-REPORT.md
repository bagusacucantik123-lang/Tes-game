# Tahap 77 — Monster Battle Status Effects & Elemental Debuff System

## Implementasi
- Elemental hits can apply battle-local debuffs: Fire/Burn, Nature/Poison, Water/Chill, Volt/Shock, Earth/Armor Crack, Wind/Slow, Light/Blind, Shadow/Curse, Steel/Weaken, Crystal/Expose.
- Status chance is 24%, with short durations (1–2 enemy turns) to limit snowballing.
- Burn/Poison/Curse can deal small periodic damage; Chill/Shock/Slow/Blind/Weaken/Curse reduce enemy counterattack damage; Armor Crack/Expose slightly increase incoming damage.
- Status is stored on combat units only, not persistent monster collection data.
- Existing combo, elemental matchup, critical, ultimate and finisher multipliers remain in the damage pipeline.
- Main HTML mirrored to Android WebView copy.

## QA
- JavaScript syntax check: PASS (inline script extracted and checked with Node).
- Main/Android HTML parity: PASS.
- ZIP integrity: PASS.
- Browser interaction and physical Android runtime tests: NOT RUN.
