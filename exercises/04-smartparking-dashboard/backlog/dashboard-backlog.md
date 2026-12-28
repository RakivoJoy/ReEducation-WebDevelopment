# SmartParking dashboard backlog

Implementation authorized through SP-03. Manual checkpoints waived for this batch. [Assignment](../exercise04.md) · [Project overview](../README.md)

Compare the same content and interactions in plain CSS and Tailwind. The comparison controls and in-memory repair update are proposed extensions. Bootstrap, storage and camera or pricing screens are outside this plan.

## Prioritization

ICE = Impact × Confidence × Ease, each scored from 1 to 10. Dependencies take priority over scores. Ready means available for selection after approval.

| ID | Item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| SP-01 | Plain CSS shell | 10 | 10 | 9 | 900 | Done |
| SP-02 | Plain CSS dashboard data | 10 | 9 | 8 | 720 | Done |
| SP-03 | Tailwind equivalent | 10 | 9 | 7 | 630 | Done|
| SP-04 | Page and style controls | 7 | 8 | 7 | 392 | Ready |
| SP-05 | Repair confirmation | 10 | 8 | 6 | 480 | Blocked |
| SP-06 | Quality review | 10 | 9 | 6 | 540 | Blocked |
| SP-07 | Learner guide and evidence | 8 | 9 | 8 | 576 | Blocked |

## Working agreement

Each numbered step is a separate review batch. Agree on a prediction and ownership first. Record the initial failure where practical, the change, check results and remaining gaps. Pause for the developer to try it and approve continuing. Leave each diff uncommitted.

