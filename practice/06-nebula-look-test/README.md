# Nebula Drifter

Fly a plasma entity through five procedural regions. Part A of the [backlog](backlog/nebula-drifter-backlog.md) is accepted. Gameplay remains on hold.

- [Gameplay proposal for review](nebula-drifter-game-spec.md)
- [Art direction and region references](nebula-drifter-art-spec.md)
- [Technical specification](nebula-drifter-tech-spec.md)
- [Handover and outstanding feedback](handover.md)

## Launch

Use Node 24. From the repository root, install once with `npm ci --prefix practice` while Vite is stopped. Start `npm run dev --prefix practice` and open [Nebula Drifter](http://127.0.0.1:5173/06-nebula-look-test/) on the port Vite reports. Add `?seed=7321` to repeat the default world.

The [Pages route](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/06-nebula-look-test/) is enabled in [publish.json](../../publish.json). Deployment requires a reviewed merge to main and the repository variable `PUBLISH_DOCFX=true`.

## Flight

| Control | Effect |
| --- | --- |
| Move the pointer or tap | Aim at a fixed point or acquire a landmark |
| A / D and W / S | Turn and climb or dive |
| Q / E | Roll left or right |
| R, M or touch Mode | Switch between Cruise (SL 0–10) and Sprint (SL 10–99) |
| 1–5 | Recall a visual preset during manual flight |
| H or ? | Open the shortcut guide |
| X | Cancel autopilot |
| Wheel or touch − / + | Adjust the commanded speed in the selected range |
| Hold the primary pointer | Boost to the current range limit |
| G / F | Hide the HUD or freeze the view |
| T, P or Escape | Toggle Look lab. Animation continues and you return at hover |

Sublight Speed is shown in SL. Each SL represents 0.01% of light speed. Cruise at zero hovers. Near solids, avoidance can reduce actual speed below the command. Reduced motion disables streaks, banking, lens distortion and speed-dependent FOV.

The target label shows rounded surface clearance in scene units. For example, an orb 25 units away with radius 4 reads `Orb · D: 21`. Autopilot shows remaining route distance separately.

## Look lab

- **Optics → bloom** defaults to zero. Bloom affects the whole image, including beacons. Layers → outline controls foreground edges separately. Reset previews factory settings without deleting saved looks.
- **Ultra** uses full-resolution clouds and 48 steps. It targets 3840×2160 at 16:9 and preserves other aspect ratios with the same pixel budget. GPU limits can reduce the size. Check Stats for actual dimensions and inspect Save PNG exports at 100%. Changing render scale or enabling automatic scaling exits Ultra.
- **Starter looks** fill empty slots 3 (Frozen Silence), 4 (Bioluminescent Reef) and 5 (Ember Storm). Each pins an area and keeps your current quality and reduced motion. User saves take priority. Select Travel under Layers → area to resume blending. Inside a nebula has denser mist.

- **Layers** pins an area, isolates a gallery object and switches foreground outlines. Select Flight and Travel to return to normal exploration.
- **Destination** offers Travel for autopilot and Teleport for an instant jump. Both return to flight at the selected area and stop at hover on arrival.
- **Save startup** stores a local default. Reset previews factory settings. Hard reset also clears the saved startup after confirmation. Slots and named looks survive.
- **Set 1–5** stores looks in this browser. Compare the first two with Diff 1/2. The extra checkboxes beside sliders and colors lock values during Shuffle.
- **Save PNG** stores the pose and settings in a canvas image. **Restore PNG** reads the original file. Image editors can strip metadata. Transfer settings also accepts the [original JSON](nebula-drifter-look-test-2-settings.json). The [render overrides](nebula-drifter-render-settings.json) are applied on startup.
- **High** restores fixed high quality. Optics offers optional automatic scaling. FPS is green at 55+, amber at 30–54 and red below 30.
- **Stats** shows frame rate, position, draw calls and CPU submission times. GPU frame cost requires a hardware profiler.

## Check

From `practice/`, run `npm run test:nebula`, `npm run build:project -- nebula` and `npm run test:publishing`. See [combined Pages verification](../../docs/guides/docfx.md#preview-the-combined-site).
