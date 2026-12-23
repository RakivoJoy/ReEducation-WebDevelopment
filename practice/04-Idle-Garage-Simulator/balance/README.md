# Idle Garage balance baseline | 2026-12-23

Buying one space first unlocked the second floor fastest in 19 of 20 seeds. The larger concern is offline income. A ten-second sample consistently underpaid empty garages and overpaid garages starting with a rare VIP in these scenarios. Production prices and rates stayed unchanged pending playtesting.

## Opening purchases

Each strategy started with four bays on one floor at standard prices. Every five seconds the simulation checked whether it could afford the priority purchase. It then bought the remaining two upgrades in floor, space, VIP order, skipping the priority item. All 60 runs reached all three goals. Times are medians from startup, rounded to the nearest second.

| First priority | Extra space | Second floor | VIP conversion | All three |
| --- | ---: | ---: | ---: | ---: |
| Floor | 19m 48s | 19m 28s | 21m 05s | 21m 05s |
| Space | 35s | 16m 15s | 17m 35s | 17m 35s |
| VIP | 18m 38s | 18m 25s | 3m 05s | 18m 38s |

Buying a space first cut median time to the second floor by 192.5 seconds (16.5%) compared with saving directly for it.

## After 24 simulated hours

| Priority | Median coins/s | Gross coins | Missed customers | VIP share |
| --- | ---: | ---: | ---: | ---: |
| Floor | 10.769 | 930,418 | 30,713 | 4.95% |
| Space | 10.803 | 933,398 | 30,733.5 | 5.00% |
| VIP | 10.804 | 933,462 | 30,665.5 | 4.94% |

All columns show medians. Each strategy stopped spending after three purchases, leaving nine bays and one VIP conversion. Daily income differed by only 0.33% across strategies. This experiment cannot identify the best strategy for continuous expansion.

Median occupancy at the final instant was 100% in every strategy. The 10th percentile was 89%. Missed customers averaged roughly 21 per minute across a typical day. Measure the share served during continued expansion before changing arrival rates.

## One hour away

Each of 120 comparisons began from identical snapshots for the estimate and full simulation. The estimate projects the first ten seconds across the hour. Bias is the mean estimate minus actual earnings in coins. Mean absolute error measures the size of the miss regardless of direction.

| Starting state | Bias | Mean absolute error |
| --- | ---: | ---: |
| Empty | −9,707 | 9,707 |
| Busy | +994 | 2,427 |
| Fragmented | −2,299 | 3,093 |
| VIP bays | +1,987 | 4,854 |
| Forced zero sample | −15,365 | 15,365 |
| Rare VIP present | +19,223 | 19,223 |

The last two scenarios deliberately test extremes. An arrival after the sampling window contributes nothing to the estimate. A high-paying visitor present for just the sample can earn an entire projected hour. These scenarios do not measure how frequently either outcome occurs during ordinary play.

## Next experiments

1. Compare 10, 60 and 300 seconds of sampling against historical averages and full simulation. Measure absolute error and browser resume time at several floor counts.
2. Keep reinvesting for the full day. Track upgrade payback, time-weighted occupancy and the share of arrivals served.
3. Compare those results with player feedback on the first space, VIP conversion and second floor before changing prices.

A separate Node stress run took 155 ms for one floor over 24 hours and 294 ms for 100 floors over one minute. Those measurements alone cannot establish browser performance for a full day across many floors.

## Reproduce the baseline

Run from this directory with Node 24. The command writes a new timestamped JSON file here. The local ignore rule covers these exports. Running the npm script from practice writes there instead.

```sh
node ../report.js --seed 42 --runs 20 --hours 24
```

The experiment used seeds 42–61, one starting floor and a price multiplier of 1. The generator and experiment are available together at commit `5c0a195`. The original local export was `garage-balance-1798034369108.json`.

SHA-256: `16737A5F6473C942114642218175CE345E9953507A44D9C1C0FE5573F97E78AC`
