# Idle Garage Simulator | Player guide, dashboard and journeys

> **Done · 2026-12-26** — The developer waived the remaining IGS-45 manual checkpoint for archival. Earlier instructions and unchecked items below are historical. No additional testing or PR approval is implied.

Help players understand the garage, manage many floors and read changing values without losing their place. Keep the discoveries fun. See the [previous backlog](TODO-idle-garage-6.md) for existing behavior. Its acceptance remains separate.

## Prioritization

ICE = Impact × Confidence × Ease, each scored 1–10. Ready indicates technical readiness. After scope approval Codex owns implementation, regression tests and documentation. Record each failing test and passing evidence under its ticket. The player owns the final review.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-39 | Stabilize changing numbers | 9 | 10 | 8 | 720 | Done |
| IGS-40 | Expand or collapse all floors | 9 | 9 | 8 | 648 | Done |
| IGS-41 | Pin a compact metrics bar | 9 | 8 | 6 | 432 | Done |
| IGS-42 | Add an About page | 8 | 9 | 8 | 576 | Done |
| IGS-46 | Settings and confirmed reset | 10 | 9 | 6 | 540 | Done |
| IGS-47 | Local development tools | 8 | 9 | 7 | 504 | Done |
| IGS-48 | Additional specialties and variation | 9 | 8 | 7 | 504 | Done |
| IGS-43 | Automate three player journeys | 10 | 9 | 6 | 540 | Done |
| IGS-44 | Name and document interface areas | 8 | 10 | 8 | 640 | Done |
| IGS-45 | Playtest the updated garage | 9 | 9 | 8 | 648 | Done |

## IGS-39 | Stabilize changing numbers

- [x] Use a shared formatter for fractional coin amounts, including the wallet, lifetime earnings, expansion reserve, payout effects and return report. Show 0.00, 12.30 and 1,234.00 consistently. Preserve internal millicoin precision and avoid overstating available funds.
- [x] Give changing digits equal widths and reserve space for the values. Keep whole counts, queue positions and timers as integers. Test transitions through zero, a trailing zero and a thousands separator without changing purchase eligibility.

Approved the extended plan, including settings, developer controls and floor variation. Start with coin display regression tests.

Tests exposed missing zeros and three-place payouts. All five focused checks passed with two displayed decimals and unchanged purchase arithmetic.

## IGS-40 | Expand or collapse all floors

- [x] Add one keyboard-accessible button beside Floor order. When any floor is open, offer Collapse all. When all are closed, offer Expand all. Update after individual changes, purchases and reloads. Preserve focus and order.
- [x] Keep manual per-floor controls and saved preferences. A bulk change should save once. Leave the upgrade and traffic panels alone.
- [x] Retain the collapsed display already implemented in IGS-38. Check live income, parked vehicles counted once per vehicle, waiting order and empty queues after a bulk collapse.

The missing action failed first. Ten tests passed including mixed states, new floors, a single save per bulk action and live summaries.

## IGS-41 | Pin a compact metrics bar

Requires IGS-39.

- [x] Let players pin and unpin Coins, Coins / sec, Bays used and Floors as one group. Reduce the pinned height and keep labels readable. Restore full cards on unpin. Remember the choice and default to unpinned for older saves.
- [x] Keep the bar visible above pinned management panels. Check both panels together and independently, large balances, keyboard focus and access to the floors at 320px and desktop widths.

The pin state was missing. Five tests now pass including default, restore and unpin. Shared sticky area caps height at 46% of the viewport. Physical widths remain for playtest.

## IGS-42 | Add an About page

- [x] Provide a clearly labelled About link and a keyboard-accessible way back. Preserve the running garage, layout, save and focus. Verify access from the production build.
- [x] Explain parking income, waiting vehicles, bays, VIP upgrades, expansion, auto-buy and local saves in plain language. Leave exact odds, formulas, rare vehicles and surprises for players to discover.

The page module was missing. Four tests passed for navigation, focus, layout and return handling. Production verification follows with developer tool exclusion.

## IGS-46 | Settings and confirmed reset

- [x] Offer player preferences and a cancellable progression reset. Keep display preferences, replace only this game's save and protect against failed writes and stale timers.

Both reset tests failed before the restart callback existed. Eight focused tests now pass including failed storage, unrelated keys, stale saves and preferences.

The missing Settings action failed first. Eight tests passed for navigation, cancellation, storage failure, reset and layout.

## IGS-47 | Local development tools

- [x] After IGS-46 expose coin grants and targeted spawns in local development Settings only. Check invalid inputs, save integrity and production exclusion.

