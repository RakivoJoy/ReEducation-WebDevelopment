# Idle Garage Simulator | Phase 2 of 5 | Economy and saves

[Simulation](TODO-idle-garage-1.md) · Economy · [Interface](TODO-idle-garage-3.md) · [Effects](TODO-idle-garage-4.md) · [Delivery](TODO-idle-garage-5.md)

Requires IGS-07. Use the same game rules in the browser, tests and terminal demos. Keep all prices and probabilities configurable.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. Respect prerequisites before score.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-08 | Buy spaces and floors | Done | 9 | 8 | 720 | Blocked |
| IGS-09 | Add VIP multipliers | Done | 9 | 8 | 648 | Blocked |
| IGS-10 | Track lifetime statistics | Done | 9 | 9 | 567 | Blocked |
| IGS-11 | Save and recover | Done | 9 | 7 | 630 | Blocked |
| IGS-12 | Estimate offline progress | Done | 8 | 6 | 480 | Blocked |
| IGS-13 | Coordinate tabs and resumes | Done | 8 | 6 | 432 | Blocked |

## Acceptance criteria

- [x] **IGS-08** Start space prices at 100 × 1.35^prior purchases on that floor, and new floors at 5,000 × 3.5^prior floor purchases. Round up once. Test exact funds, rejected purchases without mutation, 24 spaces per floor, new four-space floors and overflow protection.
- [x] **IGS-09** After 08, roll VIP independently at 5%. Charge 750 × 1.65^prior conversions per floor, rounded up. Prefer VIP bays for VIP traffic and allow ordinary use. Test ×3 vehicles, ×2 for a VIP bay, ×6 combined and no repeated bonus across a multi-space vehicle.
- [x] **IGS-10** After 09, count admissions, missed customers, VIPs, rarities and lifetime income. Test one milestone event per threshold, multiple crossings and no extra rewards.
- [x] **IGS-11** After 10, validate versioned localStorage records, save every 15 seconds and on hide. Test round trips, unavailable storage, invalid fields, corrupted data and unknown versions. Preserve recoverable data and surface failures.
- [x] **IGS-12** After 11, implement the ten-second rule below. Test 0, 5, 10, 11, 86,400 and 90,000 seconds, clock rollback, zero yield, fractional amounts and repeated reloads.
- [x] **IGS-13** After 12, restrict progress and writes to one active owner. Test tab handover, visibility changes, stale saves and simultaneous resumes. Add the isolated economy demo below.

## Offline calculation

- Clamp elapsed time to 0–86,400 seconds. Simulate the first ten seconds or the entire shorter interval. Suppress visual effects.
- Count the sample once. For longer absences add sample earnings × (remaining seconds / 10). Example: 20 coins in 10 seconds gives 120 total after a minute.
- Keep the sampled occupancy and remaining timers, rebase them to resume time and persist credit and timestamp together. Never replay skipped arrivals.
- Label projected totals as estimates. Keep observed rare events separate from projections so one UFO cannot trigger thousands of milestones. Measure sampling bias in IGS-27.

## Optional manual check after phase 2

1. From `practice/` run `npm run garage:demo -- --scenario economy --seed 42 --away 90000`. Use in-memory storage and a fixture with 100 coins.
2. Expect one successful space purchase, a rejected second purchase and an unchanged balance on rejection. Check the away report caps at 86,400 seconds and shows the sample, projection and total.
3. Verify the demo reloads the same save twice with zero extra credit. Repeat with `--away 5` replacing 90000 and expect no extrapolation. Record any mismatch. No cleanup needed.

**Evidence** — Phase 2 planned under IGS-00. Verification pending.

IGS-08 — Purchase limits and exact deductions after missing module failure.

IGS-08 — Cover purchase limits and exact deductions with passing garage suite.

IGS-09 — Apply independent VIP rolls and bonuses after expected 6 returned 2.

IGS-09 — Enable conversions and verify single multi-bay bonus in ten passing tests.

IGS-10 — Add counters and milestone thresholds after missing statistics failure.

IGS-10 — Verify admission accounting and one event per threshold in eleven passing tests.

IGS-11 — Validate versioned records after missing save failure.

IGS-11 — Verify round trips corruption and storage failure with twelve passing tests.

IGS-11 — Save every fifteen seconds and force on hide after missing autosave failure then thirteen passing tests.

IGS-12 — Capped projection and idempotent resume after missing module failure.

IGS-12 — Cover capped projection and idempotent resume with passing garage suite.

IGS-13 — Serialize visible tab ownership after missing module failure and verify handover.

IGS-13 — Verify capped and five second economy demos with zero extra credit on both reloads.
