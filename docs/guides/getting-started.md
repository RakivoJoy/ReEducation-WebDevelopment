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

Apply `run-tests` to request Vitest and `gen-docfx` to generate the documentation. Adding any label reruns the frontend build and all checks selected by the current labels. With both labels attached, each new commit runs all three checks. Removing a label does not start a run.

| Workflow | Trigger | Evidence |
| --- | --- | --- |
| Verify | PR opened, reopened or updated | Available lint, typecheck and build scripts |
| Verify | PR with `run-tests`, manual run or nightly on the default branch | Vitest output for each project with a test script |
| DocFX | PR with `gen-docfx`, manual run or push to main | Download the `webdevelopment-docfx` artifact |

Choose GitHub Actions as the Pages source and set the repository Actions variable `PUBLISH_DOCFX` to `true`. Each push to `main` then publishes DocFX and the [examples and exercises selected in publish.json](docfx.md#publish-practice-examples). A human reviews the latest revision and merges the PR.

For a new exercise, [register its number, title, description and source filenames](docfx.md#register-a-static-exercise) before enabling its folder under `exercises`. [Preview the combined site](docfx.md#preview-the-combined-site) from `dist/pages`. Open **Exercises** on the homepage. At `/exercises/`, check the descriptions, open each enabled garage and return home using the catalogue link. Disabling the last exercise removes the catalogue and its homepage section. On Pages these paths start with `/ReEducation-WebDevelopment/`. To remove a route, set its flag to `false` and rebuild. The build clears stale files and links. Deployment replaces the public copy.

Use `gen-docfx` on a PR to check the combined build. PR and manual runs do not deploy. The downloadable `webdevelopment-docfx` artifact contains documentation only.

## Verify locally

Run `./scripts/verify.ps1 -Mode Build` or `./scripts/verify.ps1 -Mode Test` from PowerShell. CI uses Node.js 24 and PowerShell on Linux. The shared practice package and each immediate subfolder of `apps/` and `exercises/` can contain an independent npm project. Commit its lockfile. Each selected project runs `npm ci`, which replaces installed dependencies. Missing scripts are skipped. Check the log for actual test counts before claiming coverage.

## Four independent pages

Keep static markup in `practice/01-html-css/`, classic scripts in `practice/02-javascript-basic/`, browser modules in `practice/02-javascript/` and React in `practice/03-react/`. Use the shared practice package to run Vitest from the first HTML test. Keep test scripts outside the static page. For an existing clone check the branch and upstream and skip initial setup.

Follow [verification](../../README.md#verification) to install and launch all four examples. Use the [comparison guide](catalogue-comparison.md) for direct addresses and browser checks.

## Test one page

From `practice/`, run `npm ci` once after checkout. Stop Vite with Ctrl+C before a clean install on Windows because running processes can lock native dependencies. Each example has a `tests/` subfolder. Shared search cases and interactions live in `practice/tests/`. Use the trailing slash to distinguish the two JavaScript paths.

```powershell
npm test -- 01-html-css/tests/
npm test -- 02-javascript-basic/tests/
npm test -- 02-javascript/tests/
npm test -- 03-react/tests/
```

## Format and lint

Open the repository root in VS Code. In Extensions, search for `@recommended` and install Prettier and ESLint. This workspace selects Prettier on save for HTML, CSS, JavaScript, JSX, TypeScript and TSX. The practice package pins the formatter and supplies `.prettierrc`. If saving has no effect, check whether VS Code shows Restricted Mode. Only trust folders you have reviewed. Check the language mode, select **Format Document With...** and inspect the Prettier output channel. Run `npm ci` in practice if local tools are missing.

From `practice/`, run `npm run format:check` to report formatting differences. Run `npm run format` to rewrite the matched files and review the diff. Saving and formatting again should produce no further changes. Use `npm run lint` to catch issues such as an unused variable that still looks neatly formatted. The root Build check runs both read-only checks before type checking and bundling.
