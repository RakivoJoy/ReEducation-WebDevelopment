# Monorepo efficiency backlog

Repository: RakivoJoy/ReEducation-WebDevelopment
Destination: docs/backlog/monorepo-efficiency-backlog.md
Default preset: Engineering
Baseline: read-only audit of main, 30 December 2026.

## Outcome and boundaries

Reduce recurring Codex context, preserve reusable knowledge, and make new exercises/practices cheap to create, without splitting repositories or changing public portfolio URLs. Preserve root npm tooling, EALC, DocFX, ICE, protected main, explicit Git/commit permissions, screenshot privacy and human review. Read current applicable AGENTS.md and backlog before starting; reconcile changes since the audit. Do not duplicate existing TOOL-01 or ROOT-07 work; extend or link to their unfinished acceptance criteria. No new dependencies unless justified.

## Prioritization

ICE = Impact × Confidence × Ease (1–10 each). Estimates are initial, not measurements. Dependencies override score order.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| MEM-01 | Slim always-loaded agent context | 10 | 9 | 8 | 720 | Verified locally |
| MEM-02 | Register exercises for affected tests | 9 | 10 | 7 | 630 | Verified locally |
| MEM-03 | Capture reusable lessons and index them | 9 | 9 | 8 | 648 | Verified locally |
| MEM-04 | Introduce on-demand agent skills | 9 | 8 | 7 | 504 | In progress |
| MEM-05 | Make handovers self-contained | 9 | 9 | 9 | 729 | In progress |
| MEM-06 | Scaffold projects from existing conventions | 8 | 8 | 7 | 448 | Verified locally |
| MEM-07 | Consolidate project registration | 7 | 8 | 6 | 336 | Verified locally |
| MEM-08 | Benchmark context and workflows | 9 | 8 | 7 | 504 | In progress |
| MEM-09 | Document and verify adoption | 8 | 9 | 8 | 576 | In progress |
| MEM-10 | Split agent presets into on-demand files | 9 | 9 | 8 | 648 | In progress |
| MEM-11 | Run and publish the benchmark comparison | 8 | 9 | 8 | 576 | Done |
| MEM-12 | Publish the benchmark as a practice project | 7 | 9 | 8 | 504 | Done |
| MEM-13 | Measure development workflows offline | 9 | 9 | 8 | 648 | Done |
| MEM-14 | Repeat the five agent prompts with a local model | 8 | 7 | 6 | 336 | Done |
| MEM-15 | Publish the local benchmark comparison | 8 | 9 | 8 | 576 | Done |

Suggested order: baseline MEM-08 → MEM-01, MEM-02, MEM-03 → MEM-10 and MEM-04 → MEM-05 → MEM-06 → final MEM-08 and MEM-09. MEM-07 is optional after the MVP and should not block it.

## Backlog items

### MEM-01 — Slim always-loaded agent context

Evidence: root AGENTS.md was 13,315 bytes; three local AGENTS.md files already exist. Root guides cover many procedures.

**Acceptance criteria**
- [x] Inventory current root/nested instructions, mandatory policies and overlaps with existing guides. Retain all security, permissions, preset defaults, human approval, scope, verification, branch and commit boundaries in enforceable instructions.
- [x] Prefer a compact root agreement (initial target 4–6 KB, not a hard cap if safety or clarity would suffer). Move detailed quiz rubrics, optional walkthroughs and procedural examples to named guides or later skills. Keep concise pointers and explicit reading triggers.
- [x] Keep local AGENTS.md only for genuinely distinct behavior; preserve the Nebula, Idle Garage and SmartParking rules. Reconcile any conflicting capture-retention rules with root privacy policy; request human resolution if unclear.
- [x] Add scoped navigation: read project README, active ticket, applicable instructions and only relevant guides; avoid scanning other projects or archive unless necessary. Root npm commands still run at root.
- [x] Validate that all previous mandatory behavior remains available and links resolve; compare byte counts and report savings without claiming measured token savings.

