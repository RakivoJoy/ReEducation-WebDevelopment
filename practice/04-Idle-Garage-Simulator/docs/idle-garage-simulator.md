# Idle Garage Simulator

Start in `practice/04-Idle-Garage-Simulator/`. The project README covers play. [Decision 001](ADR/001-idle-garage.md) explains the clock and ownership model.

See the [technical, game design and balance case study](garage-case-study.md) for the current model. Numerical examples from earlier balance runs below are historical.

## Tune the garage

Open `practice/04-Idle-Garage-Simulator/config/` in a text editor. Copy the file you plan to change to a safe location first. Edit one value at a time and preserve quotes around names, commas between entries and square brackets around ranges.

| File | What to change | Limits |
| --- | --- | --- |
| `economy.json` | Costs, growth, rounding, VIP bonuses, savings and decision interval | Growth factors 1–10. Reserve a whole 0–100 percent. Other amounts are positive whole numbers up to 1,000,000. Rounding bands start at zero and increase. |
| `traffic.json` | Arrival gaps, patience, parking duration and vehicle mix | Ranges use whole seconds from 1 to 1,000,000 with minimum first. Percentages can include decimals. Uncommon plus rare cannot exceed 100. Keep a starter and at least one repeating specialty. |
| `settings.json` | Effects, order, pins and open panels | Use `true` or `false`. Saved preferences take priority. |

For example, replace `"reservePercent": 25` with `"reservePercent": 30` in `economy.json`. Save and reload a private playtest using the local development server. Turn on Auto-buy and check that the note shows 30%. Restore the original number or backup and reload to undo. If startup fails, check the development console for the file and field or JSON syntax error. Keep your saved garage.

From the repository root, run `npm run test:garage` and `npm run build:project -- garage` with Node 24. A deployed copy needs a fresh build to include edits. Tests that assert the original balance may need new expectations for intentional changes. The balance CLI shares tuning with play. Its scripted purchase strategies are separate from live auto-buy.

## Follow one arrival

The engine jumps to the next arrival, patience deadline, departure or requested end. It credits the preceding interval before releasing vehicles and retrying waiting customers. At equal times an expired customer loses their place before a new vehicle arrives.

```mermaid
flowchart TD
    Arrival --> Room{Queue below eight?}
    Room -->|No| Lost
    Room -->|Yes| Queue
    Queue --> Deadline{Expired?}
    Deadline -->|Yes| Lost
    Deadline -->|No| Fit{Contiguous run?}
    Fit -->|Yes| Park --> Pay --> Depart
    Fit -->|No| Wait[Keep place and try next customer]
    Depart --> Queue
```

Even indices form one bank and odd indices the other. A bus in bays 1 and 3 uses indices 0 and 2. Scanning the queue in order lets a bicycle pass a waiting truck when the truck cannot fit.

## Trace a purchase

A native button in `controls.js` calls `buy(g, type, i, b)`. The pure `price` calculation returns millicoins or Infinity for an invalid target. The handler saves a successful change immediately and refreshes controls. The next tick derives the dashboard from the same model. Reusing the buttons preserves focus.

```mermaid
flowchart LR
    Size --> Rate
    Visitor[VIP visitor x3] --> Rate
    Bay[VIP bay x2 once] --> Rate
    Rate --> Balance --> Shop
    Shop --> Capacity --> Admissions --> Balance
    Shop --> Bay
```

One coin per second over 250 milliseconds yields 250 millicoins. A VIP bus with a base rate of two earns twelve coins per second across two VIP bays. The bay multiplier applies once.

## Reproduce a session

ES modules expose explicit imports. The arrows below point from a caller to a dependency. The simulation has no DOM dependency. The UI samples it every 250 milliseconds, which limits rendering work but adds up to one tick of display latency.

```mermaid
flowchart TD
    main --> owner
    main --> play
    main --> controls --> shop
    main --> floors --> inspect
    main --> paint
    play --> save
    play --> resume --> simulation
    play --> simulation
    demo --> simulation
    balance --> simulation
    simulation --> traffic --> bays
    traffic --> vehicles
    traffic --> model
    simulation --> income
    simulation --> stats
```

Run this from the game directory with Node 24. A fixed clock controls the save timestamp and the seed controls traffic. Splitting the advance into smaller calls should give the same total.

```sh
node --input-type=module -e "import {create} from './src/game/model.js'; import {advance} from './src/game/simulation.js'; const g=create(42,()=>0); advance(g,120000); console.log(g.total/1000)"
```

## Return safely

A waiting tab reads storage only after acquiring the lock. The owner clears its interval and particles when hidden. Unreadable records trigger a warning and disable writes for that session.

```mermaid
sequenceDiagram
    participant A as Active tab
    participant S as Storage
    participant B as Waiting tab
    A->>S: Save on hide
    A-->>B: Release exclusive lock
    B->>S: Read latest version
    S-->>B: State and timestamp
    B->>B: Validate, sample and project
    B->>S: Write balance and timestamp together
```

