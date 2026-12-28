# Frontend field notes

<a class="repository-link" href="https://github.com/RakivoJoy/ReEducation-WebDevelopment"><span class="bi bi-github" aria-hidden="true"></span>View on GitHub</a>
<a class="repository-link" href="https://rakivojoy.github.io/ReEducation-WebDevelopment/"><span class="bi bi-book" aria-hidden="true"></span>Read the DocFX site</a>
<a class="repository-link" href="https://www.linkedin.com/in/rakiv-joy/"><span class="bi bi-linkedin" aria-hidden="true"></span>View LinkedIn profile</a>

I’m relearning frontend development by enrolling a fullstack course and doing my own practie experiments.

> ![EALC](docs/guides/images/ealc.svg)
>
> I developed the **Educational AI Development Lifecycle** to learn with AI while keeping ownership of my decisions. I start with a prediction and test it against what the code actually does. [Explore the eight steps](#learning-with-ai---ealc)

## Highlights

### [Idle Garage Simulator](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/04-Idle-Garage-Simulator/)

[<img src="practice/04-Idle-Garage-Simulator/screenshots/005-expanded-garage-d20f996.png" width="320" alt="Idle Garage Simulator with an expanded workshop">](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/04-Idle-Garage-Simulator/)

Run an emoji workshop 🚗🚙 and grow your garage. Read the [simulator guide](practice/04-Idle-Garage-Simulator/docs/idle-garage-simulator.md) or explore the [design and balance decisions](practice/04-Idle-Garage-Simulator/docs/garage-case-study.md) behind its economy.

### [SmartParking dashboard](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/04-smartparking-dashboard/)

[<img src="exercises/04-smartparking-dashboard/docs/screenshots/tailwind-midnight-desktop.png" width="320" alt="SmartParking in Midnight mode showing five sessions and a fault at space 14">](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/04-smartparking-dashboard/)

Compare CSS frameworks with plain CSS and repair a faulty charger using the keyboard. The [walkthrough](exercises/04-smartparking-dashboard/docs/walkthrough.md) covers focus management and the mobile and desktop audits.

## Catalogue

- **[Practice experiments](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/)** — Browse my frontend experiments.
- **[Exercises](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/)** — Explore the course assignments.

## Learning with AI - EALC

What should happen when you clear a search field? Follow [one change through the cycle](docs/guides/ealc.md) to see how I use a prediction to guide a test, review the result and decide what to try next.

Read clockwise from the top left. **Green** marks developer decisions, **blue** marks shared work and **gold** marks work the agent can perform within the approved plan.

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
8. Give feedback (and repeat)

## Local setup

With Node 24.15 or later in the 24 series, run `npm ci` and `npm run dev` at the repository root. Use `npm run test:affected` for local edits or `npm test` for the full suite. See [verification](docs/guides/development-workflow.md#verification-scope).

## Documentation

Use the [React, JavaScript and TypeScript comments guide](docs/guides/frontend-comments.md) for source documentation and editor hints.

Follow the [DocFX guide](docs/guides/docfx.md) to build the site and the [Mermaid guide](docs/guides/mermaid.md) to maintain the diagrams. Only the documentation build needs the .NET SDK.
