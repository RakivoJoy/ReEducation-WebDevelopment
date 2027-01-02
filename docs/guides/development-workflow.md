# Development workflow

## Verification scope

Run `npm ci` at the root. Use `npm run test:affected` to print the local changes against HEAD (including new files) and run their projects. A clean tree selects nothing. Use `npm test` for full coverage. Shared or unknown paths and failed Git comparisons trigger full tests. Markdown selects publishing checks.

Feature pushes compare the previous tip and PRs use the base merge point. The `run-tests` label requests full coverage. Main pushes, manual Verify runs and nightly checks run everything. The Vitest status combines matrix results.

Register practice folders and their aliases in `practiceEntries`, and exercises with tests in `testProjects`, in `practice/projects.js`. Add a matching root script when a convenience alias is useful. Vitest and the affected selector share the project map. For SmartParking, use `npm run test:smartparking`. Static exercises without Vitest suites use their README checks and keep the conservative full-test fallback for source changes. Keep shared inputs on the full path unless all consumers are mapped. Check discovery with `npm test`.

## Scaffold a project

From the repository root, preview the paths before creating a folder. Choose `exercise` or `practice`, a lowercase slug, and `static`, `javascript`, or `react`. Add `--test` for a Vitest smoke test.

```powershell
node scripts/new-project.mjs --dry-run --test exercise example-demo javascript
node scripts/new-project.mjs --test exercise example-demo javascript
npm exec -- vite exercises/example-demo
npm exec -- vite build exercises/example-demo
npm test -- exercises/example-demo/page.test.mjs
```

The scaffold uses the root toolchain. It creates a project folder with its own README, page and styles, plus the chosen entry point and optional test. The test runs under Vitest's `other` project until you register a scoped project. A static project without tests still needs its page checks. Use a numbered exercise slug such as `05-example-demo` if you plan to [register it for publication](docfx.md#register-a-static-exercise). Update navigation and publication configuration separately when needed.

To roll back an unused scaffold, first check `git status --short` and inspect the generated folder for work to preserve. Remove only that folder. If you registered or linked the project separately, revert those edits separately.

Limit checks to the affected project. From the repository root with Node 24 and dependencies installed, use these commands for garage-only work.

```powershell
npm run test:garage
npm exec -- eslint practice/04-Idle-Garage-Simulator
npm exec -- prettier --check "practice/04-Idle-Garage-Simulator/**/*.{html,css,js}"
npm run build:project -- garage
```

The test alias is equivalent to `npm test -- --project garage`. Substitute the project name and folder from `practice/projects.js`. Include JSX and TypeScript extensions where used. Type checking currently covers only React. The isolated build writes to the selected folder under `practice/dist/`.

