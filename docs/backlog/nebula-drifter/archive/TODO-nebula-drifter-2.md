# Nebula Drifter look test, revision 2

**Approved with adjustments.** Developer tested near 4K. Turning bloom off removed blur, while changing outlines did not. Visuals accepted with bloom off. Agent Full HD images do not represent the developer's display. Replace the baseline experiment with a zero factory bloom regression and focus NV-03 on greater cloud coverage. Based on [developer feedback](../../../../practice/06-nebula-look-test/TODOs.md) and the [handover](../../../../practice/06-nebula-look-test/handover.md). Developer accepted [NL-11](../../archive/TODO-nebula-drifter-1.md). The developer also accepted [DR-57](../../../../practice/06-nebula-look-test/nebula-drifter-backlog.md) separately. Exclude gameplay, warp, music and publication.

## Prioritization

ICE = Impact × Confidence × Ease, each scored 1–10. Plan approved. The developer supplied the visual baseline before implementation.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| NV-01 | Default bloom to zero | 10 | 9 | 8 | 720 | Done |
| NV-02 | Add Ultra and verify 4K detail | 10 | 7 | 5 | 350 | Done |
| NV-03 | Thicken Inside a nebula clouds | 10 | 5 | 5 | 250 | Done |
| NV-04 | Remap controls and expand speed label | 8 | 10 | 9 | 720 | Done |
| NV-05 | Show target clearance | 8 | 8 | 8 | 512 | Done |
| NV-06 | Supply contrasting starter looks | 8 | 9 | 7 | 504 | Done |
| NV-07 | Document controls and visual tuning | 7 | 9 | 9 | 567 | Done |
| NV-08 | Review the combined result | 10 | 9 | 6 | 540 | Done |

**Ownership** — After approval Codex handles one ticket at a time, with one buildable commit per ticket under the project rules. Developer predicts first and reviews once at NV-08. Stop for scope changes or unresolved decisions. Human PR review remains separate.

**Verification** — Start behavior changes with a focused failing test where practical. Record failure, fix and rerun in each ticket. From practice/ run `npm run test:nebula`, `npm exec -- eslint 06-nebula-look-test`, `npm exec -- prettier --check "06-nebula-look-test/**/*.{html,css,js}"` and `npm run build:project -- nebula` for code changes. Record warnings and untested hardware.

### NV-01 Default bloom to zero

**Learning goal** — Distinguish silhouette artifacts from surface detail and image scaling.

**Prediction** — The developer suspected borders and resolution. With outlines disabled blur persisted. Disabling bloom resolved it.

**Acceptance criteria**

- [x] Use zero bloom on fresh startup and factory reset. Preserve explicit saved bloom and the outline options.
- [x] Confirm that the full-screen HDR pass includes beacons. No per-object bloom exclusion exists. The procedural materials use shaders rather than external 4K image maps.

**Completion** — Hard reset returned 0.45 in the failing test. Updated the startup override. Seven tests, lint, formatting and build passed with a bundle size warning.

### NV-02 Add Ultra and verify 4K detail

Depends on NV-01. High remains available and startup stays unchanged.

**Acceptance criteria**

- [x] Offer fixed Ultra with full-resolution clouds. Target a 3840×2160 buffer at 16:9 on supported hardware, preserving other aspect ratios within the same pixel budget. Verify actual buffer and exported PNG dimensions, including at a 1280×720 CSS viewport.
- [x] Support 4096-pixel texture maps where applicable. Record actual source sizes and hardware limits. For procedural materials evaluate shader sampling separately. Report fallback when limits prevent Ultra and verify High still works.
- [x] Check resize, settings round trip, legacy settings and frame interval against High at the same pose. Record any memory or stability concerns.

**Completion** — Missing Ultra button failed first. Verified 48 steps, settings round trip and simulated 2048 limit. Chrome at 1280×720 produced NV-High-1798241082664.png at 1920×1080 and NV-Ultra-1798241083232.png at 3840×2160. Resizing to 1920×1080 retained UHD. Texture and renderbuffer limits were 16384. Both frozen samples averaged 8.28 ms over 30 frames. This does not measure GPU headroom. No external texture maps. Ultra multiplies pixel storage fourfold over Full HD. Scoped tests, lint, formatting and build passed. Vite warns about bundle size.

### NV-03 Thicken Inside a nebula clouds

The developer isolated bloom and approved the object rendering. Retain all outlines.

**Acceptance criteria**

- [x] Raise density and reduce empty space in Inside a nebula. Blend extra mist using the regional weight so other pure regions remain unchanged.
- [x] Compare the same frozen Ultra view with bloom off. Reserve artistic judgment for NV-08.

**Completion** — Initial density equaled Soft glow at 1. Raised it to 1.45. NV-Cloud-Before-1798241109193.png and NV-Cloud-After-1798241134399.png share the restored pose. Sampling every twentieth pixel, HSL lightness above 20% rose from 91.2% to 99.2%. Less than 0.1% exceeded 95% lightness in either image. Scoped tests, lint, formatting and build passed. Vite warns about bundle size.

