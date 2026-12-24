# 🚗 Idle Garage Simulator

A colorful idle tycoon for long browser sessions. Leave the garage open on a second monitor, watch traffic come and go, and occasionally decide where to spend the coins. A VIP flying saucer pulling in beside a skateboard should feel like a small event.

**Returning to the project?** Read the [latest numbered handover](../handovers/), then the [decision log](Game-Design-Decisions.md). [Game systems](Game-Systems.md) owns the numerical starting values and technical rules. This document describes the intended experience.

## The first few minutes

1. Start with one floor. Traffic arrives without a click. A queue forms as parking fills up.
2. Watch a bus take multiple adjacent bays. A smaller vehicle can pass it in the queue if only one bay is free. Waiting customers eventually lose patience.
3. See coins rise from parked vehicles. Inspect a bay to learn who is there and what they pay.
4. Spend earnings on space, convert a bay to VIP or save for another floor. Compare the next price with current earnings. Each new floor has its own queue, deliberately ignoring how a real garage entrance works.
5. Collapse busy floors and let them keep earning. On return, see how long you were away and how much the garage earned.

## A floor at a glance

Keep Garage upgrades and Traffic report above the floors on every screen. Each can collapse or stay pinned. Show the specialty and current rate even when a floor is closed. New floors follow the chosen order. Preserve the layout on reload.

Mixed starts the garage. Express has quicker turnover, Premium trades fewer arrivals for more VIPs and Freight pays larger fares per vehicle at the cost of space. Commuter attracts frequent short stops, Overnight keeps bays occupied longer and Festival draws crowds. New Premium and Festival floors roll their own variant when purchased. See the [interface reference](UI-Reference.md) for dashboard, Settings and floor controls. Auto-buy lets the player leave a visible garage running while saving toward expansion.

- Borrow large emoji, playful color and rounded tiles from the [Flexbox garage](../../../exercises/01-garage-flexbox/render-garage-flex.png).
- Borrow opposing banks, lane markings and the spanning bus from the [Grid garage](../../../exercises/02-garage-grid/render-garage-grid.png).
- Borrow the information panel and inspectable spaces from [SmartParking](../../../exercises/03-web-quality/render-garage-web-quality.png). Read its [keyboard and Lighthouse findings](../../../exercises/03-web-quality/README.md).
- Distinguish available, occupied and VIP bays with text or symbols as well as color. Show patience, occupancy, earnings and purchase affordability without opening a menu.

## Moments worth watching

| Trigger                                  | Feedback                                                       |
| ---------------------------------------- | -------------------------------------------------------------- |
| Arrival, parking, departure              | Drive along the lane, settle into the bay, leave a 💨 trail    |
| Patience runs out                        | 😤 and a quick exit                                            |
| Earnings                                 | Group nearby payouts into floating 🪙 +12 or golden 💰 +120 ✨ |
| Buy a bay, convert to VIP, build a floor | 🔨 🔧, then ⭐ 👑 for VIP or 🏗️ 🎉 for construction            |
| Rare arrival and first sighting          | 🌈 ✨ around the vehicle, then a one-time 🤯 🎉                |
| Full garage or earnings threshold        | 🔥 💯 or 🎊 🪙 🥳                                              |

Keep effects brief and bounded. Offer reduced motion and an effects toggle. Preserve text feedback and avoid announcing every tick. Use semantic HTML, logical headings, descriptive metadata, visible focus, native keyboard controls and accessible vehicle names. Aim for 100 in Desktop Lighthouse Accessibility and SEO and test keyboard use separately.

## Welcome back

Show elapsed time, credited time, estimated coins and a clear 24-hour cap notice when applicable. Distinguish observed activity from estimates for parked, VIP and rare vehicles. Credit once automatically. **Continue** dismisses the summary and restores focus.

## Possible later games and upgrades

Keep these ideas outside the initial five phases. Revisit after playing the base game.

- Managers with different investment strategies.
- Collections, achievements, prestige resets and permanent bonuses.
- Car wash, repairs, EV charging, fuel stations, locations, weather and special events.
- Music and sound effects. The early speaker icon was illustrative.
