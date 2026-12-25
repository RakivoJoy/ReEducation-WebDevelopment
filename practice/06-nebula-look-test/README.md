# Nebula Drifter

Fly a plasma entity through five procedural regions. This WebGL2 look test covers Part A of the [backlog](nebula-drifter-backlog.md). The [technical spec](nebula-drifter-tech-spec.md) describes the rendering goals.

## Launch

Use Node 24. From the repository root, install once with `npm ci --prefix practice` while Vite is stopped. Start `npm run dev --prefix practice` and open [Nebula Drifter](http://127.0.0.1:5173/06-nebula-look-test/) on the port Vite reports. Add `?seed=7321` to repeat the default world.

The [Pages route](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/06-nebula-look-test/) is enabled in [publish.json](../../publish.json). Deployment requires a reviewed merge to main and the repository variable `PUBLISH_DOCFX=true`.

## Flight

| Control | Effect |
| --- | --- |
| Move the pointer or tap | Aim at a fixed point or acquire a landmark |
| A / D and W / S | Turn and climb or dive |
| Q / E | Roll left or right |
| M or touch Mode | Switch between Cruise (SL 0–10) and Sprint (SL 10–99) |
| 1–5 | Recall a visual preset during manual flight |
| ? | Open the shortcut guide |
| X | Cancel autopilot |
| Wheel or touch − / + | Adjust the commanded speed in the selected range |
| Hold the primary pointer | Boost to the current range limit |
| H / F | Hide the HUD or freeze the view |
| P or Escape | Toggle Look lab. Animation continues and you return at hover |

Each SL represents 0.01% of light speed. Cruise at zero hovers. Near solids, avoidance can reduce actual speed below the command. Reduced motion disables streaks, banking, lens distortion and speed-dependent FOV.

## Look lab

- **Layers** pins an area, isolates a gallery object and switches foreground outlines. Select Flight and Travel to return to normal exploration.
- **Destination** offers Travel for autopilot and Teleport for an instant jump. Both return to flight at the selected area and stop at hover on arrival.
- **Save startup** stores a local default. Reset previews factory settings. Hard reset also clears the saved startup after confirmation. Slots and named looks survive.
- **Set 1–5** stores looks in this browser. Compare the first two with Diff 1/2. The extra checkboxes beside sliders and colors lock values during Shuffle.
- **Save PNG** stores the pose and settings in a canvas image. **Restore PNG** reads the original file. Image editors can strip metadata. Transfer settings also accepts the [original JSON](nebula-drifter-look-test-2-settings.json). The [render overrides](nebula-drifter-render-settings.json) are applied on startup.
- **High** restores fixed high quality. Optics offers optional automatic scaling. FPS is green at 55+, amber at 30–54 and red below 30.
- **Stats** shows frame rate, position, draw calls and CPU submission times. GPU frame cost requires a hardware profiler.

## Check

From `practice/`, run `npm run test:nebula`, `npm run build:project -- nebula` and `npm run test:publishing`. See [combined Pages verification](../../docs/guides/docfx.md#preview-the-combined-site).
