# DocFX refresh

Help visitors explore a portfolio and learn how the projects work. Keep [README.md](../../README.md) as the single source for the [DocFX homepage](../index.md). Pages can add live listings from `publish.json`. GitHub must remain useful without site styling or scripts.

**Learning goal** — Explain how one Markdown file becomes three reading experiences on GitHub, in DocFX and on Pages.

**Prediction** — The developer expects a clean build to be insufficient evidence. Test whether a valid link can still land on the wrong section.

**Ownership** — Codex owns backlog preparation only. Stop after DFX-01 for agreement on implementation, delegation and checkpoints. Checkpoint acceptance and human PR approval remain separate.

## Prioritization

Multiply impact, confidence and ease (each 1–10). Review higher scores first within dependencies. Follow the [ICE template](../templates/ICE-BACKLOG.md) for status and scoring.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| DFX-01 | Record the refresh plan | 9 | 10 | 10 | 900 | Done |
| DFX-02 | Map reader journeys and link targets | 9 | 10 | 9 | 810 | Blocked |
| DFX-03 | Rewrite the shared introduction and setup | 10 | 9 | 8 | 720 | Blocked |
| DFX-04 | Reorganise navigation and verification links | 10 | 9 | 7 | 630 | Blocked |
| DFX-05 | Style DocFX and the catalogues | 9 | 7 | 5 | 315 | Blocked |
| DFX-06 | Document the publishing workflow for maintainers | 8 | 9 | 8 | 576 | Blocked |
| DFX-07 | Verify the reader experience | 10 | 9 | 6 | 540 | Blocked |
| DFX-08 | Capture the original site | 9 | 9 | 8 | 648 | Blocked |
| DFX-09 | Compare each major visual change | 9 | 8 | 7 | 504 | Blocked |
| DFX-10 | Confirm final screenshot coverage | 9 | 9 | 9 | 729 | Blocked |

## Screenshot scope for DFX-08 through DFX-10

Before capture, describe the local Pages views and storage location and obtain explicit permission under [the working agreement](../../AGENTS.md). Propose a local folder outside the repository named `docfx-refresh-screenshots/`. Stay within the approved scope. Exclude browser chrome, other tabs, credentials and personal information.

Use the [combined preview](../guides/docfx.md) at 375 × 812 and 1280 × 800 CSS pixels. Match theme, zoom, scroll position and menu state across comparisons. Record the revision, route, viewport, state and filename for each image. Keep the originals separate from generated build output.

## Backlog items

### DFX-01 Record the refresh plan

- [x] Record audience, single-source constraint, learning goal and scope boundary.
- [x] Include visual direction, maintenance and reader verification. Check scores, dependencies and links.

**Completion** — Confirmed the homepage include and separate listing step in [pages.js](../../practice/publishing/pages.js). Added three screenshot tickets and checked all ten ICE products, dependencies and relative links. The backlog is excluded from DocFX.

### DFX-02 Map reader journeys and link targets

Requires implementation agreement after DFX-01.

- [ ] Trace project discovery, first run, verification and EALC from each entry point. Record current and intended destinations, including sidebar and generated catalogue links.
- [ ] Inventory incoming links to `README.md#verification` including AGENTS.md and archived notes. Classify links to keep, retarget or remove. Identify historical setup material and project style exceptions for review.

### DFX-03 Rewrite the shared introduction and setup

Requires DFX-02 and the pre-change baseline in DFX-08.

- [ ] Put project discovery and quick start before detailed guidance. Keep the eight-step cycle and link to [EALC](../guides/ealc.md). Confirm the README and DocFX include show the same core content.
- [ ] Start [setup](../guides/getting-started.md) from an existing clone. Verify Node 24 commands and the local launcher. Archive the original empty-repository walkthrough with a historical label and repair incoming links.

### DFX-04 Reorganise navigation and verification links

Requires DFX-03.

