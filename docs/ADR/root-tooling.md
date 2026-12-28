# One root npm package

## Context

The practice package owns Vite, Vitest, ESLint, Prettier, TypeScript, React, Three and CSS tooling. It supplies the only npm lockfile. Verify, DocFX and the garage benchmark install from practice. The shared link and publishing tests need repository paths. The current suite has seven practice projects, publishing and a fallback.

## Decision

Use one root package and lockfile. Workspaces would add package boundaries and script forwarding without another installable application. Keep practice dependencies in that package until a separately versioned application needs its own lifecycle. Keep Vite inputs, the React TypeScript scope and generated CSS with practice. Move shared tests and publication code separately. Switch install paths together with the manifest and retain script compatibility until workflow migration.

## Consequences

One clean install serves all projects. Changes to this shared dependency graph require full verification. Keep practice/dist for local builds, docs/_site for DocFX and dist/pages for assembly. Preserve the six enabled practice routes and Exercises 01–04. React remains disabled. Roll back the migration commits in reverse order and reinstall from the restored practice lockfile.
