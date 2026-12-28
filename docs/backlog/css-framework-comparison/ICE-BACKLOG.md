# Practice 07 · One workshop schedule, three ways to style it

Approved. Compare how plain CSS, Bootstrap and Tailwind express the same Flexbox layout. Keep the content, palette and available width constant. Allow small differences in component styling and explain them.

## Prioritization

ICE multiplies impact, confidence and ease, each scored from 1 to 10. Follow dependencies first.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| CSS-01 | Build the plain CSS reference | 10 | 9 | 9 | 810 | In progress |
| CSS-02 | Rebuild with Bootstrap | 9 | 9 | 8 | 648 | Blocked |
| CSS-03 | Rebuild with Tailwind | 9 | 8 | 7 | 504 | Blocked |
| CSS-04 | Compare wrapping and keyboard behavior | 10 | 9 | 9 | 810 | Blocked |
| CSS-05 | Prepare the practice catalogue and Pages build | 8 | 8 | 7 | 448 | Blocked |
| CSS-06 | Document the comparison for learners | 9 | 9 | 8 | 648 | Blocked |

## Backlog items

Approved ownership applies throughout. After plan approval Codex implements one ticket at a time, records the first failing check and rerun, and separates buildable steps into atomic commits. The learner predicts, tries a change and accepts CSS-04 before CSS-05 begins. Stop after local verification and documentation. Publishing and human PR review remain separate.

### CSS-01 Build the plain CSS reference

Requires plan approval. Learning goal for CSS-01 through CSS-04 is to trace wrapping, alignment and spacing from markup to computed CSS. Record the learner's prediction before coding. Which version will be easiest to adjust when a title gets longer, and why?

**Acceptance criteria**

- [ ] Register the frameworks Vitest project and test:frameworks alias. Start with a failing markup check, then build practice/07-css-framework-comparison/index.html with semantic HTML and native CSS.
- [ ] Include a header, three workshop cards, time labels, availability badges, working details disclosures and a labelled required email field with a local validation button. Send and store no data.
- [ ] Use wrapping Flexbox for cards and actions. Target one column at 375px and three at 1200px. Keep actions aligned across unequal titles.
- [ ] Share only palette variables across versions. Use navy #172554, teal #0f766e, mist #f1f5f9 and white #ffffff. Match typography, spacing targets and focus visibility.

**Completion** Registered the test project. Prediction requested, awaiting learner input.

### CSS-02 Rebuild with Bootstrap

Requires CSS-01. Learn where component classes need overrides. Use a locked local Bootstrap package for repeatable builds without a runtime CDN.

**Acceptance criteria**

- [ ] Apply the same markup checks to bootstrap.html. Use Bootstrap cards, badges, form controls and flex utilities. Limit overrides to matching the reference.
- [ ] Add reciprocal links between existing versions. Verify keyboard navigation and confirm the reference loads no Bootstrap styles.

**Completion** Pending checks and override notes.

### CSS-03 Rebuild with Tailwind

Requires CSS-02. Learn how utility classes express the same rules. Compile locally for static publishing and scope generation to this example.

**Acceptance criteria**

- [ ] Test tailwind.html against the same content and control expectations. Use flex, spacing, responsive and state utilities with the shared colors.
- [ ] Link all three pages with a consistent version switcher and current-page indicator. Verify each direct URL and ensure framework resets stay isolated.

**Completion** Pending checks and build notes.

### CSS-04 Compare wrapping and keyboard behavior

Requires CSS-03. Keep this ticket In progress until the learner accepts the checkpoint.

**Acceptance criteria**

- [ ] Record the prediction, one learner edit, observed behavior and approval.

#### Manual checkpoint verification

1. Predict which declaration controls card wrapping and what happens if you disable it at 375px.
2. From the repository root run `npm run dev --prefix practice -- --host 127.0.0.1 --port 5173 --strictPort`. Open http://127.0.0.1:5173/07-css-framework-comparison/ with synthetic data only.
3. Switch versions at 1200px and 375px. Compare column counts against CSS-01, check for horizontal overflow and inspect the computed colors. In DevTools replace one title with “Building accessible navigation for small screens”. Toggle the flex container's wrapping rule and explain the change.
4. Tab through the controls and open details with Enter. Check visible focus. Try the validation button with `alex` and then `alex@example.test`. Expect an invalid email warning followed by local success without a network request.
5. Reload to clear edits, stop Vite with Ctrl+C and record the viewport, rule, observed differences and feedback. Pause for learner acceptance before proceeding.

**Completion** Pending learner feedback and decision.

### CSS-05 Prepare the practice catalogue and Pages build

Requires CSS-04 acceptance. Learn how a multi-page example survives deployment under a subpath.

**Acceptance criteria**

- [ ] Register the catalogue entry, all three Vite inputs, project build selector and publish.json selection. Test inclusion and exclusion before wiring them up.
- [ ] Run `npm run build:project --prefix practice -- frameworks` and `npm run test:publishing --prefix practice`. Verify direct links and local CSS in the staged Pages output under the repository base path.
- [ ] Shared dependencies and Vite settings affect other practice projects. Run practice tests, lint, format:check, typecheck and build. Record failures separately. Do not push or deploy.

**Completion** Pending commands and output paths.

### CSS-06 Document the comparison for learners

Requires CSS-05. Help a learner choose an approach based on the change they tried.

**Acceptance criteria**

- [ ] Add setup, navigation and verification commands to practice/07-css-framework-comparison/README.md.
- [ ] In docs/guides/css-framework-comparison.md show the same wrapping rule three ways. Compare component defaults, custom CSS, utility markup and build setup. Record the learner's prediction and observations separately.
- [ ] Check examples, links and navigation, build DocFX and record warnings and verification evidence before handoff.

**Completion** Pending documentation checks and learner observations.
