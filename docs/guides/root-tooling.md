---
_lang: en
description: See how one npm install serves the coursework, how Vitest finds local tests, and why practice builds, generated guides and the published site live apart.
---

# One root package

Why does `npm run dev` still open the practice site after `package.json` moved out of `practice/`? The directory where npm finds a command and the directory that command serves can differ. The root script runs `vite practice`. Vite still starts from the practice folder.

## What moved?

Previously the practice package supplied tools even for checks that read the whole repository. A documentation check had to climb out of that folder to find `docfx.json`. Now the root owns `package.json`, `package-lock.json` and the shared installation. The .NET tool manifest still supplies DocFX separately.

```mermaid
flowchart TD
    Root["Run npm from the repository root"] --> Test["npm test"]
    Root --> Build["npm run build"]
    Root --> Links["npm run test:links"]
    Test --> Projects["Vitest projects"]
    Build --> Practice["practice/dist"]
    Links --> Generate["DocFX builds docs/_site"]
    Generate --> Check["Vitest checks links"]
```

One lockfile lets a fresh checkout install the same JavaScript tool versions with `npm ci`. The trade-off is that changing that lockfile can affect every project. Separate npm workspaces would add another layer of configuration while these projects share one installation and release cycle.

## Where does my test belong?

Keep a garage test beside the garage code. The root `vitest.config.js` uses the folder map in `practice/projects.js` to discover it as part of `garage`. Shared checks in `tests/` belong to `publishing`. A matching test in an exercise falls into `other`, which excludes the registered directories so the same test does not run twice.

From the repository root after [setup](getting-started.md), predict which of these commands will include exercise tests.

```powershell
npm run test:garage
npm test -- --project other
```

The first runs the simulator suite. The second runs the fallback project, including SmartParking tests. The extra `--` passes the project option through npm to Vitest. A project name describes a group of tests. It says nothing about whether that project is live.

## Which output should I open?

| Folder | What you can check there |
| --- | --- |
| `practice/dist/` | The local Vite build, including projects that may be disabled online |
| `docs/_site/` | Standalone DocFX guides and navigation |
| `dist/pages/` | The assembled site with selected demos and rewritten catalogue links |

If a demo works in the first folder but is missing in the third, check `publish.json` before debugging the compiler. The publisher builds selected practice pages separately. Copying all of `practice/dist/` would also copy disabled demos.

See [verification scope](development-workflow.md#verification-scope) for the commands to run after changing shared tooling.