A minute away with 20 sampled coins yields 20 plus 100 projected. Only the sampled interval advances the simulation clock. Wall time moves to the actual return instant, even beyond the 24-hour cap. This preserves relative deadlines and prevents repeated credit.

## Run experiments

From the repository root, run the following with Node 24 and installed dependencies.

```sh
npm run test:garage
npm run garage:demo -- --seed 42 --seconds 120
npm run garage:demo -- --scenario economy --seed 42 --away 90000
node practice/04-Idle-Garage-Simulator/tools/stress.js --stress
npm run garage:balance -- --seed 42 --runs 20 --hours 24
```

The balance command writes a timestamped JSON file under the garage project’s `artifacts/balance/` folder. Optional flags include `--floors 2`, `--pricing 1.25` for a purchase cost multiplier and `--strategies space,vip`. Each strategy checks every five seconds until it buys one of each upgrade, starting with its priority and then using the remaining floor, space, VIP order. Read p10, median and p90 alongside missing goals. Income is lifetime coins per second, occupancy is the final fraction, losses are counts and VIP share is the fraction of arrivals.

Before floor specialties and rounded pricing, seeds 42 through 61 gave median first purchases of 35 seconds for space, 185 seconds for VIP and 1,167.5 seconds for floor. Median daily rates clustered between 10.76 and 10.81 coins per second. Review first-floor pacing during play before changing prices.

Offline comparisons always use one hour. Signed error is estimate minus full simulation. Mean absolute error ignores direction. Busy garages averaged +994 coins of bias and 2,427 coins of absolute error. Empty garages averaged −9,707 coins of bias. The synthetic zero sample missed 15,365 coins on average and a rare VIP start overestimated by 19,223. Treat the return report as an estimate.

The stress command samples invariants hourly and at completion. Seed 42 took about 0.16, 0.88 and 3.63 seconds for one, seven and thirty days on the development machine. Heap deltas were +0.88, +1.62 and −1.09 MB. Garbage collection affects these readings. The separate 100-floor minute took 0.29 seconds and added 1.10 MB. DOM tests cap effects at eight and verify removal. Browser heap retention was not profiled.

## Compare demand and performance

From the repository root, use Node 24.9 or later in the Node 24 line with dependencies installed. The demand command writes one JSON record per scenario to standard output. It tests seeds 42–44 against fixed, linear and adaptive demand, including live expansion. Occupancy weights elapsed time by occupied bays. Check queue time, overflow and expiry alongside income. A full floor can still lose most arrivals.

```sh
node practice/04-Idle-Garage-Simulator/tools/demand.js
npm run build:project -- garage
node practice/04-Idle-Garage-Simulator/tools/benchmark.js
node practice/04-Idle-Garage-Simulator/tools/dashboard.js
```

The benchmark uses a disposable Chrome profile and the production build on loopback. Obtain applicable browser permission before running. Set `CHROME_PATH` to an installed Chrome executable if the Windows default or Linux command is unavailable. No gameplay save or screenshot is collected. Run the build again after code changes. Use a clean revision so its ID identifies the code.

Open `practice/04-Idle-Garage-Simulator/artifacts/index.html` at the repository root. Choose the environment, floor and bay counts, then a metric. The graph shows successive medians. Each workload warms up and repeats three times with effects on, all floors initially open, a bay selection, scrolling and bulk collapse and expansion. A local headless example follows.

| Floors × bays | Update p95 | Draw p95 | Frame p95 | Estimated FPS |
| --- | ---: | ---: | ---: | ---: |
| 5 × 12 | 0.30 ms | 0.40 ms | 8.40 ms | 119.01 |
| 100 × 24 | 54.90 ms | 4.20 ms | 8.50 ms | 99.59 |

Inspect gaps above 18 ms as well as p95. A few stutters can hide behind a fast median. JavaScript timings exclude deferred paint. Observed Hz estimates callback cadence in headless Chrome. It cannot certify the physical display. Compare the 16.67 ms budget for 60 FPS with active frames. The dashboard updates every 250 ms. Save and load timings cover serialization and validation with memory storage. Node and browser heap deltas include garbage collection noise. Missing samples appear as unavailable.

The Garage benchmark workflow supports manual runs on main, selected merged PRs labelled `benchmark` and a nightly check at 02:43 UTC. Matching inputs skip automatic runs. The job summary shows Markdown. Download the garage artifact from the completed run and extract its JSON. Import it in the local viewer or keep the file in the ignored directory and regenerate the viewer. Archive desired reports before the requested 90-day retention expires. Remove unwanted local JSON and Markdown and regenerate HTML to discard embedded history.

CI reads recent successful artifacts with read-only permissions. Version and environment must match. Two of three measurements worsening by at least 20% against the median of five comparable runs trigger a warning. A new Chrome or runner image can mean insufficient history. Benchmark warnings are advisory. Investigate actual workflow errors separately.
