# Idle Garage Simulator design decisions

This is a record of the design conversation, including its revisions. Use [the design document](Game-Design-Document.md) for the experience and [game systems](Game-Systems.md) for mechanics. A design choice does not grant implementation, checkpoint or PR approval.

## Prototype closeout

The player chose offline income only. Visible automation protects savings and prioritizes affordable expansion. Aim for roughly daily late-game expansion through floor 99, with a longer final goal. Higher floors raise vehicle value and offer manual three-level services. Automatic metrics docking replaces the old preference. These decisions supersede conflicting earlier entries.

## Confirmed direction

| ID  | Choice                                                    | Reason and consequence                                                                                                                                                                                 |
| --- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D01 | Build for fun in `practice/04-Idle-Garage-Simulator/`     | The existing 04 Flexbox project can coexist. Keep player review short, with at most five questions and no coursework quiz.                                                                             |
| D02 | Make traffic self-running in client-side JavaScript       | Long idle sessions should require no manual parking. Each floor has independent arrivals and impatient customers.                                                                                      |
| D03 | Include as many vehicle emoji as practical                | Ordinary road traffic anchors the scene. Unusual wheels are uncommon. Trains, boats, aircraft and other absurd visitors stay rare. Sizes affect parking.                                               |
| D04 | Start with the simple economy                             | Parked vehicles generate income. Buy spaces and floors at exponentially increasing prices. VIP vehicles and bays earn more. Leave room for later upgrades.                                             |
| D05 | Choose the colorful, playful tycoon style                 | Visible queues, movement, coins and emoji celebrations are central. Earlier garage exercises guide layout and web quality.                                                                             |
| D06 | Use modular vanilla JavaScript                            | Keep simulation independent of rendering, with configuration, persistence and tests. Reuse practice tooling. Avoid adding a framework for this game.                                                   |
| D07 | Autosave, welcome back and cap offline credit at 24 hours | This replaces the earlier eight-hour and unlimited options. Prevent duplicate payouts across reloads and tabs.                                                                                         |
| D08 | Sample the first ten seconds of an absence                | Replace full offline replay with extrapolation. Accept some variance for bounded work. Keep full simulation for comparison and stress tests.                                                           |
| D09 | Build balance tools before serious tuning                 | Measure multiple seeds and strategies. Play the base game before changing production prices in response to reports.                                                                                    |
| D10 | Five phases with optional checks and one final acceptance | After explicit backlog approval, proceed through all phases independently. Commit checklists, use extensive unit, functional and integration tests and explain architecture and patterns with Mermaid. |

## Proposals that can change

- The percentages, prices, sizes, VIP stacking, queue policy, floor limit in bays, save interval and layout in the companion documents are starting hypotheses. No playtest has validated them.
- Evaluate the ten-second estimate when a garage is empty, suddenly full or briefly hosting a VIP. A quiet sample can yield zero for a long absence. Measure the error before adding a minimum payment or smoothing.
- Decide how new spaces alternate between banks and how VIP conversions affect a vehicle already parked. Write tests for the chosen behavior before implementation. Keep the player informed when a vehicle cannot fit.
- The folder map, event scheduling and tab coordination details are engineering proposals. Record significant adopted architecture choices in repository ADRs with context and consequences.

## Keeping the record useful

Append a dated entry with the change, reason, evidence and affected ticket when a decision changes. Mark superseded choices explicitly. Update the companion documents and link the decision from the next [handover](../handovers/). Keep implementation evidence in the owning backlog ticket.
