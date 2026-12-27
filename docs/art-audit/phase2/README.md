# Phase 2 slice audit — car, Harbor Point by day, race HUD

Baseline before = `0ed3a22` (Phase 1 + wet light-sheet fix), captured in a clean worktree.
After = this branch. Screenshots are JPEG quality 84, plus WebGL-canvas captures for the
four garage car views (the normal page screenshot included the dark garage UI scrim over
the canvas, so both before and after car views use the canvas pixels directly).

Capture command: `npm run build && npm run art:slice -- --out=docs/art-audit/phase2/after`
(use `before` for the pre-Phase-2 worktree). Camera positions and lap fractions are fixed in
`scripts/slice-audit.mjs`: start straight at 0.025, corner approach at 0.14, far side at
0.55, wet start at 0.025; garage views at fixed front/side/rear/three-quarter cameras.

## Files

- `before/`, `after/` — 9 screenshots each (`harbor-day-chase`, `harbor-day-corner`,
  `harbor-day-landscape`, `harbor-wet`, `car-front`, `car-side`, `car-rear`, `car-garage`,
  `phone-race`), `shots.json` and `metrics.json` for each side.
- `docs/art-audit/baseline/` — Phase 1 baseline converted from PNG to JPEG quality 84
  (10.11 MB -> 5.76 MB) and `metrics.json` kept unchanged.

## Render metrics (Firefox headless, software WebGL, 1440 x 900)

Counts are the 3D scene pass only (the final full-screen blit is subtracted). Values vary
by a few calls between runs because other cars keep moving for a moment before the freeze.

| Slice shot | Before calls | After calls | Before tris | After tris | Before geos | After geos |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| harbor-day-chase | 305 | 331 | 106,330 | 118,114 | 637 | 479 |
| harbor-day-corner | 447 | 361 | 103,426 | 114,374 | 730 | 551 |
| harbor-day-landscape | 389 | 211 | 103,186 | 112,774 | 850 | 581 |
| harbor-wet | 307 | 321 | 106,330 | 117,978 | 638 | 478 |
| car-front | 101 | 79 | 2,310 | 4,274 | 50 | 38 |
| car-side | 99 | 79 | 2,286 | 4,274 | 50 | 38 |
| car-rear | 99 | 75 | 2,286 | 4,226 | 50 | 38 |
| car-garage | 101 | 79 | 2,310 | 4,274 | 50 | 38 |
| phone-race (844 x 390) | 331 | 307 | 106,622 | 117,842 | 640 | 478 |

Against the Phase 1 baseline (`docs/art-audit/baseline/metrics.json`, moving race at
640 x 360): Harbor Point day was 1,241 draw calls, 124,722 triangles, 621 geometries and
51 textures. The slice corner/landscape measurements are below that draw-call count;
the frozen start shots are much lower than the moving baseline in both before and after
because of camera frustum culling, so use the before/after columns for the fair slice
comparison. Garage draw calls dropped 101 -> 79 and geometries 50 -> 38; triangles rose
about 2.3k -> 4.3k because the hero car model has more parts. Race geometries dropped
about 25-32% (merged per-car body meshes, fewer Harbor grandstands); race triangles rose
about 9-11% from the more detailed car and landmarks. GPU textures are unchanged.

Bundle after: JS 947,340 B raw / 266.73 kB gzip, CSS 101,382 B raw / 20.93 kB gzip, three
WOFF2 fonts 27,944 B total. Baseline was JS 930,738 B (261,251 B gzip) and CSS 92,957 B
(19,418 B gzip). Raw bundle is about +47 KiB, gzip about +7 KiB; still under the Phase 3
ceiling of 1,050 KiB raw / 290 KiB gzip (fonts included: 1,076,666 B raw for JS+CSS+fonts).

## What changed in this slice

- New locked palette module `src/art/palette.ts`; new seeded, authored textures in
  `src/art/textures.ts` (asphalt, grass, gravel, concrete, kerbs, crowd, sponsor boards,
  DRS, barrier, grid mark, livery, number, pit box/marker, braking boards, signs, rain).
  `src/core/textures.ts` re-exports them so imports stay stable.
- Car rebuilt as a chunky low-poly F1 car (under ~2,200 triangles per car, merged body
  buckets, lofted nose/engine cover, halo, wings, diffuser, mirrors, driver, number
  plates, compound rings, wide brake light). Saved livery colours render exactly as
  chosen. `setTyre()` and `setBrake()` are wired to race pit stops, start/restart, and
  braking. Shadow is a blob attached under the car.
- Harbor Point by day: palette daylight ramp, banded sky dome with flat sun disc, cloud
  sea/water anchors, low-poly rolling hills and ridge, new grandstands (tiled crowd,
  back wall, roof fascia), deterministic garage buildings, gravel runoff texture ending
  at the physics 7 m line, armco texture, braking boards at corner entries, palms, a
  lighthouse, boat sheds, container cranes and a quay wall. No barrier/road geometry
  positions, widths or physics zones were moved.
- Garage: bright showroom floor, back wall, wordmark and three-point light; turntable
  sized for the car. Close views use real WebGL canvas pixels.
- HUD: scoped last-loaded `src/ui/hud-apex.css`; Silkscreen for labels/headers and
  Pixelify Sans for values/times; flat INK/SLATE/STEEL/PAPER panels with KERB_YELLOW
  accent; charge and tyre bars now use real child widths instead of inline gradients;
  minimap uses palette colours.
- Phone HUD fix: `html.touch-ui` top panels are pinned individually (`.hud-top` is
  `display: contents`), the timing tower sits below them and above the bottom strip, the
  minimap sits at the right of the bottom row, and the weather panel clears the touch
  action buttons. `tests/e2e/touch_layout.spec.ts` now asserts the tower does not overlap
  any top panel (position, lap, times, track, weather) or the touch action row, and stays
  inside the viewport; it failed on both 844 x 390 and 667 x 375 before the fix and passes
  after it.
- Font readability check: viewed `after/phone-race.jpg` at 844 x 390 (2x DPR). Labels and
  values in Silkscreen/Pixelify Sans are readable; long driver names in the narrow timing
  tower truncate with an ellipsis (same behaviour as before), and the tower shows about
  eight rows before internal scrolling.

## Known limits / not done in this phase

- Only the Harbor day slice, car and race HUD got dedicated work. Shared palette,
  textures, barrier/stand materials and tree shapes also render on other tracks and
  themes; their sky ramps, scenery profiles and layouts were not reworked. Wet on day
  keeps the day sky; only the wet road readability fix is included.
- No real phone or real GPU FPS measurement was made. FPS in the baseline metrics is
  software WebGL and is not a phone result.
- The full 32-shot `npm run art:audit` was not rerun; the baseline was converted to JPEG
  and the new script writes JPEG on the next run.
- Remaining weak points for Phase 3: other themes/weather visuals, effects (smoke, spray,
  skid marks, sparks), full menus/results/settings restyle, Track Studio, and performance
  targets (<=350 draw calls in a moving race) still need the later phase.
