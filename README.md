# Frontend field notes
by Rakiv ☀️ Joy

After several years in Game Production and Product Management, I’m returning to software engineering through a full-stack development course and hands-on experiments. This project documents my journey in modern frontend development, exploring technologies, design patterns and engineering practices. Alongside traditional development, I’m experimenting with AI-assisted development and agentic engineering workflows. My goal is to combine my experience in Product, Engineering and AI to build high-quality software.


![EALC](docs/guides/images/ealc.svg)

 I developed the **Educational AI Development Lifecycle** to learn with AI while keeping ownership of my decisions. I start with a prediction and test it against what the code actually does. AI quizzes me afterwards and comes with answers and explanations.
 
 [Explore the eight EALC steps](#learning-with-ai---ealc)


## Links
<a class="repository-link" href="https://github.com/RakivoJoy/ReEducation-WebDevelopment"><span class="bi bi-github" aria-hidden="true"></span>GitHub repo </a> |
<a class="repository-link" href="https://rakivojoy.github.io/ReEducation-WebDevelopment/"><span class="bi bi-book" aria-hidden="true"></span>Field notes</a> |
<a class="repository-link" href="https://www.linkedin.com/in/rakiv-joy/"><span class="bi bi-linkedin" aria-hidden="true"></span> LinkedIn </a>

### Tech stack

![Frontend](https://img.shields.io/badge/Frontend-555555)
![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)
![Tooling & Testing](https://img.shields.io/badge/Tooling_%26_Testing-555555)
![Codex](https://img.shields.io/badge/Codex-000000?logo=openai&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Upcoming](https://img.shields.io/badge/Upcoming-555555)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
 


## Highlights

### [Idle Garage Simulator](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/04-Idle-Garage-Simulator/)

[<img src="practice/04-Idle-Garage-Simulator/screenshots/005-expanded-garage-d20f996.png" width="320" alt="Idle Garage Simulator with an expanded workshop">](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/04-Idle-Garage-Simulator/)

🅿️🚗 Grow your parking garage, idle and let it autobuy upgrades. Read the [simulator guide](practice/04-Idle-Garage-Simulator/docs/idle-garage-simulator.md) or explore the [design and balance decisions](practice/04-Idle-Garage-Simulator/docs/garage-case-study.md) behind its economy.

### [SmartParking dashboard](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/04-smartparking-dashboard/)

[<img src="exercises/04-smartparking-dashboard/docs/screenshots/tailwind-midnight-desktop.png" width="320" alt="SmartParking in Midnight mode showing five sessions and a fault at space 14">](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/04-smartparking-dashboard/)

Compare CSS frameworks with plain CSS and repair a faulty charger using the keyboard. The [walkthrough](exercises/04-smartparking-dashboard/docs/walkthrough.md) covers focus management and the mobile and desktop audits.

<a id="learning-with-ai---ealc"></a>

## Learning with AI - Educational AI Lifecycle
![EALC](docs/guides/images/ealc.svg)

What should happen when you clear a search field? Follow [one change through the cycle](docs/guides/ealc.md) to see how I use a prediction to guide a test, review the result and decide what to try next.

Read clockwise from the top left. **Green** marks developer decisions, **blue** marks shared work and **gold** marks work the agent can perform within the approved plan.

```mermaid
block-beta
    columns 5
    goal("1 · Choose a<br/>learning goal") space predict("2 · Predict and<br/>investigate") space plan("3 · Plan<br/>the work")
    space:5
    feedback("8 · Give<br/>feedback") space core("EALC<br/>Educational AI<br/>Development<br/>Lifecycle") space approve("4 · Approve<br/>the plan")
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
    style core fill:#104c40,stroke:#ffc07f,stroke-width:2px,color:#fffaf0,font-family:system-ui,font-weight:bold
```
1. Choose a learning goal.
2. Predict and investigate.
3. Plan the work.
4. Approve the plan.
5. Test the prediction with TDD.
6. Make atomic commits.
7. Try the result yourself.
8. Give feedback (and repeat)


## [Practice Experiments](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/)

- [Monorepo efficiency benchmark](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/08-monorepo-effiency/)
- [Nebula Drifter plasma flight](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/06-nebula-look-test/) - 3D visual look test for an endless drifter.
- [Idle Garage Simulator](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/04-Idle-Garage-Simulator/)
- [Workshop dashboard in plain CSS, Bootstrap and Tailwind](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/07-css-framework-comparison/)
- [Static course catalogue in HTML and CSS](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/01-html-css/)
- [Course search with basic JavaScript](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/02-javascript-basic/)
- [Course search with JavaScript modules](https://rakivojoy.github.io/ReEducation-WebDevelopment/practice/02-javascript/)
- [Course search with React](https://github.com/RakivoJoy/ReEducation-WebDevelopment/tree/main/practice/03-react) (source code)

## [Course Exercises](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/)

[01 — Flexbox Garage](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/01-garage-flexbox/) | [02 — CSS Grid Garage](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/02-garage-grid/) | [03 — Web Quality Garage](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/03-web-quality/) | [04 — SmartParking dashboard](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/04-smartparking-dashboard/)

## Local setup

With Node 24.15 or later in the 24 series, run `npm ci` and `npm run dev` at the repository root. Use `npm run test:affected` for local edits or `npm test` for the full suite. See [verification](docs/guides/development-workflow.md#verification-scope).

See the [development workflow](docs/guides/development-workflow.md) for [scaffolding a project](docs/guides/development-workflow.md#scaffold-a-project) or carrying work into a [fresh agent session](docs/guides/agent-handover.md).

## Documentation

Use the [React, JavaScript and TypeScript comments guide](docs/guides/frontend-comments.md) for source documentation and editor hints.

Follow the [DocFX guide](docs/guides/docfx.md) to build the site and the [Mermaid guide](docs/guides/mermaid.md) to maintain the diagrams. Only the documentation build needs the .NET SDK.
