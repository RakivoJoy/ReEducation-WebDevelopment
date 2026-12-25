# Nebula Drifter handover

## Start here

**The next deliverable is a proposed backlog. Wait for the developer to approve it before implementation.** Read the local `TODOs.md` and `look-json/first.json` first. Both were untracked at handover. Preserve them and check for newer edits. A fresh clone may lack them.

Work on `feature/nebula-drifter`. The last verified push was `509c5c9` on the same-named upstream. Check `git status -sb` before editing. Read the [repository agreement](../../AGENTS.md), [project exception](AGENTS.md) and [development workflow](../../docs/guides/development-workflow.md). Use one buildable commit per ticket with tests and backlog evidence. Follow the workflow for a new ICE-scored backlog under `docs/backlog/`. Preserve the [original backlog](nebula-drifter-backlog.md) as the implementation record.

Part A has a working demo. **DR-57 remains in progress.** The developer has not accepted the visuals. The earlier delegation ended at A6. Keep Part B gameplay, music and DR-60 warp out of scope. Human visual acceptance and PR approval are separate decisions.

## First conversation

Answer the questions in the TODOs, agree on the learning goal and ask for a prediction before revealing experimental results. Bundle the open decisions into one round. The developer prefers a manual check at the end.

- **Image quality is the priority.** Ask which objects look grainy, at what screen size and whether the problem persists when frozen. Compare the same seed, pose and viewport with automatic scaling disabled, then change bloom separately. Ask the developer to choose the preferred sharpness before locking in defaults.
- **Speed and keys.** The proposed Sublight scale runs from SL 1 to 99, with SL 99 equal to 0.99% of light speed. Clarify how zero, boost and the old modes should work. Keys 1 and 2 currently select Cruise and Sprint. The request for five preset keys conflicts with that binding. Include a discoverable shortcut guide.
- **Lab and presets.** Opening settings should stop translation while animation continues. Clarify whether closing restores the previous speed. Preserve an explicit freeze control. Separate a user-saved startup look from a factory reset and keep legacy JSON readable.
- **Regions.** Plan both travel and teleportation. Ask what visual differences should define each region beyond color, such as object populations, cloud structure or lighting. Pinning a palette today does not move the observer.

## Where to investigate

| Question | Current behavior and source |
| --- | --- |
| Is there collision physics? | [avoid.js](avoid.js) slows and deflects motion near planets, rocks, crystals and black holes using radius and direction tests. No rigid-body solver or damage system. |
| How do I switch speeds? | Press **M** or **1 / 2**. Wheel adjusts the command and held primary input boosts. See [throttle.js](throttle.js), [motion.js](motion.js), [flight.js](flight.js) and [pause.js](pause.js). |
| Why might it look soft? | Geometry and shaders generate the visuals. Saved PNGs are outputs. [quality.js](quality.js) can reduce resolution, [engine.js](engine.js) caps the pixel ratio at 1.5, [nebula.js](nebula.js) renders clouds at half resolution, and [post.js](post.js) adds bloom. These are hypotheses to isolate. The local first.json uses scale 1.5, auto scaling, 30 steps and bloom 1.52. |
| Which timing metric? | Look lab → Stats already shows FPS and average frame interval. Prefer frame time for tuning against 16.7 ms at 60 FPS. Keep FPS for orientation. Layer timings measure CPU submission only. |
| Where do looks and regions live? | [lab.js](lab.js) merges the supplied baseline and render overrides. [slots.js](slots.js) stores named looks locally. [capture.js](capture.js) embeds settings and pose in PNGs. [space.js](space.js) blends areas. [population.js](population.js) streams objects. |

Preserve the organic plasma entity, distant stars that never fly past, slow middle landmarks and selectable foreground outlines. The developer predicted nearby motion plus FOV would convey speed. Keep reduced motion available. [main.js](main.js) imports modules with initialization side effects. Run the startup test after changing import order.

## Reproduce and verify

Follow the [README](README.md) using Node 24. From `practice/`, run `npm run dev` and open `/06-nebula-look-test/?seed=7321` on the reported server. Use **P** to open Look lab and **F** to unfreeze restored references after closing the panel.

The local folder `artifacts/Nebula-captures/` at the repository root contains 32 PNGs and four JSON files. Start with the four `A6-*-reference.png` files in Restore PNG. The matching JSON files hold settings. Earlier captures include failed and repeated views. Preserve all captures, use descriptive names and leave selection for commits to the developer. Follow the repository screenshot permission rules for new work.

For project changes, start with a failing test and run these checks from `practice/`.

```powershell
npm run test:nebula
npm exec -- eslint 06-nebula-look-test
npm exec -- prettier --check "06-nebula-look-test/**/*.{html,css,js}"
npm run build:project -- nebula
```

Previous verification passed 166 practice tests, lint, formatting, type checking and build. Vite warned about the roughly 606 kB minified bundle. DocFX reported zero warnings or errors. The combined preview returned 200 for Nebula and 404 for disabled React. The [human checkpoint](nebula-drifter-backlog.md#human-checkpoint) records the 15-minute Chrome run. Physical phones, integrated GPU performance and other browsers remain unverified.

## Publication boundary

[publish.json](../../publish.json) enables the route. Public deployment remains unverified. The GitHub PR attempt stopped after a redirect URI mismatch warning. **Do not bypass the warning or retry automatically.** Obtain explicit permission for any authenticated operation and its verification. Never switch authentication methods without fresh permission. If authorized, check whether a PR already exists before opening another. Only a human can approve and merge.
