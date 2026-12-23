# Idle Garage Simulator | Phase 4 of 5 | Motion and feedback

[Simulation](TODO-idle-garage-1.md) · [Economy](TODO-idle-garage-2.md) · [Interface](TODO-idle-garage-3.md) · Effects · [Delivery](TODO-idle-garage-5.md)

Requires IGS-20. Keep gameplay independent of animation timing. Provide a deterministic development-only celebration preview that never touches a real save.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. Respect prerequisites before score.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-21 | Animate traffic | Done | 8 | 7 | 504 | Blocked |
| IGS-22 | Show coin effects | Done | 9 | 8 | 648 | Blocked |
| IGS-23 | Celebrate milestones | Done | 9 | 8 | 576 | Blocked |
| IGS-24 | Bound visual work | Done | 9 | 7 | 567 | Blocked |
| IGS-25 | Review responsive accessibility | Done | 9 | 7 | 630 | Blocked |

## Acceptance criteria

- [x] **IGS-21** Show arrivals, parking and departure trails 💨. Expired customers leave with 😤. Test interrupted movement, collapsed floors and cleanup after removal.
- [x] **IGS-22** After 21, group income into floating 🪙 amounts and highlight VIP payouts with 💰 and ✨. Verify displayed amounts match grouped earnings and disabling effects leaves the balance unchanged.
- [x] **IGS-23** After 22, celebrate rare arrivals 🌈, first rare vehicle 🛸, full occupancy 🔥, upgrades ⭐, new floors 🏗️ and earnings thresholds 🎊. Test preview isolation, overlapping events and no duplicate celebrations on reload.
- [x] **IGS-24** After 23, respect reduced motion and a saved effects toggle. Cap active effects, skip hidden rendering and release timers, listeners and nodes. Test repeated mount, hide and resume cycles with a controlled animation clock.
- [x] **IGS-25** After 24, check 320, 768 and 1440 CSS pixels, zoom, touch targets, focus visibility, contrast and text equivalents. Test keyboard operation through rerenders and avoid announcing each tick or decorative emoji.

## Optional manual check after phase 4

1. Start Vite as in phase 3. In a private window open `http://localhost:5173/04-Idle-Garage-Simulator/?preview=effects` in development.
2. Select **Play preview**. Watch a car park, a VIP earn coins, an impatient customer leave, a UFO arrive and a milestone fire once. Repeat to check old effects disappear.
3. Disable effects, repeat and expect the same amounts and text without moving particles. Tab through controls while traffic changes. Focus should remain visible.
4. Narrow the window and check that prices, parking status and actions remain readable. Close the preview and open the ordinary game. Preview rewards should be absent.
5. Record distracting effects or clipping, close the private session and stop Vite with Ctrl+C.

**Evidence** — Phase 4 planned under IGS-00. Verification pending.

IGS-21 — Check collapse and interruption cleanup after missing motion failure.

IGS-21 — Animate traffic events and verify production bundle.

IGS-22 — Verify exact grouped payouts after missing payout failure.

IGS-22 — Connect three second payout display and pass 32 tests.

IGS-23 — Test isolated preview and rare celebration after missing module failure.

IGS-23 — Connect celebrations and isolate development preview storage.

IGS-24 — Reduce observed 30 effects to eight and respect hidden and reduced motion states.

IGS-24 — Persist effects choice and clear particles immediately with all 34 tests passing.

IGS-25 — Add queue descriptions and mark trailing bays after failed label check.

IGS-25 — Separate spanning labels and constrain narrow grids with 35 tests passing.

IGS-25 — Verify Tab Enter Space and 44px controls at 320 768 and 1440 widths.
