# Run the projects from a clone

Use Node 24 and a terminal at the repository root. For a first look without installing anything, open `practice/02-javascript-basic/index.html` directly.

## Start the launcher

Stop any running Vite server first. A clean install replaces the packages in `practice/node_modules`. Skip that step if the installed packages already match the lockfile.

```powershell
node --version
Set-Location practice
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the launcher](http://127.0.0.1:5173/). Choose **JavaScript Basic**, try a search and clear it. Compare the result with the modules and React versions. The local launcher includes all five projects, even when a demo is disabled on Pages. Stop Vite with Ctrl+C. Run the remaining npm commands from `practice/`.

## Four ways to build a course catalogue

Keep static markup in `practice/01-html-css/`, classic scripts in `practice/02-javascript-basic/`, browser modules in `practice/02-javascript/` and React in `practice/03-react/`. Use the shared practice package to run Vitest from the first HTML test. Keep test scripts outside the static page.

Use the [comparison guide](../../practice/catalogue-comparison.md) for direct addresses and browser checks.

## Test one page

Each example has a `tests/` subfolder. Shared search cases and interactions live in `practice/tests/`. Use the trailing slash to distinguish the two JavaScript paths.

```powershell
npm test -- 01-html-css/tests/
npm test -- 02-javascript-basic/tests/
npm test -- 02-javascript/tests/
npm test -- 03-react/tests/
```

## Format and lint

Open the repository root in VS Code. In Extensions, search for `@recommended` and install Prettier and ESLint. This workspace selects Prettier on save for HTML, CSS, JavaScript, JSX, TypeScript and TSX. The practice package pins the formatter and supplies `.prettierrc`. If saving has no effect, check whether VS Code shows Restricted Mode. Only trust folders you have reviewed. Check the language mode, select **Format Document With...** and inspect the Prettier output channel. Run `npm ci` in practice if local tools are missing.

From `practice/`, run `npm run format:check` to report formatting differences. Run `npm run format` to rewrite the matched files and review the diff. Saving and formatting again should produce no further changes. Use `npm run lint` to catch issues such as an unused variable that still looks neatly formatted. The root Build check runs both read-only checks before type checking and bundling.

## Repository checks

Follow the [development workflow](development-workflow.md#verification-scope) to choose checks and the [DocFX guide](docfx.md) to preview documentation. The repository originally started with an empty Git history. Its first-branch procedure is archived in `docs/archive/first-branch.md`.
