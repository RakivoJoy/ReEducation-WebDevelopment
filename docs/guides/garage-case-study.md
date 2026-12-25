# Idle Garage Simulator | Designing for the next visit

A player returned to six floors, saw 300 coins per second and wondered whether automatic spending had made expansion impossible. That question led to three engineering decisions. Measure cash flow separately from income, share rules between the game and the simulator, and price the next floor against expected earning power.

## Technical design | One clock for the rules

Vite serves and bundles a vanilla JavaScript application. A browser supplies elapsed time. The engine advances to the next scheduled event and pays for the interval **before** changing the parked vehicles. Node can replay the same seed without rendering a frame.

```mermaid
flowchart TB
    Browser["Browser · visibility and Web Locks"] --> Platform
    subgraph Client["One active tab"]
      Platform["src/platform · play"] -->|elapsed milliseconds| Engine
      UI["src/ui · controls"] -->|buy| Shop
      State -->|read| UI
      Platform <-->|load and persist| Storage[("Local save v1")]
    end
    subgraph Rules["src/game · no DOM"]
      Engine["advance"] -->|arrive, admit, depart| State["Garage state"]
      Engine -->|elapsed time × parked rate| Wallet["Wallet in millicoins"]
      Shop["price and buy"] -->|debit once| Wallet
      Shop -->|change capacity or perks| State
    end
    Runner["Node · tools/pace.js"] -->|seeded time steps| Engine
    Runner -->|same quotes| Shop
    classDef core fill:#d9f3ea,stroke:#16735b,color:#102f29
    class Engine,Shop,Wallet core
```

**Why millicoins?** A 3 coins/s car parked for 250 ms earns exactly 750 millicoins. Crediting four such intervals gives the same 3 coins as a single second. The trade-off is a finite integer range. The old exponential price already exceeded that range at the 25-floor sample.

## Game design | What should I buy next?

Each floor has four starting bays. A full floor with a queue suggests buying space. Empty bays with sparse traffic suggest improving arrivals. These choices change different parts of the loop.

```mermaid
flowchart TD
    Arrive["Seeded arrival"] --> Queue{"Contiguous space available?"}
    Queue -->|Yes| Park["Park once, even across several bays"]
    Queue -->|No| Wait{"Queue has room and visitor can wait?"}
    Wait -->|Yes| Retry["Retry when space opens"]
    Retry --> Queue
    Wait -->|No| Lost["Lost visitor · no fare"]
    Park --> Pay["Earn while parked"]
    Pay --> Choice{"Spend or save?"}
    Choice -->|Capacity| Bays["More bays"] --> Queue
    Choice -->|Access| Signs["Shorter gaps or longer patience"] --> Arrive
    Choice -->|Yield| Perk["VIP bays, services or specialty"] --> Pay
    Choice -->|Save| Floor["New floor · new traffic mix"] --> Arrive
    classDef decision fill:#fff0bd,stroke:#916d10,color:#392c10
    class Choice,Queue,Wait decision
```

A two-bay bus occupies half a starting floor but generates one fare. Occupancy can therefore rise while income falls. Compare vehicles, occupied bays and revenue together.

| Floor | Investment | Eligible visits | Extra coins/s per level |
| --- | --- | --- | ---: |
| Mixed | Smart meters | All | 2 |
| Express | Fast checkout | Single bay | 5 |
| Premium | Concierge | VIP | 5 |
| Freight | Loading crew | Multiple bays | 5 |
| Commuter | Season passes | Common | 5 |
| Overnight | Night watch | All | 2 |
| Festival | Event tickets | Uncommon or rare | 5 |

Every floor also offers payment kiosks, detailing, signs and covered waiting lanes. Each upgrade has three levels. A level costs four times the previous one. On floor 2, signs cost 800, 3,200 and 12,800 coins. A player can invest immediately after returning or save for expansion.

## Balance | Price time, then measure it

For each checkpoint, start with four bays per floor and no upgrades. Warm up for 60 simulated seconds, then sample the total rate every second for two minutes. The estimate divides the next quote by the measured mean, assuming an empty wallet and no spending.

```mermaid
flowchart LR
    N["Floors owned"] --> Model["Expected coins/s"]
    N --> Target["Target hours"]
    Model --> Price["Next price in coins"]
    Target -->|hours × 3600| Price
    Seed["Seed 42 · simulated traffic"] --> Mean["Measured coins/s"]
    Price --> Ratio["Price ÷ measured rate"]
    Mean --> Ratio
    Ratio --> Review["Compare hours with design goal"]
    classDef output fill:#dcecff,stroke:#275689,color:#142947
    class Review,Ratio output
```

| Floors owned | Old coins/s | New coins/s | Estimated hours to next floor |
| ---: | ---: | ---: | ---: |
| 1 | 4 | 4 | 0.32 |
| 3 | 12 | 22 | 0.79 |
| 6 | 25 | 77 | 3.35 |
| 10 | 42 | 190 | 6.66 |
| 25 | 114 | 1,090 | 18.32 |
| 50 | 219 | 3,951 | 20.12 |
| 75 | 341 | 8,950 | 19.66 |
| 98 | 431 | 14,425 | 20.66 |
| 99 | 449 | 15,858 | 38.35 |

Rates are rounded for display. One seed gives a reproducible check, not a population average. The 300 coins/s player had a different garage. At that rate the new floor 7 quote of 933,120 coins takes about 52 minutes from zero.

With **n** floors, use the original opening prices through the purchase of floor 4. Then estimate income as `4.5 × n × (1 + 0.28 × (n − 1))`. The first factor approximates a starting floor. The last accounts for higher fares across the stack. Multiply by `min(24, n − 2)` hours and 3,600 seconds per hour. Use 48 hours for the final purchase. Round the quote up to whole coins. A better garage beats the estimate because the price depends only on floor count.

## Returning after a day

```mermaid
sequenceDiagram
    actor Player
    participant Tab as Active tab
    participant Save as Local save
    participant Game as Simulation
    Player->>Tab: Return to garage
    Tab->>Save: Load state and last timestamp
    Tab->>Game: Advance up to 10 seconds
    Game-->>Tab: Observed earnings and arrivals
    Tab->>Game: Project remaining income up to 24 h total
    Tab->>Save: Persist credit and new timestamp
    Tab-->>Player: Show observed and projected amounts
    opt Auto-buy enabled and visible
      Tab->>Game: On next live decision, check expansion first
    end
```

No purchases run during absence. A quiet ten seconds can underestimate a day. A lucky VIP can overestimate it. The report separates actual events from projected coins. Players who want uninterrupted time to spend should leave auto-buy off.

## Reproduce the experiment

From the garage folder with Node 24, run `node tools/pace.js`. Add `--compare` for seeds 42–51, comparing saving, a space purchase every ten minutes on floor 1, automatic spending and one daily return. The four-hour live window can end without a purchase. A missing purchase time is an unfinished observation. These runs leave browser saves untouched.

See the [maintainer guide](idle-garage-simulator.md) and [module decision](../ADR/002-garage-modules.md).
