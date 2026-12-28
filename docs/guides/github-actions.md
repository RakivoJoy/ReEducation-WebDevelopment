# Reading GitHub Actions checks

[Pull request #31](https://github.com/RakivoJoy/ReEducation-WebDevelopment/pull/31) showed eight successful Verify checks. **The full test suite ran twice.** Each run had four jobs, and only one of those jobs executed the tests.

## Why did the same names appear twice?

GitHub calls the automation defined in a YAML file a *workflow*. Each event that starts it creates a separate *run*. The rows in the Checks tab are the *jobs* inside those runs.

| Verify run | What GitHub checked | Result |
| --- | --- | --- |
| [Branch push](https://github.com/RakivoJoy/ReEducation-WebDevelopment/actions/runs/52391276665) | The commit pushed to `dev/tooling-improvments`. The selector normally compares it with the previous branch tip. | All four jobs passed |
| [Pull request](https://github.com/RakivoJoy/ReEducation-WebDevelopment/actions/runs/52391283034) | The proposed merge with the target branch. PR #31 carried the `run-tests` label, which requested every project. | All four jobs passed |

The label applies only to the PR run. The push independently selected `all`. These results can differ on another PR, especially when the target branch has changed since the developer last updated their branch.

## What did each Verify job do?

**Frontend build** and **select** could start together. The test jobs waited for the selection. The final **Vitest** check evaluated the selection and test results independently of the frontend build.

| Job | Work performed on PR #31 | Where to investigate a failure |
| --- | --- | --- |
| Frontend build | Installed locked dependencies with `npm ci`, then ran ESLint, Prettier in check mode, TypeScript without emitting files and a Vite production build of `practice`. | Look for the first failed command in the PowerShell step. A formatting failure can stop the job before Vite starts. |
| select | Used Git history and `scripts/affected.mjs` to choose which Vitest projects to run. Returned `["all"]`. | Check the comparison base and the selection reason. Shared or unrecognized paths can trigger a full run. |
| tests (all) | Installed dependencies and ran `npm test` through `scripts/verify.ps1 -Mode Test`. The `all` entry produced one job for the entire suite. | Open this job for failing assertions, expected values and stack traces. |
| Vitest | Checked that selection succeeded and the requested test jobs passed. | Inspect **select** first, then the individual **tests** jobs. |

**Can Vitest be green when no tests ran?** Yes. If selection succeeds and returns an empty list, the workflow expects the test jobs to be skipped. On PR #31, the successful **tests (all)** rows confirm that both runs actually executed tests.

## Why were two jobs skipped?

- [Garage benchmark / measure](https://github.com/RakivoJoy/ReEducation-WebDevelopment/actions/runs/52391813624/job/162058021493) evaluated the PR when it closed. A merge to `main` needs the `benchmark` label to trigger this measurement. PR #31 lacked that label, so this run produced no simulator performance report. The benchmark also has scheduled and manual triggers.
- [Publish GitHub Pages](https://github.com/RakivoJoy/ReEducation-WebDevelopment/actions/runs/52391283113) skipped deployment because this was a PR run. **Generate DocFX** passed with the `gen-docfx` label. To check publication, open the [separate push to main](https://github.com/RakivoJoy/ReEducation-WebDevelopment/actions/runs/52391813407) and inspect the deployment job.

## Reproduce a check locally

From the repository root with dependencies installed, run the command matching the failed step.

| Check | Command |
| --- | --- |
| ESLint | `npm run lint` |
| Prettier | `npm run format:check` |
| TypeScript | `npm run typecheck` |
| Vite | `npm run build` |
| Full test suite | `npm test` |

For a smaller change, try `npm run test:affected`. It uses local changes, so a clean checkout can select fewer tests than the PR did. See [Change-aware testing](change-aware-testing.md) for how files map to projects and [From manifest to GitHub Pages](publishing-pipeline.md) for what reaches the live site.
