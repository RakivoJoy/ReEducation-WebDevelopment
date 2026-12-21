# ReEducation-WebDevelopment

This repository uses the [Educational AI Development Lifecycle (EALC)](docs/guides/ealc.md) to practise frontend engineering. Each exercise pairs an observable result with a decision the developer should be able to explain.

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

Follow [the setup and first site guide](docs/guides/getting-started.md) to connect GitHub, run checks and build one page in three stages.

1. Read the [working agreement](AGENTS.md). Use the current setup branch while the repository is local. Once the remote exists, follow the [branch policy](AGENTS.md#git-branch-policy).
2. Choose an exercise and write your prediction. For tracked work, copy the [ICE template](docs/templates/ICE-BACKLOG.md) to `docs/backlog/TODO-frontend.md`, creating the directory as needed. Replace the placeholders and agree on the plan.
3. Use the [checkpoint example](docs/guides/agentic-ai-demo.md), capture [session notes](docs/guides/agentic-ai-session-log.md) when useful and prepare the [pull request](docs/guides/agentic-ai-pull-request.md).

## Course progression

| Topic | Question to investigate |
| --- | --- |
| Semantic HTML, accessibility, SEO and responsive CSS | What can I navigate with a keyboard before adding JavaScript? How do Grid and Flexbox behave as the viewport narrows? |
| JavaScript, TypeScript and Fetch | What happens when a server returns a 404 or unexpected JSON? |
| React, JSX, Vite and npm | Which values need state and which can I calculate from props and state? |
| JWT, testing and deployment | How does the UI recover from a rejected request? What changes in a production build? |

## Verification

For a standalone HTML exercise, open the exercise page locally. Check keyboard navigation, focus, heading structure and layout at narrow and wide widths. Record the page path, browser, inputs and observations.

Once an npm project exists, run `npm run` from the directory containing `package.json` to list scripts. Use the project's documented Node version. For a clean checkout with a matching `package-lock.json`, use `npm ci`. It replaces the existing dependency installation.

Use only entries that match the project. Replace this table with verified project commands when the app is created.

| Example command | Evidence |
| --- | --- |
| `npm run dev` | Open the printed local URL and perform the ticket steps. Stop with Ctrl+C. |
| `npm run lint` | Record reported issues. |
| `npm run typecheck` | Record TypeScript diagnostics if this script exists. |
| `npm test` | If the test script runs Vitest, confirm the expected tests ran once and record counts. |
| `npm run build` | Confirm a successful production build. Check the script to see whether it also checks types. |

Keep test, build and manual results separate. Report missing scripts as unavailable.

## Documentation

Use the [React, JavaScript and TypeScript comments guide](docs/guides/frontend-comments.md) for source documentation and editor hints.

Follow the [DocFX guide](docs/guides/docfx.md) to build the site and the [Mermaid guide](docs/guides/mermaid.md) to maintain the diagrams. Only the documentation build needs the .NET SDK.
