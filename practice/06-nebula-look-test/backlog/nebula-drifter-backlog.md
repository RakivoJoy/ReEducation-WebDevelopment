# Nebula Drifter backlog

Part A is accepted. Part B remains on hold by developer decision. Starting gameplay requires a separate instruction.

## Instructions for agents

- The HTML prototype is absent. Use the supplied JSON and specs as references.
- Use the [current look test](../README.md) to reproduce the accepted build.
- Delegated through A6. Keep look approval and PR approval with the human.
- Every visual feature ships with live settings.
- ICE = Impact × Confidence × (10 − Effort), each scored 1–9 (sign-off impact is 10).

## Implementation log

Entries record implementation, not human acceptance. The initial registration test failed on an undefined project and passed after registration. The startup regression reproduced the missing HUD parent before the import order was corrected. Full practice verification passed 166 tests plus lint, formatting, type checking and build. DocFX reported zero warnings and errors. The combined preview returned 200 for Nebula and 404 for disabled React. Vite warned about the roughly 606 kB minified JS chunk.

- DR-01 — Register the Three.js flight view and enable Pages.

- DR-44 — Build live controls with presets and portable JSON.

- DR-07 — Expose flight telemetry and seed controls.

- DR-47 — Gate individual scenes and freeze the simulation clock.

- DR-48 — Store named local looks and switch between snapshots.

- DR-49 — Embed settings and camera pose in restorable PNG captures.

- DR-50 — Add isolated gallery selection and per-type sizes.

- DR-51 — Measure per-layer CPU submission time and draw counts.

- DR-52 — Randomize unlocked visual settings.

- DR-53 — Migrate original settings and list differences between A and B.

- DR-05 — Anchor colored stars and a galactic band to view direction.

- DR-06 — Use faint short dust lines for speed cues.

- DR-08 — Generate stable sector samples and connect lab tools to the scene.

- DR-09 — Subtract the observer before sending coordinates to WebGL.

- DR-10 — Bound streamed sector storage and fade at the outer shell.

- DR-46 — Separate near and slow landmark motion with local cloud volumes.

- DR-45 — Blend area colors in linear light and interpolate regional controls.

- DR-14 — Render nebular filaments and half-resolution volume clouds.

- DR-13 — Shade a distant sun with moving plasma and radial glare.

- DR-16 — Add HDR bloom with an ACES filmic fit and vignette.

- DR-21 — Offer quality presets and adaptive resolution before reducing ray steps.

- DR-54 — Model five foreground species with selectable silhouette treatments.

- DR-15 — Instance tumbling satellite rocks around streamed asteroids.

- DR-17 — Animate a plasma heart with curling filament trails.

- DR-04 — Lag the follow view behind the turning plasma core.

- DR-56 — Tune contrast and inspect four areas at 390 by 740 in Chrome.

- DR-55 — Create gaseous puffs spiral galaxies and luminous navigation beacons.

- DR-11 — Keep two distinct starting landmarks in the streamed world.

- DR-12 — Shade gas ocean lava and rocky worlds with rings and moons.

- DR-34 — Refract the nebula around a luminous accretion disk.

- DR-02 — Lock onto streamed landmarks and steer toward a fixed direction.

- DR-03 — Damp wheel throttle and held pointer boost.

- DR-18 — Reduce closing speed and divert inward motion at solid surfaces.

- DR-19 — Show flight instruments steering cue and fading input guide.

- DR-20 — Pause flight while tuning and honor reduced motion preferences.

- DR-58 — Limit cruise and sprint speeds and blend boost optics.

- DR-61 — Initialize the HUD before touch controls and verify PNG recovery in Chrome.

- DR-59 — Document flight controls lab recovery and Pages verification.

- DR-57 — Prepare four local reference pairs for human look review.

- DR-62 — Keep generated PNG and JSON references local until selected.

## Part A: Look (accepted)

### A1. Look tools

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-01 | Project setup and frame loop | 504 | 7 | 9 | 2 | Vite and Three.js app renders and builds to static files |
| DR-44 | Rendering settings panel, in the first look test | 567 | 9 | 9 | 3 | Built right after setup; live controls, presets, reset and JSON copy/paste; loads nebula-drifter-render-settings.json |
| DR-07 | Debug panel | 432 | 6 | 9 | 2 | Shows fps, draw calls, position, seed and tuning sliders |
| DR-47 | Layer and object toggles, freeze motion | 648 | 9 | 9 | 2 | Any layer or type can be isolated and held still |
| DR-48 | Preset slots and A/B compare | 504 | 9 | 8 | 3 | Save named looks and flip between two in one tap |
| DR-49 | Screenshot with settings embedded | 448 | 8 | 8 | 3 | A saved image can restore the look that made it |
| DR-50 | Object gallery | 384 | 8 | 8 | 4 | Each object type viewable alone, with its own controls |
| DR-51 | Performance overlay per layer | 448 | 8 | 8 | 3 | Shows the frame cost of each layer on phone and desktop |
| DR-52 | Randomize with locks | 392 | 7 | 8 | 3 | Explores new looks without changing locked values |
| DR-53 | Settings versioning and diff | 336 | 6 | 8 | 3 | Old JSON still loads; changes between looks are listed |

