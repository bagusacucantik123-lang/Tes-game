# Tahap 213 — Automated Legacy Simulation Migration, Unified Regional Economy & Persistent World-State Synchronization

## Implemented
- Added `WGMStage213` migration utility and in-game launch panel to both main and Android web HTML mirrors.
- Scans localStorage entries, parses JSON when possible, categorizes records into simulation domains, and previews key counts/size.
- Copy-only migration writes entries into a versioned persistent registry (`wgm_unified_world_registry_v213`) with source key, domain, import timestamp, payload, and byte count.
- Deduplicates by original source key; original legacy keys are preserved.
- Shows migrated records and migration-run metadata; exports registry as JSON through browser download.

## Honest limitations
- Domain classification is heuristic and may label unknown or mixed legacy data imperfectly.
- This is a one-time/click-triggered copy migration, not live two-way synchronization.
- It does not automatically rewrite legacy modules to use shared treasury or event bus.
- Browser runtime, gameplay, APK build, and physical Android device were not tested here.

## QA performed
- JavaScript syntax validation of the new module: passed.
- Main and Android HTML mirror equality: checked.
- ZIP CRC integrity: checked.
