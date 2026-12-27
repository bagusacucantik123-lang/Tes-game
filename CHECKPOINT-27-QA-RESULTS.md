# Checkpoint 27 — QA Results

| Test | Result | Notes |
|---|---|---|
| JavaScript syntax | PASS | `node --check` on extracted inline script |
| Named checkpoint sync | PASS | Exact byte comparison with `index.html` |
| Pre-change backup | PASS | CP26 source copied before edits |
| Existing daily quest set | PASS | `gacha`, `evolve`, `duelWin` retained |
| Completion bonus gate | PASS | Requires all three quest rewards claimed |
| Duplicate bonus protection | PASS | `questBonusClaimedDay` guard |
| Reputation upper bound | PASS | Capped at 100 for quest awards |
| Save compatibility invariants | PASS | Existing key and version unchanged |
| Browser/WebGL runtime | NOT RUN | Requires browser runtime validation |
| Android runtime/performance | NOT RUN | Requires emulator or physical device |
| Economy balance playtest | NOT RUN | Automated static checks do not establish balance |

No browser, GPU, or Android PASS is claimed.
