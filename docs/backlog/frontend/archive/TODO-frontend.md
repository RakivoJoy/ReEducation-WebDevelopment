# One course catalogue, four implementations

**Approved for implementation.** Keep every version runnable side by side. The learning goal is to trace a course from its source to the screen, then explain what changes when the learner edits a search field.

## Delivery and approval

**Plan approved on 2026-12-21.** Codex owns implementation, tests, teaching comments, documentation, atomic commits and verification for every delegated ticket. Continue through all three versions without a quiz or sign-off between pages. Record any blockers and continue independent work.

Use the current `docs/frontend-setup` branch and propose one pull request into `main`. All three pages share a runner, fixtures for comparison and a guide. One branch keeps them runnable together without waiting for intermediate merges. The combined diff will be larger, so review the commits in these groups. Record the last commit of each group when available.

| Review section | Tickets | Review reference |
| --- | --- | --- |
| 1 · Setup, tests and static HTML and CSS | WEB-01 through WEB-12, DOC-01 and DOC-02 | 315bb4a |
| 2 · JavaScript filtering | WEB-13 through WEB-22 and DOC-03 | 9a5fb3b |
| 3 · React, launcher and verification | WEB-23 through WEB-36, DOC-04 and DOC-05 | c9a6697 |

**One learner ticket remains at the end.** In [WEB-37](#web-37), Codex asks the short quiz and waits for predictions before discussing results. The developer runs both comparisons and makes one checkpoint decision. No other ticket assigns the learner an exercise.

Complete the local portion of WEB-36 before the quiz. Hosted checks may remain pending until the pull request exists. Publishing, authenticated verification and human review are separate from plan approval and checkpoint acceptance.

## Proposed decisions

- Use `practice/01-html-css/`, `practice/02-javascript/` and `practice/03-react/` with one npm package in `practice/`. A shared runner and lockfile keep setup small. Keep each page's source and styles local so later work cannot silently change an earlier example. Use common test cases to detect drift.
- Keep v1 usable directly from disk. Test its HTML with Vitest and jsdom. Introduce Vite for modules in v2, then TypeScript, React and React Testing Library in v3. Use DOM Testing Library and user-event for accessible queries and realistic edits when needed. Explain dependency benefits before adding them. Leave APIs, authentication, deployment and CSS frameworks for separate exercises.
- The current setup guide assumes a single evolving app and delays Vitest. The verification script discovers only apps and exercises. The README shows four stages while EALC describes eight. DOC-01 and WEB-04 address these differences.
- Local baseline on 2026-12-21 — clean tracked branch `docs/frontend-setup` at `a8903ee` with same-named upstream and cached `origin/main`. Git 2.56.1, .NET SDK 10.0.405, DocFX 2.78.5. Node 24.24.0 and npm 11.21.3 installed for this Windows user during planning. No project manifest, lockfile, compiler or lint config yet. Both verification modes found zero scripts. Hosted settings and checks remain unverified.

## Shared example for WEB-05

**Page heading** — Course catalogue

| ID | Title | Summary |
| --- | --- | --- |
| html | HTML | Give a page structure that makes sense with the screen turned off. |
| css | CSS | Build a card layout that fits a phone and a desktop. |
| react | React | Keep a list in sync with what someone types. |

**Fictional bio draft** — I spent years thinking in C++ and C#. Now I’m learning web development by building the same tiny catalogue three times. My favourite bug so far made a course disappear forever after one search. I’m interested in AI Product Engineering, especially tools that let people inspect a suggestion, challenge it and undo it with one click.

Both filters match trimmed, case-insensitive title substrings. Keep raw input visible. Blank restores the original order. Use `layout` as a description-only negative case and `AI` as a bio-only case.

## Working through a ticket

1. Treat the prediction prompts as a question bank for the final session. Codex writes the first failing test and records why it failed. Keep the evidence for review without interrupting the developer or inventing learner answers.
2. Follow [EALC](../../../guides/ealc.md). Arrange, act and assert against observable behavior. Record the expected failure, smallest passing change and refactor rerun. Use browser evidence for real focus and layout. Never infer them from jsdom. Collect manual evidence together at WEB-37.
3. **Teaching comments are acceptance criteria for every code ticket.** Explain each new concept where it first appears, including test setup, event flow, edge cases and one useful C# or Blazor analogy where applicable. Explain where the analogy breaks. Follow the [comments guide](../../../guides/frontend-comments.md) for summaries, JS parameters and TS signatures. Check examples against tests and editor hints. Avoid narrating obvious syntax.
4. For every DOC ticket verify examples, links, TOC and `dotnet docfx docfx.json`. Record warnings and check [Mermaid](../../../guides/mermaid.md) rendering separately using the [DocFX guide](../../../guides/docfx.md). No screenshots without specific permission. Include the relevant documentation before each independent PR handoff.
5. Follow the [atomic commit rules](../../../../AGENTS.md#atomic-commits-for-backlog-work) and [verification guide](../../../guides/development-workflow.md#full-verification). Plan buildable splits before editing. Record revision, commands, results, skips and feedback under Completion. Keep hosted checks independent of local WEB-37. Obtain operation-specific permission before authenticated GitHub work. Only a human approves and merges the [PR](../../../guides/agentic-ai-pull-request.md).

## Follow-up scope

The developer approved WEB-38 through WEB-41 and DOC-06. Codex owns implementation, tests and verification. Preserve the original checkpoint and save follow-up questions for review. WEB-39 owns the planning commit.

## Prioritization

Use the [ICE template](../../../templates/ICE-BACKLOG.md). Impact, confidence and ease each range from 1 to 10. Multiply them for ICE. Prioritize higher scores among unblocked tickets and revisit estimates after new evidence. Dependencies take precedence.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| [WEB-01](#web-01) | Check the existing clone and tools | 10 | 9 | 9 | 810 | Done |
| [WEB-02](#web-02) | Separate practice from submissions | 10 | 9 | 8 | 720 | Done |
| [DOC-01](#doc-01) | Teach the revised setup and TDD loop | 10 | 9 | 7 | 630 | Done |
| [WEB-03](#web-03) | Prepare one practice test runner | 10 | 9 | 7 | 630 | Done |
| [WEB-04](#web-04) | Discover practice in verification | 9 | 8 | 7 | 504 | Done |
| [WEB-05](#web-05) | Record the catalogue and author copy | 9 | 9 | 9 | 729 | Done |
| [WEB-06](#web-06) | Demonstrate the first failing test | 10 | 9 | 9 | 810 | Done |
| [WEB-07](#web-07) | Structure the document for readers and search | 9 | 9 | 8 | 648 | Done |
| [WEB-08](#web-08) | Mark up three courses | 9 | 9 | 9 | 729 | Done |
| [WEB-09](#web-09) | Make keyboard navigation useful | 9 | 8 | 8 | 576 | Done |
| [WEB-10](#web-10) | Measure a card with the box model | 9 | 8 | 8 | 576 | Done |
| [WEB-11](#web-11) | Use Flexbox for the introduction | 8 | 8 | 7 | 448 | Done |
| [WEB-12](#web-12) | Make the catalogue responsive with Grid | 10 | 9 | 7 | 630 | Done |
| [DOC-02](#doc-02) | Draw the static page and start the guide | 9 | 9 | 8 | 648 | Done |
| [WEB-13](#web-13) | Load an independent ES module | 9 | 9 | 8 | 648 | Done |
| [WEB-14](#web-14) | Represent courses as objects | 9 | 9 | 8 | 648 | Done |
| [WEB-15](#web-15) | Normalize the search term | 9 | 9 | 9 | 729 | Done |
| [WEB-16](#web-16) | Filter titles with a predicate | 10 | 9 | 9 | 810 | Done |
| [WEB-17](#web-17) | Create a card with DOM APIs | 9 | 9 | 8 | 648 | Done |
| [WEB-18](#web-18) | Render a collection repeatedly | 10 | 9 | 8 | 720 | Done |
| [WEB-19](#web-19) | Label the filter and read edits | 9 | 9 | 9 | 729 | Done |
| [WEB-20](#web-20) | Connect state to the results | 10 | 9 | 8 | 720 | Done |
| [WEB-21](#web-21) | Announce an empty result | 9 | 9 | 8 | 648 | Done |
| [WEB-22](#web-22) | Recover without reloading | 10 | 9 | 9 | 810 | Done |
| [DOC-03](#doc-03) | Diagram one JavaScript edit | 9 | 9 | 8 | 648 | Done |
| [WEB-23](#web-23) | Add a typed React entry point | 10 | 9 | 7 | 630 | Done |
| [WEB-24](#web-24) | Port the course contract to TypeScript | 9 | 9 | 8 | 648 | Done |
| [WEB-25](#web-25) | Reuse the matching examples | 9 | 9 | 9 | 729 | Done |
| [WEB-26](#web-26) | Test the first TSX component | 10 | 9 | 8 | 720 | Done |
| [WEB-27](#web-27) | Compose the list with stable keys | 9 | 9 | 8 | 648 | Done |
| [WEB-28](#web-28) | Assemble the page from components | 9 | 9 | 8 | 648 | Done |
| [WEB-29](#web-29) | Build a controlled search field | 10 | 9 | 8 | 720 | Done |
| [WEB-30](#web-30) | Remember the query with useState | 10 | 9 | 8 | 720 | Done |
| [WEB-31](#web-31) | Derive matches during render | 10 | 9 | 8 | 720 | Done |
| [WEB-32](#web-32) | Render the empty state declaratively | 9 | 9 | 9 | 729 | Done |
| [WEB-33](#web-33) | Compare user behavior across both UIs | 10 | 9 | 8 | 720 | Done |
| [DOC-04](#doc-04) | Diagram React and finish the comparison | 10 | 9 | 8 | 720 | Done |
| [WEB-34](#web-34) | Launch all versions together | 9 | 9 | 8 | 648 | Done |
| [WEB-35](#web-35) | Verify development and production | 10 | 9 | 7 | 630 | Done |
| [DOC-05](#doc-05) | Publish local comparison instructions | 9 | 9 | 8 | 648 | Done |
| [WEB-36](#web-36) | Audit GitHub Actions and DocFX | 9 | 8 | 7 | 504 | Done |
| [WEB-37](#web-37) | Compare all three pages in one sitting | 10 | 9 | 8 | 720 | Done |
| [WEB-38](#web-38) | Align ESLint and Prettier across practice pages | 8 | 9 | 8 | 576 | Done |
| [WEB-39](#web-39) | Filter static cards with a classic script | 9 | 9 | 8 | 648 | Done |
| [WEB-40](#web-40) | Group static and module tests | 9 | 8 | 8 | 576 | Done |
| [WEB-41](#web-41) | Group React tests | 9 | 8 | 8 | 576 | Done |
| [DOC-06](#doc-06) | Explain four pages and verification | 9 | 9 | 8 | 648 | Done |

## 1 · Setup, tests and static HTML and CSS

### WEB-01

**Check the existing clone and tools** · Depends on no earlier ticket

**Learning goal** — Distinguish local evidence from hosted status.

**Prediction** — What does a tracking branch prove about today's CI?

**Ownership** — Codex. Read the branch output.

**Acceptance criteria**

- [x] Record status, upstream, Node 24, npm and .NET versions. Resolve missing PATH entries or arrange installation with the developer. Never replay the unborn-branch reset.
- [x] Confirm the work branch tracks its own name. List unverified GitHub settings separately.

**Completion** — Node 24.24.0, npm 11.21.3 and .NET 10.0.405 verified on the same-named upstream. Hosted settings unverified.

### WEB-02

**Separate practice from submissions** · Depends on WEB-01

**Learning goal** — Place work by audience and lifecycle.

**Prediction** — Where would a graded copy belong?

**Ownership** — Codex. Classify one example per folder.

**Acceptance criteria**

- [x] Reserve the three practice directories, exercises for submissions and apps for larger work. Keep generated files ignored.
- [x] Check tracked paths on a fresh tree. Preserve existing assignments and apps.

**Completion** — 456830a reserved three practice folders. No changes to exercises or apps.

### DOC-01

**Teach the revised setup and TDD loop** · Depends on WEB-02

**Learning goal** — Explain how to begin safely from this clone.

**Prediction** — Which current instruction could erase the distinction between versions?

**Ownership** — Codex. Review the first-session path.

**Acceptance criteria**

- [x] For new learners update AGENTS.md, README, docs/index.md and the getting-started and EALC guides. Replace the single apps/course-list progression and late testing advice. Distinguish initial setup from an existing clone.
- [x] Require Red–Green–Refactor from static markup onward. Explain how an approved final quiz defers learner predictions. Align both overview diagrams with all eight steps and verify navigation.

**Completion** — 6a90113 and e3b8828. DocFX passed without warnings. Added progress rule.

### WEB-03

**Prepare one practice test runner** · Depends on WEB-02

**Learning goal** — Separate test dependencies from browser code.

**Prediction** — Can a test read a page that runs no scripts?

**Ownership** — Codex. Inspect the proposed package scripts.

**Acceptance criteria**

- [x] Add one practice/package.json and lockfile. Justify Vitest for assertions and jsdom for parsing static HTML. Use Node for pure tests and opt into DOM environments as needed.
- [x] Verify a clean install and runner version. Defer the first actual test to WEB-06. Never count zero tests as success.

**Completion** — 5bfa71d. Vitest 5.1.2 ran with jsdom after install.

### WEB-04

**Discover practice in verification** · Depends on WEB-03

**Learning goal** — Trace script selection through CI.

**Prediction** — Would the current wildcard see practice/package.json?

**Ownership** — Codex. Predict selected paths.

**Acceptance criteria**

- [x] Demonstrate the missed manifest with a disposable fixture. Add the exact practice manifest once alongside existing apps and exercises and update skip messages.
- [x] Check both modes, missing lockfile and propagated failure with isolated fixtures. Avoid activating an empty test suite in CI.

**Completion** — e057f2c. Practice sample rejected missing lockfile and propagated exit 1.

### WEB-05

**Record the catalogue and author copy** · Depends on WEB-02

**Learning goal** — Define parity across independent implementations.

**Prediction** — Should searching the bio affect the courses?

**Ownership** — Codex. Use the shared example above as the default copy.

**Acceptance criteria**

- [x] Record the approved copy and stable IDs in practice/content.md. Use the same titles, descriptions, order and bio in every version.
- [x] Define shared expected examples for tests. Keep static markup self-contained and prevent accidental edits to earlier pages.

**Completion** — 7460fbe. Compared titles and descriptions with the shared example.

### WEB-06

**Demonstrate the first failing test** · Depends on DOC-01, WEB-04, WEB-05

**Learning goal** — Test a user-visible heading in real markup.

**Prediction** — Would a title in the browser tab satisfy a heading test?

**Ownership** — Codex. Write the first assertion and preserve its failure output for the final discussion.

**Acceptance criteria**

- [x] Read a minimal valid v1 file into jsdom. Enable npm test with vitest run. Observe a missing main heading failure rather than a path or parser error.
- [x] Add the smallest meaningful heading, rerun and refactor the loader. Comment on why the test reads the actual file.

**Completion** — 1d61765 and aabf487. Missing heading produced one failure, then one pass.

### WEB-07

**Structure the document for readers and search** · Depends on WEB-06

**Learning goal** — Separate landmarks, metadata and visible content.

**Prediction** — What differs between a tab title and the page outline?

**Ownership** — Codex. Write the document head.

**Acceptance criteria**

- [x] Test English language, descriptive title, description, viewport and one main landmark. Include the approved bio and a logical heading hierarchy.
- [x] Comment on the viewport and heading choices. Inspect parsed headings in reading order.

**Completion** — 2092381. Language, title, description, viewport and bio passed in structure.test.js.

### WEB-08

**Mark up three courses** · Depends on WEB-07

**Learning goal** — Choose list and article semantics.

**Prediction** — How could a fourth heading break a naive card count?

**Ownership** — Codex. Write one course entry.

**Acceptance criteria**

- [x] Scope tests to the named course collection. Verify three titles and summaries in order, without counting the bio.
- [x] Explain the grouping in an HTML comment. Verify no application script or nonfunctional filter is shipped.

**Completion** — aa073e7. Three article headings passed without scripts or a search field.

### WEB-09

**Make keyboard navigation useful** · Depends on WEB-08

**Learning goal** — Learn native fragments and focus.

**Prediction** — Where will Tab and Enter take you from the top?

**Ownership** — Codex. Implement a skip link.

**Acceptance criteria**

- [x] Add a first focusable link named Skip to courses with a valid target on the course section. Test its destination.
- [x] Comment on focus styling and keep the outline visible. Reserve real keyboard evidence for the final comparison.

**Completion** — 29d86bc. Edge Tab and Enter reached the courses on both widths.

### WEB-10

**Measure a card with the box model** · Depends on WEB-08

**Learning goal** — Relate padding and borders to available width.

**Prediction** — What happens when padding grows on a full-width card?

**Ownership** — Codex. Calculate one card width.

**Acceptance criteria**

- [x] Define shared typography, spacing, contrast and border-box sizing in native CSS. Explain the width calculation in a comment.
- [x] Record a worked width example and verify text wraps without fixed heights. Check actual layout at the final comparison.

**Completion** — 29d86bc. Border-box calculation documented. No overflow in Edge at 360 or 1280.

### WEB-11

**Use Flexbox for the introduction** · Depends on WEB-10

**Learning goal** — Reason about a wrapping horizontal group.

**Prediction** — Which item wraps first when the bio grows?

**Ownership** — Codex. Choose the flex basis.

**Acceptance criteria**

- [x] Lay out the intro and navigation in reading order. Comment on shrinking, wrapping and long text.
- [x] Check source order without CSS and add a long-text case to the final layout notes.

**Completion** — 29d86bc. Full biography fit both viewports in source order.

### WEB-12

**Make the catalogue responsive with Grid** · Depends on WEB-09, WEB-11

**Learning goal** — Contrast one-axis and two-axis layout.

**Prediction** — How many columns fit inside 360 and 1280 CSS pixels?

**Ownership** — Codex. Sketch the track sizes.

**Acceptance criteria**

- [x] Target one column at 360 and three at 1280 with consistent gaps. Comment on minimum track width and container padding.
- [x] Document the width calculation, run all markup tests and keep visual claims pending real browser evidence.

**Completion** — 29d86bc. Edge measured three distinct card rows at 360 and one at 1280.

### DOC-02

**Draw the static page and start the guide** · Depends on WEB-12

**Learning goal** — Trace a file to a visible card.

**Prediction** — What work happens before any user input?

**Ownership** — Codex. Sketch the browser steps.

**Acceptance criteria**

- [x] Start docs/guides/catalogue-comparison.md for C# learners and register it in the guide TOC. Explain the static structure, styling, test limits and cost of changing a title.
- [x] End v1 with a Mermaid flowchart from HTML and CSS through parsing and layout to painted cards. Explain the arrows and check against the actual files.

**Completion** — 315bb4a. DocFX passed and Edge rendered the flowchart as SVG.

## 2 · JavaScript filtering

### WEB-13

**Load an independent ES module** · Depends on DOC-02

**Learning goal** — Understand module scope and browser startup.

**Prediction** — When can the module find the course section?

**Ownership** — Codex. Wire the module entry.

**Acceptance criteria**

- [x] Preserve v1 and reproduce its shell and styles in v2. Introduce Vite for local HTTP module loading and a dev script.
- [x] Verify both URLs and module response. Comment on module execution timing and why file URLs are unsuitable.

**Completion** — 9b77759 and f01f1bb. Both pages loaded under Vite and preview.

### WEB-14

**Represent courses as objects** · Depends on WEB-13

**Learning goal** — Use named exports, arrays and destructuring.

**Prediction** — Can a const array still lose a course?

**Ownership** — Codex. Write the third object.

**Acceptance criteria**

- [x] Export local data with unique stable IDs. Compare values with the approved fixture and ensure import alone changes no DOM.
- [x] Explain binding versus mutation in a comment and relate it to a readonly C# field.

**Completion** — e9c0fd1. Typed fixture parity and unique ID tests passed.

### WEB-15

**Normalize the search term** · Depends on WEB-14

**Learning goal** — Use string methods inside a pure function.

**Prediction** — What should happen to spaces inside a word?

**Ownership** — Codex. Write the blank-input test.

**Acceptance criteria**

- [x] Test blank, whitespace, padded mixed case and internal spaces. Keep the displayed input unchanged.
- [x] Document parameters and return behavior in JSDoc. Show that normalization does not modify the original string.

**Completion** — a107900. Outer and internal space tests passed.

### WEB-16

**Filter titles with a predicate** · Depends on WEB-15

**Learning goal** — Compare Array.filter with LINQ Where.

**Prediction** — When does each predicate run?

**Ownership** — Codex. Implement the predicate.

**Acceptance criteria**

- [x] Test title-only substring matching for re, CSS, c, xyz and blank. Preserve order and source data. Use a description-only negative case.
- [x] Comment on eager evaluation and why every edit starts from the full collection.

**Completion** — 1fbb93e. Nine cases passed with source equality checked.

### WEB-17

**Create a card with DOM APIs** · Depends on WEB-14

**Learning goal** — Distinguish text from parsed markup.

**Prediction** — How would a title containing <em> appear?

**Ownership** — Codex. Build the heading node.

**Acceptance criteria**

- [x] Create one detached semantic card. Verify its role, heading and summary. A literal markup-like title must remain text.
- [x] Explain textContent and the boundary between constructing and attaching a node.

**Completion** — 5fba169. Detached card test preserved literal markup.

### WEB-18

**Render a collection repeatedly** · Depends on WEB-16, WEB-17

**Learning goal** — Own a specific region of the DOM.

**Prediction** — What happens when the same render runs twice?

**Ownership** — Codex. Implement list replacement.

**Acceptance criteria**

- [x] Render all three on startup. Exercise three, one and three results in sequence with no duplicate or stale nodes.
- [x] Comment on which nodes are replaced and why surrounding navigation survives.

**Completion** — 55f338a. Repeated replacements produced expected child counts.

### WEB-19

**Label the filter and read edits** · Depends on WEB-18

**Learning goal** — Observe the input event and currentTarget.

**Prediction** — Does paste behave like a key press?

**Ownership** — Codex. Write the event callback.

**Acceptance criteria**

- [x] Add a search input labelled Filter courses. Test typing and an input event after a value change without submitting a form.
- [x] Explain listener registration, the raw string and why keydown alone misses edits.

**Completion** — 957632f. Synthetic input without a keystroke updated the list.

### WEB-20

**Connect state to the results** · Depends on WEB-19

**Learning goal** — Trace an edit through matching and rendering.

**Prediction** — Can re followed by css find a previously hidden card?

**Ownership** — Codex. Wire the query to the matcher.

**Acceptance criteria**

- [x] Use the current field value as the query source. Test re then css without reload and confirm only CSS remains.
- [x] Comment on which value persists, which values are derived and why the input stays mounted.

**Completion** — f01f1bb. Shared input scenarios passed with focus retained.

### WEB-21

**Announce an empty result** · Depends on WEB-20

**Learning goal** — Keep feedback and cards consistent.

**Prediction** — Which content should remain when zero items match?

**Ownership** — Codex. Write the no-match assertion.

**Acceptance criteria**

- [x] For xyz show No courses found in a persistent status region and remove stale cards. Keep focus in the search field.
- [x] Explain why the status node stays present. Distinguish DOM evidence from actual speech output.

**Completion** — 03f3893. Empty message and focus verified. Speech output untested.

### WEB-22

**Recover without reloading** · Depends on WEB-21

**Learning goal** — Catch history-dependent bugs.

**Prediction** — What might remain stale after two clear cycles?

**Ownership** — Codex. Write the full interaction test.

**Acceptance criteria**

- [x] Test re → xyz → clear twice with user-level actions. Assert focus, original order, no stale message and no duplicates.
- [x] Explain test isolation, listener lifetime and cleanup. Use a fresh fixture per test and rerun the full suite.

**Completion** — 6da1073. Two clear cycles passed in the DOM suite.

### DOC-03

**Diagram one JavaScript edit** · Depends on WEB-22

**Learning goal** — Identify the code responsible for each DOM change.

**Prediction** — What must stay outside the replacement boundary?

**Ownership** — Codex. Trace xyz and clear.

**Acceptance criteria**

- [x] Extend the comparison guide for learners moving from HTML. Compare module boundaries, events, state, testing and maintenance with v1.
- [x] End v2 with a Mermaid sequence diagram from user input through handler, matcher and renderer to cards and status. Include the empty and recovery paths.

**Completion** — Edge rendered the sequence as SVG. Compared names with source.

## 3 · React and delivery

### WEB-23

**Add a typed React entry point** · Depends on DOC-03

**Learning goal** — Separate bundling, type checking and mounting.

**Prediction** — Can a successful bundle hide a type error?

**Ownership** — Codex. Identify the React root.

**Acceptance criteria**

- [x] Add React, React DOM, TypeScript, relevant types and Vite React support in practice. Configure strict checking and a separate typecheck script.
- [x] Mount a minimal v3 shell. Explain createRoot and TSX in comments. Smoke-test all entries and confirm an isolated invalid prop fails type checking.

**Completion** — Edge opened all entries in dev and preview. Strict type checking passed after removing invalid prop sample.

### WEB-24

**Port the course contract to TypeScript** · Depends on WEB-23

**Learning goal** — Understand structural typing and runtime limits.

**Prediction** — Would a type annotation validate downloaded JSON?

**Ownership** — Codex. Define the course type.

**Acceptance criteria**

- [x] Represent the fixture as readonly typed data. Verify parity and duplicate-ID detection with runtime tests.
- [x] Explain what readonly protects and where a runtime check would be necessary. Avoid assertions that suppress diagnostics.

**Completion** — Fixture parity and unique IDs passed.

### WEB-25

**Reuse the matching examples** · Depends on WEB-24

**Learning goal** — Keep domain logic independent of React.

**Prediction** — Which tests need a browser after the port?

**Ownership** — Codex. Port one edge case.

**Acceptance criteria**

- [x] Run the same input and expected title table against the JS and typed matchers. Keep both callable without mounting a component.
- [x] Document blank behavior and compare the TS signature with JSDoc. Keep types out of TS comments.

**Completion** — Nine cases passed in both languages.

### WEB-26

**Test the first TSX component** · Depends on WEB-24

**Learning goal** — Read props and query rendered semantics.

**Prediction** — What would break if a title became a div?

**Ownership** — Codex. Write a role and accessible name assertion.

**Acceptance criteria**

- [x] Configure React Testing Library with jsdom and cleanup. Render CourseCard with a course prop and test its heading and text including literal markup.
- [x] Explain JSX expressions, escaping and one-way props beside the component.

**Completion** — Literal title and summary passed.

### WEB-27

**Compose the list with stable keys** · Depends on WEB-26

**Learning goal** — Reason about identity during list changes.

**Prediction** — Which item occupies index zero after filtering?

**Ownership** — Codex. Write the map expression.

**Acceptance criteria**

- [x] Render CourseList with stable IDs. Rerender with a subset and reordered items. Assert headings in displayed order.
- [x] Explain keys versus ordinary props. Review the ID choice separately because visible text alone cannot prove key stability.

**Completion** — ID keys reviewed. Reordered subset passed.

### WEB-28

**Assemble the page from components** · Depends on WEB-27

**Learning goal** — Choose component boundaries by responsibility.

**Prediction** — Does the bio need its own state?

**Ownership** — Codex. Compose the page shell.

**Acceptance criteria**

- [x] Render CoursePage with courses supplied as props. Preserve the shared layout, skip link, bio, title and headings.
- [x] Explain composition with a Blazor comparison. Run the initial-content contract across all versions.

**Completion** — Initial content and keyboard checks passed in Edge.

### WEB-29

**Build a controlled search field** · Depends on WEB-28

**Learning goal** — Trace a value prop and callback.

**Prediction** — What happens if the parent ignores an edit?

**Ownership** — Codex. Define the callback prop.

**Acceptance criteria**

- [x] Test CourseFilter with a supplied value and observer. Verify a raw edit reaches the callback and a new supplied value updates the field.
- [x] Comment on the event type, currentTarget and parent ownership. Contrast the explicit callback with Blazor binding.

**Completion** — Callback and parent rerender passed.

### WEB-30

**Remember the query with useState** · Depends on WEB-29

**Learning goal** — Understand state snapshots and event handlers.

**Prediction** — What value does a handler see immediately after a setter call?

**Ownership** — Codex. Connect the handler in CoursePage.

**Acceptance criteria**

- [x] Use one top-level useState for the raw query. Verify successive edits and clearing with user events and retained focus.
- [x] Explain render-local variables, hook order and why the handler is passed as a function.

**Completion** — Two clear cycles passed with focus retained.

### WEB-31

**Derive matches during render** · Depends on WEB-30, WEB-25

**Learning goal** — Recognize redundant state.

**Prediction** — What if a new matching course arrives while re is active?

**Ownership** — Codex. Compute the visible courses.

**Acceptance criteria**

- [x] Filter current props with the query. Test a rerender adding Redux while re remains active, then remove the extra fixture.
- [x] Comment on derived results and the absence of an external system to synchronize. Avoid a second state variable or an effect for filtering.

**Completion** — Two tests failed without filtering and passed with derived results.

### WEB-32

**Render the empty state declaratively** · Depends on WEB-31

**Learning goal** — Express mutually exclusive UI outcomes.

**Prediction** — Could zero appear as visible text in JSX?

**Ownership** — Codex. Write the empty branch.

**Acceptance criteria**

- [x] Assert xyz yields the exact status message, no cards and no stray zero. Recover to CSS while preserving focus.
- [x] Explain the conditional expression and how React updates the persistent status region.

**Completion** — Both interfaces remove articles and retain an exact status message.

### WEB-33

**Compare user behavior across both UIs** · Depends on WEB-32

**Learning goal** — Separate shared outcomes from framework details.

**Prediction** — Which assertions survive a complete rewrite?

**Ownership** — Codex. Write the recovery scenario in React Testing Library.

**Acceptance criteria**

- [x] Run matching cases, replacement, whitespace, empty and clear twice against both implementations with role-based queries. Verify fresh mounts reset state.
- [x] Comment on awaited interactions and cleanup. Keep assertions independent of hooks, class names and DOM mutation counts.

**Completion** — Shared role queries cover replacement, two clear cycles and fresh mounts in both suites.

### DOC-04

**Diagram React and finish the comparison** · Depends on WEB-33

**Learning goal** — Explain what React takes over and what stays application logic.

**Prediction** — Which decisions still belong to the developer?

**Ownership** — Codex. Annotate one edit from input to visible cards.

**Acceptance criteria**

- [x] Complete the guide for JavaScript and Blazor developers. Compare structure, rendering, state, events, separation, tests, maintainability, benefits and costs for all three. Trace adding a fourth course.
- [x] End v3 with a Mermaid data-flow diagram showing actual props, callback, state owner, derived list and status. Explain what triggers another render.

**Completion** — Three SVG diagrams rendered in Edge. Callback and prop names matched source.

### WEB-34

**Launch all versions together** · Depends on DOC-04

**Learning goal** — Distinguish a URL from a Git revision.

**Prediction** — What would break if only the root HTML were built?

**Ownership** — Codex. Name the three links.

**Acceptance criteria**

- [x] Add practice/index.html with accessible links to each folder. Configure Vite multi-page production inputs and preview.
- [x] Test links and direct loads in dev and preview. Verify built v1 works with scripts disabled and contains no application JavaScript.

**Completion** — All links loaded in Edge in dev and preview. Static output contains no scripts.

### WEB-35

**Verify development and production** · Depends on WEB-34

**Learning goal** — Distinguish lint, type errors, tests and bundling.

**Prediction** — What can a green build miss?

**Ownership** — Codex. Interpret a diagnostic.

**Acceptance criteria**

- [x] Provide scoped linting for JS, TS and React hooks. From practice run npm ci, npm run lint, npm run typecheck, npm test and npm run build.
- [x] Run both root verification modes. Record counts, failures, skips and output paths. Check the production entry points.

**Completion** — Both root verification modes passed. 32 tests in 10 files, lint, strict type checking and four dist HTML entries. Edge confirmed 360 and 1280 widths without overflow.

### DOC-05

**Publish local comparison instructions** · Depends on WEB-35

**Learning goal** — Make the walkthrough reproducible for a new learner.

**Prediction** — Can a reader start from a clean clone?

**Ownership** — Codex. Follow one link from the README.

**Acceptance criteria**

- [x] Update README navigation, getting-started and the comparison guide with verified commands, URLs, outcomes, test boundaries and cleanup. Check the checkpoint against actual labels.
- [x] Verify all three diagrams, sidebar and links. Record DocFX warnings and outstanding browser checks before handoff.

**Completion** — DocFX zero warnings and errors. Three diagrams rendered in Edge. Dev and preview served all pages on loopback test ports.

### WEB-36

**Audit GitHub Actions and DocFX** · Depends on DOC-05

**Learning goal** — Read job conditions and evidence.

**Prediction** — Which checks could be skipped on an ordinary PR?

**Ownership** — Codex. Explain one trigger.

**Acceptance criteria**

- [x] Trace both workflows against practice discovery, Node 24 and the docs artifact. Correct demonstrated gaps only. Record local verification separately.
- [ ] On an authorized PR inspect the latest revision, run-tests and gen-docfx labels, test counts and webdevelopment-docfx artifact. Record hosted checks as pending until observed.

**Completion** — The developer confirmed WEB-36 complete on 2026-12-26. Hosted revision and artifact results were not independently verified during archival. Verify builds on PR updates with Node 24. Tests need run-tests and documentation needs gen-docfx on a PR. Both local modes and DocFX passed. No authenticated operations performed.

## Approved follow-up

### WEB-38

**Align ESLint and Prettier across practice pages** · Depends on WEB-35

**Learning goal** — Explain why a correctly formatted file can still fail linting and how local checks match GitHub Actions.

**Prediction** — What happens to inconsistent indentation and an unused variable when you save a file, run Prettier and run ESLint?

**Ownership** — Codex implements under the approved follow-up. Keep WEB-37 independent and leave global editor settings unchanged.

**Acceptance criteria**

- [x] Extend ESLint coverage to all practice JavaScript and TypeScript sources, JSX, TSX, shared helpers and tests. Preserve checks for unused variables, unreachable code, constant conditions and React Hooks.
- [x] Install Prettier locally in `practice/` and commit the lockfile so contributors and CI use the same formatter. Define shared rules in `.prettierrc` for HTML, CSS, JavaScript, JSX, TypeScript and TSX. Exclude dependencies, generated output and coverage.
- [x] Recommend ESLint and Prettier in `.vscode/extensions.json`. Set Prettier as the default formatter with format on save for those languages in `.vscode/settings.json`. Confirm saving a practice file produces the same output as the local CLI.
- [x] Provide `npm run format` for intentional edits and `npm run format:check` for read-only verification. Include the latter in the existing Build verification path. Keep formatting-only changes separate from tooling changes.
- [x] Demonstrate that bad indentation fails formatting and an unused variable fails linting independently. Restore the examples, run both root verification modes and confirm a second formatting pass produces no changes.
- [x] Document editor setup, commands and troubleshooting for learners in the getting-started guide. Update README verification, build DocFX and record results.

**Completion** — Independent whitespace and unused-variable probes failed as expected. Trusted isolated VS Code save matched Prettier 3.10.3. Second pass clean. Both root modes passed in an isolated copy. DocFX passed without warnings.

### WEB-39

**Filter static cards with a classic script** · Depends on WEB-12
**Learning goal** — Trace a browser event without modules. **Prediction** — Which cards exist before the first keystroke?
**Ownership** — Codex.
**Acceptance criteria**
- [x] Open 02-javascript-basic/index.html from disk and the launcher in dev and preview. Verify keyboard focus, title matching, empty results and recovery with a test under tests/.
**Completion** — Vitest failed before filtering and passed after. Edge verified disk, dev and preview at 360 and 1280 pixels, including focus and recovery.

### WEB-40
**Group static and module tests** · Depends on WEB-22
**Learning goal** — Separate production files from test code. **Prediction** — Which paths change when moving a test?
**Ownership** — Codex.
**Acceptance criteria**
- [x] Move both suites into their own tests/ directories. Keep shared scenarios in dedicated test support and run all affected tests.
**Completion** — Static and module tests moved. Shared fixtures live in practice/tests. All 33 tests passed.

### WEB-41
**Group React tests** · Depends on WEB-40
**Learning goal** — Trace component imports from a test folder. **Prediction** — Which imports still resolve from the new location?
**Ownership** — Codex.
**Acceptance criteria**
- [x] Move all React tests into its tests/ directory. Confirm all four folders have tests and no suite disappears.
**Completion** — All 11 files under project tests directories. All 33 tests passed.

### DOC-06
**Explain four pages and verification** · Depends on WEB-38, WEB-39, WEB-41
**Learning goal** — Help learners choose a launch method. **Prediction** — Which pages can run from disk?
**Ownership** — Codex.
**Acceptance criteria**
- [x] Update README, getting-started and catalogue-comparison for learners. Document tests, formatting and startup. Check links, Mermaid and DocFX.
**Completion** — README and getting-started updated with WEB-38. Four launcher links passed in Edge at both widths. Four diagrams rendered. DocFX passed without warnings.

## Final learning checkpoint

### WEB-37

**Compare all three pages in one sitting** · Depends on DOC-05

**Learning goal** — Explain which layer owns each visible change.

**Prediction** — Which page owns the list after an edit and how can you tell?

**Ownership** — Developer. Perform both comparisons and make one acceptance decision.

**Acceptance criteria**

- [ ] Record both sets of observations and explain one surprise with code evidence. Track any regression and repeat affected steps.
- [x] The developer accepted this checkpoint.

#### Manual checkpoint verification

**Final quiz**

Ask these three questions together. Wait for the developer’s predictions before sharing test output, diagrams or the walkthrough results. Record the answers in the comparison table below.

1. For A, if the browser tab says “Course catalogue” but there is no visible heading, what will the first heading test report?
2. For A, after typing `re`, replacing it with `css` and clearing the field, which cards will each page display at each step?
3. For B, if a parent supplies a fourth course called Redux while `re` is active, what should React display? What would need to happen in the JavaScript version?

After the predictions, use the first failing test and the React rerender test as evidence. The fourth course exists only in the test fixture. Keep the browser comparisons on the original three courses.

**Setup for both comparisons**

1. Mark WEB-37 **In progress**. Use only the local sample data. No account or credentials are needed. Write your predictions for A and B before reading the expected outcomes.
2. From the repository root in PowerShell, with Node 24 installed, run the following. A clean install replaces the practice dependency directory. If port 5173 is occupied, record the conflict and resolve it before retrying.

   ```powershell
   Set-Location practice
   npm ci
   npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
   ```

3. Open `http://127.0.0.1:5173/`. Open all three links in separate tabs. Confirm the paths are `/01-html-css/`, `/02-javascript/` and `/03-react/`. Use the same browser and zoom throughout.

**A · HTML and CSS versus JavaScript**

1. Predict which content comes from the original HTML. Which controls should receive keyboard focus? What should happen to the original page when the second page is filtered?
2. At 1280 CSS pixels compare v1 and v2. Expect the same heading, bio, three summaries and HTML, CSS, React in one row. Press Tab from the page start and Enter on **Skip to courses**. Expect visible focus and navigation to the courses. Only v2 should offer **Filter courses**.
3. In v2 Tab to the field and type `re`. Expect React alone. Press Ctrl+A and type `xyz`. Expect **No courses found**, zero cards and focus still in the field. Switch to v1 and confirm all three remain.
4. In v2 press Ctrl+A then Backspace. Expect all three in order and no stale message. Repeat at 360 CSS pixels. Expect one column, wrapping bio, readable summaries and no horizontal scrolling in either tab.
5. Compare View Page Source with the live Elements tree for one card on each page. Identify the source markup or JS function responsible. Record any mismatch, the keyboard result and one cost of adding interactivity. Leave v2 cleared.

**B · JavaScript versus React**

1. Predict which steps should look identical and which code runs differently. Where does the raw query live? What would happen if the source gained a fourth matching item?
2. At 1280 CSS pixels reload v2 and v3. Confirm three cards and the same accessible filter label. Use Tab to reach each field. In each tab type ` Re ` including spaces. Expect the spaces to remain in the field and React alone in the results.
3. Replace the field with `c` using Ctrl+A. Expect CSS then React. Replace it with `layout` and then `xyz`. Each should show **No courses found** with no cards. Confirm focus stays visible and typing in one tab leaves the other unchanged.
4. Replace the query with three spaces, then clear it. Expect HTML, CSS and React exactly once and no empty message in both cases. Repeat at 360 CSS pixels. Compare wrapping, focus and overflow with v1.
5. Trace one edit from handler to DOM in v2 and from callback through state to JSX in v3. Use the diagrams to identify who changes the displayed list. Record one task React simplified and one cost it added.

**Cleanup and one decision**

1. Clear both filters, restore the viewport and close the local tabs. Stop Vite with Ctrl+C and run `Set-Location ..`. No sample data needs deletion.
2. Record revision, browser, widths, predictions, inputs, expected versus actual results, surprises and requested fixes below. For a failure, keep the ticket open and repeat the affected comparison after correction.
3. Pause handoff until the developer explicitly accepts both comparisons together and approves continuing. Passing automation cannot grant acceptance or human PR approval.

| Comparison | Prediction | Actual results and evidence | Feedback |
| --- | --- | --- | --- |
| A · Static vs JavaScript | The heading test fails. Unsure about filtering. | No comparison recorded | Explain why opening the file differs from running the development server. |
| B · JavaScript vs React | Redux appears without a reload. JavaScript may need a parent listener. | No comparison recorded | Start with React fundamentals. |

**Developer decision** — The developer confirmed WEB-37 complete on 2026-12-26.

**Follow-up** — Recorded the [prediction about filtering on each edit](../../../../practice/WEB-37-predictions.md#4-original-state-and-derived-data). The original notes did not specify the expected cards at each step.

**Completion** — [Questions, predictions and review notes](../../../../practice/WEB-37-predictions.md) recorded. The developer saw the search field but no results for `re`. The earlier comparison notes above reflect the state before sign-off. No additional observations were supplied at closure.
