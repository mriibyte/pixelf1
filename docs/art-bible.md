# APEX PIXELS — Art Bible

Status: Phase 1 (baseline and direction). No art is changed before Phase 2 approval.

This document is the single source of truth for the visual overhaul. Every art, UI and
effect decision in Phases 2 and 3 must be traceable to a rule here. If a rule blocks a
better result, change the rule first in a separate commit.

## 1. North star

**A late-1990s arcade racer, rebuilt by one person with taste.**

Four pillars, in priority order:

1. **Read the car and the corner first.** At chase distance the player must see the car,
   the apex, the kerbs and the next braking board within one glance.
2. **Chunky low-poly forms with flat, confident colour.** Faceted shapes, 3-value shading,
   strong silhouettes. No smooth gradients or plastic gloss.
3. **One locked palette and one world texel grid.** Every surface belongs to the same set
   of colours and the same pixel size, so the world feels drawn by one hand.
4. **Detail where the eye goes, calm where it does not.** Double the care on the car,
   kerbs, braking boards, pit wall and the first 40 m of verge. Leave the horizon and
   distant infield quiet.

What this is not: a modern "glass" UI with neon glow, a demo of random noise, or a scene
stuffed with identical props.

### Reference notes (mood only, never copied)

- **Ridge Racer Type 4 / Rage Racer** — sunset palette blocks, confident flat colour, sky as
  a design element rather than a gradient.
- **Sega Rally 2 / Scud Race** — chunky trackside objects, readable road transitions, big
  silhouettes at speed.
- **Daytona USA / Virtua Racing** — arcade clarity: strong kerbs, clear grid, simple sky.
- **Wipeout 2097** — UI typography and data layout that feel designed, not templated.
- **Gran Turismo 1–2** — the car as hero: readable nose, wings, wheels and livery at a glance.
- **Late-90s F1 TV graphics and race posters** — timing towers, big numerals, flat panels.

No real team logos, sponsor brands, liveries, circuit logos or driver likenesses. All brands
in the game are fictional (APEX PIXELS, OCTANE, VECTOR, PARALLAX, etc.).

## 2. Locked palette (32 colours)

This is the complete palette. No texture, material, particle or UI colour may use a hex
value outside this table. Alpha variants of a palette colour (same RGB, lower alpha) are
allowed for shadows, rain and fades. Lighting may darken or brighten a palette colour, but
the material's base colour must be a palette entry.

### 2.1 Master table

| Token | Hex | Group | Used for |
| --- | --- | --- | --- |
| INK | `#0B0D13` | neutral | deepest shadow, outlines, night sky top, UI background |
| CHARCOAL | `#171A23` | neutral | UI panels, dark trim, tyre rubber, window recesses |
| SLATE | `#262C3A` | neutral | asphalt mid, roof shadow, inactive buttons |
| STEEL | `#3D4759` | neutral | metal, guardrail, asphalt light, concrete shadow |
| MIST | `#6E7E93` | neutral | distant hills, wire fences, disabled text |
| FOG | `#A3B0BD` | neutral | concrete, secondary text, smoke light, wet haze |
| BONE | `#D8D1BE` | neutral | sand highlight, hard tyre, warm white text |
| PAPER | `#F4EFDF` | neutral | line paint, primary text, kerb white, brightest highlight |
| SKY_HIGH | `#2E6FB3` | day | zenith band, water deep, blue kerb, blue flag |
| SKY_MID | `#58A6DF` | day | mid sky, water mid, wet tyre, info state |
| SKY_LOW | `#A9DAF0` | day | horizon, day fog, glass highlight |
| SUN_CREAM | `#FFF0C2` | day | sun disc, day key light, lamp glow core |
| SAND_HAZE | `#EAD9B0` | day | dry sand base, runoff light, dust light |
| DUSK_INDIGO | `#3B3663` | sunset | sunset zenith, long shadow |
| DUSK_MAUVE | `#7C4A68` | sunset | sunset mid sky, distant ridge |
| SUNSET_CORAL | `#D9553F` | sunset | sunset fog, low sun rim, warning |
| SUNSET_ORANGE | `#F1803E` | sunset | sunset horizon, hot livery accent, sparks |
| SUNSET_GOLD | `#F7BC5E` | sunset | sunset sun and key light, dry highlight |
| NIGHT_NAVY | `#101A36` | night | night sky mid, unlit far field |
| NIGHT_BLUE | `#1F335E` | night | night horizon, fog, shadow tint |
| NIGHT_HAZE | `#3E5882` | night | moonlit surfaces, key light |
| LAMP_YELLOW | `#FFD98A` | night | lamps, lit windows, headlights, sparks |
| RAIN_SLATE | `#4A5A6B` | wet | wet sky top, wet asphalt base, wet fog |
| RAIN_BLUE | `#788CA1` | wet | wet sky mid, spray mid, puddle edge |
| RAIN_LIGHT | `#B6C5D2` | wet | wet horizon, rain streaks, spray light |
| PUDDLE_SKY | `#DCE7EE` | wet | puddle sheen, wet line paint highlight |
| GRASS_DARK | `#24402A` | earth | deep foliage, grass shadow |
| GRASS_MID | `#3B6A36` | earth | base grass, mid foliage |
| GRASS_LIGHT | `#7A9C4B` | earth | lit grass, inter tyre, DRS/signal green |
| KERB_RED | `#D63B32` | earth | kerb red, soft tyre, red flag, alert |
| KERB_YELLOW | `#E7BC3A` | earth | kerb/board yellow, medium tyre, primary UI accent |
| TARMAC | `#2A2C35` | earth | asphalt base, racing-line shadow |

