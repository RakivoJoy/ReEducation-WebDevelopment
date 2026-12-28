# Frontend field notes

I’m relearning frontend development by enrolling a fullstack course and doing various own practie experiments.

> ![EALC](docs/guides/images/ealc.svg)
>
> I developed the **Educational AI Development Lifecycle** to learn with AI while keeping ownership of my decisions. I start with a prediction and test it against what the code actually does. [Explore the eight steps](#learning-with-ai---ealc)

## Highlights

[![SmartParking in Midnight with three key figures, five parking sessions and a fault for space 14](exercises/04-smartparking-dashboard/docs/screenshots/tailwind-midnight-desktop.png)](exercises/04-smartparking-dashboard/docs/walkthrough.md)

**[SmartParking dashboard](exercises/04-smartparking-dashboard/docs/walkthrough.md)** — Compare Tailwind with plain CSS, follow keyboard focus through a repair and review the mobile and desktop audits.

- **[Idle Garage Simulator](practice/04-Idle-Garage-Simulator/docs/idle-garage-simulator.md)** — Run an emoji workshop 🚗🚙 and explore the [design and balance decisions](practice/04-Idle-Garage-Simulator/docs/garage-case-study.md) behind its economy.

## Catalogue

- **[Practice experiments](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/)** — Browse my frontend experiments.
- **[Exercises](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/)** — Explore the course assignments.

## Learning with AI - EALC

What should happen when you clear a search field? Follow [one change through the cycle](docs/guides/ealc.md) to see how I use a prediction to guide a test, review the result and decide what to try next.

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
1. Choose a learning goal.
2. Predict and investigate.
3. Plan the work.
4. Approve the plan.
5. Test the prediction with TDD.
6. Make atomic commits.
7. Try the result yourself.
8. Give feedback.

## Quick start

Open `practice/02-javascript-basic/index.html` directly, or use Node 24 from the repository root. Stop Vite first because `npm ci` replaces installed packages.

```powershell
npm ci --prefix practice
npm run dev --prefix practice -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the launcher](http://127.0.0.1:5173/) and choose a project. Stop with Ctrl+C. See [Getting started](docs/guides/getting-started.md) for a walkthrough.

## Verification

From `practice/`, run `npm run test:garage` and `npm run build:project -- garage`. Replace `garage` with `html`, `basic`, `javascript` or `react` for another project. Use `npm run test:publishing` for Pages. See [verification scope](docs/guides/development-workflow.md#verification-scope) for folder checks.

Before merging, follow [full verification](docs/guides/development-workflow.md#full-verification).

## Documentation

Use the [React, JavaScript and TypeScript comments guide](docs/guides/frontend-comments.md) for source documentation and editor hints.

Follow the [DocFX guide](docs/guides/docfx.md) to build the site and the [Mermaid guide](docs/guides/mermaid.md) to maintain the diagrams. Only the documentation build needs the .NET SDK.
