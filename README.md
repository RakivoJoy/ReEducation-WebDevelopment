# Frontend field notes

A portfolio of frontend projects and experiments from ReEducation-WebDevelopment. Explore a working garage simulation, compare four ways to build a course catalogue or try a layout exercise.

## Projects

- **[Idle Garage Simulator](docs/guides/idle-garage-simulator.md)** — Run a workshop and explore the [design and balance decisions](docs/guides/garage-case-study.md) behind its economy.
- **[Course catalogues](docs/guides/catalogue-comparison.md)** — Compare HTML, classic JavaScript, modules and React through the same search task.
- **[Garage exercises](docs/guides/web-quality-checkpoint.md)** — Explore keyboard access, responsive layouts and how to measure web quality.

[Open the published site for live demos](https://rakivojoy.github.io/ReEducation-WebDevelopment/)

## Quick start

Open `practice/02-javascript-basic/index.html` directly, or use Node 24 from the repository root. Stop Vite first because `npm ci` replaces installed packages.

```powershell
npm ci --prefix practice
npm run dev --prefix practice -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the launcher](http://127.0.0.1:5173/) and choose a project. Stop with Ctrl+C. See [Getting started](docs/guides/getting-started.md) for a walkthrough.

## Learning with AI - EALC

Before changing a filter, predict what clearing the search should restore. Try the change and explain the result. The [Educational AI Development Lifecycle](docs/guides/ealc.md) follows eight steps.

1. Choose a learning goal.
2. Predict and investigate.
3. Plan the work.
4. Approve the plan.
5. Test the prediction with TDD.
6. Make atomic commits.
7. Try the result yourself.
8. Give feedback.

```mermaid
block-beta
    columns 5
    goal("1 · Choose a<br/>learning goal") space predict("2 · Predict and<br/>investigate") space plan("3 · Plan<br/>the work")
    space:5
    feedback("8 · Give<br/>feedback") space core["EALC<br/>Educational AI<br/>Development<br/>Lifecycle"] space approve("4 · Approve<br/>the plan")
    space:5
    tryIt("7 · Try the result<br/>yourself") space record("6 · Make atomic<br/>commits") space test("5 · Test the<br/>prediction with TDD")
    goal --> predict
    predict --> plan
    plan --> approve
    approve --> test
    test --> record
    record --> tryIt
    tryIt --> feedback
    feedback --> goal
    classDef human fill:#d1fae5,stroke:#047857,color:#064e3b
    classDef shared fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef agent fill:#fef3c7,stroke:#b45309,color:#78350f
    class goal,approve,tryIt,feedback human
    class predict,plan shared
    class test,record agent
    style core fill:#172554,stroke:#172554,color:#ffffff,font-weight:bold
```

## Verification

From `practice/`, run `npm run test:garage` and `npm run build:project -- garage`. Replace `garage` with `html`, `basic`, `javascript` or `react` for another project. Use `npm run test:publishing` for Pages. See [verification scope](docs/guides/development-workflow.md#verification-scope) for folder checks.

For repository-wide checks and before merge, run `npm test`, `npm run lint`, `npm run format:check`, `npm run typecheck` and `npm run build` from `practice/`.

From the repository root run `./scripts/verify.ps1 -Mode Test` and `./scripts/verify.ps1 -Mode Build` for clean installs across projects. Each mode replaces installed packages with `npm ci`. Check the reported script and test counts.

## Documentation

Use the [React, JavaScript and TypeScript comments guide](docs/guides/frontend-comments.md) for source documentation and editor hints.

Follow the [DocFX guide](docs/guides/docfx.md) to build the site and the [Mermaid guide](docs/guides/mermaid.md) to maintain the diagrams. Only the documentation build needs the .NET SDK.
