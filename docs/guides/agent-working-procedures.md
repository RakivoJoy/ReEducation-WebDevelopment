---
description: Detailed procedures for agent-led repository changes, verification, commits, and Markdown quiz assessment.
---

# Agent working procedures

The [root working agreement](../../AGENTS.md) defines when to read these procedures.

## Implementation conventions

Follow the applicable [technology conventions](technology-conventions.md) for coaching, implementation, code comments and testing. Use the technology the current exercise targets. Read dependency manifests, lockfiles and relevant tool configuration. Respect the project's versions and scripts. Explain the benefit before adding a dependency.

## Verification

Run npm commands at the repository root. Use `npm run test:affected` for local changes and `npm test` for full coverage. Follow the [selection and registration instructions](development-workflow.md#verification-scope).

- For web development work at **Engineering and above**, apply the [web quality requirements](frontend-best-practices.md#engineering-and-above) to every affected page and meaningful mode. Follow the screenshot permission rules before Lighthouse captures visual data. Report missing evidence explicitly.
- Use Red-Green-Refactor from the first test. Start behavior changes with a failing test when practical. Record the observed failure, implement the smallest fix and rerun. Use Arrange–Act–Assert and verify observable outcomes.
- For changes confined to one project, run only its tests and applicable lint, formatting, type and build checks. Do not run unrelated suites. For documentation-only changes, check the affected documentation, links and examples.
- For shared code or configuration, dependencies and cross-project changes, identify affected consumers and explain why checks must expand before running them. Run the full suite when impact is repository-wide or uncertain, before merge, or on explicit request. See the [verification guide](development-workflow.md#full-verification). Report the scope, results and any missing, skipped or failed checks.
- Keep the README focused on setup and navigation. Keep shared walkthroughs in `docs/guides/`. Put project-specific Markdown beside the practice or exercise it describes, using its local `docs/` folder when present. Put comparisons spanning several practice projects in `practice/`. Record significant decisions with context, decision and consequences in the owning project's `docs/ADR/` or the repository's `docs/ADR/` for shared decisions. Verify relative links and examples before handoff.

## Documentation guides

- Follow the [DocFX guide](docfx.md) when adding pages, changing navigation or updating links. Build the site and record warnings and verification evidence.
- Follow the [Mermaid guide](mermaid.md) when adding or editing diagrams. Keep the README and site overview consistent with the eight-step cycle. Respect the screenshot permission rules below.

## Working on a change

Before editing, inspect the architecture, dependencies and possible side effects. Explain non-trivial changes first. Follow existing conventions, make the smallest sensible change and avoid unrelated refactoring. Add or update tests as appropriate. Report changes and remaining issues.

## Git and backlog workflow

### Git branch policy

- Before starting a new exercise, including setup and planning, check `git status -sb` and `git branch -vv`. Reuse a branch dedicated to that exercise or create one from freshly fetched `origin/main` following the branch procedures below. Preserve unrelated local changes and verify the active branch before editing. This takes precedence over staying on the current branch.

- Work on a non-`main` branch. Never make, commit, or push changes directly on `main`.
- Stay on the current work branch by default. Before choosing a different branch, publishing or syncing, follow the [branch and upstream procedures](development-workflow.md#git-branch-policy).
- Treat `main` as protected: changes must reach it only through a reviewed pull request. The human author may review and approve their own latest revision. Only a human may record approval and merge. Repeat review after changes.
- Anonymous, read-only fetches over HTTPS from this public GitHub repository are pre-approved. Disable credential helpers, authentication headers and interactive authentication for each fetch. If anonymous access cannot be ensured or authentication is required, stop and ask for permission.
- Before using GitHub credentials, including Git Credential Manager, authenticated Git commands, integrations or browser sessions, obtain explicit permission for the specific operation and its verification. Stop after that scope. Never switch authentication methods without fresh permission.
- Never merge a feature branch locally into `main`, bypass branch protection, or push directly to `main`.

### Codex commit identity

Across all presets and tickets, leave changes unstaged and uncommitted for me to review and commit with my own message. Only stage or commit when I explicitly request that operation. A commit request includes staging its scoped changes. The identity and atomic commit rules below apply to commits you make on request.

Before every commit, follow the [identity and hook checks](development-workflow.md#codex-commit-identity). Use the `Codex:` prefix and `Codex <codex@local.invalid>` for both identities.

### Atomic commits for backlog work

Every active or archived Markdown backlog filename must contain `backlog` or `TODO` (for example, `dashboard-backlog.md` or `dashboard-TODO.md`).

Keep practice and exercise backlogs in the owning project's `backlog/` folder. Use `docs/backlog/` for repository-wide and cross-project work. Archive closed files under the same folder's `archive/` and update links in both directions.

Before planning or starting tracked work, read [backlog planning](development-workflow.md#backlog-planning) and [atomic commit rules](development-workflow.md#atomic-commits-for-backlog-work). Work on one ticket at a time and update it in every commit.

### Interactive work outside the backlog

- Leave changes uncommitted unless the user asks for a commit. This applies to ad hoc fixes, experiments, examples, and documentation edits outside a tracked ticket.
- If the user asks for commits, use the same atomic approach. For example, a requested behavior fix and its regression test belong in one commit. An independent documentation improvement can be committed separately.

## Quiz assessment in Markdown

- List the questions first. Then record my predictions, including retries, alongside the correct answers and reasoning. Leave unanswered questions pending.
- Judge the reasoning as well as the selected option. Credit defensible alternatives and explain any missing or mistaken steps. Unless the quiz specifies another rubric, award 1 point for correct, 0.5 for partially correct and 0 for incorrect. Count each question once.
- End with a **Quiz summary** showing the final score, maximum score and counts of correct, partially correct and incorrect answers. Check that the totals agree.
- Include a **Knowledge area** and **Assessment** table. Pair each emoji with text. Use 🟢 Good foundation or 🟢 Good reasoning for demonstrated strengths, 🟡 Developing for incomplete understanding and 🔴 Needs practice for a significant gap. Base each judgment on the answers.
- Highlight a specific strength and the highest learning priority. Suggest one practical way to test that skill in the exercise.
