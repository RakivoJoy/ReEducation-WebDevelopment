# Garage interface reference

Use the numbers on this map or the area names in the tables when describing a change. For example, “On floor 2, the compact traffic row (11) still shows a bus after it leaves.”

## Garage at a glance

This desktop example shows one expanded floor and one collapsed floor. Both use the same summary (07). Vehicle names stand in for the game's icons.

```text
┌────────────────────────────────────────────────────────────────────┐
│ 01  [P]  Idle Garage Simulator         02  [About]  [Settings]      │
├────────────────────────────────────────────────────────────────────┤
│ 03  Coins          Coins / sec     Bays used     Floors            │
│     1,250.00       7               7/8           2                 │
│ 04  [Floor ↑]    [Collapse all]    [Effects on]    [Auto-buy off]  │
├──────────────────────────────────┬─────────────────────────────────┤
│ 05  Garage upgrades       [Pin]  │ 06  Traffic report       [Pin]  │
│     Floor [1]   Bay [1]          │     Vehicles parked       86    │
│     [Add space]  [Make VIP]      │     Missed                12    │
│     [New floor]                  │     Lifetime coins  6,250.00    │
│     [Access upgrades]            │                                 │
├──────────────────────────────────┴─────────────────────────────────┤
│ 07  ▼ Floor 1 · Mixed · 4 coins/s · Parked 4/4 bays · 100.0%       │
│ 08    Waiting 1/8 · Truck 12s                                      │
│ 09    [Bay 1 · Car]        ↓        [Bay 2 · Taxi]                 │
│       [Bay 3 · SUV]        ↓        [Bay 4 · Car]                  │
│ 10    Floor 1 · Bay 1 · Car · 1 bay · 1 coin/s                     │
├────────────────────────────────────────────────────────────────────┤
│ 07  ▶ Floor 2 · Express · 3 coins/s · Parked 3/4 bays · 75.0%      │
│ 11    Parked 3 · Car, Taxi, SUV      Waiting 0/8                   │
└────────────────────────────────────────────────────────────────────┘
```

On narrow screens the two management panels stack. Automatic metrics (03) use full cards at the top and shrink on scroll. The two floor actions stay together in toolbar 04.

## Navigation and feedback

| Area | Visible content and behavior | State and source |
| --- | --- | --- |
| **01** Header | Parking badge and Idle Garage Simulator title | Static, [index.html](../index.html) |
| Save status | A warning appears if progress cannot be saved. | Current session, [play.js](../src/platform/play.js) |
| Return report | Welcome back! shows observed and estimated earnings. Continue parking dismisses it. | Credit persists, [summary.js](../src/ui/summary.js) |
| **02** Page navigation | About and Settings sit on the right above the yellow border and open inside the game. Back to garage restores focus. | Current view, [pages.js](../src/ui/pages.js) |
| About | About the garage introduces queues, upgrades and automatic spending. | Static, [index.html](../index.html) |
| Preferences | Show effects and Enable auto-buy share the toolbar and dashboard settings. | Saved, [main.js](../src/main.js) |
| Reset confirmation | Reset progress opens a choice. Cancel or Back leaves progress intact. Erase progress and restart replaces this garage with four empty bays. | Permanent on confirmation. Display preferences survive, auto-buy turns off. [play.js](../src/platform/play.js) |
| Developer tools | Local development only. Add coins or choose Floor, Vehicle and optional Force VIP before Force spawn. A full queue rejects the spawn. | Changes the local save, [debug.js](../src/ui/debug.js) |
| Effects layer | Brief arrivals, departures, upgrade celebrations and grouped payouts | Temporary, [motion.js](../src/ui/motion.js) and [payout.js](../src/ui/payout.js) |

## Dashboard and management

| Area | Controls and contents | State and source |
| --- | --- | --- |
| **03** Metrics bar | Coins, Coins / sec, Bays used and Floors. Automatic docking keeps full cards at the top, shrinks them on scroll and keeps them above pinned panels. | Live values, old pin ignored, [metrics.js](../src/ui/metrics.js) |
| **04** Management toolbar | Floor ↑ or Floor ↓ reverses order. Collapse all or Expand all changes every floor. Effects and Auto-buy show their current states. | Saved, [layout.js](../src/ui/layout.js) and [main.js](../src/main.js) |
| Expansion reserve | Beside Auto-buy, the note shows the minimum wallet share and current savings. | Saved within the balance, [autobuy.js](../src/game/autobuy.js) |
| Pinned area | Holds compact metrics and either management panel. Scroll within it if both panels are tall. | Independent saved pins, [layout.js](../src/ui/layout.js) |
| **05** Garage upgrades | Choose Floor and Bay. Add space, Make VIP and New floor show costs or limits. Access upgrades offers per-floor signs, covered lanes, payment kiosks, detailing and a specialty perk. Each shows level out of three and the next cost or limit. | Purchases, pin and collapse saved. Target selection is temporary. [controls.js](../src/ui/controls.js) |
| **06** Traffic report | Vehicles parked, Missed, VIP visitors, Uncommon, Rare and Lifetime coins | Saved statistics, pin and collapse, [metrics.js](../src/ui/metrics.js) |

## Parking floors

| Area | Visible content and behavior | State and source |
| --- | --- | --- |
| Floor list | Cards follow the selected order. A new floor starts open. | Saved order, [floors.js](../src/ui/floors.js) |
| **07** Floor summary | Number, specialty, variant, coins/s and occupied bays with percentage. Green starts at 95%. Select to collapse or expand. | Saved specialty and collapse state, [floors.js](../src/ui/floors.js) |
| **11** Compact traffic | Parked shows each vehicle once. Waiting shows queued vehicles in order. | Live when collapsed, [paint.js](../src/ui/paint.js) |
| **08** Waiting queue | Expanded view shows each visitor and remaining patience. | Saved queue, [traffic.js](../src/game/traffic.js) |
| **09** Parking layout | Two banks of bay buttons flank the lane. A star marks a VIP bay. Long vehicles span several bays. | Saved occupants and upgrades, [paint.js](../src/ui/paint.js) |
| **10** Bay inspector | Select a bay to see its floor, status, vehicle size and rate. Selection also targets Garage upgrades without spending. Select again to dismiss. | Temporary selection, [inspect.js](../src/ui/inspect.js) |

## Testing safely

Use the [local launch instructions](../README.md) and a private window. Under Settings, expand Developer tools. Add 5,000 coins, return to Garage upgrades and buy a new floor. Try a forced VIP car on floor 2. Close the private window to discard the experiment. Production builds omit developer tools.

From the repository root, run `npm run test:garage -- journeys.test.js` for accelerated Basic, Mid, Advanced and reset journeys. Each journey uses isolated storage and a simulated clock.
