# Idle Garage Simulator systems

Read the [decision log](Game-Design-Decisions.md) for what the player chose. The [game design](Game-Design-Document.md) explains the experience. The [JSON files](../config/) define the current tuning.

## Vehicle data

The large-vehicle roll selects uniformly from vehicles needing at least two bays. Its probability is 50% on Freight, 40% on Festival, 10% on Overnight and zero elsewhere. For all other rolls pick a tier first, then a vehicle within it. Roll VIP independently. Store a stable ID, display glyph, accessible name, tier, size and base coins per second. The table shows the default tier distribution.

| Tier           | One bay                    | Two bays                | Three bays                       | Four bays |
| -------------- | -------------------------- | ----------------------- | -------------------------------- | --------- |
| Common 85%     | 🚗 🚙 🚕 🚓 🚔 🚖 🚘       | 🛻 🚑 🚐 🚌 🚎 🚍 🚒 🚚 | 🚛                               | —         |
| Uncommon 14.5% | 🛴 🚲 🛵 🏍️ 🛺 🛹 🛼 🦽 🦼 | 🏎️ 🚜 🚠 🚡 🚟          | —                                | —         |
| Rare 0.5%      | 🛸 🚁 🛶 🛷                | 🚀 ✈️ 🛩️ ⛵ 🚤          | 🚂 🚊 🚋 🚇 🚆 🚈 🚄 🚅 🚞 🚝 🛥️ | 🚢 🛳️ ⛴️  |

## From queue to payout

1. Use the arrival range for the floor's specialty and variant. Up to eight customers wait with 10–30 seconds of patience. Count overflow and expired customers as lost.
2. Select the oldest vehicle that fits a contiguous free run on one side of the lane. An oversized visitor can wait while smaller ones park. Show one vehicle across its entire footprint.
3. Prefer VIP bays for VIP arrivals. Ordinary vehicles may use them. Stay ranges come from the specialty. On departure release its entire footprint and retry the queue.
4. Pay for elapsed parked time only. Larger vehicles pay more. Add half the base rate times the zero-based floor index, rounded up, plus the index times vehicle tier and any service fees. Multiply the resulting rate by 3 for VIP traffic and by 2 once if any occupied bay is VIP. A VIP bus spanning two VIP bays earns six times its base rate.
5. Track occupancy, current rate, lifetime income, admissions, losses, VIPs and rare visitors separately from spendable coins. Milestones trigger cosmetic effects once per threshold.

## Floor specialties

The first floor is Mixed. New floors cycle through Express, Premium, Freight, Commuter, Overnight and Festival. Existing version 1 saves without a specialty retain the original Mixed starter and Express, Premium, Freight sequence. Existing traffic and pending timers stay in place.

In [traffic.json](../config/traffic.json), each profile sets arrival and stay ranges in whole seconds, VIP odds and large-vehicle odds. An optional `variants` list supplies a unique label, arrival range and VIP odds. A seeded draw picks one entry with equal probability on purchase. Reloading uses the saved name and label. Keep these stable when tuning. A removed variant falls back to the base profile.

| Specialty | Arrival interval in seconds | Stay in seconds | VIP probability |
| --- | --- | --- | --- |
| Mixed and Freight | 2–5 | 15–60 | 5% |
| Express | 1–3 | 10–35 | 5% |
| Premium (legacy) | 4–8 | 15–60 | 20% |
| Premium Lounge / Gala / Club | 3–6 / 5–9 / 4–7 | 15–60 | 16% / 28% / 22% |
| Commuter | 1–2 | 6–18 | 2% |
| Overnight | 6–11 | 75–150 | 9% |
| Festival Matinee / Premiere | 1–2 / 2–4 | 12–28 | 6% / 18% |

## Demand and access

After the first scheduled visitor, the next arrival interval uses the configured random gap relative to its mean. The base interval follows average parking time divided by capacity. Queue length and occupancy adjust it at each arrival. The minimum interval is 100 ms. The queue still holds eight and vehicles still need a contiguous fit. The table above gives the input ranges before adaptive scaling.

The target is around 95% occupied bay time. Each specialty has a configurable queue band. Below the band, signs reduce arrival gaps to 65% of normal. Covered waiting lanes add 15 seconds to new visitors' patience. Each has three levels. Multiply the gap by 0.65 per level and add 15 seconds per cover level. Existing installations count as level one. Each next level costs four times as much. Multiply the base cost by the floor number. Kiosks, detailing and specialty upgrades follow the same pricing rule. Reset clears them.

## Growth

Start with zero coins and one floor with four spaces. Each new floor starts with four. Apply the floor multiplier before rounding upgrades. Reject insufficient funds, duplicate conversions, invalid targets and unsafe amounts without changing state.

