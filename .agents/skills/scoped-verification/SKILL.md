---
name: scoped-verification
description: Select and report checks for changes in this monorepo. Use when validating edited files, diagnosing affected-test selection, or deciding whether shared changes require full checks.
---

Read the verification scope in `docs/guides/development-workflow.md`. Start from changed paths and check the registry when a project name is unclear. Compare the affected selector's output with the actual consumers. Treat missing coverage as a gap and report it alongside passes. For web changes, read the root capture rules before collecting visual evidence.
