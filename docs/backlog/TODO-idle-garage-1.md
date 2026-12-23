# Idle Garage Simulator | Phase 1 of 5 | Simulation

Simulation · [Economy](TODO-idle-garage-2.md) · [Interface](TODO-idle-garage-3.md) · [Effects](TODO-idle-garage-4.md) · [Delivery](TODO-idle-garage-5.md)

Build a self-running, colorful emoji garage under `practice/04-Idle-Garage-Simulator/` using browser JavaScript, CSS, HTML and the existing Vite and Vitest setup.

## Delivery agreement

- IGS-00 owns planning only. Wait for backlog approval before implementation. Codex then implements all five phases in order without waiting at optional checks.
- Only IGS-30 requires player acceptance. Keep PR review separate. No publishing or screenshots included.
- Use one ticket per commit, update its evidence every time and split work per the repository workflow. Keep phase checks reproducible at the last commit of each phase.
- Start behavior changes with a failing Vitest case. Record the observed failure, minimal fix and passing rerun. Use Arrange–Act–Assert and test observable results.
- Across phases combine unit boundary tables, functional tests of player actions and integration tests across real modules. Inject time and randomness instead of sleeping.
- Keep scope to parking, space and floor purchases, VIP conversions and cosmetic milestones. Defer prestige, other upgrades and serious tuning until after playtesting.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. Apply prerequisites first, then prefer higher scores. Blocked tickets need their listed dependencies or plan approval.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-00 | Record the five phases and manual checks | 9 | 10 | 10 | 900 | Done |
| IGS-01 | Register the practice project | Done | 10 | 9 | 900 | Blocked |
| IGS-02 | Define the vehicle catalogue | Done | 10 | 9 | 810 | Blocked |
| IGS-03 | Create deterministic state | Done | 9 | 8 | 720 | Blocked |
| IGS-04 | Allocate adjacent spaces | Done | 9 | 7 | 630 | Blocked |
| IGS-05 | Manage queues per floor | Done | 9 | 7 | 630 | Blocked |
| IGS-06 | Account for parked time | Done | 9 | 7 | 630 | Blocked |
| IGS-07 | Advance scheduled events | Done | 8 | 6 | 480 | Blocked |

## Acceptance criteria

- [x] **IGS-00** Commit all phase plans, check scores, links, ticket coverage and the 150-line limit. Record approval separately.
- [x] **IGS-01** After approval, add the catalogue link and Vite entry. Verify direct development and production loads and existing pages.
- [x] **IGS-02** After 01, review Unicode transport emoji. Store stable IDs, accessible names, glyphs, sizes (1–4) and rates. Test duplicates, valid sizes and tier boundaries. Start at 85% road traffic, 14.5% unusual wheels and 0.5% oddities including spacecraft, boats and trains.
- [x] **IGS-03** After 01, isolate a DOM-free game model with injected seed and clock. Start with zero coins and one four-space floor. Verify independent instances and reproducible runs.
- [x] **IGS-04** After 02–03, test exact fits, fragmented vacancies, lane boundaries and release. A vehicle occupies one contiguous run on one side and never overlaps another.
- [x] **IGS-05** After 04, start with arrivals every 2–5 seconds, eight waiting places per floor and 10–30 seconds of patience. Test overflow, expiry, independent floors and oldest fitting first.
- [x] **IGS-06** After 05, pay by parked time for 15–60 second stays. Larger vehicles earn more. Test partial intervals, simultaneous departures, rounding and no income while waiting.
- [x] **IGS-07** After 06, advance by elapsed time between events. Test equal-time ordering, zero and negative deltas, and equivalence of one long advance to many small ones. Provide a seeded terminal demo with a readable event trace and totals.

## Optional manual check after phase 1

1. From the repository root run `cd practice`, then `npm ci` if dependencies are missing. Run `npm run garage:demo -- --seed 42 --seconds 120` twice.
2. Compare arrivals, allocations, exits and earnings. Both traces should match. Check that departure frees every occupied space and waiting earns zero.
3. Run again with `--seconds -1` instead of 120. Expect a clear input error. Record the seed and event time of any discrepancy. The demo writes no save.

**Evidence** — Player approved all five phases on 2026-12-23. Stop for IGS-30 playtest acceptance. Game checks await implementation.

IGS-01 — Add standalone page after missing launcher link failed the entry test.

IGS-01 — Register garage and verify entry test plus all six development and preview routes.

IGS-02 — Define transport catalogue and tier boundaries after missing module failure.

IGS-02 — Cover define transport catalogue and tier boundaries with passing garage suite.

IGS-03 — Seeded model and independent replay after missing module failure.

IGS-03 — Cover seeded model and independent replay with passing garage suite.

IGS-04 — Contiguous allocation and release after missing module failure.

IGS-04 — Cover contiguous allocation and release with passing garage suite.

IGS-05 — Queue expiry overflow and oldest fitting admission after missing module failure.

IGS-05 — Cover queue expiry overflow and oldest fitting admission with passing garage suite.

IGS-06 — Fractional payouts and simultaneous exits after missing module failure.

IGS-06 — Cover fractional payouts and simultaneous exits with passing garage suite.

IGS-07 — Advance between events with passing partition and ordering tests after missing module failure.

IGS-07 — Verify matching seed 42 traces at 453.944 coins and reject negative duration.
