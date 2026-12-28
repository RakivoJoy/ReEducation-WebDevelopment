# Idle Garage Simulator | Prototype wrap-up

> **Done · 2026-12-26** — The developer waived the remaining IGS-69 manual checkpoint for archival. Earlier instructions and unchecked items below are historical. No additional testing or PR approval is implied.

Approved for implementation. Keep the [previous playtest](TODO-idle-garage-8.md#igs-59--playtest-and-review-evidence) open. Combine outstanding observations into one final session, with separate acceptance decisions.

**Learning goal** — Explain how fare growth, spending and time away affect the wait for the next floor. Save one prediction for IGS-69.

**Ownership** — After approval Codex handles tests, implementation, documentation and verification. The player chooses pacing and accepts the final playtest. Human PR review remains separate. No publishing or changes to other games.

## Approved direction

Offline-first. Aim for roughly a day between late floors through 99 based on sampled average income. Floor 100 may take longer. No hard timers. Preserve expansion savings during live auto-buy. Credit only earnings while away. Combine floor and vehicle value growth with purchased improvements. Offer leveled Access, generic and specialty choices. The reported billion-coin quote remains unconfirmed.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. After approval, respect dependencies before score. Work one ticket at a time. Split large tickets into independently verified commits, updating the owning ticket with evidence each time.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-60 | Reproduce the expansion wait | 10 | 9 | 8 | 720 | Done |
| IGS-61 | Group scripts by responsibility | 8 | 9 | 5 | 360 | Done |
| IGS-62 | Keep reports inside the project | 7 | 9 | 7 | 441 | Done |
| IGS-63 | Grow earnings and Access by floor | 10 | 8 | 6 | 480 | Done |
| IGS-64 | Give each specialty a distinct purchase | 9 | 7 | 5 | 315 | Done |
| IGS-65 | Tune hourly choices and daily expansion | 10 | 7 | 5 | 350 | Done |
| IGS-66 | Automate metrics and align navigation | 8 | 9 | 8 | 576 | Done |
| IGS-67 | Diagnose Lighthouse failures | 7 | 8 | 8 | 448 | Done |
| IGS-68 | Publish lessons and system diagrams in DocFX locally | 9 | 9 | 7 | 567 | Done |
| IGS-69 | Run one final player review | 10 | 9 | 8 | 720 | Done |

## Verification record

- IGS-60. Baseline seed 42, four bays each, averaged 25 coins/s across six floors. The prior 2,626,094 coin quote took 29.22 hours at that rate. The reported billion-coin display was not reproduced. The current six-floor browser fixture shows 933,120.00 coins.
- IGS-61 and IGS-62. See [module decision](../../../../practice/04-Idle-Garage-Simulator/docs/ADR/002-garage-modules.md). Moved related modules and their callers together. Generated the viewer with empty history, then copied two existing reports without removing the originals. Chrome opened the file directly and displayed two comparable rows. Hosted jobs were not run.
- IGS-63 and IGS-64. First failures showed equal 400 coin sign quotes and equal 4 coin/s rates on adjacent floors. Tests cover 100 floors, all seven specialties, limits, reload and legacy saves. Chrome retained Concierge level 1 on floor 3 after reload.
- IGS-65. See [measurements and formula](../../../../practice/04-Idle-Garage-Simulator/docs/garage-case-study.md). Ran four modes for seeds 42–51. Hold the comparison for the prediction. The approved offline-first sample replaces a hard hourly guarantee. At 98 floors, the first signs on the new floor cost 39,200 coins against roughly 14,425 coins/s. Small choices can be exhausted early. No claim of an hourly purchase for every save.
- IGS-66. Red test found no automatically docked metrics. Chrome 159 checked 1280 and 390 CSS pixels wide, scroll 0 → 550 → 0. Metrics reached top 0 and returned. Corrected white-on-white navigation after visual inspection. Five synthetic screenshots are in the garage screenshots folder.
- IGS-67. Lighthouse 13.9.1 on the isolated build at http://127.0.0.1:54979/ scored 100 for performance, accessibility, best practices and SEO. Console audit passed. Robots returned 404 and the audit was not applicable. Original error source unconfirmed. No deployed audit.
- IGS-68. Garage 86 tests passed. Shared publishing paths prompted 25 publishing tests, all passed. Scoped ESLint, Prettier and production build passed. No React type check applies. DocFX produced zero warnings and errors. Chrome rendered four SVG diagrams. Relative links checked.
- IGS-69. Player prediction, manual feedback and acceptance pending. The initial wrap-up is recorded through 070ef09.

## Backlog items

### IGS-60 | Reproduce the expansion wait

- [x] Trace config, quote, display, debit and income units using a six-floor fixture. Local shop math gives ceil(5,000 × 3.5⁵) coins, stored as 2,626,094,000 millicoins. Check build differences before attributing the report to units. Record any unresolved mismatch.
- [x] Compare seeds 42–51 from identical states with saving only, manual upgrades, visible auto-buy and a 24-hour return. Record gross income, purchases, reserve, wallet, first affordable time and actual purchase separately. Include the current ten-second offline sample and zero-income case. Preserve baseline evidence.

### IGS-61 | Group scripts by responsibility

- [x] After IGS-60, record the decision in docs/ADR. Use plain JavaScript with src/game for simulation and economy, src/ui for DOM, src/platform for storage and browser events, and src/main.js for wiring. Keep Node tools in tools/ and tests beside their modules. The same rules can run in benchmarks without a browser. Extra presenter or binding layers add little here.
- [x] Move related modules together. Update imports, config paths, HTML, scripts, workflow paths and documentation links together. Preserve save compatibility, public commands, test discovery, seed results and development-only controls. Verify the integrated build.

### IGS-62 | Keep reports inside the project

- [x] After IGS-61, use practice/04-Idle-Garage-Simulator/artifacts/ for benchmark output, history and dashboard regardless of working directory. Update ignore rules, formatting exclusions, workflow uploads and guide examples. Preserve existing reports and allow importing old JSON.
- [x] Verify empty history, two comparable runs and direct opening of index.html offline. Check generated data stays out of Git and published assets. Check workflow paths locally without running hosted jobs.

### IGS-63 | Grow earnings and Access by floor

- [x] After IGS-60 and IGS-61, test a higher payout for the same visit one floor up. Apply configurable growth once, including VIP combinations. Compare live, offline and dashboard figures. Check rounding, late-floor limits and safe integer arithmetic.
- [x] Signs and cover currently share prices across floors 1–3, then increase. Verify strictly increasing quotes from floor 1 after rounding, agreed effects, exact debits, insufficient funds, repeat purchases and save reload.

### IGS-64 | Give each specialty a distinct purchase

- [x] After IGS-63, propose one new repeatable, capped upgrade per type. Examples include Mixed parking meters, Express fast checkout, Premium concierge, Freight loading crews, Commuter passes, Overnight security and Festival event tickets. Define a measurable benefit and cost for each, including variants.
- [x] Show the selected floor's benefit, level, next price and cap. Test wrong specialty, unaffordable purchase, isolation between floors, old saves and reload. Verify each benefit under matched traffic. Update UI-05 and player help.

### IGS-65 | Tune hourly choices and daily expansion

- [x] After IGS-64, repeat IGS-60 under the approved pacing rules. Use sampled income to estimate floor waits through 99 and the longer final unlock. Record limits of the hourly estimate.
- [x] Keep the 25% reserve and compare expansion-first automation with saving and manual investment. Adjust only demonstrated bottlenecks. Verify no double spending, offline purchases or hidden-tab purchases. Record before/after waits and any changes to offline estimation. Keep early progression playable.

### IGS-66 | Automate metrics and align navigation

- [x] After IGS-61, show full UI-03 metrics at the top, stick and compact as the bar reaches the viewport edge, then restore on return. Remove redundant metrics pin controls and handle old preferences. Preserve independent panel pins.
- [x] Move UI-02 About and Settings to the right of the blue header above the yellow line. Test narrow and wide layouts, scrolling both ways, keyboard focus, zoom and overlap. Update the interface reference in each UI change.

### IGS-67 | Diagnose Lighthouse failures

Final check on 650aa40. Lighthouse Performance reached 88 with 3.9 s LCP on http://127.0.0.1:5173/04-Idle-Garage-Simulator/. All 146 practice tests and formatting passed. The local dashboard showed 070ef0980f and 650aa40525 as comparable runs. At 100 × 24, frame p95 stayed at 16.7 ms and estimated FPS stayed at 96.2. Draw p95 moved from 5.0 to 5.1 ms and update p95 from 57.4 to 62.7 ms. Two runs cannot establish a trend.

Bay inspection emitted two DOM mutations for an unchanged single bay. The regression test now observes zero writes on repeated draws before and after selection. Garage tests passed (87), along with scoped lint and build. Repeat the performance measurements on the committed revision.

The Vite regression test initially found React refresh on both pages. Scoped the injection away from the garage while retaining the React page preamble. The same development audit reached 87 with 4.1 s LCP. All 145 practice tests, lint, formatting, type checking and build passed.

The combined publication test failed on the inline garage icon. Verify embedded SVG content separately and keep checking relative paths and file existence for all linked assets. The earlier publishing result preceded the favicon change.

Follow-up baseline on 070ef09. The player reported 81 on the Vite development route. Lighthouse 13.9.1 scored 84 there with 4.6 s LCP and a 119,262 byte React refresh request. Saved the four-scenario dashboard benchmark. At 100 floors with 24 bays each, median draw p95 was 5.0 ms and frame p95 was 16.7 ms. Verify the shared plugin scope, then reduce redundant bay updates and remeasure.

- [x] After IGS-66 and IGS-65, record the tested build, URL, failed requests, console errors and audit results. Check a clean production preview and the development game. Fix underlying errors and retain useful diagnostics. If the icon is missing, use a local car emoji SVG and verify the deployment path.
- [x] Check the origin's /robots.txt status and content. A 404 is acceptable. Identify any host-level issue separately. Run the local audit and record remaining findings without promising a perfect score.

### IGS-68 | Document lessons and system diagrams in DocFX

- [x] After IGS-62, IGS-65 and IGS-67, update player README navigation, UI-Reference, Game-Systems, design decisions and docs/guides/idle-garage-simulator.md. Cover tuning, offline limitations, local dashboard, Vite, architecture and measured lessons for students and maintainers. Include relevant documentation with each independently delivered change.
- [x] Add Mermaid diagrams for module boundaries and the journey from arrivals through payout, spending, save and resume. Verify guide navigation, links, examples and rendered diagrams. Build DocFX and record warnings and errors.
- [x] Record garage tests, lint, formatting and isolated build. Explain affected shared consumers before expanding checks for workflow, tooling and publishing changes. Record skips and unresolved risks.

### IGS-69 | Run one final player review

Requires IGS-68. Capture only the local game viewport at major visual changes or at completion, using synthetic data in the project's screenshots/ folder. Include desktop and narrow views at the top and scrolled. Exclude browser chrome, personal data and unrelated tabs.

#### Manual checkpoint verification

1. Learn how spending changes expansion time. Before revealing the matched results, ask which reaches floor 7 first from the same six-floor save, auto-buy or saving every coin. Wait for the player's prediction.
2. With Node 24 and dependencies installed, from practice/ run `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Open http://127.0.0.1:5173/04-Idle-Garage-Simulator/ in a fresh private window. Leave auto-buy off.
3. Before earning 100 coins try Add space. Expect no debit. In Settings → Developer tools grant 5,000,000 coins. Buy five new floors, stopping at six total. Record the seventh quote. Compare signs on floors 1 and 2. Buy a specialty level and reload. Expect only that floor to retain the level.
4. Scroll down and back at desktop and phone widths. Expect compact then full metrics, readable navigation and no overlap. Collapse and expand floors, inspect a bay and verify the shop target. Review queue feel and occupied bays versus vehicles.
5. Enable auto-buy. Compare the recorded manual, automatic and away runs against the agreed limits without waiting a real day. Open the dashboard directly and compare local and hosted samples separately if available. Record missing samples, confusing prices and performance concerns.
6. Close the private window and stop any server you started with Ctrl+C. Keep the ticket In progress until explicit player acceptance. Record feedback and separate decisions for prior outstanding checks. PR approval remains human-only.
