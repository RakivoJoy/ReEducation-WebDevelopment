# Nebula Drifter look test revisions

**Approved with adjustments.** Developer predicts fixed resolution and cloud sampling will help most, possibly edge smoothing. Foreground and planets remain grainy when frozen. Prioritize quality over FPS. Lightweight tests. Codex implements and verifies one ticket at a time, the developer predicts the result and reviews the visuals once at the end. No changes to the [original record](../../practice/06-nebula-look-test/nebula-drifter-backlog.md). DR-57 remains in progress. Exclude gameplay, collision physics, warp, music and publication.

**Learning goal** — Explain how resolution, sampling and glow affect perceived sharpness and frame time. Before testing, predict which change will help most and whether freezing motion will remove the grain.

## Prioritization

ICE = impact × confidence × ease, each rated 1–10. Review high scores first. Sequence by dependency, starting with measurement and clarity. All choices below are proposed defaults.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| NL-01 | Show frame time in flight | 9 | 10 | 9 | 810 | Done |
| NL-02 | Isolate and reduce grain and blur | 10 | 6 | 5 | 300 | Done |
| NL-03 | Replace Mach with Sublight Speed | 9 | 9 | 6 | 486 | Done |
| NL-04 | Keep the scene alive in settings | 9 | 9 | 8 | 648 | Done |
| NL-05 | Recall five looks and discover controls | 8 | 9 | 7 | 504 | Done |
| NL-06 | Save startup settings and restore factory settings | 8 | 9 | 7 | 504 | Done |
| NL-07 | Give five areas distinct silhouettes | 9 | 7 | 5 | 315 | Done |
| NL-08 | Fly to a selected area | 8 | 7 | 5 | 280 | Done |
| NL-09 | Teleport to a selected area | 8 | 8 | 7 | 448 | Done |
| NL-10 | Document the revised controls for pilots | 7 | 10 | 8 | 560 | Done |
| NL-11 | Review clarity, controls and travel | 10 | 9 | 6 | 540 | Blocked |

## Backlog items

Each checklist defines acceptance criteria. For each implementation ticket record the first relevant failing test where practical, passing checks, observations and commit reference before completion. From `practice/` run `npm run test:nebula`, `npm exec -- eslint 06-nebula-look-test`, `npm exec -- prettier --check "06-nebula-look-test/**/*.{html,css,js}"` and `npm run build:project -- nebula`. Preserve existing captures and local looks.

### NL-01 Show frame time in flight

- [x] Reuse the Stats sampling window. Color FPS green at 55+, amber at 30–54 and red below 30 in the hideable HUD. Verify 60 FPS reads 16.7 ms and 30 reads 33.3 ms. Label layer submission separately from GPU work.
- [x] Expose actual render dimensions and effective cloud steps in Stats so automatic reductions are traceable.

**Evidence** — FPS band test failed before implementation. Seven tests, ESLint, formatting and project build passed with a bundle size warning.

### NL-02 Isolate and reduce grain and blur

Requires NL-01. The cause is unconfirmed.

- [x] Load `look-json/first.json` with seed 7321. Compare a foreground edge, plasma, stars and clouds at identical pose, viewport and device pixel ratio. Record motion versus frozen observations. Disable auto scaling, then vary bloom, cloud resolution and sample count independently against a fixed baseline. Confirm actual buffer sizes.
- [x] Compare equal-duration moving runs after warmup. Record hardware, average ms/frame and FPS with quality taking priority over frame rate. Save matching canvas PNGs and settings locally under `artifacts/Nebula-captures/` with unique descriptive names.
- [x] Apply the smallest demonstrated improvement. Provide a selectable sharp look and retain adaptive quality. Check for shimmer, halos and lost fine detail. Preserve organic plasma, distant stars, slow landmarks, outlines and reduced motion. Leave startup sharpness provisional through NL-11.

**Evidence** — Matched NL02-original and NL02-new PNGs in artifacts/Nebula-captures. At 960×540 DPR 1, fixed 1440×810 renders on RTX 5090 averaged 8.33 ms (120 FPS) over 60 moving frames after 20 warmup frames before and after. Full clouds resolve filaments. Rings show less aliasing. 30 and 40 steps match at spawn. Auto floor simulated at 0.6. Visual acceptance pending. Scoped checks passed.

### NL-03 Replace Mach with Sublight Speed

- [x] SL 0 hovers. Integer SL 1–99 corresponds to SL × 0.01% of c. Show only SL. Cruise 0–10 and Sprint 10–99 share a boundary. Keep world distances artistic.
- [x] Keep M and touch mode switching. Hold primary for range maximum. Use Q/E for roll. Free digits. Verify avoidance can still reduce actual speed.
- [x] Support historical JSON on a best-effort basis.

**Evidence** — Old range limits failed the updated bounds test. Seven tests and scoped checks passed. Q/E roll is slower with reduced motion.

### NL-04 Keep the scene alive in settings

Requires NL-03.

- [x] Open P while boosting. Stop translation immediately, cancel boost and suppress flight input. Verify stable coordinates while plasma and scene time advance. Close with Escape at SL 0.
- [x] Preserve explicit F freeze across opening and closing. Background tabs must not accumulate a movement jump.

