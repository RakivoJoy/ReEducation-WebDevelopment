# Shared Node.js tooling at the repository root

> Superseded by [Web development tooling improvements](../web-dev-tooling-backlog.md). Track all remaining work there.

Run tests, documentation checks and publishing from the repository root. Keep application builds and project-specific tests close to their source. Preserve existing demo URLs, selection flags and deployment behavior.

## Scope and ownership

Plan one reviewed PR on a separate branch, proposed as `refactor/root-tooling`. Start from a revision containing the JavaScript link tests introduced in `09e5388`. Follow the [branch policy and atomic commit rules](../../guides/development-workflow.md) before starting. Agree on the package layout, delegation and stopping points with the developer first. Only a human approves and merges the PR.

Work on one ticket at a time. Split larger tickets into buildable commits and update the owning ticket in each commit. Record the first failing test, passing checks, remaining gaps and commit references under each ticket. If delivery splits across PRs, include documentation and verification in each.

## Prioritization

ICE = Impact × Confidence × Ease, each scored from 1 to 10. Dependencies determine execution order.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| ROOT-01 | Establish the baseline and decide package ownership | 9 | 9 | 8 | 648 | Ready |
| ROOT-02 | Rebuild DocFX before link tests | 9 | 9 | 8 | 648 | Blocked |
| ROOT-03 | Move shared dependencies and commands to the root | 10 | 8 | 5 | 400 | Blocked |
| ROOT-04 | Separate shared tests from project tests | 9 | 8 | 6 | 432 | Blocked |
| ROOT-05 | Move publishing utilities and preserve output paths | 8 | 8 | 5 | 320 | Blocked |
| ROOT-06 | Switch verification scripts and GitHub Actions | 10 | 9 | 6 | 540 | Blocked |
| ROOT-07 | Document commands for learners and maintainers | 8 | 9 | 8 | 576 | Blocked |
| ROOT-08 | Verify the migration from a clean checkout | 10 | 9 | 6 | 540 | Blocked |

## Backlog items

### ROOT-01 Establish the baseline and decide package ownership

**Learning goal** — Explain how npm selects a package and how Vite resolves entry points.

**Prediction** — Which paths will change if npm starts in the repository root?

**Acceptance criteria**

- [ ] Inventory scripts, lockfiles, dependencies, Vitest projects, Vite inputs, ESLint, Prettier, TypeScript, workflow steps and path assumptions. Record existing test counts, output locations and enabled routes.
- [ ] Record the decision in `docs/ADR/`. Compare one root package with npm workspaces. Explain where practice-only dependencies belong, how to avoid duplicate installs and how to roll back.
- [ ] Identify temporary compatibility commands for existing CI callers. Keep intermediate commits runnable until ROOT-06 switches the last caller.

### ROOT-02 Rebuild DocFX before link tests

Depends on ROOT-01. npm executes lifecycle scripts in the directory containing the package manifest. While the script lives in `practice/package.json`, use the requested hook.

```json
{
  "pretest:links": "cd .. && dotnet docfx docfx.json"
}
```

**Learning goal** — Distinguish testing generated files from testing current sources.

**Prediction** — Can a valid old manifest hide a newly introduced documentation error?

**Acceptance criteria**

- [ ] In a disposable checkout, reproduce stale output by changing a published heading after a build. Demonstrate that the previous command leaves the old HTML unchanged.
- [ ] After tool restore, run `npm run test:links --prefix practice` with missing and stale output. Verify the current heading is generated before Vitest checks both Markdown and DocFX. Verify a failed build stops the command and a broken fragment fails the test.
- [ ] Remove the redundant standalone generation step from the DocFX workflow in the same change. Retain tool restore, installation and the check before packaging. Keep ordinary Vitest runs independent of .NET.

### ROOT-03 Move shared dependencies and commands to the root

Depends on ROOT-02.

**Learning goal** — Explain which settings are shared and which depend on Vite's application root.

**Prediction** — Which build inputs would resolve incorrectly if only the package manifest moved?

**Acceptance criteria**