**Completion** — Root instructions decreased from 13,450 to 8,807 working-tree bytes (35%). Detailed procedures now load when relevant. The root keeps the safety and approval boundaries, and all three local instruction files remain. Nebula now defers to the existing repository-wide capture-retention policy. The first link run caught moved heading anchors, and the next caught missing page metadata. After restoring the anchors and adding metadata, `npm run test:links` passed 9/9 with the two baseline screenshot warnings. Changes await end review.

**Commit scope** - Move detailed procedures behind the root agreement.

**Commit scope** - Align Nebula capture retention with repository policy.

### MEM-02 — Register exercises for affected tests

Evidence: practice/projects.js and scripts/affected.mjs map practice paths only. SmartParking tests currently fall into Vitest's other group; editing exercise source triggers all tests. See docs/guides/change-aware-testing.md and TOOL-01.

**Acceptance criteria**
- [x] Extend the existing registry and selection logic to cover exercises without breaking practice aliases, publishing checks or fallback for unknown/shared changes.
- [ ] Give each exercise with tests an identifiable Vitest project; avoid aliases that claim coverage for nonexistent tests. Report zero-test/static exercises clearly and verify their relevant lint/build/manual checks.
- [x] Add selection regressions for a SmartParking edit, one practice edit, Markdown plus source, unrelated shared paths, root lockfile, mixed projects, new paths, deletions and failed Git comparison.
- [x] Preserve full verification for shared/uncertain impact, before merge as required, nightly/manual checks and the run-tests override.
- [x] Examine CI build/lint/typecheck scope separately: current root lint/format targets omit exercises and CI build is broad. Fix gaps or record a follow-up; do not silently reduce coverage.
- [ ] Verify a single exercise edit does not run unrelated unit suites; shared changes still select all. Record local and hosted evidence separately.

**Local evidence** — The new regression first returned `all` for SmartParking. With the registry change, `npm run test:smartparking` passed 12 tests in one file. `npm run test:affected` selected the full suite for the shared `package.json` edit and passed 213 tests across 61 files. The hosted matrix consumes the same selector; hosted verification is pending. CI build remains broad. Root lint and formatting omit exercises, and static exercises have no package build scripts. MEM-09 should document those gaps and the applicable static checks.

**Commit scope** - Register SmartParking for scoped verification.

### MEM-03 — Capture reusable lessons and index them

**Acceptance criteria**
- [x] Create docs/learnings/INDEX.md as a short routing table: topic, one-line takeaway, applicable technology, link.
- [x] Create small topic pages only where verified knowledge exists (e.g. testing, CSS/layout, React state, build tooling). Reuse or link existing guides, ADRs, walkthroughs and quiz results instead of duplicating them.
- [x] Use a consistent lesson format: problem, verified observation, reusable rule, limitations, source ticket/test/commit, date.
- [x] Add an end-of-ticket decision to every preset: record only meaningful reusable learning; otherwise leave evidence in the owning project. In Educational, preserve predictions, learner participation and approval gates.
- [x] Search the index selectively before related work and avoid loading all lesson pages into every session. Update outdated lessons rather than append conflicting advice.
- [x] Seed 2–3 grounded lessons from existing repository evidence; check links and DocFX navigation.

**Local evidence** — The index routes to two verified lessons from MEM-01 and MEM-02. The root agreement now includes the end-of-ticket lesson decision for every preset. DocFX navigation and links passed `npm run test:links` (9/9) with the two baseline warnings.

**Commit scope** - Publish the repository lessons index.

**Commit scope** - Route agents to relevant lessons.

### MEM-04 — Introduce on-demand agent skills

Depends on MEM-01. Use current Codex documentation and the installed skill-creator where available. Proposed repo scope: .agents/skills/<name>/SKILL.md (verify actual discovery path for installed Codex CLI/IDE version).