Count: 8 neutrals + 5 day + 5 sunset + 4 night + 4 wet + 6 earth = **32**.

### 2.2 Rules

- Tyre compound colours keep their meaning and always pair with a letter:
  soft = KERB_RED / S, medium = KERB_YELLOW / M, hard = BONE / H, inter = GRASS_LIGHT / I,
  wet = SKY_MID / W. Never use colour alone.
- Flag and warning colours keep their meaning and always pair with a word or icon:
  green = GRASS_LIGHT, yellow/VSC = KERB_YELLOW, red = KERB_RED, blue = SKY_MID,
  chequered = PAPER + CHARCOAL, safety car = LAMP_YELLOW.
- UI uses one accent: KERB_YELLOW for primary selection/action, KERB_RED for alert/destructive,
  SKY_MID for info, GRASS_LIGHT for positive. No other accents.
- **Livery colours are not limited by the palette.** Players' chosen primary, secondary
  and accent colours render exactly as saved in the car texture and the UI preview. The
  32-colour lock applies to world art, effects and UI chrome only. Livery shading and
  highlight bands are derived from the chosen colours, and numbers use PAPER or CHARCOAL
  for contrast.
- Transparency/alpha and flat shadows may use palette RGB values only. No `filter: blur`
  glows, no neon box-shadows, no CSS gradients.

### 2.3 Theme ramps

Each theme is a fixed assignment of palette tokens to scene slots. A theme does not
introduce new colours. `wet` weather on the `night` time-of-day uses the night ramp and
adds the wet road, rain and spray treatment.

| Slot | Day | Sunset | Night | Wet |
| --- | --- | --- | --- | --- |
| Sky zenith | SKY_HIGH | DUSK_INDIGO | INK | RAIN_SLATE |
| Sky middle | SKY_MID | DUSK_MAUVE | NIGHT_NAVY | RAIN_BLUE |
| Sky horizon | SKY_LOW | SUNSET_ORANGE | NIGHT_BLUE | RAIN_LIGHT |
| Fog colour | SKY_LOW | SUNSET_CORAL | NIGHT_BLUE | RAIN_BLUE |
| Fog density | 0.0014 | 0.0020 | 0.0030 | 0.0040 |
| Sun / moon disc | SUN_CREAM | SUNSET_GOLD | BONE | none (overcast) |
| Key light | SUN_CREAM | SUNSET_GOLD | NIGHT_HAZE | RAIN_LIGHT |
| Hemi sky / ground | SKY_LOW / GRASS_DARK | SUNSET_GOLD / DUSK_INDIGO | NIGHT_HAZE / INK | RAIN_LIGHT / RAIN_SLATE |
| Ambient | FOG | DUSK_MAUVE | NIGHT_NAVY | RAIN_SLATE |
| Grass ramp | GRASS_DARK, MID, LIGHT | GRASS_DARK, MID, SUNSET_GOLD-lit LIGHT | GRASS_DARK, MID, NIGHT_HAZE-lit LIGHT | GRASS_DARK, MID, RAIN_BLUE-lit MID |
| Dry runoff / sand | SAND_HAZE base, BONE light | SUNSET_GOLD base, SAND_HAZE light | CHARCOAL base, NIGHT_BLUE light | RAIN_SLATE base, RAIN_BLUE light |
| Road base | TARMAC, SLATE light, STEEL edge | TARMAC, STEEL light | CHARCOAL, SLATE light | TARMAC, RAIN_SLATE light, PUDDLE_SKY sheen |
| Line paint | PAPER | PAPER | BONE (slightly lifted) | PUDDLE_SKY |
| Kerb A / B | KERB_RED / PAPER | KERB_RED / BONE | KERB_RED / BONE | KERB_RED / PUDDLE_SKY |
| Emissive accents | none (sun only) | SUNSET_GOLD rim on glass | LAMP_YELLOW, PAPER, SKY_MID, GRASS_LIGHT | LAMP_YELLOW headlights, raindrop highlight |
| UI accent | KERB_YELLOW | KERB_YELLOW | KERB_YELLOW | KERB_YELLOW |

