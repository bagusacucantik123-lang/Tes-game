# Tahap 142 — Dynamic Community Events

Added a rotating four-event town calendar (market day, monster showcase, town cleanup, museum night) selected deterministically by in-game day. One event can be claimed per game day, each grants cash and reputation, and every fifth completion grants a cash/reputation streak bonus. Progress is persisted in the existing `worldActivities` save object, preserving older saves. UI is integrated into the existing town/world panel and mirrored to `android-web/index.html`.

This is an interactive event panel and progression/reward system, not a new animated 3D world scene or real-time multiplayer event.
