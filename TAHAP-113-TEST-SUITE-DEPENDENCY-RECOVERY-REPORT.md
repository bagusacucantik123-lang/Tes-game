# Tahap 113 — Test Suite Dependency Recovery & Core Test Isolation

## Perubahan
- Added `scripts/test-suite-health.mjs` to run the independent test files separately from multiplayer/social tests that import the WebSocket package.
- Added `npm run test:core` and `npm run test:full` aliases. Existing `npm test` remains unchanged and still acts as the full-suite gate.
- No test was removed, mocked, or marked as passing without execution.

## Verification
- Direct `node --test`: 76 tests discovered; 74 passed; 2 test files failed before assertions because `server/node_modules/ws/wrapper.mjs` is missing.
- `npm ci --prefix server --ignore-scripts --no-audit --no-fund` attempted but timed out in this environment, so dependency recovery could not be completed here.
- Run `npm run test:core` to execute independent test files; it intentionally exits with status 2 if `ws` is missing, clearly indicating the full suite is still blocked.
- To recover the full suite in an internet-enabled environment: `npm ci --prefix server --registry=https://registry.npmjs.org/` then `npm test`.

## Not yet verified
- Multiplayer/social test assertions after dependency installation.
- Browser interaction/runtime, Android APK build/install, and physical-device QA.
- This stage is a test workflow/dependency recovery improvement, not a claim of zero bugs or release certification.