Apply the [web quality requirements](../../../docs/guides/frontend-best-practices.md#engineering-and-above) to every affected page and mode as each changes. Record missing evidence. Use the standing permission in the root `AGENTS.md` only for isolated, page-only captures of the local dashboard under its privacy and storage conditions.

## Acceptance criteria

### SP-01 — Plain CSS shell

Developer selected SP-01 and delegated the mobile shell. The developer subsequently accepted the mobile shell.

1. Create only `plain.html` and basic mobile CSS. At 320 CSS pixels, show a header, top navigation and one main heading without horizontal page scrolling. Verify landmark names and keyboard order.
2. Introduce a content-driven breakpoint. Verify a left sidebar on desktop and unchanged logical reading order at both widths.

#### Step 1 checkpoint

Goal: explain mobile reflow and keyboard order. The developer predicted mobile-first CSS, wrapping and cycling through links. Only Overview is interactive because camera and pricing screens are out of scope.

1. Open local `exercises/04-smartparking-dashboard/plain.html` in Chrome at 320 CSS pixels. Expect wrapping without horizontal page scrolling. Report clipping or overflow.
2. Predict whether the heading receives focus on Tab. Press Tab, Enter and Shift+Tab. Expect Overview, the status heading and Overview again. Report any missing outline or unexpected stop.
3. Reset the viewport and close the tab. Record feedback here before approving step 2.

Initially the page was absent. Headless Chrome 159.0.8154.113 at 320 × 640 reported a 320px document width with normal and doubled text, a 48px link height and the expected keyboard path after correcting the test's Shift modifier. The accessibility tree exposed a banner, Primary navigation, named main and one matching heading. Minimum calculated text contrast was 6.31:1. Visual focus, browser zoom and Desktop/Mobile Lighthouse remain unverified. No screenshot permission was granted.

#### Step 2 implementation

The original page had no desktop grid. At 64rem the header now spans both columns and the navigation occupies the left track. The developer correctly predicted default row placement. See the [quiz record](../tailwind-quiz.md) and shared verification below.

### SP-02 — Plain CSS dashboard data

Requires SP-01.

1. Show all three example figures, stacked on mobile and aligned on desktop. Convey the red warning in text.
2. Add the five example rows with associated headers and labeled green and gray badges. Verify narrow-screen access to every cell without page overflow.
3. Display the space 14 fault and its cause. Defer the action until SP-05.

#### Step 1 checkpoint

The developer accepted SP-01 and delegated the cards. The existing navigation remains above the content on desktop. The learning goal is to explain how available width determines column count and how visible text conveys urgency.

1. Open `plain.html` with Live Server. Predict how many cards fit across at 320, 768 and 1280 CSS pixels. Check for one, two and three columns respectively at default font size. Flag clipped figures or horizontal page scrolling.
2. Verify that the fault count and urgency remain clear without color. Reset the viewport, close the tab and record feedback before approving step 2.

The initial check found zero cards. Headless Chrome 159.0.8154.113 on local `plain.html` confirmed the predicted automatic wrapping, all three values and no overflow at those widths or at 320px with doubled root font size. The accessibility tree exposed three term/definition pairs and the warning text. White on dark red measured 8.31:1. Tab, Enter and Shift+Tab reached Overview, the heading and Overview. Visual focus, browser zoom and Desktop/Mobile Lighthouse remain unverified. No screenshot permission was granted.

#### Steps 2 and 3 implementation

The first automated check could not find a named sessions table. Added five rows with scoped column and row headers, text badges, a focusable local scroll region and the space 14 fault with its cause. Both versions now pass the same data checks. Repair remains deferred.

### SP-03 — Tailwind equivalent

Requires SP-02.

1. Agree on the build approach after inspecting Practice 07. Compile a mobile-first `tailwind.html` shell with responsive utilities and document a reproducible build.
2. Match the cards, table and fault report. Compare values, landmarks and layout at 320 and 1280 CSS pixels with plain CSS disabled on the Tailwind page.

#### Steps 1 and 2 — shared verification for SP-01 through SP-03

The Tailwind page was absent at baseline. The [build instructions](../README.md) reuse the locked practice tools. Node 24.15 and Vite 8.4.5 generated independent CSS. Both dashboard tests passed. No dependencies were added.

Headless Chrome 159.0.8154.113 loaded local `plain.html` and `tailwind.html` in their default presentation. Only the respective stylesheet loaded. Both pages produced the following results at 800px viewport height.

| Width | Navigation | Cards across |
| --- | --- | ---: |
| 320 | Top | 1 |
| 768 | Top | 2 |
| 1023 | Top | 3 |
| 1024 | Left | 3 |
| 1280 | Left | 3 |

At 1024px the sidebar initially reduced the card count to two across. Three explicit desktop tracks corrected this on retest. Neither page overflowed horizontally. At 320px the table scrolled internally to its last column with normal and doubled root font sizes. Minimum measured text contrast was 6.31:1 and Overview was 48px high at default size.

At 320px Tab, Enter, Tab and Shift+Tab reached Overview, the heading, the sessions region and Overview. Each computed outline was 3px. The accessibility trees exposed the banner, Primary navigation, named main, sessions region and table, and fault region.

Manual review was waived. Visual focus, full browser zoom and Desktop/Mobile Lighthouse over HTTP remain unverified. No screenshots were taken. SP-03 remains in progress for outstanding quality evidence. SP-04 has not started.

### SP-04 — Page and style controls

Requires SP-03. Use [Practice 07](../../../practice/07-css-framework-comparison/README.md) as a reference.

1. Link both versions in both directions. Identify the current page and test keyboard navigation with JavaScript disabled.
2. Toggle matched styling and defaults independently of page choice. Preserve mode in links and on reload. Test absent and invalid values, visible focus, contrast and control sizes in both modes.

### SP-05 — Repair confirmation

Requires SP-03. Can precede SP-04.

1. On both pages, open a named confirmation dialog from a red repair button. Test initial focus, contained Tab order, Close, Escape and focus restoration. Cancellation preserves the report.
2. Confirm once to clear the report and update the count to zero. Announce the result and place focus on a surviving element. Reload restores the sample.

### SP-06 — Quality review and developer checkpoint

Requires SP-04 and SP-05. Learn to distinguish a styling change from a change in keyboard behavior.

1. Predict where focus will land after cancellation and confirmation. Serve the repository root with Live Server on port 5500. Open `http://127.0.0.1:5500/exercises/04-smartparking-dashboard/plain.html` using sample data only.
2. At 320 and 1280 CSS pixels, switch styles and pages, then reload. Expect the chosen mode and five readable rows. Flag lost state, clipped content or inaccessible controls.
3. Tab to the repair button, press Enter, cycle Tab and Shift+Tab, then Escape. Expect focus back on the trigger and one fault. Reopen and confirm. Expect zero faults and visible focus. Record any escape into the background or lost focus.
4. Repeat for both pages in both modes. Check semantics, contrast, zoom, targets and accessibility tree. Audit production HTTP builds under the linked guide. Record routes, modes, browser and Lighthouse versions, Desktop and Mobile scores, applicable SEO targets, failures and retests.
5. Reload, close the test tabs and stop the server. Record prediction versus observation and developer feedback. Keep this ticket In progress until the developer explicitly accepts the checkpoint.

### SP-07 — Learner guide and evidence

Requires the relevant implementation for each delivery and SP-06 for final handoff.

1. Before each PR handoff, update the exercise README with setup, build and navigation for delivered features. Link a local walkthrough explaining the two layouts, mode persistence and repair reset as they become available.
2. Reproduce the instructions from the repository root. Check links, record DocFX warnings and verification evidence, and identify any outstanding audit gaps.
