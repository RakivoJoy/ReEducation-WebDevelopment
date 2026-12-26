# Nebula Drifter technical specification

**Implemented scope** — Part A through revision 2. Start with the [README](README.md) for launch instructions and key bindings. The [art spec](nebula-drifter-art-spec.md) describes the visual targets. The [gameplay proposal](nebula-drifter-game-spec.md) awaits review.

## Runtime and frame pipeline

The static Vite project uses JavaScript modules, Three.js 0.188.0, WebGL2 and custom GLSL. Use Node 24 and the dependencies locked under `practice/`. [index.html](index.html) supplies the canvas and Look lab. [main.js](main.js) loads modules that register frame callbacks before starting the renderer.

1. [engine.js](engine.js) computes elapsed time, caps the simulation step at 60 ms and passes zero time while frozen or paused. Rendering continues so settings changes are visible.
2. Flight, environment and population updates establish the camera, regional weights and visible objects. [nebula.js](nebula.js) renders the directional background and samples the local cloud volume into a separate target.
3. Draw sky, middle, near and entity scenes into a half-float HDR target. Clear depth before the near layer. The target requests four MSAA samples.
4. [post.js](post.js) applies lens distortion, optional full-frame bloom, saturation, exposure, vignette and tone mapping. At zero bloom it skips the blur samples. Beacons share this pass. Foreground outline selection and planetary atmospheres are independent.
5. [capture.js](capture.js) exports the canvas after rendering. PNG metadata holds the settings, position, orientation and animation state. Restore the original PNG to reproduce a view. An editor may remove the metadata.

## Resolution and diagnostics

| Preset | Resolution policy | Cloud resolution | Steps |
| --- | --- | --- | ---: |
| Low | 0.55 scale | Half per axis | 6 |
| Medium | 0.8 scale | Half per axis | 12 |
| High (factory) | 1.5 scale | Full | 40 |
| Ultra | Fixed UHD pixel budget | Full | 48 |

For Low through High, multiply device pixel ratio by render scale and the adaptive factor. Cap the ratio at 2 and constrain supersampling to about nine million pixels. That budget does not force the cap below a ratio of 1. Optional automatic quality reduces scale first, then cloud steps.

Ultra uses the square root of 8,294,400 divided by viewport area as its pixel ratio, limited by texture, renderbuffer and viewport dimensions. At 16:9 this targets 3840×2160 even from a 1280×720 viewport. Other aspect ratios keep their shape. The HUD reports “Ultra limited” when hardware bounds apply. Changing render scale or enabling automatic scaling exits Ultra. Procedural materials generate detail in shaders. A UHD frame does not imply a set of 4096-pixel image maps.

Stats reports buffer size, cloud steps, draw calls, triangles, coordinates, seed and average frame interval. CPU submission time excludes GPU completion. FPS is green at 55 or above, amber at 30–54 and red below 30. Compare identical seed, pose, viewport and motion before attributing a change to quality.

## Flight and instruments

- [flight.js](flight.js) converts a pointer or tap to a direction and can lock onto a visible object. Quaternion steering turns toward that direction at up to 60° per second at the default turn rate. A/D turn, W/S pitch and Q/E roll.
- [throttle.js](throttle.js) selects Cruise 0–10 or Sprint 10–99 with R, M or Mode. Wheel and touch buttons adjust the command. Holding the primary pointer requests the range maximum. One SL represents 0.01% of light speed. Scene units are artistic. [avoid.js](avoid.js) slows and deflects the entity near solid objects.
- [hud.js](hud.js) displays actual Sublight Speed. For the locked object or a centered visible candidate, D is the rounded center distance minus the displayed radius, clamped to zero. A center distance of 25 and radius of 4 give D: 21. Autopilot route distance is separate.
- T, P or Escape toggles Look lab. Opening stops movement while animation continues. Closing returns to Cruise at zero. F freezes the view, H or ? opens Help, and G toggles instruments. Reduced motion suppresses speed-dependent FOV, distortion, bank and streaks.
- [travel.js](travel.js) supports autopilot and instant teleport with landing checks. X cancels autopilot. Pinning a region previews it at the current position.

## World and continuity

[space.js](space.js) maps position to a repeating sequence of five areas. Smooth weights interpolate neighboring palette values. Inside a nebula also lowers the background mist threshold. Local volumetric fog depends on distance from a repeating cloud center, so the surrounding fog can still weaken between volumes.

[world.js](world.js) supplies seeded spatial samples. [population.js](population.js) pools meshes by type and uses full movement for near objects and a scaled position for middle objects. Regional weights can scale different types at the same sample position. This is a plausible explanation for the reported object changes. Reproduce the transition at a fixed seed before choosing a fix.

## Settings and persistence

[lab.js](lab.js) combines [base settings](nebula-drifter-look-test-2-settings.json), generated size fields, the Ember belt palette and [render overrides](nebula-drifter-render-settings.json). Version 3 uses integer SL. Imports fill missing fields from defaults and convert older speed values approximately by multiplying by ten.

Save startup stores a browser-local override with freeze disabled. A URL seed supersedes the saved seed. The OS reduced-motion preference is honored at startup. Reset previews factory values. Hard reset clears the startup override after confirmation and preserves named looks and slots.

[slots.js](slots.js) maps 1 and 2 to A and B. Empty slots 3–5 fall back to starter looks without writing storage. Starters preserve quality, flight settings and reduced motion. A saved look takes precedence.

## Evidence and limits

The [revision 2 record](../../docs/backlog/nebula-drifter/archive/TODO-nebula-drifter-2.md) documents five UHD exports and short Chrome samples of 8.13–8.23 ms per frame. These timings do not establish GPU headroom. The earlier targets of 60 FPS at 1080p on integrated graphics, fewer than 300 draw calls, fewer than 1.5 million triangles and stable memory over 15 minutes remain evaluation goals. Physical phones and cross-browser performance need separate verification.

The [latest requests](TODOs.md) include continuous randomized autoflight, optional 30/60 FPS limits and a timed boost to SL 300 returning to SL 100. The current Sprint ceiling is 99. Resolve that mismatch and agree on behavior before implementation.
