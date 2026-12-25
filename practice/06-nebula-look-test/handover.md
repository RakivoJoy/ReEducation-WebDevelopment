# Nebula Drifter look test handover

## Start the next session here

Read the developer's latest [TODOs](TODOs.md) first. They contain **new feedback after the first revision** and were modified locally at handover. Preserve those edits and check for newer ones. The requested next deliverable is a new backlog proposal. Answer the questions, group the open decisions into one short quiz and wait for approval before implementation.

Run `git status -sb`. Stay on `feature/nebula-drifter`. Revision 1 implementation ends at `d1d77e0`. Later commits and local edits include developer feedback. Read [repository rules](../../AGENTS.md), [project rules](AGENTS.md), [development workflow](../../docs/guides/development-workflow.md) and [README](README.md). Use the ICE template under `docs/backlog/` for the next proposal. Keep tests lightweight and plan one manual review at the end.

**Acceptance is still open.** [Revision 1](../../docs/backlog/TODO-nebula-drifter-1.md) has NL-01 through NL-10 done and NL-11 in progress. The [original backlog](nebula-drifter-backlog.md) still has DR-57 in progress. Record the developer's decision separately for each. Passing checks and new feedback do not imply acceptance. Part B gameplay, music and DR-60 warp remain outside the approved work.

## New feedback to investigate

- **Blur and grain.** The developer suspects object borders and specifically mentions orbs, the main rock up close, planets and jelly. In Look lab → Layers → outline, choose Adaptive, Rim, Ink, Halo or Off. Compare the same frozen gallery pose with Adaptive and Off before changing bloom separately. Ask which edges the developer expects to improve. [near.js](near.js) controls foreground rims and shells, [rocks.js](rocks.js) handles satellite rocks, and [planets.js](planets.js) uses its own atmosphere and ring shaders. Off does not disable planetary glow or [post-processing bloom](post.js).
- **Presets.** The developer wants visually distinct looks in unused slots. [slots.js](slots.js) stores five user looks locally, with A/B backing slots 1/2. Confirm whether “3-4” means slots 3 and 4 or three to four unused slots. Preserve saved looks. Empty-slot behavior is part of the old manual checklist, so update expectations if seeding is approved.
- **Requested controls, still pending.** R for mode, T for settings, H for Help and G for instruments. H currently hides instruments. Clarify whether to retain M, P, Escape and ? as aliases. Update actual bindings, guide, HUD hints, README and manual checks together.
- **Requested HUD, still pending.** Spell out Sublight Speed and show object distance as `D: XX`. Clarify which object to use and whether to measure center distance or surface clearance. [population.js](population.js) provides distance, radius and parallax factor. [hud.js](hud.js) currently shows a target name. Autopilot already shows remaining route distance.

## Current implementation

- M toggles Cruise SL 0–10 and Sprint SL 10–99. One SL represents 0.01% of light speed. Wheel adjusts speed, hold primary to boost, Q/E roll, W/S pitch and A/D turn. [avoid.js](avoid.js) slows and deflects flight near solids without a rigid-body solver.
- P or Escape opens settings at hover while animation continues. Closing returns to Cruise at zero. F explicitly freezes the view. ? opens Help. H hides instruments. Digits 1–5 recall saved looks. Save startup persists local defaults. Hard reset clears that override and preserves slots. Version 3 supports older JSON on a best-effort basis.
- [travel.js](travel.js) handles autopilot, X cancellation and instant jumps with landing checks. [space.js](space.js) blends Deep void, Neon reef, Soft glow, Inside a nebula and Ember belt. Pinning an area previews it in place.
- Quality takes priority. High uses fixed 1.5 render scale, full-resolution clouds and 40 steps. Automatic scaling is optional. The HDR target requests four MSAA samples. FPS is green at 55+, amber at 30–54 and red below 30. Stats includes average frame interval and CPU submission times.

## Screenshots and evidence

The local screenshot folder is `D:\Dev\repos\ReEducation-WebDevelopment\artifacts\Nebula-captures\`. The five **NL11-final-*.png** files are 1920×1080 canvas captures with embedded settings and pose, plus matching JSON files. Use Look lab → Restore PNG, close the panel and press F to resume. Preserve all captures. For new screenshots follow the repository permission rules and capture only the game canvas.

The developer predicted fixed resolution and cloud sampling would help, possibly antialiasing. Compare `NL02-original-fixed.png` with `NL02-new-full.png`. Full-resolution clouds improved filament detail and planet filtering reduced ring aliasing. At spawn, 30 and 40 steps gave identical images. The remaining object blur needs separate investigation.

## Run and verify

Use Node 24. From `practice/`, run `npm run dev` and open `/06-nebula-look-test/?seed=7321` on the reported port. If Vite reports an existing server, check that URL first. For project changes run the following from the same directory.

```powershell
npm run test:nebula
npm exec -- eslint 06-nebula-look-test
npm exec -- prettier --check "06-nebula-look-test/**/*.{html,css,js}"
npm run build:project -- nebula
```

Revision 1 passed seven tests, lint, formatting and build. Vite warned about bundle size. DocFX reported zero warnings and errors. Chrome on an RTX 5090 averaged 8.33 ms per frame in short samples at a 1280×720 viewport with a 1920×1080 buffer. This is consistent with a 120 Hz cap. Other GPUs, physical phones and other browsers remain unverified. NL-11 records browser checks and the mobile sizing fix.

## Publication boundary

Public deployment remains unverified. An earlier GitHub PR attempt stopped after a redirect URI mismatch warning. Do not bypass it or retry automatically. Obtain explicit permission for each authenticated operation and its verification. Never switch authentication methods without fresh permission. Only a human can approve and merge.
