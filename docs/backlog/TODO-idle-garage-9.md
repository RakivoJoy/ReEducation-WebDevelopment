# Idle Garage Simulator | Prototype wrap-up

Proposed only. Wait for player approval before implementation. Keep the [previous playtest](TODO-idle-garage-8.md#igs-59--playtest-and-review-evidence) open. Combine outstanding observations into one final session, with separate acceptance decisions.

**Learning goal** — Explain how fare growth, spending and time away affect the wait for the next floor. Save one prediction for IGS-69.

**Ownership** — After approval Codex handles tests, implementation, documentation and verification. The player chooses pacing and accepts the final playtest. Human PR review remains separate. No publishing or changes to other games.

## Decisions for the player

- Which price appeared in New floor with six floors owned, and in which build? Record the displayed coins, wallet, income, auto-buy state and time away. The reported 2.6 billion differs from the local formula. At 300 coins/s from zero, 2.6 billion takes about 100 days and 2,626,094 takes about 2 h 26 min before spending.
- Proposed pacing after the tutorial through floor 10, including the 6 to 7 transition. Offer a useful small purchase within each hour and a new floor within 24 hours of the last one. Should these be deadlines or typical waits? Which floor should end the measured range?
- Should both a visible auto-buy game and a daily return qualify? Should an automatic purchase count as the hourly choice? Proposed default is to leave a manual choice available and protect expansion savings.
- Should Access prices, effects or both grow? Proposed default is higher prices from floor 2 onward and bounded benefits. Keep specialty purchases manual.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. All work is blocked on plan approval. Then respect dependencies before score. Work one ticket at a time. Split large tickets into independently verified commits, updating the owning ticket with evidence each time.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-60 | Reproduce the expansion wait | 10 | 9 | 8 | 720 | Blocked |
| IGS-61 | Group scripts by responsibility | 8 | 9 | 5 | 360 | Blocked |
| IGS-62 | Keep reports inside the project | 7 | 9 | 7 | 441 | Blocked |
| IGS-63 | Grow earnings and Access by floor | 10 | 8 | 6 | 480 | Blocked |
| IGS-64 | Give each specialty a distinct purchase | 9 | 7 | 5 | 315 | Blocked |
| IGS-65 | Tune hourly choices and daily expansion | 10 | 7 | 5 | 350 | Blocked |
| IGS-66 | Automate metrics and align navigation | 8 | 9 | 8 | 576 | Blocked |
| IGS-67 | Diagnose Lighthouse failures | 7 | 8 | 8 | 448 | Blocked |
| IGS-68 | Publish lessons and system diagrams in DocFX locally | 9 | 9 | 7 | 567 | Blocked |
| IGS-69 | Run one final player review | 10 | 9 | 8 | 720 | Blocked |

## Backlog items

### IGS-60 | Reproduce the expansion wait

- [ ] Trace config, quote, display, debit and income units using a six-floor fixture. Local shop math gives ceil(5,000 × 3.5⁵) coins, stored as 2,626,094,000 millicoins. Check build differences before attributing the report to units. Record any unresolved mismatch.
- [ ] Compare seeds 42–51 from identical states with saving only, manual upgrades, visible auto-buy and a 24-hour return. Record gross income, purchases, reserve, wallet, first affordable time and actual purchase separately. Include the current ten-second offline sample and zero-income case. Preserve baseline evidence.

### IGS-61 | Group scripts by responsibility

- [ ] After IGS-60, record the decision in docs/ADR. Use plain JavaScript with src/game for simulation and economy, src/ui for DOM, src/platform for storage and browser events, and src/main.js for wiring. Keep Node tools in tools/ and tests beside their modules. The same rules can run in benchmarks without a browser. Extra presenter or binding layers add little here.
- [ ] Move one group at a time. Update imports, config paths, HTML, scripts, workflow paths and documentation links together. Preserve save compatibility, public commands, test discovery, seed results and development-only controls. Verify the build after each group.

### IGS-62 | Keep reports inside the project

- [ ] After IGS-61, use practice/04-Idle-Garage-Simulator/artifacts/ for benchmark output, history and dashboard regardless of working directory. Update ignore rules, formatting exclusions, workflow uploads and guide examples. Preserve existing reports and allow importing old JSON.
- [ ] Verify empty history, two comparable runs and direct opening of index.html offline. Check generated data stays out of Git and published assets. Check workflow paths locally without running hosted jobs.

### IGS-63 | Grow earnings and Access by floor

- [ ] After IGS-60 and IGS-61, test a higher payout for the same visit one floor up. Apply configurable growth once, including VIP combinations. Compare live, offline and dashboard figures. Check rounding, late-floor limits and safe integer arithmetic.
- [ ] Signs and cover currently share prices across floors 1–3, then increase. Verify strictly increasing quotes from floor 1 after rounding, agreed effects, exact debits, insufficient funds, repeat purchases and save reload.

### IGS-64 | Give each specialty a distinct purchase

- [ ] After IGS-63, propose one new repeatable, capped upgrade per type. Examples include Mixed parking meters, Express fast checkout, Premium concierge, Freight loading crews, Commuter passes, Overnight security and Festival event tickets. Define a measurable benefit and cost for each, including variants.
- [ ] Show the selected floor's benefit, level, next price and cap. Test wrong specialty, unaffordable purchase, isolation between floors, old saves and reload. Verify each benefit under matched traffic. Update UI-05 and player help.

### IGS-65 | Tune hourly choices and daily expansion

- [ ] After IGS-64, repeat IGS-60 under the approved pacing rules. Measure the longest gap between meaningful affordable upgrades and between floors, by seed and play style. Report capped choices and missed deadlines explicitly.
- [ ] Compare the current 25% reserve with an expansion-first policy. Adjust only demonstrated bottlenecks. Verify no double spending, offline purchases or hidden-tab purchases. Record before/after waits and any changes to offline estimation. Keep early progression playable.

### IGS-66 | Automate metrics and align navigation

- [ ] After IGS-61, show full UI-03 metrics at the top, stick and compact as the bar reaches the viewport edge, then restore on return. Remove redundant metrics pin controls and handle old preferences. Preserve independent panel pins.
- [ ] Move UI-02 About and Settings to the right of the blue header above the yellow line. Test narrow and wide layouts, scrolling both ways, keyboard focus, zoom and overlap. Update the interface reference in each UI change.

### IGS-67 | Diagnose Lighthouse failures

- [ ] After IGS-66 and IGS-65, record the tested build, URL, failed requests, console errors and audit results. Compare a clean production preview with development. Fix underlying errors and retain useful diagnostics. If the icon is missing, use a local car emoji SVG and verify the deployment path.
- [ ] Check the origin's /robots.txt status and content. A 404 is acceptable. Identify any host-level issue separately. Repeat the same audit and record remaining findings without promising a perfect score.

### IGS-68 | Document lessons and system diagrams in DocFX

- [ ] After IGS-62, IGS-65 and IGS-67, update player README navigation, UI-Reference, Game-Systems, design decisions and docs/guides/idle-garage-simulator.md. Cover tuning, offline limitations, local dashboard, Vite, architecture and measured lessons for students and maintainers. Include relevant documentation with each independently delivered change.
- [ ] Add Mermaid diagrams for module boundaries and the journey from arrivals through payout, spending, save and resume. Verify guide navigation, links, examples and rendered diagrams. Build DocFX and record warnings and errors.
- [ ] Record garage tests, lint, formatting and isolated build. Explain affected shared consumers before expanding checks for workflow, tooling and publishing changes. Record skips and unresolved risks.

### IGS-69 | Run one final player review

Requires IGS-68. Capture only the local game viewport at major visual changes or at completion, using synthetic data in the project's screenshots/ folder. Include desktop and narrow views at the top and scrolled. Exclude browser chrome, personal data and unrelated tabs.

#### Manual checkpoint verification

1. Learn how spending changes expansion time. Before revealing the matched results, ask which reaches floor 7 first from the same six-floor save, auto-buy or saving every coin. Wait for the player's prediction.
2. With Node 24 and dependencies installed, from practice/ run `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Open http://127.0.0.1:5173/04-Idle-Garage-Simulator/ in a fresh private window. Leave auto-buy off.
3. Before earning 100 coins try Add space. Expect no debit. In Settings → Developer tools grant 5,000,000 coins. Buy five new floors, stopping at six total. Record the seventh quote. Compare signs on floors 1 and 2. Buy a specialty level and reload. Expect only that floor to retain the level.
4. Scroll down and back at desktop and phone widths. Expect compact then full metrics, readable navigation and no overlap. Collapse and expand floors, inspect a bay and verify the shop target. Review queue feel and occupied bays versus vehicles.
5. Enable auto-buy. Compare the recorded manual, automatic and away runs against the agreed limits without waiting a real day. Open the dashboard directly and compare local and hosted samples separately if available. Record missing samples, confusing prices and performance concerns.
6. Close the private window and stop the server with Ctrl+C. Keep the ticket In progress until explicit player acceptance. Record feedback and separate decisions for prior outstanding checks. PR approval remains human-only.
