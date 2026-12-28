# ICE Backlog — Change-aware monorepo testing

> Superseded by [Web development tooling improvements](../web-dev-tooling-backlog.md). Track all remaining work there.

## MONO-CI-01 — Run affected-project tests

**Status:** Proposed  
**Impact:** 9/10 · **Confidence:** 8/10 · **Ease:** 7/10  
**ICE score:** 504 (I × C × E; provisional)

### User story
As a developer, I want to run tests only for affected projects during development and pull requests so that feedback remains fast as the monorepo grows, without sacrificing full regression coverage.

### Test execution policy

| Trigger | Scope |
|---|---|
| Local development | Changed projects and downstream dependents |
| Feature branch push / PR | Changed projects and downstream dependents |
| Push to main (including merges) | Full suite |
| Nightly scheduled CI | Full suite |
| Manual full-test command | Full suite |

### Implementation outline
- Consolidate Vitest configuration at the repository root as part of the planned refactoring.
- Define project boundaries and a lightweight dependency map; avoid introducing Nx or Bazel initially.
- Detect changed paths using Git diffs against the PR base/merge base or appropriate push baseline; include additions, deletions and renames.
- Resolve affected projects transitively through downstream dependencies.
- Expose local commands for affected and full test runs.
- Generate a GitHub Actions test matrix from the affected-project list.
- Keep an always-running aggregate CI status check suitable for branch protection.
- Treat shared configuration, lockfiles, CI infrastructure and unresolved dependency changes conservatively: run the full suite.
- Apply selection to unit and integration tests where present; preserve existing full-suite coverage.

### Acceptance criteria
- A change isolated to one independent project runs only that project's tests.
- A shared dependency change also tests every transitive downstream dependent.
- Changes spanning multiple projects test the union without duplication.
- Documentation-only changes can skip tests when explicitly classified as safe.
- Missing Git history, ambiguous mappings or detection errors trigger full tests rather than silently skipping coverage.
- PRs report a successful aggregate check when no tests are required; failures propagate to that check.
- Every push to main and nightly run executes the full suite regardless of affected-project detection.
- Developers can run affected and full suites locally and inspect the selected projects and reasons.
- Automated tests cover the change detector and dependency resolution, including deleted/renamed files and fallback behavior.
- README/agent guidance documents commands, triggers and how to register new projects.

### Dependencies and scope
- Coordinate with root-level Vitest refactoring; verify actual project layout and existing CI before implementation.
- Initial scope: existing automated test suites; no new test framework or remote caching infrastructure required.
- Suggested implementation order: root test configuration → change detection → local commands → CI integration → verification and documentation.

### Success measures
- Compare affected-test and full-suite durations on representative changes.
- Verify full-suite coverage remains unchanged on main and nightly runs.
