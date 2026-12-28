# Selective GitHub Pages publishing

Deliver one Pages site with DocFX and explicitly selected practice examples.
Codex owns implementation and automated verification. No course checkpoint.
Publication and human PR review remain separate.

## Prioritization

ICE = Impact × Confidence × Ease, each scored from 1 to 10. Follow dependencies first.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| PUB-01 | Validate public examples | 10 | 9 | 9 | 810 | Done |
| PUB-02 | Assemble a clean site and catalogue | 10 | 8 | 7 | 560 | Done |
| PUB-03 | Deploy the combined artifact | 9 | 9 | 8 | 648 | Done |
| PUB-04 | Document publishing for contributors | 8 | 9 | 9 | 648 | Done |

## Backlog items

### PUB-01 Validate public examples

**Learning goal** — Explain what the build selects and where React runs.
**Prediction** — React executes in the visitor's browser.

- [x] Accept only boolean choices for supported practice folders. Reject unknown enabled pages.
- [x] Omit web routes for missing or false entries. Keep source visibility separate.

Red: the selection module was missing. Green: nine Vitest cases passed for absent, disabled, enabled and invalid choices.

Verified publish.json selects HTML and both JavaScript variants. React remains disabled.

### PUB-02 Assemble a clean site and catalogue

Depends on PUB-01.

- [x] Build all four variants independently with portable assets and a filtered homepage.
- [x] Verify removal, no enabled pages and production links without changing the local launcher.

Red: the Pages builder was missing. Green: a temporary site rebuilt with four, one and zero examples. All emitted asset links resolved and removed routes disappeared.

The launcher check failed on a missing practice/index.html. It now passes with only the enabled links. ESLint passed.

Built the root manifest with Node 24 and DocFX. Verified all three selected routes and the filtered homepage in dist/pages. The local launcher is unchanged.

### PUB-03 Deploy the combined artifact

Depends on PUB-02.

- [x] Check the combined site on DocFX builds and preserve main-only publication and the Pages switch.

Workflow check failed on the old docs-only Pages path, then passed for dist/pages and both publication guards. Clean npm ci, DocFX and the Pages build passed in an isolated copy. The downloadable documentation artifact remains separate. Hosted deployment awaits merge.

### PUB-04 Document publishing for contributors

Depends on PUB-03. Covers this branch's single planned PR.

- [x] Update the setup and DocFX guides for opt-in publication, removal and local preview.
- [x] Build documentation, verify links and record automated checks before handoff.

Added enable, disable and preview instructions. DocFX built without warnings or errors and emitted the publishing section anchor.

Verified the setup guide link and its DocFX target. Local HTTP returned 200 for both guides, the homepage, launcher and three selected examples, and 404 for React. All 43 tests, lint, formatting, type checking and production build passed. DocFX reported zero warnings and errors.
