# Practice 07 · One workshop dashboard, three ways to style it

Approved. Compare how plain CSS, Bootstrap and Tailwind express the same Flexbox layout. Keep the content, palette and available width constant. Allow small differences in component styling and explain them.

## Prioritization

ICE multiplies impact, confidence and ease, each scored from 1 to 10. Follow dependencies first.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| CSS-01 | Build the plain CSS reference | 10 | 9 | 9 | 810 | Done |
| CSS-02 | Rebuild with Bootstrap | 9 | 9 | 8 | 648 | Done |
| CSS-03 | Rebuild with Tailwind | 9 | 8 | 7 | 504 | Done |
| CSS-04 | Compare wrapping and keyboard behavior | 10 | 9 | 9 | 810 | Done |
| CSS-05 | Prepare the practice catalogue and Pages build | 8 | 8 | 7 | 448 | Done |
| CSS-06 | Document the comparison for learners | 9 | 9 | 8 | 648 | Done |

## Backlog items

The learner delegated all six tickets and waived the manual checkpoint. Codex verifies each version locally. Deployment and human PR review remain separate.

### CSS-01 Build the plain CSS reference

Learning goal for CSS-01 through CSS-04 is to trace wrapping, alignment and spacing from markup to computed CSS. The learner predicts Tailwind will be more flexible when titles change.

**Acceptance criteria**

- [x] Register the frameworks Vitest project and test:frameworks alias. Start with a failing markup check, then build practice/07-css-framework-comparison/index.html with semantic HTML and native CSS.
- [x] Include a header, three workshop cards, time labels, availability badges, working details disclosures and a labelled required email field with a local validation button. Send and store no data.
- [x] Use wrapping Flexbox for cards and actions. Target one column at 375px and three at 1200px. Keep actions aligned across unequal titles.
- [x] Share only palette variables across versions. Use navy #172554, teal #0f766e, mist #f1f5f9 and white #ffffff. Match typography, spacing targets and focus visibility.

**Completion** Missing index.html failed first. The dashboard test now passes in practice/07-css-framework-comparison/.

### CSS-02 Rebuild with Bootstrap

Requires CSS-01. Learn where component classes need overrides. Use a locked local Bootstrap package for repeatable builds without a runtime CDN.

**Acceptance criteria**

- [x] Apply the same markup checks to bootstrap.html. Use Bootstrap cards, badges, form controls and flex utilities. Limit overrides to matching the reference.
- [x] Add reciprocal links between existing versions. Verify keyboard navigation and confirm the reference loads no Bootstrap styles.

**Completion** Missing bootstrap.html failed first. Both tests passed. Chrome verified keyboard access, colors and wrapping at 375px and 1200px. Only bootstrap.css imports Bootstrap.

### CSS-03 Rebuild with Tailwind

Requires CSS-02. Learn how utility classes express the same rules. Compile locally for static publishing and scope generation to this example.

**Acceptance criteria**

- [x] Test tailwind.html against the same content and control expectations. Use flex, spacing, responsive and state utilities with the shared colors.
- [x] Link all three pages with a consistent version switcher and current-page indicator. Verify each direct URL and ensure framework resets stay isolated.

**Completion** Missing Tailwind page and incomplete switchers failed first. Three DOM tests and Chrome checks passed. Only tailwind.html loads the compiled utilities.

### CSS-04 Compare wrapping and keyboard behavior

Requires CSS-03. Automate the comparison.

**Acceptance criteria**

- [x] Record the prediction, a simulated edit and observed behavior.

Check both widths, keyboard interaction, validation and a long title in a local browser without screenshots.

**Completion** Prediction recorded in CSS-01. In Chrome, replacing the first heading with “Building accessible navigation for small screens” required zero styling edits in every version. At 375px each had three rows without overflow. At 1200px summaries aligned in one row. Tab and Enter opened details. The local form rejected alex and accepted alex@example.test. No screenshots taken.

### CSS-05 Prepare the practice catalogue and Pages build

Requires CSS-04 checks. Learn how a multi-page example survives deployment under a subpath.

**Acceptance criteria**

- [x] Register the catalogue entry, all three Vite inputs, project build selector and publish.json selection. Test inclusion and exclusion before wiring them up.
- [x] Run `npm run build:project --prefix practice -- frameworks` and `npm run test:publishing --prefix practice`. Verify direct links and local CSS in the staged Pages output under the repository base path.
- [x] Shared dependencies and Vite settings affect other practice projects. Run practice tests, lint, format:check, typecheck and build. Record failures separately. Do not push or deploy.

**Completion** Two tests failed on the unknown route. All 31 publishing tests, the isolated build and 171 practice tests passed. Lint, formatting, types and build passed with the existing chunk warning over 500 kB. Chrome verified each page under /ReEducation-WebDevelopment/practice/07-css-framework-comparison/ in dist/pages.

### CSS-06 Document the comparison for learners

Requires CSS-05. Help a learner choose an approach based on the simulated edit.

**Acceptance criteria**

- [x] Add setup, navigation and verification commands to practice/07-css-framework-comparison/README.md.
- [x] In docs/guides/css-framework-comparison.md show the same wrapping rule three ways. Compare component defaults, custom CSS, utility markup and build setup. Record the learner's prediction and observations separately.
- [x] Check examples, links and navigation, build DocFX and record warnings and verification evidence before handoff.

**Completion** README source links and setup checked. DocFX built with zero warnings and errors. Verified the generated docs/guides/css-framework-comparison.html, sidebar, catalogue and all three production pages. CSS sizes measured from the staged assets.