Kerbs always use the track's selected kerb style: redwhite = KERB_RED/PAPER, bluewhite =
SKY_MID/PAPER, yellowblack = KERB_YELLOW/CHARCOAL.

### 2.4 One sun direction per theme

All baked vertex shading, shadows and specular highlights use one direction per theme.
`sunDir` points from the world to the sun and is unit length. Shadow direction on the
ground is `-sunDir.xz`.

| Theme | sunDir (x, y, z) | Elevation | Look | Car shadow |
| --- | --- | --- | --- | --- |
| Day | (0.52, 0.78, 0.34) | ~51 deg | warm key from front-right, crisp short shadows | under car, slight right-rear bias <= 0.3 m |
| Sunset | (-0.90, 0.30, -0.32) | ~17 deg | low gold key from left-behind, long shadows | under car, stretched 1.25x toward the far side, <= 0.3 m centre offset |
| Night | (-0.42, 0.85, 0.32) | ~58 deg | cool moon key, low intensity, lit pools from lamps | under car, slight right-rear bias <= 0.2 m |
| Wet | (0.18, 0.94, 0.28) | ~70 deg | flat cool overcast key, soft short shadows | centred under car |

Static props get a flat projected shadow shape (a plan silhouette, not a circle) offset
along `-sunDir.xz`. **Car shadow stays under the car** in every theme: a soft blob
attached to the car footprint, never a detached blob metres away. Long sunset shadows
are shown by stretching the blob toward the shadow side, not by moving it away.
No real-time shadow maps in the base target.

## 3. Texel density and UV rules

One world density: **8 texels per metre** (1 texel = 12.5 cm). Every world surface maps
UVs in metres so that 8 px equal 1 m: `u = metres * 0.125`. Power-of-two tiles only.

| Surface | Tile | Covers | Notes |
| --- | --- | --- | --- |
| Asphalt / runoff / grass | 128 x 128 px | 16 x 16 m | 2-4 value clusters, seams, patches, wear paths |
| Gravel / sand | 128 x 128 px | 16 x 16 m | clustered pebbles, no per-pixel noise |
| Kerb | 32 x 32 px | 4 x 4 m | 2 blocks of 2 m each, 1 px bevel highlight/shadow |
| Concrete wall / barrier | 64 x 64 px | 8 x 8 m | panel joints, stains, stripe bands |
| Pit lane concrete | 128 x 128 px | 16 x 16 m | same density as track, lane lines are geometry/decals |
| Buildings / grandstands | 64 or 128 px | 8 / 16 m | window bands and panels on the 8 tx/m grid |

Sanctioned exceptions, because they are not world ground:

- **Car hero atlas:** 32 texels per metre (1 texel = 3.125 cm), 128 x 128 body atlas and
  64 x 64 wheel atlas. The car is the detail focus and needs readable livery and numbers.
- **Sign faces and boards:** 16 texels per metre for flat faces that carry words/numbers
  (braking boards, gantry panels, pit signs). Sides and structure stay at 8 tx/m.
- **UI:** its own pixel grid (integer font sizes, 2 px borders). UI is not mapped to world.

Sampling:

- Magnification: `NearestFilter` everywhere. Never linear, never blurry.
- Minification: ground and world textures use mipmaps with
  `NearestMipmapLinearFilter` and anisotropy 4. No texture ships without mipmaps except
  UI canvases, sprites and pixel-exact decals.
- Texture size cap: 256 x 256 px per world tile (512 x 512 for an atlas). Generate in
  code with a seeded RNG; layouts are authored clusters, not random per-pixel speckle.
- A texture must still read as a material at 640 x 360 from 5 m and 80 m. If it turns into
  grain at distance, simplify it.

## 4. Shape language

**Chunky low-poly, 1998 arcade.** Faceted faces, stepped profiles, clear planes. Use flat
shading by default. Avoid curved smooth surfaces, thin wireframe detail and tiny bevels
that disappear at 640 x 360.

- **Silhouette first.** Every prop must be identifiable as a black shape. If it needs its
texture to be recognised, the shape is wrong.
- **Three values per object.** Light face, mid face, shadow face. Vertex colours bake the
  theme sun direction into every mesh. Materials stay flat palette colours.
- **Angles and steps.** Chamfered corners, stacked tiers, offset masses. No perfect cube
  standing alone, no cone on a stick, no four-sided pyramid mountain.
- **Scale jitter.** Repeated props vary 0.8-1.3 scale and rotate 0-360 deg (or +/-20 deg
  for aligned items like boards). Hand-placed anchors decide position; random only fills
  variation, never layout.
- **No glow.** Emissive surfaces are flat bright palette planes. No bloom, no outer glow,
  no additive sprites.

Triangle budgets (per instance, before instancing):

