# Nebula Drifter look test handover

## Start the next session here

**Stop point** — The developer approved [NL-11](../../docs/backlog/archive/TODO-nebula-drifter-1.md), [NV-08](../../docs/backlog/nebula-drifter/archive/TODO-nebula-drifter-2.md) and [DR-57](nebula-drifter-backlog.md) separately. Part A is complete. Part B remains on hold by explicit request. No gameplay, music, warp, publication or PR approval follows from visual acceptance.

1. Run `git status -sb` and stay on `feature/nebula-drifter`. Read the repository and [project rules](AGENTS.md), then the [README](README.md) and current [TODOs](TODOs.md). Preserve any newer developer edits.
2. The [gameplay proposal](nebula-drifter-game-spec.md) awaits developer review. Its first table covers run format, scanning, setbacks, progression and the run ending. Record feedback before planning gameplay. Keep free flight usable independently.
3. For look-test work, compare the [technical spec](nebula-drifter-tech-spec.md) with the [art spec](nebula-drifter-art-spec.md). Revision 2 implementation and evidence end at `6d7097e`. New feedback arrived in `99bc824`. The two acceptance commits are `14f3d7a` and `7cfec39`.

## Next look-test proposal

The latest TODOs request a new backlog and a short decision quiz before implementation. Use the [ICE template](../../docs/templates/ICE-BACKLOG.md) under `docs/backlog/nebula-drifter/`. No further implementation is approved. Keep the following separate from gameplay.

- **Object continuity.** Reproduce popping and apparent type changes while crossing a boundary at seed 7321. Compare a moving pass with a pinned region. Inspect regional substitutions in population.js. Consider wider spacing, varied groups, distinct distant silhouettes and six color choices per type.
- **Cloud coverage.** The previous change increased sky mist. The developer wants the feeling of flying through a cloud across the entire Inside a nebula region. Compare a cloud center with the gap between two volumes.
- **Flight and display.** Clarify how a temporary SL 300 boost should settle at SL 100 given today's maximum of 99. Define the Light, Medium and Heavy settings for randomized visuals and autoflight, the 30/60 FPS options and how to exit. Move the target label toward the entity in the next approved UI pass.

## Current implementation

- Outlines did not resolve blur. Disabling global bloom did. Factory bloom is zero. Saved startup and user looks retain their chosen values. Use Reset to preview factory defaults. Inside a nebula has denser mist.
- R toggles Cruise and Sprint, T opens settings, H opens Help and G hides instruments. M, P, Escape and ? still work. D measures surface clearance in scene units. Route distance remains separate.
- Empty slots 3–5 provide Frozen Silence, Bioluminescent Reef and Ember Storm. Return to Layers → area → Travel for normal exploration.
- High remains the default. Ultra targets 3840×2160 at 16:9 with 48 cloud steps. Stats reports the actual buffer. Check PNGs at 100% zoom.

## Screenshots and evidence

The local screenshot folder is `D:\Dev\repos\ReEducation-WebDevelopment\artifacts\Nebula-captures\`. Use the five `NV-Final-*.png` files and matching JSON as the accepted references. Each is a frozen 3840×2160 Ultra canvas view with bloom zero. The earlier `NL11-final-*.png` files are Full HD comparisons. Use Look lab → Restore PNG, close the panel and press F to resume. Preserve all captures. For new screenshots follow the repository permission rules and capture only the game canvas.

The Full HD captures came from agent testing. Compare the NV-High and NV-Ultra pair for resolution, NV-Cloud-Before and NV-Cloud-After for the same pose, and NV-Look3 through NV-Look5 for the new presets.

## Run and verify

Use Node 24. From `practice/`, run `npm run dev` and open `/06-nebula-look-test/?seed=7321` on the reported port. If Vite reports an existing server, check that URL first. For project changes run the following from the same directory.

```powershell
npm run test:nebula
npm exec -- eslint 06-nebula-look-test
npm exec -- prettier --check "06-nebula-look-test/**/*.{html,css,js}"
npm run build:project -- nebula
```

Revision 2 passed seven tests, lint, formatting and build. Vite warned about bundle size. DocFX reported zero warnings and errors. Chrome averaged 8.13–8.23 ms per frame in short Ultra samples. Touch emulation passed at 320×640. Other GPUs, physical phones and other browsers remain unverified.

## Publication boundary

Public deployment remains unverified. An earlier GitHub PR attempt stopped after a redirect URI mismatch warning. Do not bypass it or retry automatically. Obtain explicit permission for each authenticated operation and its verification. Never switch authentication methods without fresh permission. Only a human can approve and merge.