For shared changes, explain which consumers are affected and run their checks. Validate publication settings with `npm run test:publishing` and the [combined Pages build](docfx.md). For documentation alone, check affected links and examples and follow the DocFX guide. Run [full verification](#full-verification) for repository-wide or uncertain impact, before merging or on request. Record scope and any gaps.

CI's frontend build still runs the root practice build. Root lint and formatting scripts cover `practice/`, `scripts/`, and `tests/`. For a static exercise, follow its README and verify the actual page, keyboard interactions, and production publishing output when applicable. A named Vitest project adds test coverage for that project and does not extend the root lint or build scope.

## Agent workflows

Choose a [preset](../../AGENTS.md#agentic-coding-presets) before working. Engineering is the default. Codex clients with repository skill discovery can use `ealc-ticket`, `scoped-verification`, and `pr-review` for their matching tasks. Follow the [EALC](ealc.md), this verification guide, or the [PR review guide](agentic-ai-pull-request.md) when skill discovery is unavailable. Use the [handover template](agent-handover.md) to start a fresh session and the [lessons index](../learnings/INDEX.md) when prior evidence is relevant.

## Full verification

Use Node 24. From the repository root, run each check and inspect its output before continuing.

```powershell
npm test
npm run lint
npm run format:check
npm run typecheck
npm run build
```

For clean installs across projects, stop Vite and return to the repository root. Each mode replaces installed packages with `npm ci`. Check the reported script and test counts for skipped projects.

```powershell
./scripts/verify.ps1 -Mode Test
./scripts/verify.ps1 -Mode Build
```

For publication changes, also [preview the combined site](docfx.md#preview-the-combined-site). Visit a selected route, then check that a disabled route returns 404.

## Git branch policy

- Stay on the current non-`main` branch by default. Long-lived branches can cover a class demo or learning exercise across sessions, including small code, test, documentation and instruction changes.
- When on `main`, reuse a suitable existing work branch if available. Create a branch only when no suitable branch exists for work starting on `main`, for substantial unrelated work, or when explicitly requested. For a new branch, run `git fetch origin main`, then `git switch --no-track -c <branch-name> origin/main`.
- Keep related follow-up changes on the same branch even when the branch prefix describes only the initial task.

Before publishing or syncing:

- Check `git status --short --branch` and `git branch -vv`. The upstream must be the same-named branch on `origin`, or unset before first publication. If it points to `origin/main` or another branch, remove it with `git branch --unset-upstream` while on the affected work branch.
- On first publication, explicitly name the remote destination and set it as the upstream. For example, after verifying that the current branch is `feature/course-filter`, run `git push --set-upstream origin HEAD:refs/heads/feature/course-filter`. Verify the destination before running the command.
- Use VS Code **Sync Changes** only after verifying the upstream is the same-named remote branch. Open a pull request with `main` as its base and the published work branch as its head.

Use these branch naming conventions:

- `feature/<short-description>` for new functionality.
- `fix/<short-description>` for bug fixes.
- `docs/<short-description>` for documentation-only changes.
- `refactor/<short-description>` for maintainability-focused refactoring.
- `test/<short-description>` for test additions or improvements.

Use lowercase words separated by hyphens, for example `feature/course-search` or `fix/list-pagination`.

## Backlog planning

Every active or archived Markdown backlog filename must contain `backlog` or `TODO` (for example, `dashboard-backlog.md` or `dashboard-TODO.md`). Update incoming links when renaming a file.

When creating a backlog, use the [ICE backlog template](../templates/ICE-BACKLOG.md) for scoring, status, and acceptance criteria. Follow the format of an existing backlog when updating it.

- Prefer one or two ticket ID prefixes per backlog and never exceed three. Use descriptive titles and section headings to distinguish technologies and phases. Keep IDs stable once referenced in commits or pull requests.
- Include at least one dedicated, ICE-scored documentation ticket in every backlog, even when the work has no manual checkpoint. Name the audience, changed behavior, target pages, dependencies and verification evidence. Schedule documentation before handoff and cover every independently delivered PR.
- Include learning goals and prediction prompts only for the Educational preset.
- For every manual [EALC checkpoint](agentic-ai-demo.md), include numbered verification steps in the ticket itself. Give the safe setup, exact commands or UI actions, concrete inputs, expected success and failure results, cleanup, and feedback to record. Never include secrets. Identify the approval boundary and keep the checkpoint **In progress** until the developer verifies it and approves continuing.
- Choose the backlog folder by the scope of the work. Keep related TODO lists there too. Start with the relevant ticket and its prerequisites.

| Scope | Active files | Closed files |
| --- | --- | --- |
| One practice project | `practice/<project>/backlog/` | `practice/<project>/backlog/archive/` |
| One exercise | `exercises/<project>/backlog/` | `exercises/<project>/backlog/archive/` |
| Repository-wide or cross-project | `docs/backlog/` | `docs/backlog/archive/` |

When a backlog closes, move the whole file into its sibling archive folder and update links to and from it. Keep a file with unfinished or paused tickets in the active folder until the whole backlog closes. Use archived records for historical context, decisions and verification evidence.

## Codex commit identity

- For every commit Codex creates, use the subject prefix `Codex:` and set both the Git author and committer to `Codex <codex@local.invalid>`. Set the identity for the commit command only.
- Check both identities manually for every commit. If the repository includes an executable `scripts/git-hooks/commit-msg`, inspect it and the current hooks configuration first. Enable it once per clone with `git config --local core.hooksPath scripts/git-hooks` only if no custom hooks would be displaced.
- Run `git -c user.name=Codex -c user.email=codex@local.invalid commit -m "Codex: ..."`. Before committing, verify `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT` with the same overrides. If inherited environment variables override the identity, set the author and committer explicitly for that invocation.

## Atomic commits for backlog work

- Update the active ticket in every backlog commit. Mark the start, record intermediate evidence or mark verified completion in that same commit.
- Work on one backlog ticket at a time. Every backlog commit must belong to exactly one ticket and include only that ticket's ID in the subject. This applies to planning, implementation, tests, and backlog status updates.
- Prefer several small commits within a ticket whenever the work can be split into independently verifiable steps. Identify those steps before editing. Use one commit when the ticket has a single cohesive change.
- Split a ticket into multiple buildable commits when its diff touches 3 or more files or totals 50 or more added and deleted lines. Plan the split before editing and keep tightly coupled changes together within a step.
- Sequence dependent tickets so each has its own commits. Commit shared groundwork under the ticket that owns it, then use it in later tickets. When a change spans layers, plan buildable intermediate steps such as adding a compatible contract before switching callers.
- Keep each commit buildable. Include the implementation, tests, and wiring needed to verify its purpose. Keep tightly coupled changes within the same ticket together when splitting them would break the build or leave the behavior untestable.
- Before each commit, review the staged diff against the named ticket and run the relevant checks. Stage only changes needed for that step. Use a subject that describes what the step changes.
- Keep the ticket **In progress** while work or required checks are pending. Mark it **Done** in its own final implementation or verification commit after all acceptance criteria have been verified.
