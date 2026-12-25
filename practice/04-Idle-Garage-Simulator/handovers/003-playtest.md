# 003 | Player acceptance pending

Stop at [IGS-30](../../../docs/backlog/idle-garage/archive/TODO-idle-garage-5.md). The player approved all five phases on 2026-12-23. IGS-00 through IGS-29 are complete on `feature/idle-garage-simulator`. The last verified game and documentation revision was `28ecc05`. The checkpoint opened at `c44901f`. Do not infer acceptance from tests. Human PR review is separate. No publication or GitHub credential permission.

Start with the [player README](../README.md), [guide](../../../docs/guides/idle-garage-simulator.md) and [design](../docs/Game-Design-Document.md). Use the five manual steps in IGS-30. Ask for pacing, readability, repeatable issues and acceptance. Keep the ticket open until the player accepts.

## Evidence

- From practice run npm test, npm run lint, npm run format:check, npm run typecheck and npm run build. All passed with 94 tests using installed CLI files through VS Code Node 24.22.3 because npm was absent from PATH. Crashpad logged access denied. Type checking covers React. Vite development and preview returned all six pages. Production excluded Play preview.
- Chrome verified 320, 768 and 1440 widths, 44px minimum control height, Tab, Enter, Space and a reload with five bays and effects off. Automated desktop Lighthouse scores and browser heap retention remain unmeasured. Use private browsing for the human two-tab check.
- The player authorized progress screenshots. Five local PNGs under screenshots follow the sequence-description-revision convention. Keep them uncommitted. The local balance JSON under practice is also uncommitted. A corrected run supersedes the invalid synthetic timer fixtures. See the guide for commands and results.
- From the repository root run dotnet docfx docfx.json. Zero warnings or errors. Four Mermaid diagrams rendered within their article. The project Markdown links were checked separately.
- The development server ran at http://127.0.0.1:5173/04-Idle-Garage-Simulator/ during handoff. Restart per the README if unavailable.
