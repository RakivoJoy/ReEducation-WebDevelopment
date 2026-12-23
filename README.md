# ReEducation-WebDevelopment

This repository uses the [Educational AI Development Lifecycle (EALC)](docs/guides/ealc.md) to practise frontend engineering. Each exercise pairs an observable result with a decision the developer should be able to explain.

[Play Idle Garage Simulator](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/04-Idle-Garage-Simulator/) · [Browse practice projects](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/) · [Browse exercises](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/)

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

## Repository layout

- `practice/` holds personal experiments.
- `exercises/` holds course submissions. Start with a descriptive folder such as `exercises/01-semantic-html/`.
- `apps/` holds larger projects that evolve across lessons. Keep each project's dependencies and run instructions together.
- `docs/` holds the shared guides, backlog and templates. Run DocFX from the repository root.

## Start here

Follow [the setup and first site guide](docs/guides/getting-started.md) to connect GitHub, run checks and build one catalogue four ways.

1. Read the [working agreement](AGENTS.md). Use the current setup branch while the repository is local. Once the remote exists, follow the [branch policy](AGENTS.md#git-branch-policy).
2. Choose an exercise and write your prediction. For a new backlog, copy the [ICE template](docs/templates/ICE-BACKLOG.md) to `docs/backlog/TODO-topic.md`, creating the directory as needed. Replace the placeholders and agree on the plan.
3. Use the [checkpoint example](docs/guides/agentic-ai-demo.md), capture [session notes](docs/guides/agentic-ai-session-log.md) when useful and prepare the [pull request](docs/guides/agentic-ai-pull-request.md).

## Course progression

| Topic | Question to investigate |
| --- | --- |
| Semantic HTML, accessibility, SEO and responsive CSS | What can I navigate with a keyboard before adding JavaScript? How do Grid and Flexbox behave as the viewport narrows? |
| JavaScript, TypeScript and Fetch | What happens when a server returns a 404 or unexpected JSON? |
| React, JSX, Vite and npm | Which values need state and which can I calculate from props and state? |
| JWT, testing and deployment | How does the UI recover from a rejected request? What changes in a production build? |

## Verification

For a server-free example, open `practice/02-javascript-basic/index.html` directly. See the [garage guide](docs/guides/idle-garage-simulator.md) for the simulator.

Use Node 24. From the repository root run the following in PowerShell.

```powershell
Set-Location practice
npm ci
npm run test:garage
npm run build:project -- garage
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the launcher](http://127.0.0.1:5173/) and choose a project. Stop with Ctrl+C. See the [comparison guide](docs/guides/catalogue-comparison.md) for production preview.

Replace `garage` with `html`, `basic`, `javascript` or `react` for another project. Use `npm run test:publishing` for Pages. See [verification scope](docs/guides/development-workflow.md#verification-scope) for folder checks.

For repository-wide checks and before merge, run `npm test`, `npm run lint`, `npm run format:check`, `npm run typecheck` and `npm run build` from `practice/`.

From the repository root run `./scripts/verify.ps1 -Mode Test` and `./scripts/verify.ps1 -Mode Build` for clean installs across projects. Each mode replaces installed packages with `npm ci`. Check the reported script and test counts.

## Documentation


Use the [React, JavaScript and TypeScript comments guide](docs/guides/frontend-comments.md) for source documentation and editor hints.

Follow the [DocFX guide](docs/guides/docfx.md) to build the site and the [Mermaid guide](docs/guides/mermaid.md) to maintain the diagrams. Only the documentation build needs the .NET SDK.
