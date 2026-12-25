# 001 | Idle Garage Simulator | Initial handover

**Stop at backlog approval.** The player liked the phase structure and requested the files for review. Explicit implementation approval is still pending. No game, demo command, save or balancing tool exists yet.

## Start here in a new session

1. Check for a newer numbered file in [this folder](./). Read the newest first. Run `git status --short --branch` and `git log -8 --oneline` from the repository root. Preserve local changes.
2. Read [AGENTS.md](../../../AGENTS.md), applicable nested instructions, the [repository README](../../../README.md), [workflow](../../../docs/guides/development-workflow.md), [EALC](../../../docs/guides/ealc.md) and [technology conventions](../../../docs/guides/technology-conventions.md).
3. Read [design decisions](../docs/Game-Design-Decisions.md), [player experience and references](../docs/Game-Design-Document.md) and [systems and baseline values](../docs/Game-Systems.md). Treat the numerical balance as provisional.
4. Review the phase files below, especially the current ticket, prerequisites, evidence and manual check. Inspect current source before editing. If the record conflicts with a later user instruction, follow that instruction and update the record.
5. Read the [practice manifest](../../package.json), [lockfile](../../package-lock.json), [Vite entries](../../vite.config.js), [lint config](../../eslint.config.js), [TypeScript scope](../../tsconfig.json) and [launcher](../../index.html). Review the [web quality assignment](../../../exercises/03-web-quality/exercise03.md) and the three linked garage images in the design document.

## Where work stopped

Local branch `feature/idle-garage-simulator` started at `9448539`. Five local planning commits contain the optional phase checks and final playtest. These hashes identify plans only.

| Phase                                                                                            | Tickets   | Planning commit |
| ------------------------------------------------------------------------------------------------ | --------- | --------------- |
| [Simulation](../../../docs/backlog/idle-garage/archive/TODO-idle-garage-1.md)                                        | IGS-00–07 | 4758e9b         |
| [Economy and saves](../../../docs/backlog/idle-garage/archive/TODO-idle-garage-2.md)                                 | IGS-08–13 | dd1a618         |
| [Playable interface](../../../docs/backlog/idle-garage/archive/TODO-idle-garage-3.md)                                | IGS-14–20 | 3e251a2         |
| [Effects and accessibility](../../../docs/backlog/idle-garage/archive/TODO-idle-garage-4.md)                         | IGS-21–25 | f8a29bc         |
| [Verification, tools, documentation and acceptance](../../../docs/backlog/idle-garage/archive/TODO-idle-garage-5.md) | IGS-26–30 | a131a40         |

IGS-00 remains in progress. Planning checks covered ticket order, ICE scores, links, line limits and whitespace. The planned terminal demos and browser checks become available during implementation. Keep each backlog file under 150 lines.

## Next action

- Check the latest user request for explicit backlog approval. If absent, stay in planning. After approval record it on IGS-00, then start IGS-01 with a failing test for the practice entry. The existing project directory contains design notes to preserve.
- Work through the five phases in order, one ticket at a time. Follow the identity, hook, atomic commit and verification rules. Record the observed failure and rerun evidence in the owning ticket. Record each phase's last revision for optional review.
- Keep going through optional checks. Stop at IGS-30 for human playtest acceptance. Ask no more than five short playtest questions. No learning quiz. Human PR review is separate.
- Prior GitHub permission covered only fetching and verifying the starting branch. No standing credential, publication, screenshot or merge permission. Prefer nonvisual checks.

## Leave a handover before ending a session

Create the next sequential file, for example `002-project-setup.md`. Preserve previous snapshots. Include the branch and last verified commit, pending local edits, active ticket, changed decisions, approvals, checks and failures, reproducible commands, blockers and next safe action. Link the relevant documents and tickets. Never include credentials or personal data.

## Initial documentation checks

The three design files and this handover are local additions after the five planning commits. Check Git status before switching branches. Node 24.24.0 ran the existing practice suite (57 tests), lint, formatting, type checking and production build successfully. The TypeScript check covers the React project. DocFX built with zero warnings and errors. The project Markdown files sit outside DocFX, so check their links separately. No gameplay has been verified.