| Asset | Budget |
| --- | --- |
| Player/AI car | <= 2,200 tris total, <= 700 at wheel level (shared model) |
| Grandstand (40 m) | <= 500 |
| Pit garage bay | <= 180 |
| Building / hotel | <= 350 each |
| Tree (broadleaf / conifer / palm) | <= 120 / 90 / 140 |
| Marshal post / braking board / gantry | <= 120 / 30 / 250 |
| Barrier segment, tyre stack | <= 24 / 48 |

Scene budget per race: <= 250k triangles and <= 350 draw calls on the desktop target
(see section 10 for the baseline this replaces).

## 5. The car

Readable open-wheeler at chase distance. The same model serves the player, all AI cars,
the safety car and the garage; performance parts are not added or removed.

- **Proportions:** long narrow nose, front wing separate from the nose cone, sidepods
  with clear inlets, engine cover with airbox and shark fin, rear wing on two pylons,
  floor plank visible. Halo is a clear hoop with a centre pillar. Driver: helmet with a
  visor band and shoulders in the cockpit. No driver name text in world.
- **Wheels:** four separate wheels. Front wheels steer; all wheels spin at the correct
  rolling radius (0.35 m front, 0.41 m rear). Tyre sidewall carries a flat compound colour
  ring (palette token + letter on the wheel cover where visible). Rims use the livery
  accent but remain dark enough to read against the tyre.
- **Livery:** primary, secondary and accent colours plus the four patterns (stripes,
  swoop, twotone, block). Patterns are drawn on the 128 x 128 body atlas at 32 tx/m with
  hard pixel edges and no per-pixel noise. Number plates on both engine-cover sides and
  the nose; number colour is PAPER or CHARCOAL chosen for contrast.
- **Brake light:** a flat KERB_RED strip in the rear-wing endplate/rain light position. It
  is dark when off and fully bright when braking. Visible through spray.
- **Wet and night:** headlights are two flat LAMP_YELLOW/SUN_CREAM wedges on the nose plus
  a ground light pool decal; they never bloom. Spray and brake light make the rear
  readable in rain.
- **LOD:** one LOD only. Keep every part that helps the silhouette; remove detail that
  is smaller than 2 texels at chase distance.

## 6. Road and runoff

- **Asphalt:** TARMAC base with authored patches, tar seams and 3-5 value clusters on the
  8 tx/m grid. No 1-px noise. A darker racing line (CHARCOAL at 25-35% alpha over TARMAC,
  1.4-2.0 m wide) follows the driven line through corners. Dark rubber streaks (CHARCOAL)
  sit in braking zones.
- **Edge lines:** crisp PAPER lines 0.15-0.25 m wide (1-2 texels). They break only at pit
  entry/exit and runoff openings.
- **Kerbs:** raised 3D profile with a chamfered inner face, not a flat painted stripe.
  Alternating blocks (2 m each) with a 1-texel highlight and shadow. Use KERB_RED/PAPER,
  SKY_MID/PAPER or KERB_YELLOW/CHARCOAL per track. Glow at night only as a flat lift of the
  kerb colour, never as a halo.
- **Runoff matches physics.** `src/car/surface.ts` defines the only surface zones:
  asphalt up to `hw`, kerb `hw..hw+1.7`, then off-track with `onGravel` true from
  `hw+1.7..hw+7` and extra drag, then off-track to the barrier. Draw one continuous
  gravel/sand runoff band in the `hw+1.7..hw+7` zone where that flag applies, and grass
  or sand terrain on the rest (theme-dependent), with a clean 1-2 m edge strip instead of
  a blend gradient. **Do not add gravel traps, raised kerb walls or tyre barriers that
  physics does not have.** Tyre walls are only cosmetic barriers placed where the game
  already places a barrier, never an extra obstacle at the end of a runoff. Runoff width
  is the distance to the existing barrier, not a new trap. Grass/sand runoff follows
  terrain height; no floating planes.
- **Grid boxes:** PAPER outline with a BONE fill strip at 10-20% alpha; 2.5 m wide, 6 m long;
  small position number in the box if it stays readable at 640 x 360. No giant white slabs.
- **Finish line:** 2 m checker squares in PAPER/CHARCOAL across the full track width, with
  a thin PAPER line before and after. Grid, finish and pit geometry keep their current
  positions and dimensions; only visuals change.
- **Pit lane:** concrete/asphalt lane at the same texel density, PAPER lane line, painted
  bay boxes, pit wall with timing boards. Pit entry/exit geometry is unchanged.

## 7. Trackside objects

Each object has one strong silhouette and a job the player can understand. All footprints,
ids and placement rules stay compatible with Track Studio (see section 12).

- **Barriers:** `armco` = corrugated STEEL rail on short posts, two rails, weathered
  joints; `concrete` = FOG/STEEL panels with joints and a KERB_RED or SKY_HIGH band;
  `tecpro` = staggered KERB_YELLOW/CHARCOAL blocks; `street` = dark SLATE wall with a
  fictional ad strip. Height and collision stay unchanged.
