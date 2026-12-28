# PUB — Configure exercise publishing in one file

> Superseded by [Web development tooling improvements](../web-dev-tooling-backlog.md). Track all remaining work there.

**Deferred until after Exercise 04.** Once an exercise has its deployable files, contributors should be able to register, enable or disable it by editing only [publish.json](../../../publish.json). This work does not block SmartParking coursework.

Today, exercise flags live in the manifest, [selection.js](../../../practice/publishing/selection.js) holds the metadata and [pages.js](../../../practice/publishing/pages.js) copies one HTML file and one stylesheet. SmartParking needs multiple pages and nested assets. Keep explicit file selection, existing public URLs and deployment gates.

## Coordination

Continue the IDs from the [archived PUB backlog](TODO-publishing.md). Review the [exercise publishing history](TODO-exercise-publishing.md) and [root tooling backlog](TODO-root-tooling.md) before starting. When consolidating branches, check for overlapping IDs, moved scripts and tests, and changes to the manifest. Reuse shared work and agree on the migration order. Keep the Tailwind compiler choice, Node.js relocation and practice build redesign separate.

## Prioritization

ICE = Impact × Confidence × Ease, each scored from 1 to 10. Dependencies take precedence. Scores are initial estimates.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| PUB-05 | Validate exercise entries in the manifest | 10 | 9 | 7 | 630 | Later |
| PUB-06 | Assemble multiple pages and nested assets | 10 | 8 | 7 | 560 | Blocked |
| PUB-07 | Migrate Exercises 01–03 and prove single-file registration | 9 | 9 | 8 | 648 | Blocked |
| PUB-08 | Register the completed SmartParking dashboard | 9 | 8 | 8 | 576 | Blocked |
| PUB-09 | Document publishing for contributors | 8 | 9 | 9 | 648 | Blocked |

## Backlog items

### PUB-05 — Validate exercise entries in the manifest

After Exercise 04, agree on the configuration contract and how to migrate existing flags without breaking intermediate builds.

- [ ] Define each exercise by folder key, explicit boolean `enabled`, catalogue title and description, HTML entry and a list of relative asset paths. Preserve practice and app behavior.
- [ ] Test omitted and disabled entries, invalid types, unsafe folder names, absolute paths, traversal, symlink escapes and conflicting destinations. Reject invalid input before writing output.
- [ ] Preserve the current publishing path until the new assembler is ready. Record the migration decision and consequences.

### PUB-06 — Assemble multiple pages and nested assets

Requires PUB-05.

- [ ] Publish the entry as `index.html`. Preserve its original URL when linked by sibling pages. Handle an entry already named `index.html` without duplicate writes.
- [ ] Copy only declared files, preserving nested directories. Fail clearly on missing files. Exclude unlisted sources, tests, quizzes and assignments.
- [ ] Test a multipage fixture under the repository URL prefix. Verify relative links, CSS, scripts and license paths. Rebuild with the fixture disabled and confirm its catalogue entry and stale files disappear.

### PUB-07 — Migrate Exercises 01–03 and prove single-file registration

Requires PUB-06.

- [ ] Move existing exercise metadata into the manifest and remove duplicate exercise registration from JavaScript. Preserve catalogue order, titles, descriptions, URLs and existing file sets.
- [ ] Compare the built site before and after migration. Check practice selection, homepage links and deployment conditions.
- [ ] With fixture files already present, register a new exercise through the manifest alone. Assert that the catalogue and output update without edits to the publisher or per-exercise test lists.

### PUB-08 — Register the completed SmartParking dashboard

Requires PUB-07 and the final Exercise 04 file layout.

- [ ] Use Tailwind as the entry. Include both dashboard URLs, their styles, required scripts and license files. Check the actual final assets before enabling publication.
- [ ] Serve the assembled site locally. Verify page switching, style persistence, keyboard access and repair behavior where implemented. Check network requests for missing assets or dependencies on the source checkout.
- [ ] Apply the [web quality guide](../../guides/frontend-best-practices.md) and root privacy rules to published pages and modes. Record results and gaps. Leave deployment to the existing reviewed workflow.

### PUB-09 — Document publishing for contributors

Depends on the behavior delivered in each PR. Complete the corresponding documentation before each handoff, even if PUB-08 ships separately.

- [ ] Update the [DocFX guide](../../guides/docfx.md) with a working manifest example, local build and preview commands, expected paths, cleanup and troubleshooting. Cover enabling, disabling and adding a second page.
- [ ] Explain which assets to ship and how to distinguish build inputs from browser dependencies. Reproduce the example from the repository root.
- [ ] Verify documentation links, navigation and DocFX warnings. Record the results alongside the relevant delivery.

## Verification and handoff

Work one ticket at a time. Agree on ownership, predictions and review stops before implementation. Start behavior changes with a failing regression test. Record failures, passing checks, gaps and commit references under the owning ticket. The shared publisher affects the combined site, so follow the [verification workflow](../../guides/development-workflow.md) for publishing tests, full verification and handoff. Recheck command paths if root tooling has moved.
