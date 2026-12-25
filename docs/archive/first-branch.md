# Historical setup of the first branch

> Historical record only. This procedure assumes an empty Git history and includes a reset. For a clone, follow [Getting started](../guides/getting-started.md).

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

6. Open a pull request into `main`. Require PRs with zero required approving reviews in branch protection. Review and approve the latest revision yourself before merging. See the [review guide](../guides/agentic-ai-pull-request.md).
