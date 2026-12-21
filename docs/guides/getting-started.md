# Start the web development repository

## Connect the first branch

The local repository is already initialized. These steps assume an unborn `docs/frontend-setup` branch, no staged files and no remote. If you have committed, staged files or added a remote, stop and adapt the steps to that history.

1. On GitHub create `ReEducation-WebDevelopment` with an initial README only. Confirm its default branch is `main`. This creates a base for the first pull request.
2. In the local repository run the following checks. Expect **No commits yet**, only untracked files and no remotes.

   ```powershell
   git status --short --branch
   git branch -vv
   git remote
   ```

3. Replace `OWNER` with your GitHub account or organization. Inspect the remote commit before proceeding.

   ```powershell
   git remote add origin https://github.com/OWNER/ReEducation-WebDevelopment.git
   git fetch origin main
   git ls-tree --name-only origin/main
   ```

4. Only for the empty local history and index above, base the current setup branch on the README commit. The mixed reset sets the branch and index while preserving local file contents. Expect the local README to appear modified and the other files to remain untracked.

   ```powershell
   git reset --mixed origin/main
   git status --short --branch
   git diff -- README.md
   ```

5. Review the starter files, make your initial setup commits on the work branch and check the proposed changes. Keep your work and agent commits separate. Before publishing, verify that the branch is `docs/frontend-setup` and its upstream is unset or points to the same branch on `origin`.

   ```powershell
   git status --short --branch
   git branch -vv
   git diff --check origin/main...HEAD
   git push --set-upstream origin HEAD:refs/heads/docs/frontend-setup
   ```

6. Open a pull request into `main`. Require PRs with zero required approving reviews in branch protection. Review and approve the latest revision yourself before merging. See the [review guide](agentic-ai-pull-request.md).

## GitHub Actions

Create the labels `run-tests` and `gen-docfx` in the repository. Apply them to the PR to request the corresponding jobs. Subsequent commits on a labelled PR repeat those checks.

| Workflow | Trigger | Evidence |
| --- | --- | --- |
| Verify | PR opened, reopened or updated | Available lint, typecheck and build scripts |
| Verify | PR with `run-tests`, manual run or nightly on the default branch | Vitest output for each project with a test script |
| DocFX | PR with `gen-docfx`, manual run or push to main | Download the `webdevelopment-docfx` artifact |

Manual runs are available from Actions once the workflows reach the default branch. For optional documentation deployment, review the published content, choose GitHub Actions as the Pages source and set the repository Actions variable `PUBLISH_DOCFX` to `true`. The next push to main deploys the documentation. Reserve a separate hosting plan for the coursework app if you publish both.

## Verify locally

Run `./scripts/verify.ps1 -Mode Build` or `./scripts/verify.ps1 -Mode Test` from PowerShell. CI uses Node.js 24 and PowerShell on Linux. The shared practice package and each immediate subfolder of `apps/` and `exercises/` can contain an independent npm project. Commit its lockfile. Each selected project runs `npm ci`, which replaces installed dependencies. Missing scripts are skipped. Check the log for actual test counts before claiming coverage.

## Three independent pages

Keep static markup in `practice/01-html-css/`, browser modules in `practice/02-javascript/` and React in `practice/03-react/`. Use the shared practice package to run Vitest from the first HTML test. Keep test scripts outside the static page. For an existing clone check the branch and upstream and skip initial setup.

Follow [verification](../../README.md#verification) to install and launch all three examples. Use the [comparison guide](catalogue-comparison.md) for direct addresses and browser checks.