- **Tyre walls:** staggered 3-2-1 stacks of CHARCOAL tyres with a KERB_RED band on the
  top row. Instanced, <= 48 tris per stack.
- **Fences:** catch fence = STEEL posts with a 1-texel MIST mesh pattern; used only where
  spectators sit close to the track. No double layers of mesh that shimmer.
- **Gantries:** truss frame, start-light pod (5 flat lamps), one fictional board (APEX
  PIXELS / PARALLAX / VECTOR). One per start line, plus one at sector 2 on long circuits.
- **Marshal posts:** small FOG hut with KERB_YELLOW roof edge, flag pole, fluorescent
  KERB_YELLOW board and a marshal figure. Flags only for real states (green, yellow, blue,
  red, chequered); no random colours.
- **Pit garages:** open-front bay with roller shutter, concrete pillars, team colour band
  in the pit wall, tool trolley and tyre rack, fictional team sign. The player's bay is
  marked with a KERB_YELLOW plate. No blank boxes.
- **Grandstands:** stepped concrete tiers, visible aisles and exit stairs, roof on steel
  trusses, back wall. Crowd is painted as 2-3 px pixel clusters in palette groups (not
  rainbow noise). Vary crowd density 60-95% and roof height between stands.
- **Braking boards:** 100 m, 50 m, and distance markers at 100 m intervals where space
  allows. Board face is 16 tx/m with a large PAPER number on KERB_RED or SKY_HIGH; one
  small fictional brand strip at the bottom. Boards must be readable at 60 m.

## 8. Landscape and environment profiles

Each built-in circuit gets its own silhouette, vegetation mix and building language. The
three generated presets use Harbor Point, Dune Ridge and Neon Street respectively. Custom
tracks use Harbor Point's coastal park as the neutral profile.

| Circuit | Silhouette / horizon | Vegetation | Buildings / landmarks |
| --- | --- | --- | --- |
| Harbor Point | low sea horizon, breakwater, distant headland | broadleaf clusters, coastal grass | white lighthouse, timber boat sheds, harbour wall, small service cranes |
| Dune Ridge | stepped mesas, rock arches, long ridgeline | sparse scrub, date palms, dry grass | low stone pits, canvas awnings, radio mast |
| Neon Street | dense mid-rise skyline, elevated rail line | street trees in planters only | stacked concrete blocks, billboard frames, canal wall, parking decks |
| Monza | flat parkland with distant Alps haze | tall plane trees and umbrella pines | old villa, brick pit building, leafy grandstands |
| Silverstone | flat airfield horizon with cloud banks | hedgerows, low trees, windbreaks | hangars/barns, control tower, open grandstands |
| Spa | steep forested hills, layered fog ridges | dense conifers and broadleaf | timber lodge, hillside houses, small wooden marshal huts |
| Suzuka | coastal hills, bay opening | mixed forest, bamboo clumps | ferris wheel landmark, low pit block, bridge |
| Monaco | hillside town rising behind the harbour | clipped street trees, palms | stacked pastel apartments, harbour water, yachts, tunnel portals |
| Bahrain | flat desert, date-palm lines, distant dunes | palms and scrub | flat-roof modern blocks, floodlight towers, canvas shade |
| Interlagos | urban hillside with lake inlet | tropical broadleaf clusters | low colourful houses on the hill, apartment blocks, lakeside wall |
| Singapore | dense high-rise skyline, waterfront | equatorial broadleaf | towers, hotel with sky terrace, shophouse row, water |

Placement rules:

- **Cluster, do not line up.** Props appear in groups of 2-7 with 0.8-1.3 scale and
  varied rotation. Leave 8-20 m gaps of quiet ground between groups. Forbid evenly spaced
  copies along the whole straight.
- **Fill ratio.** Trackside clutter may cover at most 45% of the lap length; the rest stays
  open verge, runoff or horizon.
- **Layered horizon.** Three layers: near props (the circuit), mid silhouettes (trees,
  low buildings, hills) and far silhouettes (mountains or skyline). Far layers use lower
  contrast and the theme's fog colour. No pyramid mountains; ridges use 2-4 stepped
  peaks, saddles and a continuous base.
- **Trees:** stacked, skewed conifer tiers (not a cone on a stick); broadleaf made of 3-5
  offset faceted blobs on a forked trunk; palms with curved, segmented trunks and flat
  frond planes. Scale varies by profile.
- **Buildings:** 2-5 stacked masses, parapet, window strips, rooftop details (tanks, AC
  units, antenna, sign). Never a single plain box.
- **Landmark budget:** one landmark per profile; it should be visible from at least two
  parts of the lap and never block the racing view at chase height.

## 9. Sky, light, weather and effects

**Sky:** a dome with 4-6 hand-tuned flat bands taken from the theme ramp, joined by a 1-px
pixel-dither seam, plus a flat sun/moon disc and 2-4 low-poly cloud slabs. No smooth
vertex gradient, no bloom. Fog colour matches the horizon band so the far layer melts into
the sky.

