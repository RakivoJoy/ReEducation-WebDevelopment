# Idle Garage Simulator | Progression and automation

> **Done · 2026-12-26** — The developer waived the remaining IGS-38 manual checkpoint for archival. Earlier instructions and unchecked items below are historical. No additional testing or PR approval is implied.

Make a growing garage easy to manage, give each floor a trade-off and let players delegate purchases. Keep tuning accessible to someone who edits numbers without writing JavaScript.

The [previous playtest](TODO-idle-garage-5.md) remains open. Respect the [handover](../../../../practice/04-Idle-Garage-Simulator/handovers/003-playtest.md) until the player accepts IGS-30 or explicitly authorizes proceeding separately. After plan approval Codex owns implementation, tests and documentation. The player owns the final quiz and playtest. PR approval remains separate.

## Prioritization

ICE = Impact × Confidence × Ease, each scored 1–10. Follow prerequisites before scores. Ready means technically independent once the common approval gate clears. Work one ticket at a time.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-31 | Expose editable game settings | 10 | 9 | 7 | 630 | Done |
| IGS-32 | Scale and round upgrade prices | 9 | 9 | 8 | 648 | Done |
| IGS-33 | Give floors distinct traffic patterns | 9 | 7 | 6 | 378 | Done |
| IGS-34 | Show live income on every floor | 8 | 10 | 9 | 720 | Done |
| IGS-35 | Save dashboard layout and floor order | 9 | 9 | 7 | 567 | Done |
| IGS-36 | Automate online purchases and expansion | 10 | 8 | 5 | 400 | Done |
| IGS-37 | Document play and tuning | 8 | 9 | 8 | 576 | Done |
| IGS-38 | Review the growing garage | 10 | 9 | 8 | 720 | Done |

For each change record the failing test, smallest passing fix and regression evidence under its ticket. Proposed defaults below are tuning starting points. Keep the existing save key and support existing version 1 saves.

## IGS-31 | Expose editable game settings

- [x] Add plain JSON under the simulator's `config/` folder. Separate economy and auto-buy, floor profiles and traffic, and player defaults. Use explicit units such as seconds, coins and percentages. Keep saved preferences separate from defaults.
- [x] Route the game and balance CLI through the same validated settings. Include base costs, growth, rounding, VIP payouts, arrival and stay ranges, vehicle odds, automation cadence and layout defaults. Keep stable vehicle IDs and save invariants intact.
- [x] Demonstrate a one-number edit in a test. Reject invalid ranges, missing profiles, inconsistent odds and unsafe values with a useful file and field diagnostic before writing saves. Verify the production build and CLI both read the settings.

The configuration test failed on the missing module, then passed with validated JSON. Next connect the existing game and CLI consumers.

Six focused tests passed. The balance CLI engine ran all three strategies. The production builder passed with an isolated output directory after Windows denied the default dist path.

## IGS-32 | Scale and round upgrade prices

Requires IGS-31. Compare the same number of previous purchases on each floor.

- [x] Keep the existing within-floor growth for spaces and VIP conversions. Multiply by 1 on floors 1–3, then by 1.5 per additional floor through 6 and 1.65 per floor thereafter, carrying forward the floor 6 multiplier. Keep the separate escalating floor unlock curve configurable.
- [x] Round the final price up once. Proposed increments are 25 below 500 coins, 50 below 1,000, 100 below 10,000 and 1,000 thereafter. Exact multiples stay unchanged. Test boundaries and avoid floating-point overcharges.
- [x] First extra spaces on floors 1–7 cost 100, 100, 100, 150, 225, 350 and 600 coins. The first VIP conversion costs 750 on floor 3 and 1,200 on floor 4. Check display, charged amount, insufficient funds, full floors and numeric overflow.

The floor test first returned 100 on every floor. All five purchase, control and balance tests passed after scaling and rounding.

## IGS-33 | Give floors distinct traffic patterns

Requires IGS-31. Use stable floor numbers regardless of display order.

- [x] Start with the existing mixed traffic. Rotate configurable specialties from floor 2. Try Express with faster arrivals and shorter stays, Premium with more VIPs and longer arrival gaps, and Freight with more large vehicles that pay more but need contiguous bays.
- [x] Show the specialty and explain its advantage and cost in the UI. Ensure every future floor has a profile. Preserve existing occupants and pending events on reload.
- [x] Test seeded arrivals, vehicle mix, payouts, queue pressure and frame independence. Compare income and lost customers at equal capacity against mixed traffic and record any dominant profile.

The missing profile lookup failed first. Five tests passed after wiring the simulation. Seed 42, four bays each, one hour sampled every second gave Mixed 4.27 coins/s and 685 lost, Express 4.44 and 1188, Premium 5.21 and 307, Freight 4.21 and 752. Premium led on both measures in this sample.

The floor DOM test passed with the profile name, description and retained focus.

## IGS-34 | Show live income on every floor

- [x] Show coins per second in each expanded or collapsed floor heading. Use the same parked vehicle rates as the garage total, including both VIP bonuses. Count multi-bay vehicles once.
- [x] Verify zero income, arrivals, departures and conversions. Sum unrounded floor rates to the dashboard total. Refresh without moving focus or reopening floors.

The heading initially lacked the zero rate. Four tests passed for headings, shared rates, bonuses and departures.

## IGS-35 | Save dashboard layout and floor order

Requires IGS-31 and IGS-34.

