# Garage interface reference

Use the area names below in bug reports. Include the floor number, the action you took and what changed. For example, “Floor summary on floor 3 still shows a bus after it leaves.”

## Navigation and feedback

| Area | Visible content and behavior | State and source |
| --- | --- | --- |
| Header | Parking badge and Idle Garage Simulator title | Static, [index.html](../index.html) |
| Save status | A warning appears if progress cannot be saved. | Current session, [play.js](../play.js) |
| Return report | Welcome back! shows observed and estimated earnings. Continue parking dismisses it. | Credit persists, [summary.js](../summary.js) |
| Page navigation | About and Settings open inside the game. Back to garage restores focus. | Current view, [pages.js](../pages.js) |
| About | About the garage introduces queues, upgrades and automatic spending. | Static, [index.html](../index.html) |
| Preferences | Show effects, Enable auto-buy and Pin metrics share the toolbar and dashboard settings. | Saved, [main.js](../main.js) |
| Reset confirmation | Reset progress opens a choice. Cancel or Back leaves progress intact. Erase progress and restart replaces this garage with four empty bays. | Permanent on confirmation. Display preferences survive, auto-buy turns off. [play.js](../play.js) |
| Developer tools | Local development only. Add coins or choose Floor, Vehicle and optional Force VIP before Force spawn. A full queue rejects the spawn. | Changes the local save, [debug.js](../debug.js) |
| Effects layer | Brief arrivals, departures, upgrade celebrations and grouped payouts | Temporary, [motion.js](../motion.js) and [payout.js](../payout.js) |

## Dashboard and management

| Area | Controls and contents | State and source |
| --- | --- | --- |
| Metrics bar | Coins, Coins / sec, Bays used and Floors. Pin shrinks the cards and keeps them above pinned panels. | Live values and saved pin, [metrics.js](../metrics.js) |
| Management toolbar | Floor ↑ or Floor ↓ reverses order. Collapse all or Expand all changes every floor. Effects and Auto-buy show their current states. | Saved, [layout.js](../layout.js) and [main.js](../main.js) |
| Expansion reserve | Beside Auto-buy, the note shows the minimum wallet share and current savings. | Saved within the balance, [autobuy.js](../autobuy.js) |
| Pinned area | Holds compact metrics and either management panel. Scroll within it if both panels are tall. | Independent saved pins, [layout.js](../layout.js) |
| Garage upgrades | Choose Floor and Bay. Add space, Make VIP and New floor show costs or limits. | Purchases, pin and collapse saved. Target selection is temporary. [controls.js](../controls.js) |
| Traffic report | Vehicles parked, Missed, VIP visitors, Uncommon, Rare and Lifetime coins | Saved statistics, pin and collapse, [metrics.js](../metrics.js) |

## Parking floors

| Area | Visible content and behavior | State and source |
| --- | --- | --- |
| Floor list | Cards follow the selected order. A new floor starts open. | Saved order, [floors.js](../floors.js) |
| Floor summary | Number, specialty, optional variant and coins/s. Select to collapse or expand. | Saved specialty and collapse state, [floors.js](../floors.js) |
| Compact traffic | Parked shows each vehicle once. Waiting shows queued vehicles in order. | Live when collapsed, [paint.js](../paint.js) |
| Waiting queue | Expanded view shows each visitor and remaining patience. | Saved queue, [traffic.js](../traffic.js) |
| Parking layout | Two banks of bay buttons flank the lane. A star marks a VIP bay. Long vehicles span several bays. | Saved occupants and upgrades, [paint.js](../paint.js) |
| Bay inspector | Select a bay to see its floor, status, vehicle size and rate. Select again to dismiss. | Temporary selection, [inspect.js](../inspect.js) |

## Testing safely

Use the [local launch instructions](../README.md) and a private window. Under Settings, expand Developer tools. Add 5,000 coins, return to Garage upgrades and buy a new floor. Try a forced VIP car on floor 2. Close the private window to discard the experiment. Production builds omit developer tools.

From `practice/`, run `npm run test:garage -- journeys.test.js` for accelerated Basic, Mid, Advanced and reset journeys. Each journey uses isolated storage and a simulated clock.