**Night readability:** asphalt stays visible as CHARCOAL/SLATE, never pure black. Light
pools at gantry, pit building, grandstand roofs and every 80-120 m of verge use flat
LAMP_YELLOW discs on the ground plus emissive strips, not PointLights per lamp. The car
carries two headlight wedges and a KERB_RED brake light. Kerbs are readable by their own
lifted palette colour. Windows are flat emissive grids, some dark, varying per building.

**Wet readability:** overcast RAIN_SLATE/RAIN_BLUE sky, no blue holiday sky. Wet asphalt
mixes TARMAC and RAIN_SLATE tiles with flat PUDDLE_SKY/sky-band reflection patches
(simple geometry or decals, no mirror render target). Rain streaks are visible against
the sky and the road: 0.4-0.8 m long, two-tone RAIN_LIGHT/PAPER, slanted 10-15 deg,
pooled and camera-following. Spray: flat wedge quads behind the rear wheels, visible at
speed and into the chase camera. No white bloom blob under the car (fix the current
overexposed light sheet first).

**Effects** (all flat palette quads/sprites, pooled, no additive glow):

| Effect | Look | Trigger / note |
| --- | --- | --- |
| Tyre smoke | 6-10 flat puffs, FOG -> BONE -> PAPER ramp, 0.8-1.4 s | wheel slip / lock-up |
| Skid marks | CHARCOAL/INK ribbons, 0.22 m wide, fade 6-10 s, capped pool | locked wheels / slides |
| Dust | SAND_HAZE/BONE puffs off paved surface | off-track on dry ground, outside the onGravel band |
| Gravel spray | small BONE/SAND_HAZE specks from rear wheels | off-track where physics sets `onGravel` |
| Sparks | 3-6 SUNSET_GOLD/LAMP_YELLOW streaks | plank/floor contact or kerb strike |
| Kerb feedback | short camera tick and/or wheel dust, no gameplay change | crossing a raised kerb |
| Off-track feedback | dust/grass puffs, screen-edge vignette in INK at low alpha | four wheels off track |
| Rain spray | 4-8 RAIN_LIGHT/PAPER wedges scaled by speed | wet weather, speed > 60 km/h |

Effects must not alter physics, grip, lap times or AI. Keep particle counts and lifetimes
bounded; no per-frame allocations.

## 10. UI and HUD design system

One design system replaces the stacked stylesheets (`style.css`, `ui/apex-theme-1..5.css`,
`ui/apex-labels.css`, `ui/apex-ui-polish.css`, the CSS part of `ui/apex-overhaul.ts` and
the editor overlay rules). Phase 3 deletes those layers and replaces them with one token
file and one component sheet per area (base, screens, HUD, editor). No rule may override
another sheet by load order; specificity stays flat.

**Fonts:**

- **Silkscreen** (Jason Kottke, SIL OFL 1.1, self-hosted in `src/assets/fonts/`, listed in
  `CREDITS.md`) — headings, labels, buttons, HUD captions. All caps.
- **Readable system monospace** (`ui-monospace`, Cascadia Mono, Segoe UI Mono, Menlo,
  Consolas, `monospace`) — numbers, times, driver names, tables and inputs.

Readability beats pixel style for data. Phase 2 review found that pixel numerals and
names are ambiguous at HUD size: `#23` read as `#88`. Replaced Pixelify Sans in the HUD
with the readable monospace stack. Silkscreen stays for captions only. Fallback is
`monospace`. Font sizes come from one integer scale: 10, 12, 16, 20, 24, 32, 40 px.
Never fractional.

**Tokens:** background INK, panel CHARCOAL, raised panel SLATE, border STEEL, text PAPER,
secondary text FOG, muted text MIST, focus/primary KERB_YELLOW, alert KERB_RED, info
SKY_MID, positive GRASS_LIGHT. One 4 px spacing grid. Border radius 0 every place (hard
arcade corners) or 2 px only for input fields. No gradients, no `backdrop-filter`, no blur,
no glow shadows. Panels have a hard 2 px border and an optional hard offset shadow in INK
at 60% alpha. Focus ring is a 2 px KERB_YELLOW outline with 2 px offset plus a shape
change, never colour alone.

**Hierarchy:** display title 32-40 px, screen heading 24-32 px, section label 12 px,
body 16 px, table 12-16 px, micro 10 px. One primary action per screen filled with
KERB_YELLOW and INK text; secondary actions are flat CHARCOAL with STEEL border. Buttons
are at least 44 px tall on touch.

**Screens to restyle (all existing information and controls kept):** home menu, circuits,
race setup, briefing, garage/livery, controls, settings, championship season builder,
championship standings, pause, finish choice, spectate bar, results, race stats, Track
Studio shell and editor, toasts, touch controls.

**HUD rules:**

