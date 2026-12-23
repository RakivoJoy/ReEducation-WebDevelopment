# Idle Garage Simulator

From `practice/` with Node 24, run `npm ci` if dependencies are missing, then `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Open [the garage](http://127.0.0.1:5173/04-Idle-Garage-Simulator/) or use the practice launcher.

- Cars park automatically. Select a bay to inspect it. Tab moves between controls. Enter or Space activates them. Collapse a floor to hide it while it keeps earning.
- Choose a floor for **Add space** and a bay for **Make VIP**. Stars mark VIP bays. A VIP visitor pays triple, a VIP bay doubles the fare once. A new floor starts with four spaces.
- **Effects off** hides particles. System reduced motion also suppresses them.
- Use one visible tab. The game saves locally on purchases, every 15 seconds and when hidden. Private browsing keeps playtests separate. A storage warning means progress may be temporary.
- Returning simulates up to ten seconds and projects that rate for the rest of the absence, up to 24 hours total. A slow sample can earn nothing. Only observed vehicles count.

See the [design](docs/Game-Design-Document.md), [systems](docs/Game-Systems.md), [decisions](docs/Game-Design-Decisions.md), [maintainer guide](../../docs/guides/idle-garage-simulator.md) and [handovers](handovers/).
