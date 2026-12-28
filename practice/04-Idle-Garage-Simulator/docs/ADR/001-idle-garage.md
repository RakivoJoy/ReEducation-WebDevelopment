# 001 | Idle Garage simulation and ownership

## Context

The browser, tests and command-line experiments must agree on earnings. Hidden tabs throttle timers. Two active tabs could credit the same absence.

## Decision

Use one serializable model and a seeded generator. Advance between integer millisecond events and account in millicoins. Keep small ES modules and their tests together in the project directory so browser and terminal consumers can share imports. Use one exclusive Web Lock per origin and save a single versioned JSON record on ownership changes.

## Consequences

The engine can replay a seed independently of the rendering cadence. A single random stream means adding floors changes subsequent traffic. The lock requires localhost or a secure context and a supporting browser. Storage is local to the origin. A ten-second sample bounds catch-up work but can magnify a short VIP visit. Keep estimated income separate from observed traffic counts.