- Same information as today: position, lap, times/sectors, track + mode + weather, timing
  tower, speed, gear, ERS, tyre compound/wear/next, pit/garage box, minimap, flags,
  warnings, race message, penalties, slipstream/dirty air, camera label, control hints.
- Flat opaque panels (CHARCOAL at 92% alpha), 2 px border, 2 px corner radius, no blur.
  Use a top strip and a bottom strip with clear groups rather than eight floating cards.
- Numbers, times and names in readable monospace with tabular figures. Labels in
  Silkscreen 10 px.
- Bars (ERS, tyre wear) are chunky segmented blocks, not pill gradients. Health of a value
  is shown by fill + text, not colour alone.
- Timing tower: alternating CHARCOAL/INK rows, player row highlighted with a KERB_YELLOW
  left bar and text marker. Tyre letter in compound colour + letter.
- Start lights: five flat discs, off = CHARCOAL, on = KERB_RED; do not cover the timing
  strip or the timer.
- Touch layout at 844 x 390: HUD must not overlap the touch buttons, minimap, timer,
  timing tower or safe-area edges. The current 844 x 390 shot is a required regression
  target (see baseline weak points).
- Flags/warnings pair icon/text with colour: GREEN FLAG, YELLOW FLAG, RED FLAG, VSC, BLUE
  FLAG, CHEQUERED, SAFETY CAR, plus track-limit and wrong-way warnings.
- Track Studio: same tools, selectors, hotkeys and data attributes; restyle toolbar, side
  panels, draft banner, validation messages and property fields. Preserve `.editor-root`
  and every `data-action`/`data-tool`/`data-prop` hook used by tests.

**Test hooks to keep stable:** all existing class names that tests query (`.home-panel`,
`.track-grid`, `.track-card`, `.setup-panel`, `.briefing-panel`, `.garage-panel`,
`.settings-panel`, `.controls-panel`, `.championship-panel`/`.champ-panel`,
`.season-builder`, `.pause-panel`, `.finish-card`, `.results-panel`, `.spectate-bar`,
`.editor-root`, `#ed-draft`, `.ed-status`, `.hud-root`, `.hidden`, `#hud`, `#ui`), all
`data-act`, `data-action`, `data-tool`, `data-prop`, `data-theme`, `data-weather`,
`data-pick`, `data-bind`, `data-range`, `data-touch*` attributes, and `#h-*` HUD ids.

## 11. Baseline and performance

Baseline captured on 2026-12-27 from `main` (`ca65b71`) with `npm run build && npm run
art:audit -- --out=docs/art-audit/baseline`. 32 screenshots, `metrics.json`, and this
report. Re-run the same command after each phase for a fair before/after comparison.

**Bundle size:** 1,000.3 KiB raw / 274.4 KiB gzip.
- `dist/assets/index-*.js`: 930,738 B (261,251 B gzip)
- `dist/assets/index-*.css`: 92,957 B (19,418 B gzip)
- `dist/index.html`: 588 B (352 B gzip)

**Render metrics (640 x 360, Firefox headless, software WebGL, one run):**

| Scene | Draw calls | Triangles | Geometries | Textures | FPS* |
| --- | --- | --- | --- | --- | --- |
| Menu / garage backdrop | 101 | 2,310 | 50 | 6 | 6.5-7.3 |
| Harbor Point, day (race) | 1,241 | 124,722 | 621 | 51 | 10.5 |
| Harbor Point, sunset | 1,255 | 124,898 | 622 | 51 | 11.9 |
| Harbor Point, night | 1,229 | 124,602 | 621 | 51 | 11.6 |
| Harbor Point, wet | 1,227 | 124,578 | 621 | 52 | 12.4 |
| Harbor Point, night + wet | 1,232 | 124,598 | 621 | 52 | 10.9 |
| Monza | 1,245 | 261,310 | 632 | 55 | 11.7 |
| Silverstone | 1,107 | 255,178 | 572 | 52 | 12.5 |
| Spa-Francorchamps | 1,167 | 346,926 | 612 | 53 | 11.9 |
| Suzuka | 1,962 | 279,310 | 873 | 68 | 11.6 |
| Monaco | 1,258 | 205,870 | 715 | 53 | 11.4 |
| Bahrain | 1,126 | 229,442 | 621 | 51 | 12.6 |
| Interlagos | 1,426 | 216,416 | 693 | 53 | 11.8 |
| Singapore | 1,123 | 246,824 | 572 | 51 | 12.3 |
| Pit lane (Harbor, qualifying) | 325 | 105,270 | 649 | 52 | 9.9 |
| Results screen | 1,275 | 125,218 | - | - | 5.4 |
| Phone 844 x 390, race | 1,222 | 124,566 | 620 | 51 | 23.0 |

\* FPS is measured in headless Firefox on this machine with software WebGL. It is not a
phone or GPU measurement. Use it only to compare before/after under identical conditions.
A real mid-range phone and a real GPU must be measured by hand and reported separately.

**Targets (Phase 3 acceptance):**