- [x] Place Garage Upgrades and Traffic Report above all floors. Make each independently collapsible and optionally sticky. Keep controls keyboard accessible and content reachable at 320px and desktop widths with both pinned.
- [x] Offer lowest or highest floor first. Insert new floors accordingly. Retain the selected purchase target, correct price and focus through sorting. Never reorder simulation state.
- [x] Restore order, pins, panel expansion and individual floor expansion after reload. Test older saves, invalid preferences and unavailable storage without losing progress.

Layout import failed first. Stable floor identifiers now route effects and preserve collapse state. Floor and motion tests passed.

Six focused tests passed, including pinning, invalid preferences, sorting and restoration. Sticky content is capped at 46% of viewport height. Physical viewport checks remain for final verification.

## IGS-36 | Automate online purchases and expansion

Requires IGS-31–35. Prefer a short deterministic rule over an optimizer.

- [x] Put an accessible Auto-buy toggle beside Effects. Default off. Save the choice and reserve. Only the visible owner may buy. Skip offline catch-up, hidden tabs, shutdown ticks and replay of missed decisions.
- [x] Earmark 25% of new online earnings while enabled for the next floor. Carry fractions forward. This is part of the wallet. Manual purchases remain possible and clamp the reserve to the remaining balance. Test 400 coins earned from zero with a 100-coin reserve before spending.
- [x] At each configured interval buy at most once. Buy the next floor when fully reserved or when all upgrades are exhausted and funds suffice. Reset the reserve after expansion. Otherwise spend only unreserved coins.
- [x] Rotate among floors with affordable upgrades. On a busy floor with a queue prefer space, otherwise prefer a VIP conversion on an occupied bay. Fall back to the cheapest legal option on that floor. Use stable ties and the manual purchase validation path.
- [x] Keep the decision function separate from execution so future profiles can replace it. Test configurable savings, fair rotation, newly unlocked floors, capped upgrades, toggle changes, reload, tab transfers and zero offline purchases. Compare seeded expansion times with automation off and on.

Auto-buy tests failed on the missing module. Five tests now pass for purchase validation, fractional savings, rotation, caps and expansion.

Live integration initially kept four bays after the first decision. All 50 garage tests passed after wiring the owner timer and toggle. Seed 42 expanded at 1,416 seconds with automation and stayed on floor 1 after two hours without purchases.

## IGS-37 | Document play and tuning

Requires the behavior delivered in IGS-31–36. Include relevant documentation in each independently delivered PR before handoff.

- [x] Update the [player README](../../../../practice/04-Idle-Garage-Simulator/README.md), project design and systems pages, and [maintainer guide](../../../../practice/04-Idle-Garage-Simulator/docs/idle-garage-simulator.md). Explain floor trade-offs, prices, layout, online savings and old saves. Give non-coders a file map, valid ranges, a 25% to 30% example, rebuild steps and rollback.
- [x] From `practice/` run `npm run test:garage`, scoped ESLint and Prettier checks and `npm run build:project -- garage`. TypeScript covers React only. Verify documented examples, links and navigation. Build DocFX for site changes and record warnings and skipped checks.

Player and maintainer instructions updated. DocFX passed with zero warnings and errors. The tuning anchor and navigation entry exist. The 120-second guide example returned 519.836 coins.

All 27 relative link targets resolved. Garage verification used VS Code Node 24.22.3 because npm was absent from PATH. All 50 tests, scoped ESLint and Prettier passed. Production buildPage succeeded in node_modules/.garage-check after dist access failed. Type checking excludes this project.

## IGS-38 | Review the growing garage

Requires IGS-37. Keep In progress once started until explicit player acceptance.

1. Learn how the reserve affects expansion. Ask one prediction before sharing results. With 25% reserved and 400 coins newly earned, how much may auto-buy spend on upgrades?
2. From `practice/` run `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Open `http://127.0.0.1:5173/04-Idle-Garage-Simulator/` in a fresh private window. Leave auto-buy off. Try Add space before earning 100 coins. Expect no purchase or debit.
3. Pin Garage Upgrades, collapse Traffic Report and choose highest first. Enable auto-buy. Watch purchases until floor 2 opens. Expect it above floor 1 with a different specialty. Collapse a floor and confirm its live income remains visible.
4. Reload and verify layout and balance continuity. Hide the tab for 30 seconds. On return check the offline report and automated purchase evidence for the hidden interval. Disable auto-buy and confirm manual upgrades still work.
5. Close the private window and stop the server with Ctrl+C. Record pacing, readability, unexpected purchases and reproducible issues. Pause for player feedback and explicit acceptance. Keep PR review separate.

**Playtest feedback** — With four floors and 3,961,734.38 coins, the old rule counted only 1,237.46 toward expansion. The regression test reproduced the shortfall. Six focused tests passed after using the configured share of current cash as a minimum on enabled live ticks. Keep larger accrued savings and buy at most once per interval.

Updated the displayed reserve rule and player documentation. All 51 garage tests, scoped lint, formatting, relative links and the isolated production build passed.

The player requested a single floor order button. The missing button failed the DOM test first. Both layout and control tests passed with keyboard focus retained and the arrow restored after reload.

Collapsed headings initially lacked the parked bus in the regression test. They now show each parked vehicle once and update the waiting queue in order. All 52 garage tests, lint, formatting, relative links and the isolated production build passed.

**Completion evidence** — The local game page, main module, auto-buy module and economy settings returned HTTP 200 with the new controls and configuration. Automatic approval review blocked headless browser measurements. During the playtest check that both pinned panels remain usable at 320px and desktop widths with Tab, Enter and Space. Awaiting the player's prediction, feedback and explicit acceptance. IGS-30 remains separate.
