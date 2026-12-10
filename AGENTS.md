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
