# Web development tooling improvements

Run affected tests during development, move shared tooling to the repository root, configure exercise publishing in one manifest and make the portfolio source easy to find.

## Delivery and approval

**Engineering · Plan approved · One PR on `dev/tooling-improvments`**

After plan approval, Codex implements, tests and documents one ticket at a time in table order. Continue between tickets without manual checkpoints. Atomic commits authorized. Only a human reviews, approves and merges the latest PR revision. Plan approval does not grant GitHub credential access.

Start behavior changes with a failing check where practical. Follow the [atomic commit rules](../guides/development-workflow.md#atomic-commits-for-backlog-work). Under each ticket record the failure, passing checks, gaps and implementation references when available. Mark **Done** only after verifying the criteria. A blocked ticket becomes **Ready** when its predecessor is verified.

## Prioritization

ICE = Impact × Confidence × Ease, each scored from 1 to 10. The table follows delivery order. Dependencies and the agreed sequence take precedence over provisional scores. The infrastructure walkthroughs follow navigation in reading order.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| TOOL-01 | Run affected-project tests locally and in CI | 9 | 8 | 7 | 504 | In progress |
| ROOT-01 | Establish the baseline and decide package ownership | 9 | 9 | 8 | 648 | Done |
| ROOT-02 | Rebuild DocFX before link tests | 9 | 9 | 8 | 648 | Done |
| ROOT-03 | Move shared dependencies and commands to the root | 10 | 8 | 5 | 400 | Done |
| ROOT-04 | Separate shared tests from project tests | 9 | 8 | 6 | 432 | Done |
| ROOT-05 | Move publishing utilities and preserve output paths | 8 | 8 | 5 | 320 | Done |
| ROOT-06 | Switch verification scripts and GitHub Actions | 10 | 9 | 6 | 540 | In progress |
| ROOT-07 | Document commands for learners and maintainers | 8 | 9 | 8 | 576 | Done |
| ROOT-08 | Verify the migration from a clean checkout | 10 | 9 | 6 | 540 | In progress |
| TOOL-03 | Organize SmartParking documentation | 5 | 10 | 9 | 450 | Done |
| PUB-05 | Validate exercise entries in the manifest | 10 | 9 | 7 | 630 | Done |
| PUB-06 | Assemble multiple pages and nested assets | 10 | 8 | 7 | 560 | Done |
| PUB-07 | Migrate Exercises 01–04 and prove single-file registration | 9 | 9 | 8 | 648 | Done |
| PUB-08 | Verify SmartParking after migration | 9 | 8 | 8 | 576 | Done |
| PUB-09 | Document publishing for contributors | 8 | 9 | 9 | 648 | Done |
| TOOL-02 | Make GitHub links discoverable | 8 | 9 | 10 | 720 | Done |
| TOOL-04 | One root package | 8 | 10 | 9 | 720 | Done |
| TOOL-05 | Change-aware testing | 10 | 10 | 9 | 900 | Done |
| TOOL-06 | From manifest to GitHub Pages | 10 | 9 | 9 | 810 | Done |

## 1. Change-aware testing

### TOOL-01 Run affected-project tests locally and in CI

**Evidence** — Disposable local clone selected html, react and basic for unstaged, staged and untracked paths. Push and triple-dot PR comparisons selected all for shared changes, HEAD returned empty, missing history and FORCE_FULL selected all. Git Bash ran the workflow aggregate with errexit. Success and empty/skipped passed. Failed matrix, failed detection and unexpected skip failed. The shared homepage change selected all 210 tests in 5.40 s. Hosted event delivery remains unverified.

**Evidence** — Workflow change ran 194 tests in 4.73 s. Hosted matrix, aggregate status and nightly runs pending PR evidence. ROOT-07 covers test:affected, full test, run-tests override and project registration.

**Evidence** — Node 24.24 baseline 190 tests in 59 files (5.46 s). Missing selector failed first. Shared package change selected all 194 tests in 60 files (4.84 s), all passed.

Use the current `practice/` package and named Vitest projects first. Keep selection independent of the package location so ROOT-03 and ROOT-04 can move it without changing its decisions. Use existing unit and integration suites without adding a build orchestrator or remote cache.

**Acceptance criteria**

- [ ] Record current full discovery and counts. Map project paths and downstream dependencies. Test isolated changes, transitive dependents and overlapping selections. Run each selected project once.
- [ ] Test local staged, unstaged and new files, PR merge bases and push before/after revisions. Include additions, deletions and both sides of renames. Run everything on missing history, unknown paths, ambiguous mappings, detection errors or shared configuration, lockfile and CI changes.
- [ ] Provide local affected and full commands with a selection report and reasons. Keep `npm test` as the full run. Compare timings and counts for representative isolated and shared changes.
- [ ] Generate a matrix on feature pushes and PRs without requiring the current `run-tests` label. Use that label to request full coverage. Keep manual and nightly runs full and verify every main push still runs the full suite before deployment.
- [ ] Exercise the always-running aggregate status with a passing matrix, a failed job and an empty selection. Only explicitly safe documentation changes may skip project tests. Preserve Markdown checks and fail the aggregate if required tests fail or cannot run.
- [ ] Give ROOT-07 the command examples, trigger policy, fallback cases and project registration steps to verify after relocation.

## 2. Root tooling

### ROOT-01 Establish the baseline and decide package ownership

**Evidence** — [Package decision](../ADR/root-tooling.md). 194 tests, nine link checks passed. Combined build produced six practice and four exercise routes with a large chunk warning.

Depends on TOOL-01. Include its selector and matrix in the migration inventory. The link tests from `09e5388` are already present.

**Acceptance criteria**

- [ ] Inventory scripts, lockfiles, dependencies, Vitest projects, Vite inputs, ESLint, Prettier, TypeScript, workflow steps and path assumptions. Record existing test counts, output locations and enabled routes.
- [ ] Record the decision in `docs/ADR/`. Compare one root package with npm workspaces. Explain where practice-only dependencies belong, how to avoid duplicate installs and how to roll back.
- [ ] Identify temporary compatibility commands for existing CI callers. Keep intermediate commits runnable until ROOT-06 switches the last caller.

### ROOT-02 Rebuild DocFX before link tests

**Evidence** — Disposable checkout of 7f49c90 with restored DocFX 2.78.5 and npm run test:links --prefix practice passed nine checks with missing and stale output. The new verification-marker heading appeared in the generated homepage. A broken fragment failed two checks. Malformed docfx.json stopped npm before Vitest. The root command reproduced both failure paths.

**Evidence** — Disposable build omitted a subsequently added heading. New lifecycle ran DocFX once, nine tests passed. Destructive failure probes reserved for disposable verification.

Depends on ROOT-01. npm executes lifecycle scripts in the directory containing the package manifest. While the script lives in `practice/package.json`, use the requested hook.

```json
{
  "pretest:links": "cd .. && dotnet docfx docfx.json"
}
```

**Acceptance criteria**

- [x] In a disposable checkout, reproduce stale output by changing a published heading after a build. Demonstrate that the previous command leaves the old HTML unchanged.
- [x] After tool restore, run `npm run test:links --prefix practice` with missing and stale output. Verify the current heading is generated before Vitest checks both Markdown and DocFX. Verify a failed build stops the command and a broken fragment fails the test.
- [x] Remove the redundant standalone generation step from the DocFX workflow in the same change. Retain tool restore, installation and the check before packaging. Keep ordinary Vitest runs independent of .NET.

### ROOT-03 Move shared dependencies and commands to the root

**Evidence** — Windows clean clone at f43456a used Node 24.15.0 and npm 11.12.1. Root npm ci installed 229 packages offline. Both verification modes, lint, formatting, types, practice build and 210 post-generation tests passed. One pretest hook generated DocFX for nine passing link checks. No compatibility wrappers remain.

**Evidence** — Root npm test initially failed ENOENT. Fixed three broken handover links after relocation. Nine link tests, lint, typecheck and practice build passed. Switched install callers here to keep CI buildable.

Depends on ROOT-02.

**Acceptance criteria**

- [x] Establish the root manifest and lockfile using the agreed layout. Preserve dependency versions and platform-specific packages. Verify a clean `npm ci`.
- [x] Expose `npm test`, existing project aliases, `npm run dev`, `npm run lint`, `npm run format:check`, `npm run typecheck` and `npm run build` from the root. Preserve practice-specific Vite inputs, generated assets and output directories. Exclude generated and vendor files from checks.
- [x] When the link script moves to the root, change the hook to `"pretest:links": "dotnet docfx docfx.json"`. Remove the parent-directory change and ensure compatibility commands trigger exactly one build.

### ROOT-04 Separate shared tests from project tests

**Evidence** — Initial discovery exposed relative fixture failures and two outdated dashboard option-order assertions reproduced with node --test. All 206 tests in 61 files passed, including 12 dashboard tests also passing standalone. Formatting passed.

Depends on ROOT-03.

**Acceptance criteria**

- [ ] Move link tests to `tests/doc-links.test.js` and publishing tests to `tests/publishing/`. Update imports, fixture paths and the run command at the top of the link test. Resolve repository paths independently of the caller's working directory.
- [ ] Configure root Vitest discovery for shared, practice and exercise tests. Keep local tests beside their projects. Prove a sample exercise test is discovered exactly once without an exercise-specific installation.
- [ ] Verify named projects, the full suite and fallback discovery. Preserve case-sensitive paths, encoded filenames, fragments, navigation, stale-page exclusion and opt-in HTTP checks.

### ROOT-05 Move publishing utilities and preserve output paths

**Evidence** — 45 publishing checks passed. Combined assembly and isolated garage build succeeded with preserved output locations.

Depends on ROOT-04.

**Acceptance criteria**

- [ ] Move shared utilities from `practice/publishing/` to a root-owned folder. Update callers, import paths, configuration lookup and test fixtures. Keep practice-only build logic with practice.
- [ ] Compare combined output in `dist/pages` with the baseline. Test enabled, disabled and empty catalogues, case-sensitive exercise filenames, relative assets and navigation under the repository URL prefix.

### ROOT-06 Switch verification scripts and GitHub Actions

**Evidence** — Both scripts/verify.ps1 modes passed in a clean clone. Windows PowerShell initially treated the redirected Vite warning as an error. Repeating without stderr redirection passed. Ordinary discovery before generation passed 209 and skipped the generated check. Forced DocFX mode without output failed one of nine, then one generation passed all nine. Reviewed the main push full test gate before Pages upload. Hosted events remain unverified.

**Evidence** — SmartParking rebuilt with root Vite and Tailwind. Generated CSS and license have no Git content changes. Hosted checks pending.

**Evidence** — Garage selection passed 97 tests in 1.88 s versus 206 in 5.14 s. Removed duplicate DocFX generation and checked matrix install branches.

Depends on ROOT-05.

**Acceptance criteria**

- [ ] Update [the verification script](../../scripts/verify.ps1), [Verify](../../.github/workflows/verify.yml) and [DocFX](../../.github/workflows/docfx.yml) for root installs and commands. Avoid duplicate installation or discovery. Preserve independent package checks where applicable. Remove temporary wrappers after switching callers.
- [ ] Verify ordinary CI runs Markdown and fixture tests without building DocFX. Verify the DocFX job restores the pinned tool, runs `npm run test:links` and generates exactly once before assembly. Fail on missing output, broken links or generation errors.
- [ ] Update the garage benchmark workflow and retest TOOL-01 selections after the moves. Preserve the revised PR label behavior, branch conditions, artifact paths, deployment gates and offline defaults. Keep live URL checks opt-in.

### ROOT-07 Document commands for learners and maintainers

**Evidence** — Project examples now use the root install. Nine regenerated link checks passed.

**Evidence** — Rebuilt DocFX and passed nine link checks. Two existing homepage image warnings remain.

Depends on ROOT-06. Cover each independently delivered PR before handoff.

**Acceptance criteria**

- [ ] Update the [README](../../README.md), [DocFX guide](../guides/docfx.md), [development workflow](../guides/development-workflow.md), [technology conventions](../guides/technology-conventions.md) and affected project instructions. Document affected and full commands, selection reasons, triggers, fallback rules and new project registration in the workflow and agent instructions. Explain prerequisites, root commands, exercise discovery and when generation runs automatically.
- [ ] Replace obsolete paths and prefixes in active instructions. Preserve historical records. Run documented examples, verify relative links and navigation, and record DocFX warnings and test evidence.

### ROOT-08 Verify the migration from a clean checkout

**Evidence** — Repeated the Windows clean clone verification at f43456a. See final PR evidence below. The clone stayed clean after assembly. Ubuntu evidence remains open.

**Evidence** — Clean Windows local clone with Node 24.24 and npm 11.21.3 installed 229 packages offline. Fixed stale Nebula import and formatting. 205 passed before generation with one generated check skipped. Lint, format, types, build, nine regenerated links, 45 publishing tests and assembly passed. Ubuntu pending.

Depends on ROOT-07.

**Acceptance criteria**

- [ ] On Windows and an Ubuntu runner, compare test discovery, build artifacts and published routes with ROOT-01. Record environment versions, results and any unavailable evidence.
- [ ] Run `npm ci`, `npm test` before generation, lint, formatting, type checking and build. Then run `dotnet tool restore`, `npm run test:links`, `npm run test:publishing` and combined assembly. Confirm project-specific commands still work.
- [ ] Confirm failures block packaging and no generated files enter Git. Record review evidence separately from human approval. Keep the backlog active through navigation and final verification.

### TOOL-03 Organize SmartParking documentation

**Evidence** — Nine link checks passed after the move. The combined build matched all ten dashboard paths in the clean checkout. Only line endings differed in the generated stylesheet and license.

Requires ROOT-08. Move the Exercise 04 assignment and quizzes into its existing documentation folder before testing publication.

**Acceptance criteria**

- [x] Keep README, AGENTS, backlog and browser assets in place. Update incoming and outgoing links and check Markdown and generated links.
- [x] Confirm the published file set is unchanged.

## 3. Exercise publishing

The current [manifest](../../publish.json) enables all four exercises. JavaScript already lists multiple files and nested assets for SmartParking. Move registration into the manifest while preserving existing URLs, practice builds, compiler choices and deployment gates. See the [original publishing work](archive/TODO-publishing.md) and [exercise history](archive/TODO-exercise-publishing.md).

### PUB-05 — Validate exercise entries in the manifest

**Evidence** — [Migration decision](../ADR/exercise-manifest.md) documents the compatibility window and rollback.

**Evidence** — New registration failed at the boolean selector. All 47 publishing checks passed after validation, file preflight and HTML escaping. TOOL-03 review found no stale assignment links and nine regenerated link checks passed.

Requires TOOL-03. Use the relocated publisher. Record the migration contract in `docs/ADR/` and keep intermediate builds working.

**Acceptance criteria**

- [x] Define each exercise by folder key, explicit boolean `enabled`, catalogue title and description, HTML entry and a list of relative asset paths. Preserve practice and app behavior.
- [x] Test omitted and disabled entries, invalid types, unsafe folder names, absolute paths, traversal, symlink escapes and conflicting destinations. Reject invalid input before writing output. Escape manifest text in generated HTML and test markup characters.
- [x] Preserve the current publishing path until the new assembler is ready. Record the migration decision and consequences.

### PUB-06 — Assemble multiple pages and nested assets

**Evidence** — All 48 publishing tests passed including prefix resolution, exclusion and disabled rebuild. Repeated all 16 assembly tests.

**Evidence** — Nested fixture first failed with missing home.html. Restored linked entry aliases and switched to explicit file copies.

Requires PUB-05.

**Acceptance criteria**

- [x] Publish the entry as `index.html`. Preserve its original URL when linked by sibling pages. Handle an entry already named `index.html` without duplicate writes.
- [x] Copy only declared files, preserving nested directories. Fail clearly on missing files. Exclude unlisted sources, tests, quizzes and assignments.
- [x] Test a multipage fixture under the repository URL prefix. Verify relative links, CSS, scripts and license paths. Rebuild with the fixture disabled and confirm its catalogue entry and stale files disappear.

### PUB-07 — Migrate Exercises 01–04 and prove single-file registration

**Evidence** — Final formatting check flagged the catalogue assertion. Prettier and all 49 publishing tests passed after wrapping it.

**Evidence** — The pre-existing 05-demo fixture gained both a numbered catalogue link and files from its manifest alone. All 16 assembly tests passed.

**Evidence** — Old boolean unexpectedly passed the new rejection test. After removing the fallback all 49 checks passed. All 313 files matched 872929c byte for byte, including six practice projects and four exercises. Deployment still requires push to main with PUBLISH_DOCFX enabled.

Requires PUB-06.

**Acceptance criteria**

- [x] Move existing exercise metadata into the manifest and remove duplicate exercise registration from JavaScript. Preserve catalogue order, titles, descriptions, URLs and existing file sets.
- [x] Compare the built site before and after migration. Check practice selection, homepage links and deployment conditions.
- [x] With fixture files already present, register a new exercise through the manifest alone. Assert that the catalogue and output update without edits to the publisher or per-exercise test lists.

### PUB-08 — Verify SmartParking after migration

**Evidence** — All ten paths under exercises/04-smartparking-dashboard/ matched 872929c, including nine runtime files and a separate DocFX preview. Chrome 159.0.8154.113 served only the combined site under the repository prefix. Tailwind index.html and plain.html in Midnight, Classic and Framework defaults had no failed or external requests, one English H1 and no overflow at 320 or 1366 px. Enter switched pages without changing appearance. Tab and Shift+Tab traversed Confirm and Close, with a 3 px outline on the 48 px Close button. The accessibility tree exposed Repair space 14 and both named buttons. Escape restored the opener. Confirm focused H2 and updated status. Lighthouse 13.9.1 navigation for each of the six URLs scored 98/100/100/100 Desktop and 100/100/100/100 Mobile (performance, accessibility, best practices, SEO). Screen reader speech and physical zoom unverified.

Requires PUB-07. Compare against the already enabled dashboard.

**Acceptance criteria**

- [x] Use Tailwind as the entry. Include both dashboard URLs, their styles, required scripts and license files. Check the actual final assets against the baseline.
- [x] Serve the assembled site locally. Verify page switching, style persistence, keyboard access and repair behavior where implemented. Check network requests for missing assets or dependencies on the source checkout.
- [x] Apply the [web quality guide](../guides/frontend-best-practices.md) and root privacy rules to published pages and modes. Record results and gaps. Leave deployment to the existing reviewed workflow.

### PUB-09 — Document publishing for contributors

**Evidence** — Nine regenerated link and navigation checks passed. DocFX reported the two existing homepage preview path warnings.

**Evidence** — Parsed the JSON example from the guide and assembled React and both dashboard pages from the root. Disabling the dashboard removed its index. Restored the checked-in build.

Requires PUB-08. Replace the obsolete two-file registration instructions.

**Acceptance criteria**

- [x] Update the [DocFX guide](../guides/docfx.md) with a working manifest example, local build and preview commands, expected paths, cleanup and troubleshooting. Cover enabling, disabling and adding a second page.
- [x] Explain which assets to ship and how to distinguish build inputs from browser dependencies. Reproduce the example from the repository root.
- [x] Verify documentation links, navigation and DocFX warnings. Record the results alongside the relevant delivery.

## 4. GitHub navigation

### TOOL-02 Make GitHub links discoverable

**Evidence** — Documented the link checks. Nine regenerated checks passed. Lighthouse 13.9.1 on Chrome 159, both prefixed homepages, light and forced dark runs, reached 100 Desktop across all four categories with desktop throttling. Mobile accessibility, best practices and SEO reached 100. Mobile performance 84–85 reflects render blocking, unused template resources and image delivery. Destination URLs verified locally without contacting GitHub.

**Evidence** — Corrected low contrast and heading level, enabled keyboard theme activation and prevented the decorative external glyph from entering the accessible name. Chrome 159 showed the two named links in order, visible 3 px focus and no overflow on both prefixed homepages at 320 and 1366 px, light and dark. Enter and Space opened the desktop theme menu.

**Evidence** — The generated source link assertion first received undefined. Nine regenerated checks and all 210 affected tests passed after adding both destinations. Initial Lighthouse desktop accessibility was 88, with theme control, sidebar heading and contrast failures.

Follow PUB-09. Help recruiters and developers reach the source from the portfolio homepage.

**Acceptance criteria**

- [x] Add a prominent **View on GitHub** link to the header or introduction with a GitHub icon and accessible name. Target the [repository](https://github.com/RakivoJoy/ReEducation-WebDevelopment). Add the [author profile](https://github.com/RakivoJoy) to the footer and retain project source links.
- [x] Check destinations, visual consistency, keyboard order and visible focus on mobile and desktop in both themes. Verify the standalone and combined homepages under the repository prefix.
- [x] Update the homepage maintenance notes in the [DocFX guide](../guides/docfx.md) and verify the documented link checks.

## 5. Infrastructure walkthroughs

### Walkthrough revision checks

Rechecked all three guides after moving their language and descriptions into DocFX file metadata. Nine regenerated link checks and all 210 affected tests passed. DocFX retained two homepage preview path warnings. Combined assembly succeeded with the Vite chunk size warning.

Chrome 159.0.8154.113 rendered all six Mermaid diagrams in light and dark at 320 and 1366 CSS pixels. No label overflow or page-wide scrolling was detected. Narrow screens scroll inside diagrams. Each page had one H1, English language metadata and a unique description.

Lighthouse 13.9.1 navigation scores below follow performance, accessibility, best practices and SEO order. Routes are relative to the standalone site.

| Guide | Desktop | Mobile |
| --- | --- | --- |
| `docs/guides/root-tooling.html` | 99 / 89 / 100 / 100 | 94 / 96 / 100 / 100 |
| `docs/guides/change-aware-testing.html` | 100 / 89 / 100 / 100 | 94 / 96 / 100 / 100 |
| `docs/guides/publishing-pipeline.html` | 100 / 89 / 100 / 100 | 85 / 96 / 100 / 100 |

The first audit flagged contrast in the template, plus desktop theme control ARIA and outline heading order. The shared theme now applies the homepage keyboard and heading fixes to guides and strengthens contrast on both navigation labels and the footer.

On repeat, all three guides and the homepage scored 100 for accessibility, best practices and SEO on both profiles. Desktop/mobile performance was 99/94 for TOOL-04, 100/95 for TOOL-05, 100/87 for TOOL-06 and 100/84 for the homepage. Enter opened the theme menu in light and dark on desktop. Tab and Shift+Tab were sampled. Full keyboard, assistive technology, zoom, separate dark Lighthouse audits and other DocFX routes remain unverified.

### TOOL-04 One root package

**Revision** — Traced 2cabc17, 242ce75 and 70829f5 from the root install through discovery and output directories. Garage passed 97 tests and the fallback project passed 12.

**Evidence** — The garage and other commands passed 97 and 12 tests respectively. Nine generated link checks passed with two existing homepage image warnings. Chrome 159 rendered the diagram at 320 and 1366 px in both themes without clipped labels.

For learners maintaining the repository. Explain the move from practice to the root, test discovery and the three output folders.

**Acceptance criteria**

- [x] Write [One root package](../guides/root-tooling.md) with a Mermaid diagram and a reproducible example.
- [x] Add the page to DocFX Engineering, verify the example and generated links, and inspect diagram rendering.

### TOOL-05 Change-aware testing

**Revision** — Followed fb1a60d, f828823 and 4f76414. Garage HTML with its README selected garage and publishing. Adding the lockfile selected all.

**Evidence** — The two selector examples returned garage and all. Nine generated link checks passed with two existing homepage image warnings. Chrome 159 rendered the diagram at 320 and 1366 px in both themes without clipped labels.

For learners maintaining the repository. Trace a garage edit and a shared edit through local selection, the CI matrix and its aggregate status.

**Acceptance criteria**

- [x] Write [Change-aware testing](../guides/change-aware-testing.md) with a Mermaid diagram and a reproducible example.
- [x] Add the page to DocFX Engineering, verify the example and generated links, and inspect diagram rendering.

### TOOL-06 From manifest to GitHub Pages

**Revision** — Traced e87395c, 30c40c6 and 20a6fd7. The assembled dashboard contained both pages and both example stylesheets. The final quiz was absent.

**Evidence** — Assembly included all three guides. Both HTML pages and generated CSS existed, and the final quiz was absent. Nine generated link checks passed with two existing homepage image warnings. Chrome 159 rendered the diagram at 320 and 1366 px in both themes without clipped labels.

For learners maintaining the repository. Follow SmartParking from the manifest through assembly and distinguish preview, upload and deployment.

**Acceptance criteria**

- [x] Write [From manifest to GitHub Pages](../guides/publishing-pipeline.md) with a Mermaid diagram and a reproducible example.
- [x] Add the page to DocFX Engineering, verify the example and generated links, and inspect diagram rendering.

## Final PR evidence

**Local verification only.** Windows at f43456a passed 210 tests in 61 files in 5.76 s after generation, up from 206 at handover. Shared selection passed 210 in 5.40 s. Lint, formatting, types, production build, nine regenerated links, 49 publishing tests and combined assembly passed. DocFX reported two existing image path warnings for the garage and dashboard previews. Chrome loaded both. Vite warned about a 614 kB chunk. Under /ReEducation-WebDevelopment/ the homepage, both catalogues, six enabled practice routes and Exercises 01–04 returned 200. Disabled React returned 404. See PUB-08 and TOOL-02 for the browser checks. Unchanged demos and catalogues were not individually re-audited with Lighthouse. No external URL checks, hosted matrix, scheduled run or Ubuntu run. No human approval recorded.

Apply the [web quality requirements](../guides/frontend-best-practices.md#engineering-and-above) and repository privacy rules to every affected page and mode. Run [full verification](../guides/development-workflow.md#full-verification) again on the combined change. Record test selection and timings, build and link results, DocFX warnings, published routes, accessibility checks and missing evidence before human PR review.

## Superseded plans

These snapshots preserve the original proposals. Track progress only here.

- [Change-aware testing](archive/change-aware-testing-backlog.md) — MONO-CI-01 → TOOL-01
- [Root tooling](archive/TODO-root-tooling.md) — ROOT-01 through ROOT-08
- [Publishing refactor](archive/PUB-refactor-backlog.md) — PUB-05 through PUB-09
- [GitHub navigation](archive/github-navigation-backlog.md) — ICE-01 → TOOL-02
