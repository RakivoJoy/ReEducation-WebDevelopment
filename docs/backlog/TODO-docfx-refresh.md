# DocFX refresh

Help visitors explore a portfolio and learn how the projects work. Keep [README.md](../../README.md) as the single source for the [DocFX homepage](../index.md). Pages can add live listings from `publish.json`. GitHub must remain useful without site styling or scripts.

**Learning goal** — Explain how one Markdown file becomes three reading experiences on GitHub, in DocFX and on Pages.

**Prediction** — The developer expects a clean build to be insufficient evidence. Test whether a valid link can still land on the wrong section.

**Ownership** — Codex owns backlog preparation only. Stop after DFX-01 for agreement on implementation, delegation and checkpoints. Checkpoint acceptance and human PR approval remain separate.

## Prioritization

Multiply impact, confidence and ease (each 1–10). Review higher scores first within dependencies. Follow the [ICE template](../templates/ICE-BACKLOG.md) for status and scoring.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| DFX-01 | Record the refresh plan | 9 | 10 | 10 | 900 | In progress |
| DFX-02 | Map reader journeys and link targets | 9 | 10 | 9 | 810 | Blocked |
| DFX-03 | Rewrite the shared introduction and setup | 10 | 9 | 8 | 720 | Blocked |
| DFX-04 | Reorganise navigation and verification links | 10 | 9 | 7 | 630 | Blocked |

### DFX-01 Record the refresh plan

- [x] Record audience, single-source constraint, learning goal and scope boundary.
- [ ] Include visual direction, maintenance and reader verification. Check scores, dependencies and links.

**Progress** — Confirmed the homepage include and the separate listing step in [pages.js](../../practice/publishing/pages.js).

### DFX-02 Map reader journeys and link targets

Requires implementation agreement after DFX-01.

- [ ] Trace project discovery, first run, verification and EALC from each entry point. Record current and intended destinations, including sidebar and generated catalogue links.
- [ ] Inventory incoming links to `README.md#verification` including AGENTS.md and archived notes. Classify links to keep, retarget or remove. Identify historical setup material and project style exceptions for review.

### DFX-03 Rewrite the shared introduction and setup

Requires DFX-02.

- [ ] Put project discovery and quick start before detailed guidance. Keep the eight-step cycle and link to [EALC](../guides/ealc.md). Confirm the README and DocFX include show the same core content.
- [ ] Start [setup](../guides/getting-started.md) from an existing clone. Verify Node 24 commands and the local launcher. Archive the original empty-repository walkthrough with a historical label and repair incoming links.

### DFX-04 Reorganise navigation and verification links

Requires DFX-03.

- [ ] Group projects, learning, engineering and contributing by reader task. Use **Learning with AI - EALC** in shared and navigation headings. Surface both garage decisions and move the working agreement and ICE template under contributing.
- [ ] Give verification one authoritative destination. Reuse the workflow guide where practical. Update all affected callers together or retain a useful summary at the old anchor. Confirm the menu lands on instructions instead of the README title.
