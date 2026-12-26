# Exercise catalogue

One planned PR for selective navigation and learning notes. Coursework stays unchanged.

## Prioritization

ICE = Impact × Confidence × Ease (1–10 each). Implement navigation before documenting it.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| EX-05 | Generate the exercise catalogue | 10 | 9 | 8 | 720 | Done |
| EX-06 | Explain Flexbox | 8 | 9 | 9 | 648 | Done |
| EX-07 | Explain Grid | 8 | 9 | 8 | 576 | Done |
| EX-08 | Document and verify publication | 9 | 9 | 7 | 567 | Done |
| EX-09 | Link published exercises | 8 | 10 | 9 | 720 | Done |

## Backlog items

### EX-05 Generate the exercise catalogue

- [x] Verify all four selections, mixed builds, relative links, asset isolation and stale removal. Preserve direct links and deployment gates.

Green — all seven page tests passed, including repeated mixed builds for both, Grid, Flexbox and neither. All 15 selection tests passed. No workflow changes.

Shared the standalone catalogue template and stylesheet. Six page tests passed with the updated heading and Grid output checks.

Red — 3 of 7 page tests failed, including ENOENT for exercises/index.html. Added descriptions to the trusted registry before wiring the launcher.

### EX-06 Explain Flexbox

- [x] Connect the Flexbox README diagrams to nested axes, wrapping, spacing and vehicle sizing. Include a DevTools experiment.

Verified 648px and 316px row thresholds and the 96px to 76px font calculation against border-box CSS. Rendering checked under EX-08.

Checked nested direct children, default row axes and centering rules against the source. Local links resolve.

### EX-07 Explain Grid

- [x] Illustrate the Grid README with tracks, roadway, VIP span and actual automatic placement. Compare Flexbox and include a DevTools experiment.

Verified automatic order 1, 2, 3, VIP, 4 and explicit roadway rules. Documented the outstanding assignment TODO without editing coursework.

Traced six children and the four lines on each axis against the rendered example. Verified local links.

### EX-08 Document and verify publication

Depends on EX-05 through EX-07.

- [x] Teach contributors registration and learning notes in DocFX and getting-started guides. Verify diagrams, package checks, site build and HTTP routes before handoff.

Final DocFX rebuild reported zero warnings and errors. Combined site rebuilt successfully. No references required relocation. Human review and publication remain pending.

Getting-started preview verified under /ReEducation-WebDevelopment/ in Edge at 320px. Home, both catalogues and both garages fit. Tab reached all three exercise catalogue links with solid outlines. DocFX serve returned 200 for home, launchers, garages and CSS, 404 for disabled React and a source README. All six fenced blocks parsed and rendered to SVG with bundled Mermaid. Grid measurements confirmed the VIP span and DevTools experiment. No screenshots or hosted checks.

Clean git archive at 742fe86 (last package change) passed verify.ps1 Test (55 tests) and Build (ESLint, full Prettier, TypeScript, Vite). Registration guide built with zero DocFX warnings or errors. Combined build passed.

### EX-09 Link published exercises

Depends on EX-05. Help visitors find demos and contributors maintain links.

- [x] Link the catalogue from the root README and both garage READMEs. Include demo and source links.
- [x] Explain disabled routes in the DocFX guide. Check links against the assembled site.

Red — the root README had no public catalogue link.

The root catalogue link resolves to the assembled exercises/index.html.

Both garage demo targets and catalogue links resolve in dist/pages. Relative source, PDF and image links passed.

DocFX built with zero warnings and errors. The combined build passed. Hosted URLs await deployment verification.