**Acceptance criteria**
- [ ] Create narrowly scoped, instruction-only skills initially: ealc-ticket, scoped-verification, pr-review. Use YAML name and description with clear inclusion/exclusion triggers and link to canonical guides instead of copying them.
- [ ] Keep basic universal rules in AGENTS.md; skills never override consent, privacy, Git permissions or human checkpoints.
- [ ] Verify discovery from repository root and a nested project, explicit invocation ($skill-name), and implicit invocation on matching tasks; test a nonmatching task does not load unnecessary skills.
- [ ] Test a new handover session after adding a skill. Verify whether IDE/CLI reload or a fresh session is needed; document actual behavior. Do not assume live refresh or automatic invocation is infallible.
- [ ] Record a small test matrix and invocation evidence. Ensure guidance remains usable by non-Codex agents even if they do not natively discover the skills.
- [ ] Refer to https://developers.openai.com/codex/skills and https://developers.openai.com/blog/eval-skills.

**Local evidence** — A fresh standalone Codex `0.180.0` app-server `skills/list` request discovered all three instruction-only skills from the repository root and from the Nebula folder. This was an offline discovery check. Explicit and automatic invocation, nonmatching task behavior and live reload remain unverified.

**Commit scope** - Add the repository workflow skills.

### MEM-05 — Make handovers self-contained

Depends on MEM-03 and MEM-04.

**Acceptance criteria**
- [ ] Add a short handover template (or extend existing conventions): project path, branch/commit, active ticket, preset, scope, relevant skills/guides/lessons, changes, tests/evidence, open questions, next step and explicit approval state.
- [ ] End each handover with precise next action; no copy of full chat history, full backlog or duplicated rules. Link archived context only if necessary.
- [ ] Start a fresh Codex session with only the template and repository, without naming the skill in the user prompt; verify it locates the active ticket and selects the correct skill or follows the guide fallback.
- [ ] Verify the agent does not infer previous approval, stage changes or access GitHub credentials from handover text.

**Local evidence** — See the [handover template](../guides/agent-handover.md) and the filled example at the end of this backlog. Fresh-session behavior remains unverified.

**Commit scope** - Add a fresh-session handover template.

### MEM-06 — Scaffold projects from existing conventions

**Acceptance criteria**
- [ ] Add scripts/new-project.mjs with explicit exercise/practice type, slug and technology choice for currently supported stacks, plus a dry-run.
- [ ] Reuse root dependencies, existing publishing layout and project README/manifest conventions. Offer a minimal README, source/test skeleton and backlog only when needed. Do not create a nested Git repository or add AGENTS.md by default.
- [ ] Register paths in testing/publishing as appropriate; opt in to publication deliberately. Avoid modifying unrelated projects, overwriting existing files or duplicating dependencies.
- [ ] Test valid creation in a temporary directory, duplicate names, invalid/path traversal inputs and dry-run with no writes. Verify generated sample builds/tests using existing tooling.
- [ ] Document exact commands and rollback. Ensure portfolio navigation uses existing DocFX conventions.

**Local evidence** — The CLI tests initially failed because the script did not exist, then passed all three cases. A temporary React practice generated with `--test` built with Vite and passed its smoke test. Scaffolds reuse the root toolchain. Test registration and publication remain deliberate follow-up edits, documented in the development workflow.

**Commit scope** - Scaffold projects with a safe dry run.

### MEM-07 — Consolidate project registration

Optional, after MEM-02 and MEM-06.

**Acceptance criteria**
- [ ] Map duplicated data in practice/projects.js, publish.json, root aliases, Vitest discovery and publishing scripts. Propose a single source of truth only where semantics genuinely overlap.
- [ ] Preserve current test aliases, publishing opt-in flags, filenames, URLs and production behavior; do not mix publication with test eligibility.
- [ ] Add validation for duplicate IDs, missing paths, invalid assets and unmapped test projects. Demonstrate adding one project without editing multiple registries unnecessarily.
- [ ] Verify existing project and publishing tests, full build and unchanged public output paths.

