# VS Code local-agent and LALC adoption backlog

Repository: RakivoJoy/ReEducation-WebDevelopment
Destination: docs/backlog/vscode-local-agent-backlog.md
Default preset: Engineering
Planning baseline: 30 December 2026.

## Outcome and boundaries

Offload routine coding, testing and documentation from Codex to one locally hosted coding agent using existing Ollama, ideally inside VS Code. Keep one repository and the current EALC workflow. Codex may help set up and implement these tickets on the user's actual development machine; this backlog is not evidence that local installation is complete.

Start with manual task handoffs between Codex and one local agent. No new orchestrator, paid APIs, cloud fallback or multi-agent swarm is required for MVP. Later integrate the existing Gvark-based LALC (not OpenCode unless explicitly selected). Use locally installed models only, no API keys, no automatic model downloads or account changes without permission. Local execution alone does not provide isolation or guarantee zero network use.

Keep existing branch policy, explicit commit permission, protected main, human PR review, privacy and approval rules. Do not edit global settings or install extensions without approval for that scope. Keep machine-specific endpoints, logs and credentials out of the public repository.

## Prioritization

ICE = Impact × Confidence × Ease (1–10 each). Dependencies override score order.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| LOC-01 | Inventory and select local harness/model | 10 | 9 | 9 | 810 | Ready |
| LOC-02 | Configure Ollama and VS Code agent | 10 | 9 | 8 | 720 | Blocked |
| LOC-03 | Establish local-only and Git safety gates | 10 | 9 | 8 | 720 | Blocked |
| LOC-04 | Define scoped task handoff contract | 9 | 9 | 9 | 729 | Ready |
| LOC-05 | Prove local agent on easy tickets | 10 | 8 | 8 | 640 | Blocked |
| LOC-06 | Compare cost, quality and model performance | 9 | 8 | 7 | 504 | Blocked |
| LOC-07 | Add reusable agent instructions and VS Code tasks | 8 | 8 | 8 | 512 | Blocked |
| LOC-08 | Test two concurrent isolated worktrees | 7 | 8 | 6 | 336 | Later |
| LOC-09 | Connect existing LALC as an orchestrator | 8 | 7 | 5 | 280 | Later |
| LOC-10 | Document and certify MVP | 9 | 9 | 8 | 648 | Blocked |

MVP order: LOC-01 → LOC-02 → LOC-03 → LOC-04 → LOC-05 → LOC-06 → LOC-07 → LOC-10. LOC-08/09 are optional after one-agent success.

## Backlog items

### LOC-01 — Inventory and select local harness/model

**Acceptance criteria**
- [ ] On the actual Windows development machine, inventory VS Code, Codex extension/CLI, Git, Node and local Ollama. Run `code --version`, `ollama --version`, `ollama list` and inspect GPU/VRAM. Do not assume which PC is currently in use.
- [ ] Select one already-installed coding-capable model that reliably supports tool calling. Start with a moderate context budget (e.g. 8–16k tokens), tune based on quality and VRAM instead of loading multiple models.
- [ ] Preferred: VS Code native Chat/Agents interface with the official Ollama model-provider extension, if the installed harness supports local BYOK, tool calls and the user's no-paid-API requirements. Select the local model explicitly; check the current sign-in and preview-setting requirements.
- [ ] Fallback: Cline VS Code extension using a local Ollama provider, without cloud/Cline credits. If official integration is unavailable or cannot demonstrate fail-closed routing, select this alternative rather than spend time building a harness.
- [ ] Verify current documentation (links below); distinguish a model provider from an agent harness. Do not assume changing the VS Code model picker changes the separate Codex harness.
- [ ] Present a short decision: A) native VS Code + official Ollama extension; B) Cline + Ollama; C) existing Gvark via separate interface/terminal. Recommend A if safety and compatibility pass. Obtain approval for installation/configuration.

**Completion** — Pending.

### LOC-02 — Configure Ollama and VS Code agent

Depends on LOC-01. Default implementation on the same machine using localhost.

**Acceptance criteria**
- [ ] Confirm Ollama is running and accessible from VS Code with `ollama ps` and PowerShell `Invoke-RestMethod http://127.0.0.1:11434/api/tags`. Do not expose Ollama to the internet or LAN without separate approval.
- [ ] Install the user-approved verified extension. Native route: run Chat: Manage Language Models → Install Model Providers → official Ollama provider; follow installed-version instructions, choose local model in Chat/Agents, enable BYOK in agent host only as required. The documented Local harness is deprecated for February 2027; avoid a setup dependent on it.
- [ ] Cline route: settings → local Ollama provider, localhost URL and exact installed model. Configure only local provider, not subscription or API credits. Verify installed version's options.
- [ ] Confirm local-model tool calling with a controlled file read, proposed edit and allowlisted terminal command in a disposable workspace. Model should not merely provide chat suggestions.
- [ ] Record reproducible version/model/context settings, no secrets. Codex can automate CLI setup where supported; UI-only sign-ins, approvals or extension settings may require the user. Provide exact manual steps for remaining actions.
- [ ] Verify the official Ollama extension is not the same as the deprecated built-in Ollama provider in VS Code.