- [ ] Group projects, learning, engineering and contributing by reader task. Use **Learning with AI - EALC** in shared and navigation headings. Surface both garage decisions and move the working agreement and ICE template under contributing.
- [ ] Give verification one authoritative destination. Reuse the workflow guide where practical. Update all affected callers together or retain a useful summary at the old anchor. Confirm the menu lands on instructions instead of the README title.

### DFX-05 Style DocFX and the catalogues

Requires DFX-04. Use the existing [launcher styles](../../practice/styles.css) as a starting point.

- [ ] Apply warm backgrounds, green accents, serif headings and readable body text. Use a common style for most projects. Agree exceptions for distinctive experiences before changing project styles. Preserve exercise requirements.
- [ ] Check narrow and wide layouts, contrast, keyboard focus, tables, code and diagrams. Keep GitHub Markdown usable independently.
- [ ] Keep live listings driven by `publish.json`. Check enabled and disabled entries and avoid duplicate lists. Start publishing behavior changes with a failing regression test.

### DFX-06 Document the publishing workflow for maintainers

Requires DFX-05. Include relevant documentation in each independently delivered PR.

- [ ] Update the [DocFX guide](../guides/docfx.md) with where to edit shared copy, navigation, styles and project visibility. Explain what differs between GitHub, plain DocFX and combined Pages.
- [ ] Verify commands, links and cleanup. Record build warnings and affected [Mermaid](../guides/mermaid.md) rendering checks.

### DFX-07 Verify the reader experience

Requires DFX-06 and DFX-10. Review the baseline and final images together. Record builds, link destinations, skipped checks and unresolved issues. Run publishing checks for shared listing changes and full verification before merge.

#### Manual checkpoint verification

1. Predict which links will appear only on Pages. Explain how a successful build could miss a misleading destination.
2. With Node 24, .NET 10 and Vite stopped, use a clean checkout. From the root run `dotnet tool restore`, `npm ci --prefix practice` (replaces installed packages), `dotnet docfx docfx.json`, `node practice/publishing/build.js` (replaces generated Pages output), then `dotnet docfx serve dist/pages`.
3. Open `http://localhost:8080/`. Use Tab and Enter to reach a live project, return home and find **Learning with AI - EALC**. Check all eight steps. Follow verification and confirm the instructions are immediately visible.
4. Compare with Markdown preview and the enabled entries in `publish.json`. With React disabled, expect no live React listing and a 404 at `/practice/03-react/`. Check at 375 and 1280 CSS pixels. Take no screenshots without separate permission.
5. Stop with Ctrl+C and run `git status --short`. Record expected versus actual destinations, readability and feedback. Keep DFX-07 **In progress** until the developer accepts the checkpoint and approves continuing. Human PR review is separate.

### DFX-08 Capture the original site

Requires implementation agreement and capture permission. Run at the start, before any changes to published content, navigation or styles.

- [ ] Capture the homepage, an EALC guide view with navigation visible and the practice and exercise catalogues at both sizes. Record the original routes so moved pages can be matched later.
- [ ] Verify each image opens and shows the intended view. Note any existing clipping, wrapping or navigation problems.

### DFX-09 Compare each major visual change

Requires DFX-08. Revisit this ticket after each major change, before starting the next one. Keep it open through the last visual change.

- [ ] Rebuild and capture affected views after changes such as a new homepage layout, navigation structure, theme or catalogue design. Skip edits that leave the rendered view unchanged.
- [ ] Compare against the baseline and previous milestone. Record improvements, regressions and follow-up work for each revision. Preserve earlier captures.

### DFX-10 Confirm final screenshot coverage

Requires DFX-06 and DFX-09. Complete before DFX-07.

- [ ] Match each baseline view to the latest screenshot that still represents the final build. Reference that file directly, even if the revision changed only in unrelated files.
- [ ] Capture only missing or changed views. If the last milestone covers the final site, take no additional screenshots. Record the before-and-after pairs and any remaining visual issues for review.
