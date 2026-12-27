# Tahap 171 — Visitor Spending & Destination Revenue Flow

Cumulative continuation of Stage 170. Adds an independent local tourism-economy panel with visitor/day inputs, five destination spending sectors, gross spending estimate, regional revenue share, retained-sector estimate, transaction count, activity history, persistence, and local stats reset.

## Integration / limits
- Existing game systems and prior stage scripts are preserved.
- Stage 171 data uses its own localStorage key and does not directly alter the core game money or partner systems.
- Revenue values are a local simulation/estimate, not a real online economy or live NPC spending.
- Main HTML and Android mirror are synchronized.

## QA
- Inline script syntax checked with Node.js.
- Main and Android HTML byte comparison checked.
- ZIP archive integrity checked after packaging.
- Browser, physical Android device, and APK build not tested.