### NV-04 Remap controls and expand speed label

**Acceptance criteria**

- [x] R switches Cruise/Sprint, T toggles Look lab, H opens Help and G toggles instruments. Retain M, P, Escape and ? as proposed aliases. Ensure H performs only Help and editing a field does not trigger flight shortcuts.
- [x] Show Sublight Speed with the existing numeric reading. Verify touch controls, narrow layouts, Help and HUD hints agree with the bindings.

**Completion** — R initially left Cruise active. Regression covers R/H/T/G and speed. At 320×640 with touch emulation Chrome measured an 8 px gap between instruments and controls. Mode and M switched ranges. P, Escape and ? worked. Typing rhgt in Look name left shortcuts inactive. Scoped tests, lint, formatting and build passed. Vite warns about bundle size.

### NV-05 Show target clearance

Depends on NV-04. The reference is the named HUD target.

**Acceptance criteria**

- [x] Display D: XX in rounded scene units using target distance minus radius, clamped to zero. Test 25 units to center and radius 4 gives D: 21. Clear the reading when the target is lost.
- [x] Check target switching and keep autopilot route distance distinct.

**Completion** — Missing formatter failed first. Verified 25 minus 4, overlap and loss. HUD resolves the current visible ID each frame. Autopilot retains its own route display. Scoped tests, lint, formatting and build passed. Vite warns about bundle size.

### NV-06 Supply contrasting starter looks

Depends on NV-03 for visual tuning. Starter slots are 3–5.

**Acceptance criteria**

- [x] Provide fallback looks only for empty approved slots. Try a sparse, crisp ice field, a luminous drifting reef and a fast amber debris field. Vary density, glow and motion as well as color. Respect reduced motion.
- [x] Verify recall by digit, user overwrite and reload in a disposable profile. Preserve existing slots, A/B, startup and quality choices. Update empty-slot expectations for the new review.

**Completion** — Load 3 initially stayed in Travel. Chrome verified 3–5 at Ultra, captured NV-Look3 through NV-Look5 and recalled a custom Ember belt in slot 3 after reload. Fallbacks never write storage. Scoped tests, lint, formatting and build passed. Vite warns about bundle size.

### NV-07 Document controls and visual tuning

Depends on NV-01 through NV-06. Audience is pilots and developers reproducing display issues.

**Acceptance criteria**

- [x] Update the [project README](../../../../practice/06-nebula-look-test/README.md), Help and handover for shortcuts, distance units, presets, outline scope, Ultra limits and PNG inspection.
- [x] Verify links, examples and commands against the running project and scripts. Record evidence before handoff. Build DocFX and record warnings if published pages change.

**Completion** — Updated README, Help and handover. Verified local links and launch commands. DocFX passed with zero warnings and errors. Scoped tests, lint, formatting and build passed. Vite warns about bundle size.

### NV-08 Review the combined result

Depends on NV-07. Keep **In progress** once started until explicit developer acceptance.

**Acceptance criteria**

- [x] Provide matched game-only captures and timings, collect remaining defects and record the developer's decision.

#### Manual checkpoint verification

1. Learn to identify what softens edges. Revisit the prediction about Off versus Ultra before comparing results.
2. With Node 24 and dependencies installed, run `npm run dev --prefix practice` from the repository root. In a disposable browser profile open http://127.0.0.1:5173/06-nebula-look-test/?seed=7321 using the reported port.
3. Press T and select Ultra. Confirm Optics → bloom is zero. Select Inside a nebula under Destination and click Teleport. Check mist coverage, clarity and FPS. Press F to freeze and compare High and Ultra via T → Stats. At 16:9 expect 3840×2160 for Ultra unless limited. A blank canvas or renewed blur fails. For reference use Restore PNG with the NV-Final files. Resume with F.
4. Return to Flight and unfreeze. Check R changes mode, T opens settings, H shows Help and G hides and restores instruments. Acquire a target, approach it and move aim away. Expect decreasing clearance and no stale reading. Check Sublight Speed remains legible.
5. Recall 3, 4 and 5 in manual flight. Expect distinct looks. Save a custom look with Set 3, reload and press 3. Restoring the starter over that save fails.
6. Close the disposable profile and stop the test server with Ctrl+C if started for review. Keep captures. Record preferred look, defects and accept or revise for NV-08. Record DR-57 separately. Pause here for developer approval.

**Completion** — Developer approved NV-08. Gameplay remains on hold. All five destinations matched their labels in isolated Chrome. The five NV-Final PNGs and matching JSON files in artifacts/Nebula-captures/ have Ultra, bloom zero and a frozen pose. Each PNG measured 3840×2160. Across areas, 20-frame moving samples averaged 8.13–8.23 ms per frame on this machine. A pointer lock showed Jelly · D: 42 and moving away cleared the label. Physical phones and other GPUs remain unverified.
