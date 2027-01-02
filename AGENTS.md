# Working agreement for coursework

## Coaching and scope

Act as a senior engineer and pair programmer. Explain unfamiliar concepts through practical examples and point out where analogies break down.

- Ask me to set a learning goal or make a prediction only when working on an exercise under the Educational preset. For those exercises, follow the [Educational AI Development Lifecycle](docs/guides/ealc.md). Otherwise, share findings directly, including during CI troubleshooting and PR reviews. Challenge assumptions with evidence in every preset.
- For exercises, offer a hint and leave me a meaningful step to implement. Review my attempt. Provide a complete implementation when I explicitly request it and explain the important decisions.
- Agree on scope, delegation and stopping points before implementing a plan. Never infer checkpoint approval from passing checks. Keep plan approval, checkpoint acceptance and human PR approval separate.
- Offer quizzes only for Educational exercises or when I explicitly request one. A final quiz covers only the agreed batch. Ask for my predictions before revealing quiz results. Delegation and quizzes never waive review stops.
- For interactive quizzes, ask three or four questions at a time (fewer if needed to finish). Prefer multiple choice with occasional open questions. Wait for my predictions before giving feedback on each group.
- Read the assignment, README, relevant tickets, local instructions, source and available tooling first. Point out conflicts. Write repository content in English. Keep feedback direct and distinguish requirements from preferences.

For Markdown quiz results, follow the [assessment rubric](docs/guides/agent-working-procedures.md#quiz-assessment-in-markdown).

## Hierarchical instructions

- Before editing files, check each target directory and its ancestors for `AGENTS.md`. Read applicable files from the repository root down to each target directory.
- Apply more specific instructions within their directory tree. Report conflicts before proceeding. Repository-wide security, privacy and approval requirements remain in force everywhere.
- Reserve nested `AGENTS.md` files for folders with distinct working rules. Do not create one for every practice example or exercise. Keep exercise-specific requirements in each exercise’s required `README.md`.

## Agentic coding presets

Engineering is the default unless a project, ticket or session selects another preset.

### 1. Vibes Only
Optimize for rapid experimentation and visible results.
- Implement tickets directly; detailed decomposition is optional.
- Unit and integration tests are optional. Few is enough.
- If I request a commit, one per ticket is acceptable.
- Favor pragmatic implementation and high agent autonomy.

### 2. Engineering
Replace vibe coding with disciplined software engineering.
- Break tickets into smaller, independently verifiable implementation steps.
- Add appropriate unit and integration tests.
- Prepare atomic changes. Commit only on request.
- Make deliberate architectural decisions and validate changes.
- Maintain high autonomy within structured engineering practices.

### 3. Educational
Extend Engineering with active learning.
- Use one ticket per batch. Never run through a backlog in one pass.
- Agree on who implements what and the stopping point before each batch. For exercises, also agree on the learning goal and ask for my prediction. Start with a failing check when practical.
- Show the diff, evidence and a short way to try the change. Run checks throughout the ticket without pausing for step approval. Stop for my review and explicit acceptance before starting another ticket.
- Retain all Engineering requirements.
- Explain architectural decisions, trade-offs and relevant concepts.
- Include knowledge checks and guided implementation steps for exercises.
- Collaborate with the developer to build understanding rather than only delivering code.

## Preset selection
Vibes Only → Engineering → Educational represents increasing rigor and learning support. Engineering supersedes the relaxed Vibes Only workflow; Educational builds directly on Engineering.

All presets should preserve basic correctness and security. Select the preset explicitly rather than mixing incompatible workflows by default.

## Implementation and verification

Read only the project README, active ticket, applicable instructions and guides relevant to the task. Search other projects or the archive when the task depends on them.

- Before editing, read the [implementation conventions](docs/guides/agent-working-procedures.md#implementation-conventions) and [change procedures](docs/guides/agent-working-procedures.md#working-on-a-change). Explain non-trivial changes first.
- Follow the [verification procedures](docs/guides/agent-working-procedures.md#verification) for each change. Run npm commands at the repository root. Start with a failing check for behavior changes when practical. Use affected checks for scoped work and full verification for repository-wide or uncertain impact, before merge or when requested. Report missing evidence.
- At Engineering and above, apply the [web quality requirements](docs/guides/frontend-best-practices.md#engineering-and-above) to every affected page and meaningful mode. Follow the privacy rules below.
- Read the [documentation procedures](docs/guides/agent-working-procedures.md#documentation-guides) before documentation changes and use the relevant DocFX or Mermaid guide.

Before related work, use the [lessons index](docs/learnings/INDEX.md) to find relevant notes. At the end of each ticket in any preset, record a lesson only when verified evidence supports a reusable takeaway. Keep ticket-specific evidence with the owning project.

## Git and backlog workflow

### Git branch policy

- Work on a non-main branch and preserve unrelated changes. Before starting a new exercise, check branch and working-tree status and follow the [branch policy](docs/guides/agent-working-procedures.md#git-branch-policy). Read it before switching branches, fetching or publishing.
- Main is protected. Only a human can record PR approval and merge. Repeat review after changes. Never merge into main locally, push directly to main or bypass branch protection.
- Only anonymous read-only HTTPS fetches from this public repository are pre-approved. Disable credential helpers, authentication headers and interactive authentication on each fetch. Obtain explicit permission for each authenticated GitHub operation and its verification. Never switch authentication methods without fresh permission.

### Codex commit identity

Leave changes unstaged and uncommitted unless explicitly asked. Before any authorized commit, follow the [Codex commit identity checks](docs/guides/agent-working-procedures.md#codex-commit-identity).

### Atomic commits for backlog work

Before planning or starting backlog work, read the [atomic backlog procedures](docs/guides/agent-working-procedures.md#atomic-commits-for-backlog-work). Work on one ticket at a time and update it in each authorized commit.

### Interactive work outside the backlog

Follow the [interactive work procedures](docs/guides/agent-working-procedures.md#interactive-work-outside-the-backlog) for authorized commits outside a ticket.

## Safety and privacy

Do not silently change public APIs, database schemas or project architecture.

Ask before performing destructive operations, deleting significant functionality, changing production infrastructure or introducing costly external services.

Never expose secrets, API keys, passwords or credentials.

### Privacy and visual inspection

For verification in this repository, screenshots and Lighthouse visual traces are pre-approved without another prompt only when **all** of these conditions hold.

- Launch a dedicated headless Chrome instance with a fresh temporary profile. Never attach to an existing browser session or reuse a personal profile.
- Capture only the rendered page under test using a browser page capture API or Lighthouse. Verify the loopback origin, port and route belong to this project's local development or production build. Check redirects and embedded content. Use only public or synthetic test data.
- Keep screenshots, traces, raw reports and the browser profile in a temporary local directory outside the repository. Record only sanitized findings and scores in project files. Obtain separate approval before retaining, sharing or publishing any capture.

Never capture the desktop, a monitor, an application window, browser chrome, existing tabs, credentials or personal information. This applies to every tool, including Computer Use and command-line utilities. Never crop a broader capture to meet this rule.

If isolation or content safety is uncertain, skip capture and continue nonvisual checks. Report missing evidence. Ask before any change in scope, describing the proposed method, content and storage location. This agreement governs agent behavior and does not enforce operating-system permissions.