Missing debug module reproduced first. Four focused tests passed for grants, chosen floor, vehicle, VIP status and save round trip. Fresh isolated production output contained About and Settings and no developer control markers.

## IGS-48 | Additional specialties and variation

- [x] Add distinct traffic types with configurable random variation. Keep each roll stable across reloads, retain legacy floor types and test seeded replay.

Original traffic tests failed to find Commuter and any seeded variation. Added validation for optional variant names, ranges and odds. Both configuration tests passed.

Commuter, Overnight and Festival join the rotation. Premium and Festival roll a named variant once. Profile, traffic, model, stress and save tests passed including replay, cross-seed differences and legacy floor 5.

## IGS-43 | Automate three player journeys

Requires IGS-39–42 and IGS-46–48. Use the existing Vitest garage project, deterministic random seeds, isolated storage and simulated time. Route actions through real UI controls and simulation code. Advance the decision clock at live intervals for auto-buy. A single time jump cannot substitute for repeated purchase decisions.

- [x] **Basic** — Start fresh, visit About and return. Confirm Add space is unavailable at zero. Earn the first 100 coins, purchase a space and verify capacity, debit and reload.
- [x] **Mid** — Upgrade an occupied bay to VIP, grow to two floors, reverse order, collapse all and verify live parked and waiting summaries. Pin the metrics, reload, expand all and check saved order and balances.
- [x] **Advanced** — Run auto-buy across several floors, check that purchases rotate and expansion uses savings. Simulate hiding and returning. Verify one offline credit, no offline purchases, a fresh decision interval and recovery of layout and automation settings.
- [x] Run repeatedly without real-time sleeps. Clean up clocks, storage, listeners and timers. Keep speed controls out of the shipped game.

The entry point initially exposed no cleanup for isolated journeys. The Basic journey now passes with a deterministic clock and releases the active owner after the test.

Mid and Advanced journeys passed twice with the real controls, owner lifecycle, simulated clock and isolated saves. A fourth journey covers reset from Settings. Full garage run passed all 65 tests.

## IGS-44 | Name and document interface areas

Requires the UI changes in IGS-39–42. Include relevant documentation with each independently delivered PR before handoff.

- [x] Create `practice/04-Idle-Garage-Simulator/docs/UI-Reference.md` for players and maintainers. Map stable names to visible labels, purpose, controls, saved state and source locations. Include the header, About, warnings, return report, metrics, toolbar, pinned area, upgrades, traffic report, floor list, summary, queue, parking layout, inspector and effects.
- [x] Link from the [player README](../../../../practice/04-Idle-Garage-Simulator/README.md). Check names against markup and live controls. Verify relative links, navigation and examples. Run DocFX for site changes and record warnings.

Linked the area reference from the player README. Compared the names with markup and dynamic controls and verified 49 relative links.

Updated design and systems tables to match the JSON profiles. All 51 relative targets resolved. DocFX passed with zero warnings and errors. The local game returned HTTP 200 with Settings.

## IGS-45 | Playtest the updated garage

Requires IGS-43 and IGS-44. Record garage tests, scoped lint, formatting, build evidence and any gaps before handoff. Keep this checkpoint In progress once started until the player accepts.

1. Learn how display choices affect earnings. Ask one prediction before sharing the result. What happens to income when all floors are collapsed?
2. From `practice/` with Node 24 and dependencies installed, run `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Open `http://127.0.0.1:5173/04-Idle-Garage-Simulator/` in a fresh private window.
3. Open About and return using the keyboard. Before earning 100 coins, try Add space. Expect no purchase or debit. After reaching 100 coins, buy one space and check for five bays.
4. Pin the metrics and both management panels. Collapse all floors, check parked and waiting icons, then reload and expand all. Check the saved layout, changing decimal values, focus and reachability at 320px and desktop widths.
5. In that private test session only, open Settings and expand Developer tools. Grant 25,000 coins, buy two floors and check the Premium label after reload. Force a VIP car on floor 3. Check for the visitor in the lot or queue. Cancel a progress reset and verify the floors remain. Confirm a reset only with disposable test progress and verify one four-bay floor and unchanged display settings.
6. Close the private window and stop the test server with Ctrl+C if you started it. Record confusing labels, clipping, unexpected balance changes and any reproducible issues. Pause for player feedback and explicit acceptance. Human PR approval remains separate.

Node 24 via VS Code ran all 65 garage tests, scoped ESLint, Prettier and the standard production build successfully. The emitted entry bundle and a clean isolated build excluded debug controls. The local development modules returned HTTP 200. Crashpad logged access denied without failing the commands. TypeScript covers React only. No screenshots were taken and browser automation was skipped. Awaiting the player's prediction, viewport and keyboard feedback, and explicit acceptance.
