# One root package

The garage simulator lives in `practice/`, SmartParking lives in `exercises/`, and the link checker reads Markdown across the repository. All three use the same installation of Vitest. The old layout made the other two depend on setting up a practice example first.

The migration moved `package.json` and `package-lock.json` from `practice/` to the repository root. **The tools moved. The pages they work on stayed where they were.** That explains why you now start commands at the root and still see the practice launcher in your browser.

## Follow one command from the terminal to the browser

After [setup](getting-started.md), run `npm run dev` at the root. The command passes through three programs. Each one uses a different piece of information.

```mermaid
flowchart TD
    A["npm run dev"] -->|npm reads package.json| B["vite practice"]
    B -->|Vite uses practice as its root| C["Local development server"]
    C -->|Browser requests /| D["practice/index.html"]
    D -->|Open the garage link| E["04-Idle-Garage-Simulator/index.html"]
```

npm finds the locally installed Vite executable in `node_modules/.bin`. The argument `practice` tells Vite where to look for the site's files. Open the URL printed in the terminal. The browser requests `/` because the server already knows which directory that means. Adding another `practice/` to that URL would ask it to look one level too deep. Stop the server with Ctrl+C.

The same separation explains the production build. The root script for `npm run build` runs `cd practice && vite build`. Vite reads the practice configuration there and writes to `practice/dist/`.

## What one installation buys us

`package.json` lists the commands and dependency ranges. The lockfile records the resolved versions, including dependencies of dependencies. A clean checkout runs `npm ci` once at the root to reproduce that tree. The verification workflow, documentation workflow and garage benchmark all had to change their install location together.

There was already only one lockfile. Creating an npm workspace for each example would have added package manifests to maintain without giving us a separate release to manage. The cost of sharing is that a lockfile change can affect every example. DocFX itself still comes from the .NET tool manifest via `dotnet tool restore`.

## How Vitest finds the right files

A Vitest **project** is a named group of tests. Think of a test filter in a .NET solution. Here the groups come from file paths in `vitest.config.js`. An example needs no separate project file or npm package.

| Test file | How Vitest assigns it |
| --- | --- |
| `practice/04-Idle-Garage-Simulator/tools/balance.test.js` | `practice/projects.js` maps the folder to `garage`. |
| `tests/doc-links.test.js` | The root configuration assigns `tests/` to `publishing`. |
| `exercises/04-smartparking-dashboard/dashboard.test.mjs` | The file matches Vitest's test patterns outside the named folders, so it belongs to `other`. |

The fallback group excludes every folder already assigned above. That catches new exercise tests without running garage tests twice. Try both groups from the same terminal.

```powershell
npm run test:garage
npm test -- --project other --reporter verbose
```

The first command expands to `vitest run --project garage`. The second passes everything after the first `--` through npm to Vitest. Look for `dashboard.test.mjs` in the second run. [Change-aware testing](change-aware-testing.md) explains how Git can choose these filters for you.

## Three outputs and one important dependency

For a documentation change, an old HTML file can make a broken link look valid. To prevent that, npm runs the matching `pretest:links` script automatically before `test:links`. If DocFX fails, npm stops before the link tests start.

```mermaid
flowchart TD
    A["npm run test:links"] --> B["DocFX writes docs/_site"]
    B --> C["Vitest checks the generated site"]
    C -->|After success run build.js| D["Copy docs/_site"]
    E["Demos selected by publish.json"] --> F["Assemble dist/pages"]
    D --> F
```

Open `docs/_site/` to review the guides. Open `dist/pages/` to follow the local catalogue links into the demos. The [publisher](publishing-pipeline.md) builds selected practice pages separately. It never needs the full `practice/dist/` build as an input. For example, React appears in the local practice build while its flag in `publish.json` is false.

## Trace the migration in Git

Use `git show --stat 2cabc17` to see the package move and workflow changes together. Compare `242ce75` for test discovery and `70829f5` for the move to `scripts/publishing/`. The automatic DocFX rebuild came first in `7f49c90`.
