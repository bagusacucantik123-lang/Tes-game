# Tahap 167 — Dynamic Tour Demand, Seasonal Passenger Flow & Booking Forecast

- Seasonal demand cycle: low, shoulder, high, festival peak.
- Per-product passenger forecast with demand multiplier and simulated package prices.
- Group booking creation (up to 8 passengers per booking), cancellation, active list, history and local persistence.
- Dashboard metrics: demand, forecast passenger volume, active bookings, passenger total and booking value.
- Additive standalone module; previous project files/features preserved. Main and Android HTML synchronized.

## QA
- Inline JavaScript syntax validated with Node.js.
- Main HTML and Android mirror byte-identical.
- ZIP CRC/integrity validated.
- Not tested in a live browser, physical Android device, or APK. Forecast is deterministic local simulation, not connected to real tourist data; booking totals are not yet integrated into the core game economy or dispatch system.
