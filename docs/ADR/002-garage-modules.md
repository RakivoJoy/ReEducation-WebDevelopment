# 002 | Share garage rules between the browser and Node

## Context

A fare appears in a floor heading, the wallet, an offline estimate and the balance report. Four implementations could drift. The original flat folder also mixed browser startup with scripts that launch Chrome.

## Decision

Use JavaScript modules grouped by responsibility. The game owns rules and simulation time. Platform adapters own the wall clock, storage and tab ownership. The UI renders state and issues commands. The entry module wires them together. Node tools import the same rules without starting the browser.

## Consequences

A seeded simulation can run in a unit test or a benchmark. A renderer still needs DOM tests. A shared mutable garage is simple, but every purchase must pass through the shop to keep the wallet and reserve consistent. Keep platform imports out of the game. Revisit a presenter or binding library if multiple interactive views start duplicating state synchronization.

See the [case study](../guides/garage-case-study.md).
