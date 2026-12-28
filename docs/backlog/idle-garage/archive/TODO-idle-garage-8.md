# Idle Garage Simulator | Traffic, dashboard and performance

> **Done · 2026-12-26** — The developer waived the remaining IGS-59 manual checkpoint for archival. Earlier instructions and unchecked items below are historical. No additional testing or PR approval is implied.

Keep expanded garages busy while preserving the character of each floor. Give players useful infrastructure choices and make performance changes measurable. This is a proposed plan. The [previous playtest](TODO-idle-garage-7.md) remains separate.

## Evidence and decisions

The player predicted that adding bays without increasing arrivals would lower occupancy and drain queues. Premium already admits regular vehicles. Its VIP probability is a separate roll. At 24 bays a Gala floor has the same 5–9 second arrival gaps as at four bays. A large vehicle also needs neighboring spaces on one side of the lane.

Baseline from seeds 42–51, seven floors per garage, five minutes of warm-up and one simulated hour sampled every second. Each run held capacity fixed, with auto-buy off. Values are rounded. Variant counts differ because each game rolls its own specialties. A displayed zero may mean very rare queues.

| Specialty | Runs per capacity | Occupied at 4 bays | At 12 bays | At 24 bays | Time with a queue at 24 bays |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mixed | 10 | 98% | 95% | 71% | 7% |
| Express | 10 | 98% | 97% | 75% | 14% |
| Premium Gala | 3 | 93% | 69% | 36% | 0% |
| Premium Lounge | 4 | 96% | 91% | 56% | 0% |
| Premium Club | 3 | 95% | 82% | 44% | 0% |
| Freight | 10 | 95% | 94% | 85% | 55% |
| Commuter | 10 | 98% | 95% | 53% | 0% |
| Overnight | 10 | 96% | 93% | 83% | 28% |
| Festival Matinee | 4 | 97% | 97% | 95% | 97% |
| Festival Premiere | 6 | 95% | 90% | 55% | 1% |

In a second in-memory experiment at 24 bays, dividing arrival intervals by six gave 97–99% occupancy and queues in virtually every sample. Losses divided by arrivals reached 47–83% across specialties, including 47% for Gala and 73% for Mixed. This ratio counts overflow and expired visitors during the sample window. It is an estimate because some visitors cross the window boundaries. Use proportional scaling as a comparison case. Tune for fewer losses at similar occupancy.

## Prioritization

ICE = Impact × Confidence × Ease, each 1–10. Respect dependencies before scores. Ready means technically independent after plan approval. Codex owns implementation, regression tests and documentation within approved scope. Record the observed failure, passing checks and remaining gaps under each ticket. The player owns the final review.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| IGS-49 | Reproduce demand and measure crowding | 10 | 10 | 8 | 800 | Done |
| IGS-50 | Scale arrivals and adjust queue pressure | 10 | 8 | 5 | 400 | Done |
| IGS-51 | Offer infrastructure upgrades | 8 | 7 | 5 | 280 | Done |
| IGS-52 | Show occupancy in every floor summary | 9 | 10 | 8 | 720 | Done |
| IGS-53 | Group toolbar actions and restore full metrics at the top | 8 | 9 | 7 | 504 | Done |
| IGS-54 | Select the inspected bay in Garage upgrades | 9 | 9 | 8 | 648 | Done |
| IGS-55 | Establish repeatable local measurements | 9 | 8 | 6 | 432 | Done |
| IGS-56 | Read benchmark history in a local dashboard | 8 | 9 | 7 | 504 | Done |
| IGS-57 | Save selected merge and changed nightly results | 8 | 8 | 6 | 384 | Done |
| IGS-58 | Document player controls and benchmark comparisons | 8 | 9 | 8 | 576 | Done |
| IGS-59 | Playtest and review evidence | 9 | 9 | 8 | 648 | Done |

## IGS-49 | Reproduce demand and measure crowding

- [x] Extend the existing balance tools with repeatable 4, 12 and 24 bay cases. Cover every named variant explicitly with matched seeds. Include a live expansion from four to 24 and a warm-up period after expansion.
- [x] Report per-floor occupied bay time divided by available bay time, share of time with a queue, queue length distribution, overflow, expiry, regular and VIP counts, income and next-floor timing. Keep misses separate from occupancy. Verify against a hand-counted multi-bay fixture.

Missing sampler failed first. Hand-counted bay-time fixture and simulation invariants passed. CLI emits matched JSON lines.

## IGS-50 | Scale arrivals and adjust queue pressure

Requires IGS-49. Aim for roughly 95% average occupancy on each specialty after warm-up, without requiring purchases. Treat this as a sustained target. A four-bay floor can only show 0%, 25%, 50%, 75% or 100% at an instant.