**Evidence** — Settings smoke test first retained SL 45. Now opening stops boost and velocity, closing resets Cruise to zero. Seven tests and scoped checks passed.

### NL-05 Recall five looks and discover controls

Requires NL-03 and NL-04.

- [x] Save and recall slots 1–5 across reloads. Map existing A/B to 1/2 and preserve comparison. Empty slots explain how to save and leave the scene unchanged.
- [x] Add a visible Help button and ? shortcut listing every keyboard, pointer and touch action. Test narrow screens, keyboard dismissal, typing digits in fields and held keys.

**Evidence** — Set 5 was missing in the initial smoke test. Recall now restores bloom while retaining the current speed. Seven tests and scoped checks passed.

### NL-06 Save startup settings and restore factory settings

Requires NL-05.

- [x] Save current settings locally as startup defaults. Reload to verify. Keep temporary boost, panel state and frozen review pose out of startup.
- [x] Confirm Hard reset before clearing the startup override and reapplying shipped settings including render overrides and reduced motion preferences. Cancel changes nothing. Preserve slots and exports. Test corrupt data and unavailable storage with visible recovery feedback.

**Evidence** — Save startup was missing before implementation. Smoke test verifies stored bloom and factory reset. Seven tests and scoped checks passed.

### NL-07 Give five areas distinct silhouettes

Requires NL-02.

- [x] Deep void has sparse isolated landmarks, Neon reef has clustered crystals, Soft glow has broad diffuse layers and jelly forms, Inside a nebula has dense filaments and obscured depths. Ember belt has rocky debris and suns. Vary population and cloud structure per area.
- [x] Compare all five with a common palette. Check repeatability by seed, smooth boundaries, bounded populations and frame times in the densest view.

**Evidence** — Initial test found only four areas. Five NL07-common captures at the same pose and palette show reef arcs versus the debris plane. Restricted home landmarks to Deep void after comparison. Seven tests and scoped checks passed. Final timing and review in NL-11.

### NL-08 Fly to a selected area

Requires NL-03, NL-04 and NL-07.

- [x] Offer a destination and Travel action for each region. Resolve a reachable point from the existing position-based area function. Exit pinned preview and show direction, distance and arrival. Autopilot handles steering, speed and arrival.
- [x] Verify continuous movement and blending, no progress at hover, cancellation without jumping and correct guidance after changing area size.

**Evidence** — Initial smoke test lacked destination selection. Travel now creates a forward route and cancellation clears it. Scoped checks passed.

### NL-09 Teleport to a selected area

Requires NL-08.

- [x] Use the same destinations. Teleport changes coordinates immediately, stops at hover, clears stale targeting and travel guidance, and refreshes nearby objects without intersecting solids. Pinning alone never moves the observer.
- [x] Test all five arrivals, repeated jumps, invalid destinations with unchanged pose and normal flight after arrival. Update Help.

**Evidence** — Teleport control absent in first smoke test. Ember belt jump verified at hover. Seven tests and scoped checks passed. Browser circuit through all destinations also passed for autopilot.

### NL-10 Document the revised controls for pilots

Requires NL-01 through NL-09 for the proposed single PR. Cover each independently delivered PR before handoff if split.

- [x] Update the project README for launch and navigation, the game spec for SL, controls and travel, and the technical spec for diagnostics, settings migration and reset. Explain how to compare looks and interpret timing.
- [x] Verify commands, links, navigation and examples against the build. Record checks and DocFX warnings if published pages change.

**Evidence** — Checked the six relative README paths, controls and scripts against implementation and the Nebula build. DocFX succeeded with zero warnings and errors.

### NL-11 Review clarity, controls and travel

Requires NL-10. Keep **In progress** once started until explicit developer acceptance.

- [ ] Prepare final canvas-only captures of all five regions and matched clarity comparisons in `artifacts/Nebula-captures/`. Include seed, settings and timing notes. Keep files local.

#### Manual checkpoint verification

1. Predict which rendering change preserves detail best at maximum quality. Compare your prediction with the recorded pairs and explain the tradeoff.
2. With Node 24 and installed dependencies run `npm run dev --prefix practice` from the root. Use a fresh private window at `http://127.0.0.1:5173/06-nebula-look-test/?seed=7321` using the reported port. Keep that window open during reloads.
3. Use ? to find controls. Set SL 50, boost to 99 and release. Open P and verify fixed XYZ with live animation. Close at hover. Toggle F twice and compare frozen edges with moving edges. Record frame time and viewport.
4. Recall empty slot 5 and expect no change. Save a distinct look there, recall it, save as startup and reload. Cancel Hard reset, then confirm it. Reload and verify factory startup and preserved slot 5.
5. Select Neon reef, use Travel, let autopilot steer. Check distance decreases and scenery blends. Cancel, then teleport to each area. Verify immediate arrival at hover and identify each by shape or density. Report any popping or indistinguishable pair.
6. Close the private session and stop Vite with Ctrl+C. Record preferred sharpness, slowest area, regressions and explicit accept or revise decision. Pause for developer approval. DR-57 sign-off and human PR review remain separate.

**Completion** — Pending prediction, checks, capture references and developer feedback.
