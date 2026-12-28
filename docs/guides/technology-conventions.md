# Technology conventions

Use the sections that apply to the current assignment. For JavaScript projects, read `package.json`, the lockfile and relevant compiler, build and lint configuration before editing.

## Frontend coaching

I have about five years of C++ and C# experience and am learning frontend development. Explain browser and React concepts through practical examples. Connect them to C# when useful, especially where the analogy breaks down.

Assume no prior React knowledge. Introduce components, props, state and rendering from first principles using a concrete browser interaction. Explain what runs in the browser and what development tools do.

## Pages and components

For **Engineering and above**, apply the [web quality requirements](frontend-best-practices.md#engineering-and-above) to HTML, CSS, JavaScript and component-based pages. Include the checks in the acceptance criteria and record the results before handoff.

- **HTML and CSS** — Follow the [frontend best practices guide](frontend-best-practices.md) when building or reviewing pages. Practise native CSS before introducing a framework unless the exercise calls for one.
- **React** — Prefer function components and composition. Keep state near its owner, derive values during render and use stable list keys. Keep user actions in event handlers. Reserve effects for synchronizing with external systems and clean up subscriptions or stale requests. Follow the Rules of Hooks.
- Keep rendering, data access and reusable logic separate where useful. Avoid introducing global state, routing libraries or a design system without a concrete need.

## JavaScript and TypeScript

Use modules, descriptive names and small functions. Respect the exercise language. Narrow unknown values at external boundaries. Explain where compile-time checks end. Avoid unjustified assertions and implicit assumptions about API data.

Follow the [React, JavaScript and TypeScript comments guide](frontend-comments.md). Give new or changed exported components, custom hooks and reusable functions a short summary. Explain constraints and side effects where relevant. Keep types in TypeScript signatures.

## HTTP and authentication

- **Client** — Handle pending, empty, successful and failed requests. Check HTTP status explicitly. Treat browser configuration as public. Route guards control presentation.
- **Server** — Enforce access in the API for each protected operation.
- **Both** — Confirm the authentication contract before choosing token handling. Keep credentials and tokens out of logs, fixtures and documentation.

## Verification

- Follow the [verification scope](development-workflow.md#verification-scope). Register new practice test folders in `practice/projects.js` and add a matching test alias. Root `vitest.config.js` discovers shared tests under `tests/` and assigns unregistered tests, including exercises, to `other`. Keep project tests beside their sources.

- Use Red-Green-Refactor from the first static markup test. Record the observed failure before implementing the smallest fix.
- Prefer Vitest for isolated logic and React Testing Library for components when available. Locate controls by accessible role and name, exercise user actions and assert visible results. Cover errors and recovery. Use controlled data for API tests.
- Include manual keyboard and responsive checks where relevant.
