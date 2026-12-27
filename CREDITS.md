# Credits and asset licences

All visual art in this project is original and generated in code (seeded canvas
textures, palette materials and low-poly meshes) unless listed below. No AI-generated
images, real team logos, real sponsor brands, real liveries or circuit marks are used.
Fictional brands (APEX, OCTANE, PARALLAX, VECTOR, NOVA, KINETIC, ARCLIGHT, RALLYE) are
invented for this game.

## Third-party assets

| Asset | Files | Author / source | Licence | Used for |
| --- | --- | --- | --- | --- |
| Silkscreen | `src/assets/fonts/silkscreen-400-latin.woff2`, `src/assets/fonts/silkscreen-700-latin.woff2` | The Silkscreen Project Authors — https://github.com/googlefonts/silkscreen (Google Fonts, latin subset) | SIL Open Font License 1.1 (`src/assets/fonts/OFL-Silkscreen.txt`) | HUD labels, panel headers and small captions |
| Pixelify Sans | `src/assets/fonts/pixelify-sans-latin.woff2` | The Pixelify Sans Project Authors — https://github.com/eifetx/Pixelify-Sans (Google Fonts, latin subset) | SIL Open Font License 1.1 (`src/assets/fonts/OFL-PixelifySans.txt`) | HUD numbers, times, timing tower rows and in-world board text |

The full licence texts are committed next to the font files. The fonts are self-hosted
and loaded only by the HUD stylesheet (`src/ui/hud-apex.css`); menus and Track Studio keep
their existing typography in this phase.

## Tools

- Three.js (MIT) — rendering library from `package.json`.
- Vite, TypeScript, Vitest, Playwright (MIT / Apache-2.0) — build and test tools only.
