# Change-aware testing

A pull request that fixes the garage page used to need the `run-tests` label to start the Verify workflow's Vitest job. That job ran the whole suite. Now Verify chooses tests automatically, and the same label asks for **every** project.

Locally, `npm run test:affected` makes the same choice using your working tree. The difference between your terminal and GitHub is usually the list of files Git supplies.

## Follow a garage change

Suppose you fix the garage HTML and update its README. Run this PowerShell example from the repository root to see the decision without editing either file. It calls only the selection function in `scripts/affected.mjs`.

```powershell
@'
import { select } from './scripts/affected.mjs'
const dir = 'practice/04-Idle-Garage-Simulator/'
const files = [dir + 'index.html', dir + 'README.md']
console.log(select(files))
console.log(select([...files, 'package-lock.json']))
'@ | node --input-type=module
```

The first call returns `projects: ['garage', 'publishing']`. The two files sit side by side, yet they need different checks.

```mermaid
flowchart TD
    A["Garage index.html"] -->|Folder map| B["garage"]
    C["Garage README.md"] -->|Markdown rule| D["publishing"]
    B --> E["Collect unique project names"]
    D --> E
    E --> F["One local Vitest run with two filters"]
```

The selector checks the `.md` extension first because the repository link checker reads Markdown in every folder. For other files it looks for exactly one practice folder in `practice/projects.js`. Adding a second garage script to the example still selects `garage` only once.

The second call returns `full: true` and `projects: ['all']`. The lockfile can change the tools available to every project. As soon as one path falls outside the known folders, the selector discards the narrower selection. Locally it launches Vitest without filters. There is no Vitest project named `all`.

### Why SmartParking runs more tests than you might expect

[Test discovery](root-tooling.md#how-vitest-finds-the-right-files) answers “Which group owns this test?” Vitest puts `dashboard.test.mjs` in `other`. Change selection answers “Which groups could this edit affect?” The selector has no practice folder mapping for `exercises/04-smartparking-dashboard/repair.mjs`, so it chooses the full suite. It never follows JavaScript imports to narrow that decision.

## Where the list of files comes from

| Run | What Git compares |
| --- | --- |
| Local `npm run test:affected` | The current files against `HEAD`, including staged and unstaged changes, plus new files Git does not ignore |
| Verify on a feature push | The branch tip before the push against the checked-out revision |
| Verify on a pull request | The common ancestor of the base and checked-out revision against `HEAD`, using Git's three-dot comparison |

After committing the garage fix, the local list can be empty while the pull request still includes both files. A rename counts as a deletion and an addition so moving a file between projects checks both sides. If Git cannot read the comparison revision, the script requests a full run.

Use `npm test` for full coverage locally. On Windows, `./scripts/test-affected.ps1` and `./scripts/test-all.ps1` run the corresponding npm commands from the root and return their exit codes. Neither installs dependencies.

## How GitHub turns two results into one check

On GitHub the selection script writes the project list to `GITHUB_OUTPUT`. The **matrix** in `.github/workflows/verify.yml` repeats the same job for each entry. Here is the first example on a pull request.

```mermaid
flowchart TD
    A["select outputs two names"] --> B["Run garage tests"]
    A --> C["Run publishing tests"]
    B --> D["Vitest aggregate"]
    C --> D
    D -->|Both passed| P["Pass"]
    D -->|Either failed| F["Fail"]
```

The jobs can run in parallel. A failure in one leaves the other running so you get both results. The **Vitest** check also examines the selection job itself.

- **Empty list** — Selection succeeded and returned `[]`. The matrix must be skipped for the check to pass.
- **Full run** — `['all']` creates one job that runs the entire suite. Manual Verify runs, the nightly schedule and the `run-tests` label take this path.
- **Selection job failed** — The check fails even if the matrix never started. This differs from a Git error the script caught and converted into a full run.

The frontend build reports separately. A push to `main` runs the full suite in the [DocFX deployment workflow](publishing-pipeline.md#what-reaches-github-pages).

## Trace the change in Git

Compare `git show fb1a60d` for the local selector with `git show f828823 -- .github/workflows/verify.yml` for the matrix and aggregate. Commit `4f76414` added the Windows shortcuts. See [verification scope](development-workflow.md#verification-scope) when adding a practice project.
