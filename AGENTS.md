# Ember Island repository instructions

- This public game-only repository, banana268/ember-island, is the canonical source for the user's survival RPG. Do not upload unrelated code, private repository history, personal data, tokens, or secrets.
- Game files are docs/index.html, docs/style.css, docs/game.js and docs/version.json.
- GitHub Pages publishes main:/docs to https://banana268.github.io/ember-island/. Keep this URL stable. The user wants to play from the same link without downloading files after each update.
- Make game updates here. The separate banana268/-20 repository stays private and is not the live game's deployment source.
- Keep localStorage key ember-island-v1 and backward-compatible save imports. Saves are browser-local, not GitHub or server saves.
- Bump docs/version.json and index.html stylesheet/script version queries together when changing game assets.
- Check JavaScript syntax and relevant gameplay behavior, then verify Pages deployment before claiming that updates are live.
- Do not add credentials to deployment. Branch-based Pages deployment needs no stored token.

## The Quiet Blue / 심해 인양선

- A second standalone game lives in docs/deepsea/. Keep the original Ember Island game and its save key intact.
- Public URL: https://banana268.github.io/ember-island/deepsea/ . Preserve this URL for updates.
- deepsea/core.js owns simulation and progression; deepsea/game.js owns canvas rendering and UI. Keep world objects bounded and cull drawing outside the viewport. Use cached sprites and background; cap canvas device-pixel ratio.
- Separate browser save key: quiet-blue-save-v1. Keep version 1 saves compatible.
- Update docs/deepsea/version.json and its index.html CSS/script version queries together when assets change.
- Run node tests/deepsea.cjs and syntax-check core.js and game.js before updating. Tests cover cargo, economy, combat, pressure, save imports, long simulation and progression.

## Mosswood / 모스우드 · 첫 개척

- The third game is a focused first-clearing playable slice at docs/mosswood/. Its stable URL is https://banana268.github.io/ember-island/mosswood/ . Preserve the other games and their saves.
- Own browser save key: mosswood-first-clearing-v1. Preserve compatible version 1 imports.
- core.js implements the deterministic small-world systems; game.js handles rendering and UI. World has 66 resource nodes and at most 8 initial enemies. Cache the terrain and cull off-screen objects.
- Art uses Kenney Tiny Town and Tiny Dungeon CC0 sprites embedded unchanged in assets.js. Keep CREDITS.md and do not copy commercial game art.
- The scope is the first hands-on sequence: gathering, workbench, tools, a physically blocked log, guarded blueprint, bridge repair, copper smelting, lumber-worker delivery, quarry guardian. Do not describe this slice as a completed long-form RPG.
- Prefer improving first-minute feel and visible changes over adding more resource types or menu-only upgrades.
- Run node tests/mosswood.cjs and syntax-check its JS before updates. Bump version.json and index.html asset version queries together.


## Overpass — original PC reference study
- Fourth game: docs/overpass/. Stable URL https://banana268.github.io/ember-island/overpass/ . Preserve other games and saves.
- User explicitly requires ORIGINAL PC Crazyracing KartRider only. Exclude Rush+ and KartRider: Drift footage, mechanics and numerical references.
- Use original-PC Golden Knight 9 / very fast footage as a consistent comparison; authored approximations must never be reported as extracted engine constants or exact reproduction.
- Keep research.html observations, sources, assumptions and unimplemented techniques accurate. Update it when physics change.
- All visuals are authored geometry. No copied original models, textures or BGM. Retain bundled Three.js r160 MIT license.
- Physics uses fixed 120 Hz, separate body/velocity headings, input edges, two boost slots, sequential gates. Key is overpass-best-v1; practice must not overwrite records.
- Run node tests/overpass.cjs, syntax checks and browser visual/key checks. Bump version and cache queries together; verify Pages deployment before calling it live.