- 60 FPS on a mid-range phone at 640 x 360, and stable 60 on a desktop GPU.
- Race scene: <= 350 draw calls (from 1,107-1,962), <= 250k triangles (Spa must drop), <= 24
  textures (from 51-68), <= 350 geometries (from 572-873).
- Menu/garage: <= 160 draw calls; garage car is its own scene with the same materials.
- Instanced meshes for repeated props (tyres, barriers, fences, trees, crowd), shared
  materials, texture atlases, disposal of race resources on exit. No GPU resource count
  growth after 5 repeated race starts/exits.
- Bundle size: no larger than 1,050 KiB raw / 290 KiB gzip. Replacing the CSS layers and
  adding two WOFF2 fonts should be roughly net-neutral.
- Ground textures use mipmaps (section 3); world tile generation is cached and disposed.

### Baseline weak points (seen in the baseline screenshots)

These are the reasons for the overhaul. They are the checklist for Phase 2 and 3.

1. **Car:** at chase distance it reads as a dark box with cylinders. Wheels, tyres, halo,
   wings and sidepods merge into one shape. No visible tyre compound or brake light. Livery
   is noisy stripes. The garage lighting is so dark that the car and floor nearly vanish.
2. **Ground:** asphalt, grass, concrete and gravel are 1-px random speckle, showing obvious
   tiling and blur. No racing line, no rubber in braking zones. Kerbs are flat painted
   stripes. Runoff changes abruptly from green speckle to grey speckle. Grid boxes are
   huge white slabs.
3. **Trackside:** cone trees on sticks, pyramid mountains in every environment (including
   city and desert), identical grandstands, rainbow-noise crowds, single-box buildings,
   large flat yellow signs. Harbor Point, Dune Ridge and Neon Street share the same default
   scenery profile.
4. **Sky, light, weather:** sky is a smooth two-colour gradient; night is almost unreadable
   (asphalt and cars go black, no light pools); wet weather keeps a bright blue sky, rain is
   barely visible, and a large white sheet of light under the car washes out the lower
   screen. No headlights or visible spray.
5. **Effects:** smoke, skid marks, dust, sparks and spray are essentially absent.
6. **UI/HUD:** five CSS layers stack over each other and use a modern Inter sans, which
   fights the pixel art. The menu hides the car in near-black. The HUD is eight floating
   blurred cards. At 844 x 390 the timing tower overlaps the position/lap/timer, the
   minimap sits under the touch buttons and the HUD is clipped. Results is a modern glossy
   card; settings/circuits use a different visual language.
7. **Performance:** 1,100-1,960 draw calls and up to 347k triangles per race, 51-68 GPU
   textures, and 573-873 geometries, with no instancing or atlas strategy visible.

### Not measured yet

- Real phone FPS and GPU frame time.
- Memory growth over repeated races (Phase 3 adds a 5-race repeat test).
- Audio.

## 12. Must not break

- Physics, collision, barrier positions and heights, track widths, layouts, elevation
  profiles, AI, rules, scoring, pit logic. Art only changes what is drawn.
- Save formats: tracks, championships, records, settings, drafts. No storage key or shape
  changes.
- Track Studio object ids, types, footprints, spans and placement. Custom tracks use the
  same builders as built-in tracks and must render correctly in the new art.
- The meaning of flags, tyre compounds and warnings, and colour-plus-text cues.
- Existing tests, e2e hooks and test-mode hooks. Never weaken an assertion to make new art
  pass. Keep `?test=1` (`__apexTest`, `__app`, `__trackEditor`) working.
- Do not split `race.ts`; keep changes scoped and minimal.

## 13. Assets and credits

- Prefer original, code-generated art (seeded canvases, procedural meshes) or small
  committed PNG/glTF files made for this project.
- No AI-generated images. No real team logos, sponsor brands, liveries or circuit marks.
- Third-party assets must be CC0 or an equally permissive licence and listed in
  `CREDITS.md` with source URL and licence. Planned: Silkscreen and Pixelify Sans (SIL OFL
  1.1), self-hosted WOFF2 in Phase 3.

## 14. Process and approval gates

- **Phase 1 (done):** baseline screenshots, metrics, this art bible. No art files changed.
- **Phase 2 (next, stop for approval):** one finished slice only: the car, Harbor Point by
  day, its surroundings and the race HUD. Post before/after screenshots and a short video
  if possible. Do not roll out other themes, tracks, UI screens or effects.
- **Phase 3 (after approval):** separate commits for road, trackside, landscapes, themes
  and weather, effects, menus, Track Studio. Re-run `npm run art:audit`, tests, build and
  browser checks. Every commit must keep the game shippable.
- **Done:** `npm test`, `npm run build`, `npm run test:e2e`, `npm run
  test:browser:full` pass (or state exactly what could not run), before/after screenshots
  for every track, theme and screen are in the PR, and the weak points that remain are
  listed honestly.
