---
_lang: en
description: Trace a garage edit from Git to Vitest, see why shared changes run the full suite, and learn how GitHub Actions combines the results into one status.
---

# Change-aware testing

Suppose you edit one vehicle in the garage simulator. Which tests would you run? Now imagine the same change also updates the root lockfile. Would your answer change?

## Try the selector without editing files

Run these commands from the repository root. They give `select` a list of hypothetical changed paths. They neither modify Git nor start Vitest.

```powershell
node --input-type=module -e "import {select} from './scripts/affected.mjs'; console.log(select(['practice/04-Idle-Garage-Simulator/index.html']))"
node --input-type=module -e "import {select} from './scripts/affected.mjs'; console.log(select(['practice/04-Idle-Garage-Simulator/index.html','package-lock.json']))"
```

The first result contains `garage`. The second contains `all` because every project uses the same [root installation](root-tooling.md). The selector classifies paths. It cannot infer dependencies by reading imports.

## How a path becomes a test run

```mermaid
flowchart TD
    Start["Collect changed paths"] --> Full{"Forced full run or Git error?"}
    Full -->|Yes| All["Run every project"]
    Full -->|No| Next{"Another path?"}
    Next -->|Yes| MD{"Markdown file?"}
    MD -->|Yes| Docs["Add publishing"]
    MD -->|No| Known{"One known practice folder?"}
    Known -->|No| All
    Known -->|Yes| Add["Add its project"]
    Docs --> Next
    Add --> Next
    Next -->|No| Run["Run the selected set once"]
```

A garage README selects `publishing` because the Markdown rule comes first. Change both the README and the garage HTML and you get two projects. A change to `scripts/affected.mjs` itself triggers the full suite. An empty set starts no tests.

Run `npm run test:affected` for your actual edits. It compares tracked files with `HEAD` and adds non-ignored untracked files. Git reports a rename as a deletion and an addition so both folders count. After committing everything, an empty selection is normal. Use `npm test` for an unconditional run.

## What changes in GitHub Actions?

The Verify workflow needs a comparison between commits because the runner starts with a clean checkout.

| Event | Basis for selection |
| --- | --- |
| Feature branch push | Compare the previous revision with the pushed revision |
| Pull request | Compare the common ancestor of the base and branch with the branch tip |
| PR with `run-tests`, manual run or nightly schedule | Force all projects |

The selector writes a list to `GITHUB_OUTPUT`. GitHub turns that list into a **matrix**, one job per selected project. The value `all` starts one full run. The separate frontend build has its own job.

The **Vitest** aggregate reports one result even when the number of jobs changes. It accepts a skipped matrix only when selection succeeded and returned an empty list. A failed selector, a failed job or an unexpected skip fails the aggregate. This is why “nothing changed” and “we could not check” produce different results.

See [verification scope](development-workflow.md#verification-scope) before registering a project. A push to main also runs the full suite in the [DocFX workflow](docfx.md#github-actions) before deployment.
