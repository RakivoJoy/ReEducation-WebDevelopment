# Idle Garage Simulator

[Play Idle Garage Simulator](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/04-Idle-Garage-Simulator/) · [Browse practice projects](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/)

From `practice/` with Node 24, run `npm ci` if dependencies are missing, then `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Open [the garage](http://127.0.0.1:5173/04-Idle-Garage-Simulator/) or use the practice launcher.

Run `npm run test:garage` and `npm run build:project -- garage` from `practice/` for garage-only changes. See [folder checks](../../docs/guides/development-workflow.md#verification-scope).

- Open **About** for a short introduction. **Settings** includes display preferences and a confirmed progress reset. See the [interface reference](docs/UI-Reference.md) for all controls and local developer tools.
- The metrics bar automatically keeps a compact summary visible. **Collapse all** and **Expand all** change the floor cards together.
- Cars park automatically. Select a bay to inspect it. Tab moves between controls. Enter or Space activates them. Collapse a floor to hide it while it keeps earning.
- Choose a floor for **Add space** and a bay for **Make VIP**. Stars mark VIP bays. A VIP visitor pays triple, a VIP bay doubles the fare once. A new floor starts with four spaces.
- Pin or collapse Garage upgrades and Traffic report independently. Select **Floor ↑** (lowest first) or **Floor ↓** (highest first) to reverse the order. The game remembers these choices and collapsed floors. Each heading shows live coins per second. Collapsed floors also show parked vehicles and the waiting queue.
- Select a bay to target it in Garage upgrades. Under **Access upgrades**, buy Wayfinding signs for quieter periods or Covered waiting lanes for longer patience. These, payment kiosks, detailing and the specialty perk have three manual levels per floor.
- **Parked** shows occupied bays and capacity. Green starts at 95%. A bus can use several bays. Automatic docking keeps full metrics at the top and shrinks them as you scroll.
- **Auto-buy** starts off. While this tab owns the visible game, it rotates upgrades across floors and reserves at least 25% of the current balance for expansion, including coins earned while away. Manual purchases can spend reserved coins. Offline earnings never trigger offline purchases.
- **Effects off** hides particles. System reduced motion also suppresses them.
- Use one visible tab. The game saves locally on purchases, every 15 seconds and when hidden. Private browsing keeps playtests separate. A storage warning means progress may be temporary.
- Returning simulates up to ten seconds and projects that rate for the rest of the absence, up to 24 hours total. A slow sample can earn nothing. Only observed vehicles count.

Edit [economy](config/economy.json), [traffic](config/traffic.json) or [defaults](config/settings.json) using the [tuning guide](../../docs/guides/idle-garage-simulator.md#tune-the-garage).

See the [case study and diagrams](../../docs/guides/garage-case-study.md), [design](docs/Game-Design-Document.md), [systems](docs/Game-Systems.md), [decisions](docs/Game-Design-Decisions.md), [maintainer guide](../../docs/guides/idle-garage-simulator.md) and [handovers](handovers/).