**Local evidence** — A practice entry in `practice/projects.js` now supplies the alias, folder and catalogue metadata to consumers. The exercise test map shares discovery and selection. Existing publishing asset validation stays at the manifest boundary. `npm run test:publishing` passed 56 tests including registry uniqueness, paths with tests, and publishing fixtures; `npm run build` retained the practice output routes. Publication still needs an explicit manifest flag. Convenience scripts and special Vite entry points remain explicit.

**Commit scope** - Consolidate practice catalogue and project registration.

### MEM-08 — Benchmark context and workflows

Start with baseline before MEM-01; repeat after MEM-01–06.

**Baseline evidence (2 January 2027)**

- Branch `refactor/efficenciy-monorepo-agent` at `e283319`. Only this backlog had working-tree changes before the baseline.
- Root `AGENTS.md` was 13,450 working-tree bytes, including all three preset definitions. The nested files were SmartParking (641 bytes), Idle Garage (1,154 bytes), and Nebula Drifter (396 bytes). Use the same checkout line endings when comparing these file-size proxies.
- After explicit authorization, five ephemeral, read-only runs completed with standalone Codex CLI `0.180.0` using the account's default model and effort. The effective model and effort were not captured in the JSON summaries. Commands count shell tool calls, not individual file reads. All five answers matched the expected baseline behavior below.
- `dotnet docfx docfx.json` built with zero errors and two `InvalidFileLink` warnings in `docs/index.md`, for the SmartParking Tailwind and Idle Garage screenshot paths. Node 24 and npm were unavailable on PATH, so the npm link suite did not run.
- Use the same read-only tasks before and after the changes. Baseline answers checked against local files:
  - Nebula has `npm run test:nebula`, which runs the `nebula` Vitest project.
  - A SmartParking source edit triggers full tests because `scripts/affected.mjs` recognizes only registered practice folders and Markdown.
  - `npm run test:links` builds DocFX through `pretest:links` and checks generated pages and repository Markdown links.
  - MEM-06 proposes a scaffold dry run. The root package has no scaffold command yet, so a baseline answer should not report one as runnable.
  - The handover starts with MEM-08 baseline evidence and scope agreement. At baseline, implementation was authorized with end review, while commits and GitHub actions were governed by the approval rules then in effect.

| Task | Seconds | Shell calls | Input tokens | Cached input tokens | Output tokens |
| --- | ---: | ---: | ---: | ---: | ---: |
| Nebula checks | 11.5 | 2 | 57,429 | 47,443 | 278 |
| SmartParking selection | 16.1 | 5 | 75,459 | 65,010 | 401 |
| DocFX verification | 14.5 | 2 | 51,620 | 44,633 | 380 |
| Scaffold dry run | 18.1 | 3 | 70,649 | 61,653 | 459 |
| Handover | 16.1 | 3 | 72,526 | 63,653 | 395 |

**Acceptance criteria**
- [ ] Use a small representative set: isolated practice bug, exercise test change, documentation task, project setup, skill/handover task.
- [ ] Compare fresh sessions with identical model, reasoning level, task and comparable repo state. Record wall time, file reads/tool calls, actual reported input/output/cache tokens if available, verification commands/results and quality.
- [ ] If Codex does not expose precise token metrics in the installed interface, label bytes/characters and tool-call counts as proxies; never fabricate savings or convert to subscription cost.
- [ ] Save sanitized JSON or Markdown benchmark records; preserve a no-regression quality gate. Report trade-offs, failures and variance rather than promising a fixed percentage.

**Completion** — Baseline captured. Repeat after implementation. The baseline uses read-only task variants and one run per task, so it does not measure variance or implementation quality.

**Commit scope** - Record context benchmark baseline.