- [x] Start with capacity-based demand tuned by specialty. Add bounded feedback that speeds arrivals when occupancy and queues are low and eases off when lines back up. Use simulation time, positive intervals and a cooldown. Preserve seed replay, frame independence, offline bounds, save continuity, normal visitors and specialty differences.
- [x] Proposed initial waiting bands are 1–2 for Premium and Overnight, 2–4 for Mixed and Freight, and 3–5 for Express, Commuter and Festival. Configure them in traffic JSON. Measure against a starting goal of a nonempty queue in at least 75% of samples. Report misses and sustained full queues. Do not invent waiting vehicles or delay eligible parking.
- [x] Compare fixed, proportional and adaptive rules across IGS-49 cases. Flag specialty averages below 93%, repeated saturation, excessive losses or runaway income for tuning. Include 100-floor stress cost and an auto-buy run.

Gala initially measured 36.2% at 24 bays. Added validated queue bands by specialty.

Eleven focused tests passed. Seed 42 at 24 bays reached 95–98% across named variants. Gala at four bays dipped to 92%, Overnight lost 75% there. Flag small-floor losses for playtest. One simulated hour of auto-buy reached three floors. A 100-floor minute took 157 ms locally.

## IGS-51 | Offer infrastructure upgrades

Requires IGS-50. Proposed player-facing category is **Access upgrades** in Garage upgrades (05).

- [x] Prototype per-floor **Wayfinding signs** to attract visitors during quiet periods and **Covered waiting lanes** to extend visitor patience during a rush. Give each a distinct measurable benefit, price, limit and plain-language preview. Test whether improvements remain useful when feedback is active. Drop redundant effects before shipping.
- [x] Tune benefits and prices in JSON. Reject unaffordable and maxed purchases without debiting. Preserve old saves and reset behavior. Start with manual purchases so automation cannot silently redirect savings. Compare occupancy, waits, losses and earnings before and after each upgrade.

Purchases failed before adding access quotes. Seven focused tests passed. Seed 42 Gala at 12 bays earned 17.77/s with 175 losses, signs 18.39/s with 175 losses, cover 17.25/s with 66 losses. Occupancy 94.1%, 94.9%, 94.4% respectively.

Five control and journey tests passed with manual Access upgrades and effect previews. The matched matrix of 144 cases per mode averaged 78.0% fixed, 97.3% linear and 95.6% adaptive occupancy. Seven adaptive cases below 93% warrant observation.

## IGS-52 | Show occupancy in every floor summary

- [x] In areas 07 and 11 show occupied bays, capacity and percentage whether expanded or collapsed. Use **Parked 23/24 bays · 95.8%** and keep **17 vehicles** as a separate count. A bus spanning two bays counts twice for occupancy and once for vehicles.
- [x] Use green at 95–100%, yellow at 80–under 95%, orange at 60–under 80% and red below 60%. Use the unrounded ratio for thresholds. Preserve readable text and contrast. Test empty, boundary, full, arrival, departure and expansion cases alongside income, icons and queue order.

Initial zero occupancy was missing. Thirteen tests passed for multi-bay vehicles, the green threshold, sorting, collapse and live updates.

## IGS-53 | Group toolbar actions and restore full metrics at the top

- [x] Keep Floor order and Collapse all or Expand all adjacent in area 04. Move the flexible gap after the pair and keep them together when wrapping.
- [x] In area 03 display full cards at their natural position. With pinning enabled, switch to compact sticky metrics only after scrolling past that position. Restore full cards on return while remembering the pin preference. Test reverse scrolling, reload, unpinning, both management panels, mobile wrapping, focus and layout jumps.

The restored bar stayed compact at the top. After grouping controls, a positional journey selector hit the wrong button. Scoped it to the toolbar. Six tests passed.

## IGS-54 | Select the inspected bay in Garage upgrades

- [x] Clicking or keyboard-selecting a bay in 09 or 10 sets the floor and bay in 05, refreshes price and availability immediately, and preserves focus. Avoid purchasing or opening a collapsed panel on selection.
- [x] Verify a non-first floor after sorting, unequal floor capacities, an already VIP bay and each half of a spanning vehicle. A subsequent explicit purchase must affect only the selected bay.

The shop kept floor 1 after inspection. Five journeys and the shop test passed after synchronizing targets by stable index.

## IGS-55 | Establish repeatable local measurements

The player's 120 Hz display has an 8.33 ms refresh interval. The local 60 FPS minimum corresponds to 16.67 ms. A measured 120 FPS can hide slower game code. Compare the work per update separately from frame spacing. JavaScript timings exclude deferred browser paint and GPU work. An idle dashboard refreshes roughly four times per second.