**Completion** — Pending.

### LOC-03 — Establish local-only and Git safety gates

Depends on LOC-02. Treat absence of API keys as insufficient proof.

**Acceptance criteria**
- [ ] Disable automatic/cloud model routing, paid providers, cloud fallback and remote agents for local work. Where available configure local utility models (title/intent) or disable utility calls; avoid remote semantic indexing, telemetry and browsing for private/offline tests. Inspect actual network activity in a scoped run.
- [ ] Demonstrate a representative task succeeds offline (except loopback) and fails explicitly when Ollama stops, without silently invoking a cloud model. Restrict local-agent egress via OS/sandbox policy if feasible; do not block Codex's own authorized connection globally. If strict egress isolation cannot be guaranteed, document gaps and keep local agent supervised until resolved.
- [ ] Default to manual approvals for commands and edits, then consider a narrow allowlist for safe scoped commands. Deny pushes, merges, credential access, destructive operations, dependency installs, unrestricted shell/network, edits to unrelated projects and policy files without explicit approval.
- [ ] Use a dedicated approved non-main branch/worktree. Confirm `git status -sb`, branch and target directory. Worktree separates files, not OS permissions; use sandbox/container or restricted account if unattended/less trusted execution is needed.
- [ ] Preserve repository human-approval, screenshot/privacy and Git credential boundaries. No paid API configuration. Local agents leave changes unstaged/uncommitted unless explicitly authorized; never impersonate a human or Codex. Propose a documented separate local-agent identity only with human approval.
- [ ] Verify no changes outside scope, no secret access, no unintended remote calls and no automated PR merge. Stop if checks cannot demonstrate safe behavior.

**Completion** — Pending.

### LOC-04 — Define scoped task handoff contract

**Acceptance criteria**
- [ ] Define a concise handoff Markdown/JSON schema: ticket ID, owning project, approved preset, allowed paths, source branch/base SHA, goal/acceptance criteria, applicable AGENTS/skills/lessons, test commands, prohibited operations, stop conditions, and evidence expected.
- [ ] Classify work: local agent = straightforward bug fixes, small test additions, docs/link corrections, scripting, isolated UI/component changes; Codex = architectural decisions, complex bugs, tricky cross-project work, security-sensitive changes, final review. Human owns approvals.
- [ ] Local agent returns diff summary, touched paths, exact commands and results, uncertainties, and review request. Failed checks are not success; cannot alter acceptance criteria/tests to make failures disappear. Enforce an explicit review boundary for any test changes.
- [ ] Use current project's Engineering preset and repository instructions. Educational remains interactive with the developer; never offload the learner's agreed work without permission.
- [ ] Define how local agents find relevant guides/skills. Verify native support for AGENTS.md and skills for the chosen harness or explicitly include concise file pointers. Do not assume all agents implement Codex discovery semantics.
- [ ] Use three retry attempts at most, stop for 30 minutes stalled, summarize failure and escalate to Codex by explicit request. No automatic Codex fallback or subscription usage.

**Completion** — Pending.

### LOC-05 — Prove local agent on easy tickets

Depends on LOC-03/04. Start with one worktree and sequential execution.

**Acceptance criteria**
- [ ] Choose three real low-risk, independent tickets from existing backlog where appropriate: doc clarification/link fix, test for an existing behavior, small deterministic source bug. Do not invent a defect in production code to create work. Use sandbox fixtures if no suitable ticket exists.
- [ ] Codex or human prepares scope and acceptance criteria; local agent performs implementation. Where practical establish the failing check first; preserve frozen expected behavior during evaluation.
- [ ] Local agent runs scoped tests and reports evidence. Codex or human independently reviews diffs and tests, rejects out-of-scope changes or weak assertions. Never automatically merge.
- [ ] Record whether each ticket completes without Codex implementation, paid API calls or human correction; capture exact checkpoints and failure types.
- [ ] MVP success: at least two of three low-risk tickets accepted under required review, no policy violations, no cloud fallback, and useful evidence. If not achieved, adjust model/context/prompts or choose alternate harness before scaling.

**Completion** — Pending.

### LOC-06 — Compare cost, quality and model performance

Depends on LOC-05.