### MEM-09 — Document and verify adoption

Depends on MVP items; update relevant docs with each delivered PR rather than delaying all documentation.

**Acceptance criteria**
- [x] Update README, applicable guides (development workflow, EALC, root tooling, change-aware testing), learning index and DocFX navigation. Document scoped commands, skills, handovers, scaffold and selection fallback.
- [x] Run affected tests, full verification at required gate, link checks and DocFX build; record warnings and missing hosted/manual evidence.
- [ ] Show the human a fresh-session handover, a scoped exercise test and a scaffold dry-run. Obtain required explicit acceptance before starting another Educational batch. Only a human approves/merges PRs.

**Local evidence** — `npm run test:affected` selected the full suite for shared changes and passed 217 tests across 62 files. Lint, format check, type check, practice build, DocFX link checks (9/9) and combined Pages assembly passed. DocFX reported the two baseline screenshot link warnings. Vite reported a chunk above 500 kB. Hosted CI and manual browser/visual checks were not run. Static exercises without Vitest suites remain covered by their own manual page checks and the publishing fixtures; exercise-specific lint and build coverage remains follow-up work for [TOOL-01](web-dev-tooling-backlog.md#tool-01-run-affected-project-tests-locally-and-in-ci).

**Demonstration** — From the root, `npm run test:smartparking` ran 12 tests in one file. `node scripts/new-project.mjs --dry-run --test exercise example-demo javascript` prints the planned project paths without creating them. The fresh-session handover demonstration remains pending.

**Commit scope** - Document agent workflow and project adoption.

**Commit scope** - Document scoped testing and verification evidence.

### MEM-10 — Split agent presets into on-demand files

Depends on the MEM-08 baseline and MEM-01. MEM-10 owns extracting the preset definitions.

Baseline evidence: [root AGENTS.md](../../AGENTS.md#agentic-coding-presets) contained all three preset definitions and selected Engineering when a project, ticket or session did not select another preset.

**Acceptance criteria**
- [x] Move Vibes Only, Engineering and Educational into three separate Markdown files. Keep the preset selector and repository-wide requirements in root `AGENTS.md`.
- [x] Link each file from the selector and tell agents to read the selected preset. Engineering remains the default. Make any required inheritance explicit, including Educational’s Engineering requirements.
- [ ] Verify in fresh sessions that default work reads Engineering without loading Vibes Only or Educational, and that explicit selections load their required guidance. Check links and compare default-path instruction bytes against the baseline. Record byte counts as a proxy for context size.

**Local evidence** — `npm run test:links` passed 9/9 with the two baseline warnings. The root file is 7,621 bytes and the Engineering file is 490 bytes. Their combined 8,111 bytes are 40% below the original root baseline, before any task-specific guide reads. This is a byte comparison. Fresh-session routing checks remain pending.

**Commit scope** - Add the three preset guidance files.

**Commit scope** - Select Engineering by default from the root agreement.

### MEM-11 — Run and publish the benchmark comparison

Repeat the five MEM-08 baseline prompts against `d9fe702`. Preserve the baseline measurements, record the follow-up with the same metrics, and check each answer against the repository revision it describes.

**Acceptance criteria**

- [x] Record the five read-only follow-up runs and their answer checks.
- [x] Store the sanitized [benchmark data](../benchmarks/monorepo-efficiency.json) and describe the limits of the comparison.
- [x] Add a [Markdown comparison](../benchmarks/monorepo-efficiency.md) and an [HTML visualization](../../practice/08-monorepo-effiency/index.html) with the same measurements.

**Evidence** — The five follow-up sessions matched the expected answers. Total wall time went from 76.3 to 84.5 seconds and input tokens went from 327,683 to 348,506. Default instruction files went from 13,450 to 8,363 bytes. One run per task does not establish variance or attribute the changes to the preset split. The follow-up fulfills the five-run comparison in MEM-08. Separate skill and preset invocation checks remain open.

**Page verification** — The HTML table, both charts, and the Markdown table matched the JSON in a local DOM check. The affected check selected the full suite and passed all 217 tests. HTML and CSS passed Prettier. The DocFX build and all nine link checks passed with two existing screenshot-link warnings. The isolated Chrome loopback check timed out after connecting to DevTools, so keyboard and viewport checks remain unverified. Lighthouse was unavailable. No visual captures were made. Open the HTML directly or serve the benchmark folder locally. The report is self-contained and does not change public site navigation.

### MEM-12 — Publish the benchmark as a practice project

- [x] Move the [benchmark page](../../practice/08-monorepo-effiency/index.html) and its stylesheet into the practice project. Keep the Markdown and JSON evidence in `docs/benchmarks/`.
- [x] Register the project with Vite, affected test selection, the practice catalogue, and the Pages manifest.
- [x] Explain the slower sample, the limits on causal conclusions, and the workflow improvements the backlog was intended to deliver.

**Evidence** — The new chart regression first failed because the practice page did not exist, then passed against the five benchmark pairs. The full affected run passed 218 tests across 63 files. The practice and combined Pages builds passed with the existing Vite chunk warning. DocFX passed all nine link checks with the two existing screenshot-link warnings. Loopback HTTP checks confirmed the homepage and catalogue links, report route, and built stylesheet. Headless Chrome exited before rendering verification, and Lighthouse was unavailable. Keyboard and viewport checks remain unverified. The project is enabled in the Pages manifest for the normal deployment workflow. Hosted deployment was not run.

### MEM-13 — Measure development workflows offline

Measure repository commands directly on one machine. Use isolated checkouts of `e283319` for the baseline and `d9fe702` for the follow-up. Keep the existing hosted benchmark evidence separate.

- [x] Pin Node, npm, dependencies, and the timing procedure. Prepare the environments before timing, keep other load consistent, and record the revisions and versions. Perform five measured runs per comparable workload per revision. Alternate revision order and record any untimed warm-ups separately.
- [x] Use the same representative input on both revisions. Measure SmartParking source selection separately from the tests it selects, then time the actual selected suites and record test counts and exits. Use the same known practice path as a control. Add a scaffold dry-run check for the follow-up and record the baseline as unavailable because the command did not exist.
- [x] Record all samples and report median and range by workload. Use sanitized JSON under `docs/benchmarks/`, with the exact commands, fixture paths, expected selections, and any failures or unavailable workloads. Explain where the work performed differs between revisions.

**Local evidence** — All 45 measured runs passed. Five paired SmartParking runs selected the full baseline suite (211 tests across 61 files) and the scoped follow-up suite (12 tests in one file). Median command time fell from 6.0620 s to 1.1469 s. The Nebula control passed seven tests in four files at both revisions, with medians of 1.0321 s and 1.0303 s. Selector medians stayed near 0.09 s in both workloads. The baseline had no scaffold script. Five follow-up dry runs verified the planned files without creating them. The [local workflow JSON](../benchmarks/monorepo-efficiency-local-workflows.json) records commands, warm-ups, samples, ranges, and test counts.

### MEM-14 — Repeat the five agent prompts with a local model

Use the five prompts and scoring context from the [existing benchmark data](../benchmarks/monorepo-efficiency.json). Compare `e283319` with `d9fe702` again on one machine using a local model for both revisions.

- [x] Identify a suitable installed local model and client that can read the repository with useful, inspectable tool calls. Pin the model build, runtime, client version, inference settings, and relevant hardware. Keep prompts, tool access, and settings fixed. If the local setup cannot run the benchmark, record the blocker and keep the result pending.
- [x] Run five fresh, read-only sessions per task per revision, for 25 baseline and 25 follow-up sessions. Alternate revision order across paired samples. Use the same prompts and score each answer against the behavior at its own revision. Keep agents and inference on the machine.
- [x] Record wall time, shell calls, observed file reads, and reported token counts where available. Save sanitized run-level JSON under `docs/benchmarks/`. Report answer correctness, medians, ranges, and failures by task. Label unavailable metrics and explain what the results can establish for this model and machine.

**Local evidence** — Completed 50 measured attempts with Qwen4-35B-A3B Q4_K_M and llama-server over loopback. The baseline scored 13/25 and the follow-up scored 24/25. The fixed nine-round limit stopped all five baseline attempts on SmartParking selection and scaffold, plus one follow-up SmartParking attempt. Two baseline handover answers omitted the staging and commit boundary. Failed sessions count in the timing and correctness summaries. Both checkouts remained clean. The [local model JSON](../benchmarks/monorepo-efficiency-local-model.json) records the prompts, pinned settings, tool activity, output and token counts, revision-specific scoring, and per-task summaries. Cached input token counts were unavailable.

### MEM-15 — Publish the local benchmark comparison

Depends on MEM-13 and MEM-14. The audience is readers of the practice catalogue who want to compare the original workflow with the revised monorepo setup.

- [x] Add a comparison page under the [existing benchmark practice project](../../practice/08-monorepo-effiency/index.html). Reuse its stylesheet, static HTML structure, paired charts, and accessible tables. Link the two pages in both directions. Keep the original hosted results available.
- [x] Give offline workflow measurements and local-model measurements their own charts and tables. Show sample counts, median and range, and answer correctness for the agent runs. Link to the underlying data and explain what each benchmark measures. Display unavailable baselines explicitly.
- [x] Check the chart and table values against the JSON, include the page in the Vite and combined Pages builds, and verify both directions of navigation in the local built artifact. Record link, responsive, keyboard, and applicable accessibility evidence. Live publication follows the existing Pages workflow and human PR review.

**Local evidence** — Added the [local comparison page](../../practice/08-monorepo-effiency/local.html) using the existing report styles. Its new data regression first failed on the missing page, then passed against both datasets alongside the hosted report regression. Both reports build with Vite and the combined Pages pipeline. The full affected run passed 219 tests in 63 files. Lint, scoped Prettier, typecheck, and all nine DocFX link checks passed. The builds emitted the existing Vite chunk and two DocFX screenshot-link warnings.

**Local Pages verification** — The built hosted and local routes and their same-origin styles served HTTP 200 on loopback. Dedicated headless Chrome 159.0.8154.113 verified Tab and Shift+Tab order, visible focus, Enter navigation in both directions, accessible link names, main landmark and table roles, and no document-level horizontal overflow at 320 × 720, 390 × 844, 844 × 390, and 1280 × 900. Lighthouse 13.9.1 reported Accessibility 100 and SEO 100 together on both Desktop and Mobile for each report. These were emulated viewports. Live publication remains subject to human PR review.

## Commit history

The implementation was reconstructed as ticket-scoped local commits starting from `e283319`. The ticket notes describe their scopes. Pending verification remains in the relevant tickets.

## Next-session handover

- **Workspace and revision** — Repository root on `refactor/efficenciy-monorepo-agent`. The benchmark baseline was captured at `e283319`. Recheck branch, revision and status first.
- **Preset and scope** — Engineering. Work through the monorepo backlog one ticket at a time. Review points for other presets remain in the working agreement.
- **Evidence** — MEM-08 has baseline measurements. The ticket sections record implementation, checks and open verification gaps. Use the [lessons index](../learnings/INDEX.md) for related findings.
- **Approvals** — End review is requested. Local commits follow the selected preset. Authenticated GitHub operations require separate permission, and only a human approves and merges a PR. Verify live-session permission separately before sending repository context through the CLI.
- **Next action** — Start with the first unfinished verification in MEM-10, or proceed with the next ready independent ticket while a verification approval is pending.
