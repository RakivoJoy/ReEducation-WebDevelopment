# Idle Garage Simulator | Phase 5 of 5 | Stability and delivery

> **Done · 2026-12-26** — The developer waived the remaining IGS-30 manual checkpoint for archival. Earlier instructions and unchecked items below are historical. No additional testing or PR approval is implied.

[Simulation](TODO-idle-garage-1.md) · [Economy](TODO-idle-garage-2.md) · [Interface](TODO-idle-garage-3.md) · [Effects](TODO-idle-garage-4.md) · Delivery

Requires IGS-25. Establish a baseline with the playable game before proposing balance changes. Keep serious tuning for a later decision.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. Respect prerequisites before score.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-26 | Stress long sessions | 10 | 9 | 6 | 540 | Done |
| IGS-27 | Build balance tools | 10 | 9 | 6 | 540 | Done |
| IGS-28 | Verify the game | 10 | 9 | 7 | 630 | Done |
| IGS-29 | Document play and architecture | 10 | 9 | 7 | 630 | Done |
| IGS-30 | Accept the playable garage | 10 | 10 | 9 | 900 | Done |

## Acceptance criteria

- [x] **IGS-26** Run seeded 24-hour, 7-day and 30-day live simulations and a 100-floor stress case separately from offline estimation. Assert bounded queues, non-overlap, valid balances and consistent totals. Report event counts, run time, memory trend, peak effects and retained DOM nodes where measurable.
- [x] **IGS-27** After 26, implement the reproducible experiments below. Test the CLI, invalid inputs, deterministic results and report calculations against small hand-computed cases.
- [x] **IGS-28** After 27, run unit, functional and integration suites, lint, formatting, type checks and production builds. Verify production navigation and absence of preview rewards. Target Desktop Lighthouse 100 for Accessibility and SEO. Record scores or gaps, keyboard results and any skipped checks. Obtain permission before screenshot capture.
- [x] **IGS-29** After 28, complete the documentation below for players and maintainers. Verify examples, links, navigation, DocFX warnings and Mermaid rendering before handoff.
- [ ] **IGS-30** After 29, report automated evidence and remaining issues. Keep In progress until the player explicitly accepts the final playtest. PR approval remains separate.

## IGS-27 experiments

- Run `npm run garage:balance -- --seed 42 --runs 20 --hours 24` in `practice/`. Support configurable seeds, duration, floor count, pricing and purchase strategies without modifying player saves.
- Compare saving for floors, buying spaces first and prioritizing VIP. Report median and percentile ranges for time to first purchases, income, occupancy, lost customers and VIP share. Count unreachable goals separately.
- Compare ten-second estimates with full simulation from identical snapshots across empty, busy, fragmented and VIP-heavy garages. Include zero samples and rare outliers. Report signed bias and absolute errors without dividing by zero.
- Export machine-readable results with seed and settings plus a concise terminal summary. Record a baseline and recommendations. Keep production rates unchanged pending review.

## IGS-29 documentation

- Give players startup, controls, saves, offline limits and navigation in the project README. Add a maintainer walkthrough in `docs/guides/idle-garage-simulator.md` and register it in the guide navigation.
- Draw Mermaid diagrams for vehicle and queue decisions, income and upgrade relationships, module dependencies, and the save, tab handover and resume sequence. Explain each diagram and check its arrows against code.
- Trace a purchase from native event through validation to rendering and saving. Explain ES modules, pure calculations, injected clocks and randomness, event scheduling, derived UI state, storage validation and cleanup with actual code examples and tradeoffs.
- Document test commands, simulation flags, report interpretation and the ten-second approximation. Record significant architecture decisions and consequences in numbered ADRs. Verify the published guide can resolve its links.

## IGS-30 final manual checkpoint

1. Assess whether normal play, expansion and returning feel rewarding. Before leaving the game, estimate what a minute away might earn. No quiz required.
2. From `practice/` run `npm run dev -- --port 5173 --strictPort`. Open `http://localhost:5173/04-Idle-Garage-Simulator/` in a fresh private session. Leave existing saves alone.
3. Try buying a floor at zero, then watch automatic parking and queue departures. Expect rejection without a deduction, followed by rising income. Buy a space, convert a bay and add a floor as funds allow. Check independent queues and prices.
4. Hide the tab for 60 seconds. Compare the summary with the estimate, dismiss and reload. Expect a single credit. Open a second tab and check it cannot double income. Try the shop by keyboard with motion disabled.
5. Record pacing, readability, any repeatable failures and an accept or revise decision. Close private windows and stop Vite with Ctrl+C. Pause for player acceptance here only.

**Evidence** — Phase 5 planned under IGS-00. See ticket evidence below.

IGS-26 — Run bounded live simulations after missing module failure with hourly invariants.

IGS-26 — Verify 1d 7d 30d and 100 floors for 60s with 57886 405191 1735574 and 3135 events in 155 880 3626 and 294 ms.

IGS-27 — Check deterministic strategies invalid inputs and median after missing experiment failure.

IGS-27 — Correct synthetic timers after zero sample returned income and pass regression.

IGS-27 — Export 60 live and 120 offline runs with median first buys at 35s space 185s VIP and 1167.5s floor.

IGS-28 — Restore original ICE scores and reconcile all phase status columns with checklists.

IGS-28 — Verify 94 tests lint format types build six routes and preview exclusion with Lighthouse unavailable.

IGS-29 — Record simulation ownership and storage tradeoffs.

IGS-29 — Publish local guide navigation and verify four Mermaid renders with zero DocFX warnings.

IGS-29 — Relocate linked game references together and repair handover paths.

IGS-29 — Add player instructions and verify 45 local Markdown links.

IGS-30 — Preserve preapproval handover and open player acceptance checkpoint.

IGS-30 — Record evidence and remaining human checks without accepting playtest.
