# Android Performance Update

- Touch/low-spec devices use a 1.0 render pixel ratio; antialiasing and real-time shadows are disabled by the existing constrained-device profile.
- Touch/low-spec devices target 30 FPS; desktop targets 60 FPS.
- HUD refresh in the simulation loop is throttled to four updates per second; user actions retain immediate HUD updates.
- PNG assets are converted to WebP (quality 78) with transparency preserved where supported; HTML and asset-manifest paths are updated.
- Gameplay systems, save data, controls, and scene content are otherwise preserved.

Physical Android FPS benchmarking has not been performed; actual smoothness depends on device, browser/WebGL, and thermal conditions.
