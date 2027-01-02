---
description: Reuse verified lessons about scoped Vitest runs and DocFX link checks.
---

# Verification lessons

## Scoped test selection

**Problem** — A SmartParking source edit triggered the full suite even though its tests ran under Vitest.

**Observation** — The MEM-02 regression initially selected `all`. After SmartParking was registered for both selection and discovery, `npm run test:smartparking` ran one file with 12 tests on 2 January 2027.

**Rule and limit** — Keep selection and discovery on the same registry. Reserve the full suite for shared or unknown changes, including changes to the lockfile. A project alias needs actual checks. [Registration instructions](../guides/development-workflow.md#verification-scope)

## Generated link checks

**Problem** — Markdown validation can miss failures in generated pages and navigation.

**Observation** — During MEM-01 on 2 January 2027, Markdown links passed after the root headings were restored, but the generated DocFX check still failed until the new guide had a page description.

**Rule and limit** — Build the site before checking its output. Run `npm run test:links` to verify repository Markdown and generated DocFX pages together. Use browser checks for rendered behavior that static links cannot exercise. [DocFX verification guide](../guides/docfx.md#verify-all-links-after-every-build)