### A2. Layers and space

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-05 | Distant starfield | 504 | 7 | 9 | 2 | Colored stars and a galactic band surround the player |
| DR-06 | Space dust and speed streaks | 392 | 7 | 8 | 3 | Speed is readable from particle motion |
| DR-08 | Seeded sector generation | 360 | 9 | 8 | 5 | Same seed and place always give the same objects |
| DR-09 | Floating origin and depth precision | 224 | 8 | 7 | 6 | No jitter or depth flicker after 15 minutes |
| DR-10 | Sector streaming, fade-in and cleanup | 280 | 8 | 7 | 5 | No hitches or pop-in; memory levels off |
| DR-46 | Three depth layers and rare cloud areas (Look Test 2) | 504 | 9 | 8 | 3 | Background is static, middle approaches slowly, near objects fly past; cloud areas surround the player; WASD works |
| DR-45 | Areas with their own look, blended in flight | 448 | 8 | 8 | 3 | Four areas with separate colors and settings fade smoothly into each other |
| DR-14 | Glowing nebulae | 90 | 9 | 5 | 8 | Smooth fly-through clouds with void between, within frame budget |
| DR-13 | Star shaders | 336 | 7 | 8 | 4 | Animated surface, corona and glare |
| DR-16 | Post-processing | 448 | 8 | 8 | 3 | HDR, ACES tone mapping, bloom and vignette |
| DR-21 | Quality presets and auto scaling | 280 | 8 | 7 | 5 | 60 fps at 1080p on integrated graphics |

### A3. Near layer

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-54 | Near object types | 315 | 9 | 7 | 5 | Rocks, crystals, orbs, rings, jelly creatures and more, each distinct at speed |
| DR-15 | Asteroid fields | 336 | 6 | 8 | 3 | Instanced tumbling rocks |
| DR-17 | Final entity visuals | 216 | 9 | 6 | 6 | Organic energy body that pulses, stretches and curls |
| DR-04 | Placeholder entity and follow camera | 384 | 8 | 8 | 4 | Camera trails a glowing entity with slight lag |
| DR-56 | Readability check across areas | 576 | 9 | 8 | 2 | Near objects stand out against every area on a phone screen |

### A4. Middle layer: waypoints

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-55 | Middle waypoint types | 315 | 9 | 7 | 5 | Puffs, planets, beacons and spirals clearly lead toward interesting areas |
| DR-11 | Placeholder objects and visible landmarks | 392 | 7 | 8 | 3 | Two or more targets are visible or hinted at |
| DR-12 | Planet shaders | 224 | 8 | 7 | 6 | Planet types with atmospheres, rings and moons |
| DR-34 | Black holes | 90 | 6 | 5 | 7 | Lensing and a glowing disk |

### A5. Flight feel

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-02 | Mouse steering | 432 | 9 | 8 | 4 | Flies to the pointed spot and ends with it centered; no drift |
| DR-03 | Throttle and boost | 504 | 7 | 9 | 2 | Wheel and left button change speed; never stops |
| DR-18 | Approach speed and soft avoidance | 294 | 7 | 7 | 4 | Arrivals slow down; solid surfaces are skimmed |
| DR-19 | Minimal HUD | 432 | 6 | 9 | 2 | Speed, steering line, object name and control hint |
| DR-20 | Pause, settings and reduced motion | 315 | 5 | 9 | 3 | Settings work; no strobing or harsh flashes |
| DR-58 | Mach ranges and speed optics | 432 | 9 | 8 | 4 | 0–1 and 1–10 with adjustable FOV and distortion, including hover |
| DR-61 | Browser integration | 648 | 9 | 9 | 2 | Load touch controls, verify flight and restore captures in Chrome |
| DR-59 | Flight guide and publishing | 336 | 7 | 8 | 4 | After flight, document controls and routes in README for testers and check combined Pages output |

