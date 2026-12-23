# Idle Garage Simulator | Phase 3 of 5 | Playable garage

[Simulation](TODO-idle-garage-1.md) · [Economy](TODO-idle-garage-2.md) · Interface · [Effects](TODO-idle-garage-4.md) · [Delivery](TODO-idle-garage-5.md)

Requires IGS-13. Combine the large emoji from Exercise 01, the central lane from 02 and keyboard-accessible inspection from 03.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. Respect prerequisites before score.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-14 | Build the application shell | Done | 9 | 8 | 648 | Blocked |
| IGS-15 | Render independent floors | Done | 9 | 7 | 630 | Blocked |
| IGS-16 | Show traffic and patience | Done | 9 | 7 | 630 | Blocked |
| IGS-17 | Show finances and statistics | Done | 9 | 8 | 648 | Blocked |
| IGS-18 | Connect the shop | Done | 9 | 8 | 720 | Blocked |
| IGS-19 | Inspect parking spaces | Done | 9 | 8 | 576 | Blocked |
| IGS-20 | Welcome returning players | Done | 9 | 7 | 567 | Blocked |

## Acceptance criteria

- [x] **IGS-14** Use semantic regions, title, description, headings, rounded colorful panels and readable contrast. Test accessible names and startup with new and restored games.
- [x] **IGS-15** After 14, use CSS Grid for two banks of spaces around a marked lane. Collapse each floor independently without stopping income. Test layout assignments and retained focus.
- [x] **IGS-16** After 15, display each queue, remaining patience and one glyph per vehicle spanning its assigned bays. Test changes with controlled time, including expiry and departure.
- [x] **IGS-17** After 16, show coins, income per second, occupancy, floor counts and statistics. Test large numbers and consistency with the model. Update changed values without rebuilding focused controls.
- [x] **IGS-18** After 17, choose the target floor and VIP bay. Show cost and reasons for unavailable purchases. Test keyboard and pointer actions, repeated clicks, exact deductions and reload persistence.
- [x] **IGS-19** After 16, expose floor, bay number, status, vehicle name, size, VIP and rate through native controls. Test Tab, Enter, Space and a departure while inspecting. Hide redundant emoji from assistive technology.
- [x] **IGS-20** After 18–19, show elapsed and credited time, cap, estimated earnings and observed activity. Test dismissal, focus return, save warnings and single credit through a full start, play, hide, restore and resume flow.

## Optional manual check after phase 3

1. From `practice/` run `npm run dev -- --port 5173 --strictPort`. In a fresh private window open `http://localhost:5173/04-Idle-Garage-Simulator/`.
2. Try buying a floor at zero coins. Expect a clear cost and no purchase. Tab to a bay and press Enter then Space to inspect and close it.
3. Earn 100 coins, buy one space and check that five spaces remain after reload. Collapse the floor and verify income continues while vehicles are parked.
4. Switch away for 30 seconds. Return, read the estimate and dismiss it. Reload immediately and verify the same absence is never paid twice.
5. Record any controls that were hard to use. Close the private session and stop Vite with Ctrl+C.

**Evidence** — Phase 3 planned under IGS-00. Verification pending.

IGS-14 — Start new and restored sessions after missing play module failure.

IGS-14 — Fix mount fixture returning a Chai assertion and verify all 24 tests pass.

IGS-14 — Prepare responsive panels and lock controlled startup.

IGS-14 — Connect named parking and management regions to startup with passing suite.

IGS-15 — Preserve floor controls after missing renderer failure and pass focus test.

IGS-15 — Connect two banks around a marked lane and rerun 25 tests.

IGS-16 — Render one spanning glyph after missing painter failure and verify controlled traffic.

IGS-16 — Display waiting time and parked traffic with 26 tests passing.

IGS-17 — Check formatted balance and derived occupancy after missing metrics failure.

IGS-17 — Update dashboard values without replacing controls and pass 27 tests.

IGS-17 — Correct entry syntax missed by unit tests and verify production build.

IGS-18 — Prevent repeat spending after missing controls failure and verify one save.

IGS-18 — Wire floor and bay choices with shortfalls and immediate persistence.

IGS-19 — Verify inspection follows departure after missing inspector failure.

IGS-19 — Connect native bay controls with 29 passing tests.

IGS-20 — Test capped summary and focus after missing summary failure.

IGS-20 — Show return report after lock acquisition and pass 30 tests plus build.