**Acceptance criteria**
- [ ] Record model/tag, quantization if known, context, GPU and VRAM, wall time, prompt/output tokens and token throughput if exposed, retries, tool-call failures, pass/fail, review corrections and human interventions.
- [ ] Compare independent equivalent tasks against fresh Codex sessions, with acceptable quality and identical acceptance criteria. Track Codex tokens or usage only when the interface reports them; otherwise use transparent proxies (number of prompts, reviews and file reads).
- [ ] Compare local compute time and estimated electricity cost only from observed power/time if available; clearly label estimates and unknowns. Zero paid API requests is a separate criterion.
- [ ] Save sanitized benchmark results, failures and model selection recommendation. Prefer one resident model; test larger context or stronger local model only if evidence supports it.

**Completion** — Pending.

### LOC-07 — Add reusable agent instructions and VS Code tasks

Depends on LOC-05. Coordinate with MEM-04/05 from monorepo-efficiency-backlog.md.

**Acceptance criteria**
- [ ] Add reusable task/handoff templates in docs/templates or the established skills area; link existing AGENTS.md rather than duplicating policies.
- [ ] Add non-secret workspace tasks for scoped testing, opening the active backlog, and optional local status check if useful. No automatic execution on opening the workspace.
- [ ] Document model selection, local-only checks and handoff start/stop in VS Code. Keep machine-specific configuration outside Git.
- [ ] Demonstrate a new session can complete a simple task from handoff alone and locate relevant foundations/skills.

**Completion** — Pending.

### LOC-08 — Test two concurrent isolated worktrees

Later, after MVP and explicit approval.

**Acceptance criteria**
- [ ] Use separate non-main worktrees/branches and distinct project scopes (or one coding worktree plus read-only reviewer). Avoid concurrent edits to the same files or shared registry, dependencies or publishing config.
- [ ] Verify separate VS Code windows and agent sessions target the right worktree; preserve shared-node tooling correctness (install dependencies per worktree if needed).
- [ ] Exercise collision prevention, abort, cleanup and integration under human review. Use one Ollama model first; measure queuing, VRAM and throughput before adding concurrency. Do not assume simultaneous inference is faster.
- [ ] Keep worktrees until approved and check for uncommitted changes before cleanup.

**Completion** — Pending.

### LOC-09 — Connect existing LALC as an orchestrator

Later, after LOC-08 or separate approval. This repo is a workload, not the LALC host.

**Acceptance criteria**
- [ ] Inspect current Gvark-based LALC MVP state and adapter contract on actual machine. Do not assume OpenCode migration is complete.
- [ ] Reuse the LOC-04 task contract, repository-scoped skills and verification rules. Start with one model, one local implementer, one task, explicit human acceptance; expand Planner/Test Engineer/Reviewer roles only after reliable vertical slice.
- [ ] Give LALC approved task/worktree access, scoped command execution, persistent task state, logs and failure summaries. Preserve project branch, commit and PR approval rules; autonomous local merge is not permitted by this repo's current instructions.
- [ ] Map retry limit 3, 30-minute stall threshold, resumption before restart and decomposition before blocking. Escalate to stronger local model only if installed/authorized; Codex remediation only with human approval and existing allowance policy. No paid APIs.
- [ ] Demonstrate pause/resume, safe failure, deterministic test evidence and supervised handoff; ensure no duplicate work between Codex and LALC.
- [ ] Consider Forgejo only if explicitly required; GitHub monorepo remains source of truth and no separate repository is needed for routine work.

**Completion** — Pending.

### LOC-10 — Document and certify MVP

Depends on LOC-01–07. Cover each independently delivered PR in its documentation rather than waiting until final delivery.

**Acceptance criteria**
- [ ] Add docs/guides/local-agent-workflow.md covering audience, setup, safety gates, task routing, handoff, model/context settings, scoped test commands, troubleshooting and stopping procedures. Link from existing guides/DocFX TOC where appropriate.
- [ ] Include a human walkthrough: start Ollama, select local model, verify tool calling, execute one approved isolated ticket, inspect diff/test results, stop Ollama and verify fail-closed behavior, restore normal settings.
- [ ] Record actual evidence, missing permissions or installation blockers, baseline comparisons and whether MVP gate passed. Verify relative links and DocFX build. Run repository-required checks on any repo edits.
- [ ] User approves completed setup and decides whether to proceed with concurrency or LALC. No implied approval for Git commits, publication or unattended execution.

**Completion** — Pending.

## Reference documentation (checked 30 December 2026)

- VS Code model providers and agent requirements: https://code.visualstudio.com/docs/agent-customization/model-providers
- VS Code model/harness distinctions and cloud features: https://code.visualstudio.com/docs/agents/concepts/language-models
- Cline local configuration and billing transition: https://docs.cline.bot/joining-replit
- Cline VS Code capabilities: https://docs.cline.bot/cline-overview

## Next-session handover

Read repo instructions and this backlog. Confirm current machine, model inventory and approved install/configuration scope first. Implement one ticket at a time, update status and evidence, leave changes uncommitted unless explicitly requested, and stop at human acceptance gates. Do not start LALC integration until the local-agent MVP is reliable. No installation or repository changes were performed while authoring this plan.