- [ ] Establish the root manifest and lockfile using the agreed layout. Preserve dependency versions and platform-specific packages. Verify a clean `npm ci`.
- [ ] Expose `npm test`, existing project aliases, `npm run dev`, `npm run lint`, `npm run format:check`, `npm run typecheck` and `npm run build` from the root. Preserve practice-specific Vite inputs, generated assets and output directories. Exclude generated and vendor files from checks.
- [ ] When the link script moves to the root, change the hook to `"pretest:links": "dotnet docfx docfx.json"`. Remove the parent-directory change and ensure compatibility commands trigger exactly one build.

### ROOT-04 Separate shared tests from project tests

Depends on ROOT-03.

**Learning goal** — Explain how Vitest discovers tests across several folders.

**Prediction** — Which tests could run twice if project patterns overlap?

**Acceptance criteria**

- [ ] Move link tests to `tests/doc-links.test.js` and publishing tests to `tests/publishing/`. Update imports, fixture paths and the run command at the top of the link test. Resolve repository paths independently of the caller's working directory.
- [ ] Configure root Vitest discovery for shared, practice and exercise tests. Keep local tests beside their projects. Prove a sample exercise test is discovered exactly once without an exercise-specific installation.
- [ ] Verify named projects, the full suite and fallback discovery. Preserve case-sensitive paths, encoded filenames, fragments, navigation, stale-page exclusion and opt-in HTTP checks.

### ROOT-05 Move publishing utilities and preserve output paths

Depends on ROOT-04.

**Learning goal** — Trace a selected source file to its deployed URL.

**Prediction** — Which relative imports depend on the current publishing folder depth?

**Acceptance criteria**

- [ ] Move shared utilities from `practice/publishing/` to a root-owned folder. Update callers, import paths, configuration lookup and test fixtures. Keep practice-only build logic with practice.
- [ ] Compare combined output in `dist/pages` with the baseline. Test enabled, disabled and empty catalogues, case-sensitive exercise filenames, relative assets and navigation under the repository URL prefix.

### ROOT-06 Switch verification scripts and GitHub Actions

Depends on ROOT-05.

**Learning goal** — Explain why a clean runner needs different setup for each job.

**Prediction** — What happens if the regular Vitest job has no .NET SDK or generated site?

**Acceptance criteria**

- [ ] Update [the verification script](../../../scripts/verify.ps1), [Verify](../../../.github/workflows/verify.yml) and [DocFX](../../../.github/workflows/docfx.yml) for root installs and commands. Avoid duplicate installation or discovery. Preserve independent package checks where applicable. Remove temporary wrappers after switching callers.
- [ ] Verify ordinary CI runs Markdown and fixture tests without building DocFX. Verify the DocFX job restores the pinned tool, runs `npm run test:links` and generates exactly once before assembly. Fail on missing output, broken links or generation errors.
- [ ] Preserve PR labels, branch conditions, artifact paths, deployment gates and offline defaults. Keep live URL checks opt-in.

### ROOT-07 Document commands for learners and maintainers

Depends on ROOT-06. Cover each independently delivered PR before handoff.

**Acceptance criteria**

- [ ] Update the [README](../../../README.md), [DocFX guide](../../guides/docfx.md), [development workflow](../../guides/development-workflow.md), [technology conventions](../../guides/technology-conventions.md) and affected project instructions. Explain prerequisites, root commands, exercise discovery and when generation runs automatically.
- [ ] Replace obsolete paths and prefixes in active instructions. Preserve historical records. Run documented examples, verify relative links and navigation, and record DocFX warnings and test evidence.

### ROOT-08 Verify the migration from a clean checkout

Depends on ROOT-07.

**Acceptance criteria**

- [ ] On Windows and an Ubuntu runner, compare test discovery, build artifacts and published routes with ROOT-01. Record environment versions, results and any unavailable evidence.
- [ ] Run `npm ci`, `npm test` before generation, lint, formatting, type checking and build. Then run `dotnet tool restore`, `npm run test:links`, `npm run test:publishing` and combined assembly. Confirm project-specific commands still work.
- [ ] Confirm failures block packaging and no generated files enter Git. Record review evidence separately from human approval. Archive only after every ticket is verified.
