# Overpass — original PC KartRider reference study

Live: https://banana268.github.io/ember-island/overpass/

Original PC Crazyracing KartRider only. The comparison lap is Lee Jung-sun's Golden Knight 9, very fast team race, Village Overpass 1:34:72. No Rush+ or KartRider: Drift physics, techniques or map data are used.

This is an authored approximation, not recovered Nexon source or an exact Golden Knight simulation. Read research.html for primary links, observations, formulas, chosen constants and unimplemented techniques. The track outline is hand-traced from the PC Village_R01 overview. Metric scale, road width, radii, elevation and scenery placement are estimates. All meshes, visuals and synthesised engine sound are authored; no original game models, textures or music are distributed.

Arrow keys: throttle/brake/steer. Shift: drift. Ctrl: boost. Release/repress Up after drift to use the instant-boost window. R: recover. H: help. T: telemetry. Esc/P: pause. Enter: start/retry. F: fullscreen.

Two laps, twelve sequential gates, two boost slots, unlimited-boost practice, best-time local save and saved-run ghost. Physics 120 Hz, rendering separate. Keyboard key edges are retained; no technique shortcut buttons. Three.js r160 is bundled under MIT (vendor/LICENSE.txt).

Checks: node tests/overpass.cjs; node --check docs/overpass/{track,physics,game}.js. Render and key behavior must also be checked in a real browser. Never claim exact timing/physics or that all advanced techniques are reproduced based solely on unit tests. Best runs use localStorage overpass-best-v1; practice runs are not saved as best records.