| Purchase       | Price in coins       | Meaning of n                                                     |
| -------------- | -------------------- | ---------------------------------------------------------------- |
| Space          | `100 × 1.35^n` | Extra spaces already bought on that floor, up to 24 total spaces |
| VIP conversion | `750 × 1.65^n` | Previous conversions on that floor                               |
| Floor | Opening curve through floor 4, then income × target seconds | See the [balance model](../../../docs/guides/garage-case-study.md) |

Spaces and VIP conversions share the same base prices on floors 1–3. Multiply the previous floor's unrounded cost by 1.5 on floors 4–6 and by 1.65 on floor 7. Above that multiply the floor 7 amount by the floor number minus six. Round up to a multiple of 25 below 500, 50 below 1,000, 100 below 10,000 and 1,000 above that threshold, including 10,000. Floor unlocks use their own curve.

## Automatic purchases

Every two seconds of visible play, try one purchase. Reserve 25% of new earnings within the wallet, carrying fractional millicoins forward. On each enabled live tick, raise savings to at least 25% of the current wallet. This includes earlier and offline earnings without counting savings twice. Buy a floor as soon as the wallet covers it on a live decision. Reset savings on expansion. Manual purchases can draw down savings.

Rotate through affordable floors. Prefer space for a queue, then a VIP conversion that boosts a parked vehicle, then the cheapest available option on that floor. Compare a new bay, VIP conversion, signs, covered lanes, kiosks, detailing and the floor specialty. Skip maxed upgrades and spend only the balance above the reserve. Skip hidden time and start a fresh decision clock on resume. Version 1 saves retain progress. Missing preferences take their defaults and automation starts off.

## Live time, saves and absence

Advance to scheduled arrivals, expirations and departures using elapsed time. Accrue the previous parked rate up to each event. Define tie order and verify identical outcomes across frame sizes. Ten ticks a second would imply 864,000 ticks per day. Rendering frequency should never set the income rate.

Use one active writer across tabs. Save a versioned snapshot and timestamp together every 15 seconds and when hidden. Validate on read, preserve recoverable data and surface write errors. Suspend hidden rendering. Reconcile elapsed time once on resume or ownership transfer.

- Clamp absence to 0–86,400 seconds. For zero, skip division and credit nothing.
- Simulate up to the first ten seconds. For a shorter absence, use the actual result. Otherwise apply the sample rate to the remaining credited time.
- For example, 20 coins in 10 seconds over a minute gives 20 sampled and 100 projected, for 120 total. The sample is already in the balance.
- Keep sampled occupancy and remaining timers, rebased to resume time. Persist the credit with the actual resume timestamp, even after the cap. A second reload cannot claim the skipped interval.
- Label projections. Never manufacture rare sightings or replay thousands of animations. Compare estimates with full runs in IGS-27.

## Proposed module boundaries

| Area                          | Responsibility and pattern                                                                                                                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main.js`                 | Wire ES modules, clock, randomness, storage and UI at startup. Clean up handlers when disposed.                                                                                                       |
| `src/config/`                 | Keep balance, vehicle data and milestones separate from rules so experiments can supply their own settings.                                                                                           |
| `src/simulation/`             | Own engine, garage, parking, queue, economy and progression. Pure pricing and fit calculations can run without the DOM. Inject a seed and clock to reproduce failures.                                |
| `src/persistence/`            | Validate external data, coordinate saves and calculate offline awards. Test with in-memory storage.                                                                                                   |
| `src/ui/` and `styles/`       | Derive the dashboard, floors and shop from state. Route player events through validated actions. Update changed elements, preserve focus and bound effects using CSS transforms and animation frames. |
| `tests/` and simulation tools | Share the real engine across Vitest unit cases, functional DOM tests, integration scenarios and seeded command-line runs.                                                                             |

## Evidence to collect

- Test real interactions by role and name. Cover fragmented capacity, simultaneous events, partial income, invalid purchases, broken saves, tab takeover, repeated resumes and reduced motion.
- Run 24 hours, seven days, thirty days and a 100-floor stress scenario. Track event counts, time, memory trends, queues, effects and retained nodes.
- Compare floor-first, space-first and VIP-first strategies across seeds. Report time to purchases, unreachable goals, income, occupancy, lost customers, VIP share and offline estimation errors. Preserve settings with each report.
- IGS-29 will diagram vehicle flow, income and upgrades, module dependencies and the resume sequence against the implemented code. Follow the [Mermaid guide](../../../docs/guides/mermaid.md) and [DocFX guide](../../../docs/guides/docfx.md).
