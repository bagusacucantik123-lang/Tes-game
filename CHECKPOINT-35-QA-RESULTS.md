# Checkpoint 35 — QA Results

| Check | Result |
|---|---|
| Inline JavaScript syntax (`node --check`) | PASS |
| `package.json` JSON parse | PASS |
| `capacitor.config.json` JSON parse | PASS |
| Root and Android entrypoint byte match | PASS |
| Android asset parity with source assets (109/109, hashes match) | PASS |
| Save schema key/version preserved | PASS |
| Save payload validator tests (valid + malformed type/array/size cases) | PASS (valid save, invalid numeric/boolean/array types, oversized PC list) |
| ZIP integrity | PASS |
| Capacitor dependency install / Android project generation | Not run (toolchain/network not available in this pass) |
| Gradle APK build / signing | Not run |
| Emulator / physical Android device | Not run |
