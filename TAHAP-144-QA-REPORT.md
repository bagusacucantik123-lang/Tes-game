# TAHAP 144 QA REPORT

- Main HTML inline JavaScript syntax: checked with Node.js `node --check` (all extracted scripts pass).
- Android mirror inline JavaScript syntax: checked with Node.js `node --check` (all extracted scripts pass).
- Main `index.html` and `android-web/index.html`: byte-identical (`cmp`).
- ZIP archive: integrity tested with `unzip -t`.
- Browser runtime/gameplay, Android device runtime, save/load manual playtest, and APK build: not performed in this environment.