- [x] Extend the Node stress tool with versioned JSON. Separately exercise a production build at 1×4, 5×12, 20×24 and 100×24 floors × bays. Fix seeds, viewport, effect state, visible floor count and input sequence. Include scrolling, selection and bulk collapse. Warm up and repeat at least three times.
- [x] Measure simulation throughput, time spent in the 250 ms update and draw callbacks, save/load duration, DOM count and comparable heap samples over time. Distinguish Node heap from browser memory. Report missing metrics explicitly. Heap growth alone cannot establish a leak.
- [x] During visible animation and interaction sample frame intervals at normal display cadence. Report median, p95, long gaps, observed refresh rate and estimated FPS. Budget 16.67 ms per frame for the player's 60 FPS target. Allow timestamp jitter. Exclude hidden periods and flag low refresh or headless results. No busy loop or uncapped rendering. Run any browser automation only with applicable explicit permission.
- [x] Record revision, scenario version, OS, runtime, browser, runner image, hardware class and repetitions without personal identifiers. Keep local and CI baselines separate. Compare matching runs only. Initially warn on a repeatable 20% slowdown against the median of five comparable runs. Mark insufficient history. Never block a merge on these numbers.

The missing comparator failed first. Timing hooks and configurable stress capacity passed focused tests. Repeated slowdowns require five comparable earlier runs.

Warm-up and three Chrome repetitions completed at each size. P95 update time ranged from 0.30 to 59.50 ms. Fixed zero-duration rounding on tiny Node workloads. The 100-floor case exceeded the local frame budget during updates.

## IGS-56 | Read benchmark history in a local dashboard

Requires IGS-55.

- [x] Keep JSON, Markdown and generated interactive HTML under ignored `artifacts/idle-garage/`. Provide a local viewer with file import for extracted CI JSON, filters by scenario and environment, trend lines, sample counts and revision comparisons.
- [x] Exercise missing data, changed versions, malformed imports and mixed environments. Keep benchmark files out of the shipped game. Document local archiving before remote artifacts expire.

Missing validation failed first. Invalid imports, incompatible environments, insufficient history and warning tests passed. Generated offline HTML with local measurements and checked rendering in jsdom.

## IGS-57 | Save selected merge and changed nightly results

Requires IGS-55. Keep the existing verification workflow independent. Explain shared workflow impact before expanding verification.

- [x] Offer manual dispatch, selected merged PRs carrying a proposed `benchmark` label and a nightly check. For scheduled runs compare relevant game, benchmark, dependency and build inputs with the last successful measured revision. Skip unchanged inputs and duplicate runs. Measure the first available baseline when history is missing.
- [x] Use a consistent hosted runner label and runtime. Compare matched environments only. Prefer measuring the baseline and candidate in the same job for noisy comparisons. Keep benchmark warnings advisory. Identify genuine tool failures separately.
- [x] Write a short Markdown job summary and upload compact JSON and Markdown as a uniquely named Actions artifact. Request 90 days or the permitted retention limit. Avoid generated HTML, traces, full saves, repository writes and screenshots. Test changed, unchanged, unmerged, unlabelled, expired-history and warning cases. Obtain separate permission for authenticated GitHub operations and verification.

Missing scheduling module failed first. Three scheduling and comparison tests passed locally. No credentials used. Live triggers, artifact transfers and runner behavior remain unverified pending publication.

## IGS-58 | Document player controls and benchmark comparisons

Requires the relevant features in IGS-49–57. Cover every independently delivered PR before handoff.

- [x] Update the [UI reference](../../../../practice/04-Idle-Garage-Simulator/docs/UI-Reference.md) wireframe, labels and source mappings in each UI change. Update the [player README](../../../../practice/04-Idle-Garage-Simulator/README.md) and [systems guide](../../../../practice/04-Idle-Garage-Simulator/docs/Game-Systems.md) for traffic, upgrades, occupancy and saved preferences.
- [x] Give maintainers reproducible benchmark commands, a sample report, how to retrieve and import runs, retention limits, comparison caveats and cleanup in the [maintainer guide](../../../../practice/04-Idle-Garage-Simulator/docs/idle-garage-simulator.md). Verify links, examples, navigation, DocFX warnings and applicable project checks.

Checked player control terms, access costs, demand and saved behavior against the code. Added the access control to the wireframe.

Checked benchmark commands, results, viewer generation, link targets and guide navigation. DocFX passed with zero warnings or errors. All 73 garage tests and the scoped production build passed.

## IGS-59 | Playtest and review evidence

Requires IGS-58. Keep In progress once started until the player accepts. Human PR approval remains separate.

1. Learn to distinguish occupied bays from parked vehicles. Ask one prediction before sharing results. How many bays and vehicles should a two-bay bus add to an empty floor?
2. From `practice/` with Node 24 and installed dependencies run `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Open `http://127.0.0.1:5173/04-Idle-Garage-Simulator/` in a fresh private window. Leave auto-buy off.
3. Before earning 100 coins try Add space. Expect no debit. In Settings use local Developer tools to grant 25,000 coins, then buy two floors. Compare the third floor with the first. Collapse and expand all, inspect a bay on floor 3 and check the matching shop target before buying. Pin metrics, scroll down and return to the top.
4. Compare the controlled occupancy report with live impressions. In the local viewer load one local and one hosted JSON result. Expect separate comparison groups and a clear message for missing history. Record readability, queue feel, lost visitors, upgrade usefulness and performance warnings.
5. Close the private window and stop the test server if you started it. Keep wanted reports in the ignored folder. Pause for player feedback and explicit acceptance.
