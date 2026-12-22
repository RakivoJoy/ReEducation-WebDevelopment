# Selective exercise publishing

Extend the existing Pages build for static exercises. Deliver one reviewed PR.
Keep the practice catalogue, DocFX output and deployment gates intact.
The developer delegated local implementation and verification for both garages.

## Prioritization

ICE = Impact × Confidence × Ease, each from 1 to 10. Follow dependencies first.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| EX-01 | Validate exercise selection | 10 | 9 | 8 | 720 | Done |
| EX-02 | Build and link selected exercises | 10 | 8 | 7 | 560 | Done |
| EX-03 | Enable both garages | 9 | 9 | 9 | 729 | Done |
| EX-04 | Document publishing for contributors | 8 | 9 | 9 | 648 | Done |

## Backlog items

### EX-01 Validate exercise selection

**Learning goal** — Explain how a build flag selects public files.
**Prediction** — What happens if an unknown exercise is enabled?
**Ownership** — Developer approves scope and predicts before Codex starts tests.

**Acceptance criteria**

- [x] Record a failing selection test. Accept the registered garage under
  `exercises` and preserve existing practice behavior and callers.
- [x] Test omitted and false entries, including disabled `02-garage-grid`.
  Reject unknown enabled names, traversal attempts, enabled apps and non-booleans.
- [x] Keep source paths and titles in trusted metadata. Leave live flags unchanged.

**Completion** — Red: mixed selection failed with `Invalid publish.json entry: exercises/01-garage-flexbox` (1 failed, 9 passed). Green: 15 selection tests passed including disabled Grid and invalid flags. Live configuration unchanged.

### EX-02 Build and link selected exercises

Depends on EX-01. Use isolated fixtures to test selection without editing live flags.

**Learning goal** — Distinguish source paths from browser URLs.
**Prediction** — Which stylesheet URL will the browser request under a repository subpath?
**Ownership** — Codex after plan approval.

**Acceptance criteria**

- [x] First reproduce a missing output page. Copy only `övning1.html` as
  `exercises/01-garage-flexbox/index.html` and adjacent `garage-flex.css`
  into the Pages artifact. Fail clearly if a required file is missing.
- [x] Link enabled exercises from a conditional Exercises section on the generated
  homepage. Verify relative links under a project subpath and preserve practice links.
- [x] Test mixed, exercise-only and empty builds. Rebuild with the flag off in
  the same workspace and verify stale files and links disappear. Exclude PDFs,
  READMEs and unlisted assets. Leave `docs/_site` unchanged.

**Completion** — Red: the exercise-only build lacked `index.html` (1 failed, 1 passed). Green: both artifact tests passed with only HTML and CSS copied. The missing Exercises heading failed next. All 3 tests passed after linking mixed and exercise-only builds under `/course/`. All 5 artifact tests passed including missing files, unchanged DocFX input and stale route removal. Formatting passed.

### EX-03 Enable both garages

Depends on EX-02. The garage sources arrived in PR #6 (1542b40).

**Learning goal** — Identify what actually ships in the Pages artifact.
**Prediction** — Which files should appear when only exercise 01 is enabled?
**Ownership** — Codex verifies locally. A human controls review and merge.

**Acceptance criteria**

- [x] Confirm the HTML and CSS are tracked. Enable `01-garage-flexbox` and `02-garage-grid`
  under exercises in `publish.json`. Preserve all practice flags.
- [x] Run the README checks, build DocFX and run `node practice/publishing/build.js`.
  Verify both homepage links, eight Flexbox spots, five Grid spots, stylesheets and exact file list
  under `dist/pages`. Record failures or unavailable checks.
- [x] Preserve the existing main push and PUBLISH_DOCFX gates. No deployment required.

**Completion** — Tracked Flexbox sources produced exactly index.html and garage-flex.css, eight spots and a working homepage link. Scope expanded to Grid by request. Grid-only fixture failed with `Invalid publish.json entry: exercises/02-garage-grid` before registration. All 54 tests, lint and focused formatting passed afterwards. Both tracked garages linked with only index.html and their matching CSS (8 and 5 spots). Practice flags and deployment gates unchanged. DocFX 0 warnings/errors. Locked Rolldown blocked npm ci locally. Isolated clean Test passed (53 before Grid), Build stopped on existing `04-flexbox-grid/Flexbox - Demo.html` formatting. Restored dependencies with npm install --no-save. Separate typecheck and production build passed.

### EX-04 Document publishing for contributors

Depends on EX-03. Complete before PR handoff.

**Learning goal** — Explain local preview and deployment gates.
**Prediction** — Does a labeled PR deploy the site?
**Ownership** — Codex documents and verifies the contributor workflow.

**Acceptance criteria**

- [x] Update `docs/guides/getting-started.md` and `docs/guides/docfx.md`
  with registration, flags, output paths, preview, removal and cleanup.
  Explain the gen-docfx label, human review and deployment conditions.
- [x] Verify examples against project scripts, links and navigation. Build DocFX,
  record warnings and confirm the assembled site still links to the garage.

**Completion** — DocFX reported 0 warnings and 0 errors. Verified guide navigation and all three generated anchors. Reassembled Pages and confirmed HTTP 200 for the homepage, both guides, both garage pages and both stylesheets.

## Handoff

Archive check: no tracked links referenced the previous backlog path.

Local implementation complete on `feature/exercise-publishing`. Obtain specific
permission before authenticated GitHub operations. Human review and merge remain pending.
