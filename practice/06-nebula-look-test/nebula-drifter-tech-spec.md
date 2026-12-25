# Nebula Drifter: technical spec

Browser game. See `nebula-drifter-game-spec.md` for design and `nebula-drifter-backlog.md` for tickets.

## Stack

- JavaScript ES modules, WebGL2, Three.js (`WebGLRenderer`), Vite. Pin current stable versions and check APIs against their documentation.
- Custom GLSL for stars, planets, atmospheres, nebulae and the entity.
- No downloaded art or audio. Generate geometry and textures in code, and sound with the Web Audio API (start after the first click).
- Static build. Current desktop Chrome, Firefox, Edge and Safari. The look test includes touch controls.

## Rendering settings

Every rendering test ships with many live settings: void amount, nebula density, colors and detail, glow style and strength, star density and spikes, entity glow and trail, exposure, bloom, render scale, raymarch steps and speed. Include presets, reset, and copy/paste of settings as JSON.

**Reference code:** `nebula-drifter-look-test.html` is a working look test. Reuse its setting keys and load `nebula-drifter-render-settings.json`. Build the settings panel before polishing visuals.
**Areas:** the settings JSON has `global` values and one set per area. Blend area values by position, using the five weights in `space.js`. Preview pins a region. Travel and Teleport use the same repeating coordinate system.
**Pace:** flight can be fast, but distant objects must barely move. Only near objects (dust, rocks) rush past. In the look test, far clouds move at `speed × cloudDrift`.

### Look test diagnostics and storage

High selects 1.5 render scale, full-resolution clouds and 40 steps. Compare fixed seed, pose and viewport with automatic scaling off. Change bloom separately. Use the same moving path for timing. Stats reports render dimensions and average frame interval (1000 / FPS). CPU submission excludes GPU completion. Green begins at 55 FPS, amber at 30, red below 30.

Version 3 uses integer SL. Earlier settings with a speed field are converted approximately by multiplying by ten. Missing keys take factory values. Save startup writes local storage without the freeze flag. Hard reset clears that override and retains separate look slots. The seed URL overrides the saved seed. OS reduced motion is honored on startup.

## Camera and controls

Follow camera just behind and above the entity, with slight lag. Free movement in any direction. All values are adjustable in the debug panel.

| Input | Action |
| --- | --- |
| Point or tap | Turn until that spot is centered, then fly straight; lock on to an object if one is there |
| Wheel | Adjust SL within Cruise 0–10 or Sprint 10–99 |
| Hold left button | Boost to the current range maximum |
| H | Toggle HUD |
| P or Esc | Open or close settings at hover. F freezes the scene separately |

- Point-to-steer, not rate steering. Maximum turn about 60°/s.
- Damping: `value += (target - value) * (1 - exp(-k * dt))`, k about 4.
- Bank up to 25°, visual only. Quaternions, no pole lock. Keep the last target if the pointer leaves.
- Scale speed by distance to the nearest surface, clamped so movement never stops.
- Softly steer away from solid surfaces. Asteroids can be hit once the game layer exists. Nebulae are fly-through.

## World

Endless and procedural. Cubic sectors are generated from a hash of seed and coordinates; `?seed=` picks the universe. Stream over several frames, fade objects in, never pop.

| Object | Look | Frequency |
| --- | --- | --- |
| Starfield | Colored points, galactic band | Always |
| Space dust | Streaks with speed | Always |
| Nebula | Smooth glowing clouds, dark lanes, void between | Common landmark |
| Star | Animated surface, corona | Common |
| Planet | Rocky, ocean, lava, gas; atmosphere, rings, moons | Common |
| Asteroid field | Instanced tumbling rocks | Occasional |
| Black hole | Lensing, glowing disk | Rare, stretch |

Landmarks glow from far beyond their sector. Palettes vary by region.

## Rendering and HUD

- HDR, ACES tone mapping, restrained bloom, slight vignette. FOV 70°, 85° on boost.
- Floating origin: shift the world back when far from zero; keep sector index plus local offset.
- Logarithmic depth buffer or split near/far layers; custom shaders must match.
- Nebulae: procedural 3D noise at full or half resolution, with raymarching through local clouds.
- Planets: layered noise baked to textures, lower detail with distance.
- Instanced rocks, one points buffer per star layer, dispose resources on unload.
- HUD: center dot, steering line, speed, object name; control hint fades out.
- Reduced motion disables banking, FOV change and streaks. No strobing or full-screen flashes.

## Structure

`main.js`, `input.js`, `flight.js`, `world/`, `objects/`, `shaders/`, `render/`, `audio/`, `game/`, `ui/`

## Performance budget

- Future performance goal of 60 fps at 1080p on integrated graphics, under 300 draw calls and 1.5M triangles.
- Pixel ratio capped at 2 with a nine-megapixel supersampling budget. Optional automatic quality lowers resolution before raymarch steps. The HDR scene requests four MSAA samples. Planet shaders filter subpixel noise and rings.
- Memory levels off during a 15-minute flight.

## Milestones

Stop after each so a person can try it. Debug panel shows fps, frame time, draw calls, position, seed and flight sliders.

| Step | Done when |
| --- | --- |
| 1. Flight | Steering is smooth and speed readable |
| 2. World | 15 minutes with no jitter or hitches |
| 3. Spectacle | Screenshots look good from most angles |
| 4. Polish | Performance budget is met |
| 5. Game | A full 10-minute run is playable |

## Look Test 2 (current reference)

`nebula-drifter-look-test-2.html`, defaults in `nebula-drifter-look-test-2-settings.json`. Look Test 1 is kept for comparison only. Where this section differs from earlier ones, follow this section.

| Layer | Behavior | In the test |
| --- | --- | --- |
| Background | Static nebulae, infinitely far; turn with the view but never approach | Ray march by view direction only |
| Middle | Approach slowly | Nebula puffs moving at `speed × midMotion` |
| Near | Fly past at full speed | Rocks and dust |

- **Cloud areas:** rare, limited places with thick volumetric cloud around the player. Visible on approach, then surrounding. Tunable spacing, radius and thickness.
- **Controls:** point-to-steer, plus WASD (A/D turn, W/S climb and dive). On-screen buttons for touch.
- **Prototype:** replace placeholder shapes with real objects, keeping the three layers. Look up settings keys in the test's `SCHEMA`.

**Object types:** Middle: puff, ringed planet, beacon, spiral. Near: rock, ice crystal, energy orb, light ring, jelly creature. The test draws them as flat placeholder shapes. Every type has an on/off setting; layers have count, size and spacing settings.