### A6. Sign-off

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-62 | Local capture retention | 432 | 6 | 9 | 2 | Keep all captures locally and leave image selection to the developer |
| DR-57 | **Done** — Look sign-off | 640 | 10 | 8 | 2 | Approved settings JSON and reference screenshots for each area |

**Developer decision** — DR-57 accepted with the five local `NV-Final-*.png` references and corresponding JSON files in `artifacts/Nebula-captures/`. Each contains a frozen Ultra view with bloom off. Gameplay and PR approval remain separate.

### Original human checkpoint (historical)

1. Predict how nearby motion and field of view affect the sense of speed. Follow the [launch instructions](../README.md#launch) and use only the demo canvas for captures.
2. With seed 7321, compare Cruise and Sprint using 1 and 2, the wheel and held boost. Toggle reduced motion. Stars should remain distant and outlines should stay readable. Record any drift, clipping or uncomfortable changes.
3. In Look lab, restore each local `artifacts/Nebula-captures/A6-*-reference.png`. Each has matching JSON and a frozen view. Press Escape and F to resume. Compare Adaptive, Halo, Ink, Rim and Off against all four regions. If a silhouette disappears, record the area, mode and seed and save a PNG.
4. Save preferred settings, reset the lab and reload to return to the start. The developer chooses references and explicitly accepts or requests changes. Keep Part B on hold. PR approval is separate.

Headless Chrome sampled 120 fps at 1920 × 1080 with 77 calls and 39,608 triangles. A 15-minute 1280 × 720 flight sampled 56–119 calls per minute snapshot and up to 66,266 triangles. Allocated JS heap reached 61 MB at minute six and held through minute fifteen. These samples do not certify GPU memory, frame pacing on integrated graphics, physical phone performance or cross-browser appearance.

## Part B: Game (on hold by developer decision)

### B1. Core loop

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-22 | 10-minute run loop | 567 | 9 | 9 | 3 | A run starts, counts down and ends |
| DR-23 | Scanning objects | 432 | 9 | 8 | 4 | Flying close scans an object and records it |
| DR-24 | Gathering particles | 448 | 8 | 8 | 3 | Flying through particles collects them |
| DR-25 | Asteroid collisions | 336 | 7 | 8 | 4 | A hit bumps the entity and triggers one setback |
| DR-26 | Setback: signal scramble | 245 | 5 | 7 | 3 | Latest scan is corrupted until a rescan |
| DR-27 | Setback: sensor blackout | 320 | 5 | 8 | 2 | HUD and markers hide for a few seconds |
| DR-33 | End-of-run screen | 343 | 7 | 7 | 3 | Summarizes finds and offers a new run |

### B2. Progression

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-28 | Catalog of finds, saved in browser | 384 | 8 | 8 | 4 | Finds persist between visits |
| DR-29 | Design progression rules | 336 | 8 | 6 | 3 | Written rules for earning upgrades and unlocks |
| DR-30 | Entity upgrades | 128 | 8 | 4 | 6 | Upgrades change abilities and appearance |
| DR-31 | Unlockable regions | 140 | 7 | 5 | 6 | New regions have distinct palettes and objects |
| DR-32 | Cosmetic trails and colors | 280 | 5 | 8 | 3 | Player can pick unlocked looks |

### B3. Experience

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-35 | Gentle melodic music | 280 | 8 | 7 | 5 | Generated music starts after first click |
| DR-37 | Flow chains | 448 | 8 | 8 | 3 | Quick pickups brighten the glow and build the music |
| DR-38 | Reactive pickup notes | 336 | 8 | 7 | 4 | Pickups play notes in the music's key (after DR-35) |
| DR-39 | Collectible creatures | 192 | 8 | 6 | 6 | Creatures appear, can be scanned and are cataloged |
| DR-40 | Rare events | 210 | 7 | 6 | 5 | A comet shower, supernova or giant creature about once a run |
| DR-41 | Gravity slingshots | 294 | 7 | 7 | 4 | A close planet swoop gives a speed burst |
| DR-42 | Run postcards | 280 | 5 | 8 | 3 | Run end shows a best-view snapshot and seed link |

### Later flight research

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-60 | FTL and warp | 90 | 5 | 6 | 7 | Explore transitions above Mach 10 after slower flight is approved. Preserve distant stars and reduced motion. |

### B4. Later

| ID | Ticket | ICE | I | C | E | Done when |
| --- | --- | --- | --- | --- | --- | --- |
| DR-36 | Photo mode | 224 | 4 | 8 | 3 | Player can frame and save a view |
| DR-43 | Visible evolution | 64 | 8 | 4 | 8 | Collected matter visibly reshapes the entity |
