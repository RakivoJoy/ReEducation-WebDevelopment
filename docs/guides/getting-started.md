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

Run `./scripts/verify.ps1 -Mode Build` or `./scripts/verify.ps1 -Mode Test` from PowerShell. CI uses Node.js 24 and PowerShell on Linux. Each immediate subfolder of `apps/` and `exercises/` can contain an independent npm project. Commit its lockfile. Each selected project runs `npm ci`, which replaces installed dependencies. Missing scripts are skipped. Check the log for actual test counts before claiming coverage.

When you reach JavaScript, install Vitest in the project directory with `npm install --save-dev vitest` and set the test script with `npm pkg set "scripts.test=vitest run"`. Use React Testing Library and a DOM test environment when you reach components. The [DocFX guide](docfx.md) covers the separate documentation build.

## One page in three stages

Keep one small course catalogue in `apps/course-list/`. Save each working stage in Git before changing the implementation.

1. **HTML and CSS.** Create `index.html` and `styles.css`. Show a heading and three course cards for HTML, CSS and React. Predict how many columns fit at 360 pixels. Check for horizontal scrolling and readable headings. No npm setup is needed.
2. **JavaScript.** Add a labelled search input. Predict what happens for `re`, `xyz` and a blank query. Test a pure matching function with Vitest, then connect it to the page. Verify that clearing the input restores all courses.
3. **React.** Preserve the behavior while moving rendering into components. Decide who owns the query and whether the filtered list needs separate state. Reuse the matching tests and add a component test for clearing the field. Try the [manual checkpoint](agentic-ai-demo.md).
