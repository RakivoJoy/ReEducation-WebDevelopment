# Nebula Drifter

Fly a plasma entity through four procedural regions. This WebGL2 look test covers Part A of the [backlog](nebula-drifter-backlog.md). The [technical spec](nebula-drifter-tech-spec.md) describes the rendering goals.

## Launch

Use Node 24. From the repository root, install once with `npm ci --prefix practice` while Vite is stopped. Start `npm run dev --prefix practice` and open [Nebula Drifter](http://127.0.0.1:5173/06-nebula-look-test/) on the port Vite reports. Add `?seed=7321` to repeat the default world.

The [Pages route](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/06-nebula-look-test/) is enabled in [publish.json](../../publish.json). Deployment requires a reviewed merge to main and the repository variable `PUBLISH_DOCFX=true`.

## Flight

| Control | Effect |
| --- | --- |
| Move the pointer or tap | Aim at a fixed point or acquire a landmark |
| A / D and W / S | Turn and climb or dive |
| 1 / 2 or M | Choose Cruise (Mach 0–1) or Sprint (Mach 1–10), or switch between them |
| Wheel or touch − / + | Adjust the commanded speed in the selected range |
| Hold the primary pointer | Boost to the current range limit |
| H / F | Hide the HUD or freeze the view |
| P or Escape | Open or close the Look lab and pause or resume |

Mach is a visual scale. Cruise at zero hovers. Near solids, avoidance can reduce actual speed below the command. Reduced motion disables streaks, banking, lens distortion and speed-dependent FOV.

## Look lab

- **Layers** pins an area, isolates a gallery object and switches foreground outlines. Select Flight and Travel to return to normal exploration.
- **Set A** and **Set B** store snapshots in this browser. Recall with A or B and compare with Diff A/B. The extra checkboxes beside sliders and colors lock values during Shuffle.
- **Save PNG** stores the pose and settings in a canvas image. **Restore PNG** reads the original file. Image editors can strip metadata. Transfer settings also accepts the [original JSON](nebula-drifter-look-test-2-settings.json). The [render overrides](nebula-drifter-render-settings.json) are applied on startup.
- **Stats** shows frame rate, position, draw calls and CPU submission times. GPU frame cost requires a hardware profiler.

## Check

From `practice/`, run `npm run test:nebula`, `npm run build:project -- nebula` and `npm run test:publishing`. See [combined Pages verification](../../docs/guides/docfx.md#preview-the-combined-site).
