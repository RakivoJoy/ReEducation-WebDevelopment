# 002 | Documentation move

On `feature/idle-garage-simulator` at `bfc5c60`, the uncommitted changes move the three design files into [docs](../docs/), repair links in the design notes and [initial handover](001-initial.md), and add this handover. The design and approvals are unchanged.

[IGS-00](../../../docs/backlog/idle-garage/archive/TODO-idle-garage-1.md) awaits explicit approval of all five phases. Once approved, record it and start IGS-01 with the failing practice entry test. Follow the [initial instructions](001-initial.md) and [design document](../docs/Game-Design-Document.md).

From the repository root, `dotnet docfx docfx.json` built with zero warnings and errors. Check relative Markdown links separately with PowerShell `Test-Path` from each file's directory. In practice, rerun `npm test` and `npm run` with lint, format:check, typecheck and build. All passed (57 tests) using the installed CLI files directly with VS Code's Node 24.22.3 because npm was unavailable on PATH. Crashpad reported access denied, but each check exited successfully.
