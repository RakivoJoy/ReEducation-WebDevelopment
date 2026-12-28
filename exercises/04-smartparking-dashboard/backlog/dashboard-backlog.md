# SmartParking dashboard backlog

The developer accepted SP-01 through SP-05, SP-08 and SP-09. SP-06 and SP-07 are in progress as one authorized batch. SP-07 handoff requires SP-06 acceptance. [Assignment](../docs/exercise04.md) · [Project overview](../README.md)

Tailwind is the coursework submission and Plain CSS is the personal comparison. After SP-07, four optional tickets explore the same dashboard with other CSS frameworks. Storage, camera views and pricing screens remain outside scope.

## Prioritization

ICE = Impact × Confidence × Ease, each scored from 1 to 10. Dependencies take priority over scores. Ready means available for selection after approval.

| ID | Item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| SP-01 | Plain CSS shell | 10 | 10 | 9 | 900 | Done |
| SP-02 | Plain CSS dashboard data | 10 | 9 | 8 | 720 | Done |
| SP-03 | Tailwind equivalent | 10 | 9 | 7 | 630 | Done |
| SP-04 | Page and style controls | 7 | 8 | 7 | 392 | Done |
| SP-08 | Classic and Midnight palettes | 9 | 8 | 7 | 504 | Done |
| SP-09 | Tailwind directory entry point | 9 | 9 | 9 | 729 | Done |
| SP-05 | Repair confirmation | 10 | 8 | 6 | 480 | Done |
| SP-06 | Quality review | 10 | 9 | 6 | 540 | Done |
| SP-07 | Learner guide and evidence | 8 | 9 | 8 | 576 | Done |
| SP-10 | Bootstrap 5 comparison | 9 | 9 | 8 | 648 | Optional |
| SP-11 | Bulma comparison | 7 | 9 | 8 | 504 | Optional |
| SP-12 | Pico CSS comparison | 7 | 8 | 8 | 448 | Optional |
| SP-13 | daisyUI comparison | 7 | 8 | 7 | 392 | Optional |

## Working agreement

Each ticket is one review batch. Numbered steps are implementation and verification tasks. Split tickets during planning if intermediate human review is needed. Agree on a prediction and ownership first. Record the initial failure where practical, the change, check results and remaining gaps. Pause for the developer to try it and approve continuing. Leave each diff uncommitted.

The developer requested one exception for SP-08 and SP-09. Plan them together, implement SP-08 first and verify both before one shared review. Track evidence separately. The developer also authorized SP-06 and SP-07 together. Codex implements both. Compare predictions with evidence, then hold one hands-on review with separate decisions.

Apply the [web quality requirements](../../../docs/guides/frontend-best-practices.md#engineering-and-above) to every affected page and mode as each changes. Record missing evidence. Use the standing permission in the root `AGENTS.md` only for isolated, page-only captures of the local dashboard under its privacy and storage conditions.

## Acceptance criteria

Read closed tickets as historical evidence. Earlier references to `tailwind.html`, a checkbox and Classic as the default describe earlier revisions. Use the [current setup](../README.md) for reproduction.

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

The original page had no desktop grid. At 64rem the header now spans both columns and the navigation occupies the left track. The developer correctly predicted default row placement. See the [quiz record](../docs/tailwind-quiz.md) and shared verification below.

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

**Accepted.** The developer explicitly approved SP-03. At handover, rebuilding Tailwind produced no tracked changes and both dashboard tests passed. SP-04 has not started.

The developer supplied a Lighthouse screenshot for the Live Server Tailwind page showing 100 Performance, 100 Accessibility, 96 Best Practices and 100 SEO. The audit profile and Lighthouse version were not confirmed. Visual focus, full browser zoom and complete Desktop/Mobile production audits for both pages remain unverified. Carry these checks into SP-04 and record remaining gaps for SP-06.

### SP-04 — Page and style controls

Requires SP-03. Use [Practice 07](../../../practice/07-css-framework-comparison/README.md) as a reference.

1. Link both versions in both directions. Identify the current page and test keyboard navigation with JavaScript disabled.
2. Toggle matched styling and defaults independently of page choice. Preserve mode in links and on reload. Test absent and invalid values, visible focus, contrast and control sizes in both modes.

#### SP-04 implementation and verification

The developer delegated the whole ticket. The learning goal is to separate document navigation from presentation state. The header has a named Dashboard versions navigation. Each page identifies itself with a double underline and `aria-current="page"` within that group. Primary keeps its own Overview fragment. Plain's sidebar rules now target only the direct navigation child of the body.

The URL supplies the mode. Missing or unknown values show the matched design. The checkbox updates the URL without adding history entries and rewrites only the comparison links. Without scripts, both static links work and the checkbox stays hidden. Plain defaults disable plain.css while keeping mode.css for controls, reflow and focus. Tailwind defaults keep Preflight and layout utilities, replacing custom colors with stock theme colors. Neither page loads the other dashboard stylesheet.

Node 24.24.0 initially reported six failures for missing navigation, module and stylesheet. After implementation, the Vite 8.4.5 build and all six tests passed. Reproduce from the repository root with the README commands. ESLint ran on both modules with the practice configuration. No dependencies changed.

Chrome 159.0.8154.113 on isolated loopback HTTP served the static pages with production CSS. Both directions worked without JavaScript. At 320 and 1280 CSS pixels in all four combinations, the accessibility tree exposed Dashboard versions and Primary. Tab reached Plain CSS, Tailwind CSS, Framework defaults and Overview. Enter moved focus to the heading. Tab reached the sessions region and Shift+Tab returned to Overview. Controls measured 48px high and focus outlines measured 3px. Page-only visual inspection confirmed visible checkbox focus in all four presentations at 320px. The sessions region extended one pixel below the 800px viewport in the styled layouts, with its top and sides visible. Repeated Right Arrow reached the last column where scrolling was needed.

No page overflow at either width, at 320px with doubled root text, or at 200% browser zoom (1264 to 632 CSS pixels). Toggle, reload and follow the other link preserved the selection. Lighthouse 13.9.1 navigation runs checked text contrast and all four categories. Plain defaults initially scored 77 Desktop and 78 Mobile for Performance. Making mode initialization render-blocking before first paint brought measured layout shift to zero in the repeat runs.

| Local route | Desktop P / A / BP / SEO | Mobile P / A / BP / SEO |
| --- | --- | --- |
| `/plain.html` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/plain.html?style=defaults` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tailwind.html` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tailwind.html?style=defaults` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

P means Performance, A Accessibility and BP Best Practices. These checks cover Chrome. Screen reader speech and other browsers remain unverified.

#### Developer review

**Accepted.** The developer approved SP-04 and requested a follow-up palette control with a stronger visual contrast between designs.

1. Build as described in the README and serve the repository root on Live Server port 5500. Open `/exercises/04-smartparking-dashboard/plain.html` with the synthetic sample data. Predict what survives a page change.
2. Press Tab three times, Space, Shift+Tab and Enter. Reload. Expect Tailwind CSS to be current and Framework defaults checked. A missing query or a reset checkbox indicates a failure.
3. Replace the query with `?style=unknown`. Expect matched styling and an unchecked checkbox. Follow Overview and check that focus reaches the heading. Close the tab and stop the server. Record observations and explicit acceptance here before SP-05.

#### SP-04 learning notes for the future README

1. With scripts disabled on Plain, which keys open Tailwind CSS?
2. Which state identifies the current version to assistive technology?
3. Why name the comparison navigation separately?

| Question | Prediction | Assessment and reasoning | Points |
| --- | --- | --- | ---: |
| 1 | B | Correct. Tab, Tab, Enter visits the two links in document order and follows the second. | 1 |
| 2 | B or C | C. The prediction included the correct option but left the distinction open. `aria-current="page"` identifies the displayed page. `aria-selected` conveys selection in widgets such as tabs. | 0.5 |
| 3 | “Since its not Primary but still a landmark.” | Identifies the separate group. The missing practical benefit is that a screen reader user can choose between named destinations in a landmark list. | 0.5 |

##### Quiz summary

**2/3** — 1 correct, 2 partially correct, 0 incorrect.

| Knowledge area | Assessment |
| --- | --- |
| Native keyboard navigation | 🟢 Good foundation |
| Current page and widget selection | 🟡 Developing |
| Landmark names | 🟡 Developing |

The strongest prediction was the keyboard sequence. Prioritize distinguishing current page from selection. Inspect the Dashboard versions group in the accessibility tree before and after following a link and identify which link is current.


### SP-05 — Repair confirmation

Requires SP-03. The developer delegated both implementations after accepting SP-08 and SP-09.

1. On both pages, open a named confirmation dialog from a red repair button. Test initial focus, contained Tab order, Close, Escape and focus restoration. Cancellation preserves the report.
2. Confirm once to clear the report and update the count to zero. Announce the result and place focus on a surviving element. Reload restores the sample.

#### SP-05 evidence and developer checkpoint

The learning goal was to predict focus when the opener survives or disappears. The developer predicted both paths would use the last focus in a history stack. A native modal remembers the previously focused element independently of browser navigation. Closing or escaping restored the trigger. Confirmation removes that trigger, so repair.mjs focuses the surviving heading and updates a separate status region.

Both new Node tests failed first with “Expected a repair dialog”. Node 24.24.0 then passed all ten tests, the Vite production build and scoped ESLint. jsdom uses dialog method substitutes. Isolated Chrome 159.0.8154.113 verified the native modal on the directory, index.html and plain.html at 320 and 1280 CSS pixels in Midnight, Classic and Framework defaults. Close received initial focus. Tab and Shift+Tab wrapped, Escape and Close preserved one fault, and Confirm left zero, a status message and visible heading focus. Reload restored one. Without scripts the report remained and the trigger was hidden.

Chrome exposed the dialog name and question in the accessibility tree. No page overflow occurred at either width or 200% zoom. Lighthouse 13.9.1 scored 100/100/100/100 for Performance, Accessibility, Best Practices and SEO on Desktop and Mobile for both direct pages with no query, `?palette=classic` and `?style=defaults`. These navigation audits cover initial page load. Screen reader speech was not verified.

1. Run the README build and tests from the root. Serve the root on Live Server port 5500 and open `http://127.0.0.1:5500/exercises/04-smartparking-dashboard/` with sample data.
2. Tab to Mark as fixed and press Enter. Cycle both ways with Tab and Shift+Tab. Check Close and Escape separately. Flag background focus or a missing report.
3. Reopen, confirm and check the heading focus, message and zero count. Reload, repeat on Plain and stop the server. Record feedback and explicit acceptance before SP-06.

**Checkpoint accepted.** The developer explicitly approved SP-05 on 2026-12-28.

### SP-06 — Quality review and developer checkpoint

Requires SP-04, SP-05, SP-08 and SP-09. Learn to distinguish a styling change from a change in keyboard behavior.

1. Predict where focus will land after cancellation and confirmation. Serve the repository root with Live Server on port 5500. Open `http://127.0.0.1:5500/exercises/04-smartparking-dashboard/plain.html` using sample data only.
2. At 320 and 1280 CSS pixels, switch styles and pages, then reload. Expect the chosen mode and five readable rows. Flag lost state, clipped content or inaccessible controls.
3. Tab to the repair button, press Enter, cycle Tab and Shift+Tab, then Escape. Expect focus back on the trigger and one fault. Reopen and confirm. Expect zero faults and visible focus. Record any escape into the background or lost focus.
4. Repeat for both pages in Midnight, Classic and Framework defaults, including the directory entry point. Check semantics, contrast, zoom, targets and accessibility tree. Audit production HTTP builds under the linked guide. Record routes, modes, browser and Lighthouse versions, Desktop and Mobile scores, applicable SEO targets, failures and retests.
5. Reload, close the test tabs and stop the server. Record prediction versus observation and developer feedback. Keep this ticket In progress until the developer explicitly accepts the checkpoint.

#### SP-06 evidence · 28 December 2026

The [first quiz round](../docs/final-quiz.md) predicted navigation after Escape and expected feedback after Confirm. Chrome restored the opener on cancellation. Confirm focused the surviving heading and exposed the status message. Shift+Tab then reached the sessions region. Actual screen-reader speech remains unverified.

See the [route and score matrix](../docs/walkthrough.md#production-audits). Both pages and the directory passed six widths, 200% zoom and keyboard checks in three appearances. At 320px ArrowRight scrolled the styled table its remaining 36px. Plain defaults fit without scrolling. A 390px preview exposed a partial Completed badge. Smaller cell padding made the whole word visible. A favicon 404 reproduced in every audit. Two missing-icon tests failed before the local SVG fix. All 12 tests, scoped module lint and formatting passed. The 12 Lighthouse runs improved from 100/100/96/100 to 100/100/100/100 and held after the spacing change.

Developer review pending. At 320px use Overview and scroll the table, then test Escape and Confirm separately. Check the focus outline, message and reload. Switch version and appearance and repeat. Record SP-06 acceptance separately.

### SP-07 — Learner guide and evidence

Requires the relevant implementation for each delivery and SP-06 for final handoff.

1. Before each PR handoff, update the exercise README with setup, build and navigation for delivered features. Link a local walkthrough explaining the two layouts, mode persistence and repair reset as they become available.
2. Reproduce the instructions from the repository root. Check links, record DocFX warnings and verification evidence, and identify any outstanding audit gaps.


#### SP-07 evidence · 28 December 2026

The [second quiz round](../docs/final-quiz.md) distinguished a screenshot from keyboard evidence. The [README](../README.md) leads with desktop and mobile previews. Five Tailwind PNGs are for teacher review. The sixth Plain image stays separate. The [walkthrough](../docs/walkthrough.md) explains the implementation, predictions and evidence.

Windows locked a native CSS dependency during the first workspace install. An offline install restored dependencies without changing the lockfile. A clean temporary copy installed 229 locked packages with npm ci and reproduced the build, tests and standalone site. The nine-file build passed a nested HTTP smoke test. Shared publishing still copies one HTML file and one stylesheet. No catalogue change or deployment.

DocFX 2.78.5 had zero warnings and errors before and after. All 9 link tests and 40 publishing tests passed. Both local outputs rendered five diagrams at 320 and 1280px without syntax errors, label overflow or page overflow. The theme scrolls wide diagrams locally. The combined build warned about the separate Nebula JavaScript bundle over 500 kB. No new DocFX warnings.

Developer review pending. Check the five teacher images, follow the root highlight to the guide and compare the repair sequence with the keyboard result. Final handoff requires SP-06 acceptance, then a separate SP-07 decision.

### SP-08 — Classic and Midnight palettes

Requires SP-04. Learn how theme tokens separate color choices from dashboard markup. Predict what should happen when Framework defaults is enabled while Midnight is selected. Agree on that behavior before coding.

1. Add a third keyboard-accessible control for Classic and Midnight on both pages. Keep the existing light design as Classic. Make Midnight visibly distinct with dark surfaces, high-contrast type, bright accents and readable status labels. Keep the stock Tailwind presentation distinct from the custom theme. The PDF palette is optional.
2. Keep page, framework mode and palette as separate choices. Proposed behavior for review: defaults temporarily override the palette and remember it for later. Specify how the control communicates this. Test absent and invalid palette values, switching pages, toggling defaults, reload and Overview fragments.
3. Use shared palette tokens where appropriate. Keep authored CSS separate and plain.css off Tailwind. Preserve static links without scripts. Test all eight combinations of page, mode and palette, including remembered choices. Record any visually equivalent states.

#### SP-08 implementation and evidence

The developer predicted D (a guess that the starting page matters) and delegated both tickets. The agreed result is B. Both pages read the same URL choices. The disabled selector displays the remembered palette and a status message explains how to restore it. Only the effective Midnight palette activates the shared color tokens. Missing and unknown values use Classic.

Both palette tests first failed on the missing named combobox. Eight tests passed after implementation. Browser checks covered Classic, `?palette=midnight`, `?style=defaults` and `?style=defaults&palette=midnight` on each page. The two defaults states share dashboard colors within each page and differ in the remembered selection. Plain uses browser styles and Tailwind retains utilities.

At 320 and 1280 CSS pixels, Tab reached both links, defaults, Palette when enabled, Overview and the sessions region. Enter focused the heading. Shift+Tab returned from the table. The accessibility tree exposed both named navigation landmarks, checkbox state and Palette value and disabled state. Keyboard selection, switching pages, reload and restoring Midnight passed. One short ArrowRight timing check failed on repeat. Repeated arrows with a longer wait confirmed horizontal table scrolling. At 320 × 800 the styled table ended at y=801 with its top and sides visible. No page overflow occurred at either width or at 200% browser zoom (1264 to 632 CSS pixels).

Computed status and selector text contrast met 4.5:1. The Midnight link focus rule initially lost to a more specific blue outline, measuring 2.10:1. After correction the minimum sampled control focus contrast was 10.72:1 in Midnight and 6.30:1 elsewhere. Link and label targets measured at least 24 × 24 CSS pixels. Checks used Chrome keyboard automation, geometry and computed styles. Human visual review remains open.

### SP-09 — Tailwind directory entry point

Requires SP-04. Complete with SP-08 before SP-06. Learn how a static server resolves a directory URL. Predict whether opening the directory needs a script to load the dashboard.

1. Serve Tailwind immediately at the exercise directory and at `index.html`, including without JavaScript. Keep `plain.html` available for personal comparison. Prefer renaming `tailwind.html` to `index.html` to avoid duplicate dashboard markup, redirects and an extra click for teachers. Confirm whether anyone needs the old URL before removing it.
2. Update both version links, current-page semantics, Tailwind's explicit `@source`, test fixtures, build references and README instructions. Retain historical evidence. Verify fresh generated CSS, local assets, comparison controls and fragments from both entry URLs.
3. Check the directory on Live Server and a production-style static server. Inspect publishing assumptions separately. The current exercise publisher copies one HTML file and one stylesheet. Record missing multi-file delivery support in the handoff without changing shared publishing or deploying.

#### SP-09 implementation and evidence

The developer predicted B correctly. Both tested servers resolve the directory to index.html before any script runs. No outside dependency on the old exercise URL was found in the repository. The developer agreed to retire it. External bookmarks cannot be checked. Historical results above retain their original paths.

The new fixture first failed with ENOENT for index.html. After the rename, scan path and navigation updates, Node 24.24.0 passed all ten tests including two additional reload cases. The README build with Vite 8.4.5 reproduced identical generated CSS. ESLint passed on the three modules with the practice rules applied to mjs.

Live Server on port 5500 at the path below and a loopback static server rooted at this exercise served the directory, index.html and plain.html directly. Both widths passed with local styles, static links in both directions without scripts, and Overview fragments with scripts in all four URL states. Servers and isolated browsers were closed.

**Delivery gap.** The shared publisher in practice/publishing/pages.js copies one HTML file and one stylesheet. It cannot deliver both pages, mode.css, mode.mjs and the generated assets together. No publisher change or deployment was made.

#### Browser audit for both tickets

Chrome 159.0.8154.113 and Lighthouse 13.9.1 used the production CSS on isolated static HTTP. Each row covers all four SP-08 query states. Scores are Performance / Accessibility / Best Practices / SEO. All 16 navigation runs repeated after the focus correction with the same scores. Directory equivalence was checked separately in Chrome.

| Route | Desktop | Mobile |
| --- | --- | --- |
| /index.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /plain.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

The developer accepted SP-08 and SP-09 and correctly explained that the URL preserves Midnight across reloads. The original review steps below describe the accepted two-control design.

#### SP-08 and SP-09 shared developer review (historical)

1. Run the README build and test commands from the repository root. Serve the root on Live Server port 5500 with sample data. Open `http://127.0.0.1:5500/exercises/04-smartparking-dashboard/`. Expect a styled Tailwind dashboard. A file listing, intermediate page or missing styles fails the check.
2. At 320 and 1280 CSS pixels, use the keyboard to select Midnight, switch to Plain, reload, enable and disable defaults, then return to Tailwind. Compare the result with your prediction. Check visible focus, readable statuses and Overview. Flag lost choices or page overflow.
3. Disable JavaScript and repeat directory loading and both version links. Restore JavaScript and the viewport, close the tabs and stop the server. Record feedback for both tickets and wait for explicit acceptance before SP-05.

#### Appearance selector follow-up (historical)

The developer found the separate checkbox and palette selector unnecessarily complex. Both versions now offer one native Appearance selector. Classic, Midnight and Framework defaults are mutually exclusive. Choose a palette directly to leave defaults. Older URLs with both settings still display defaults.

Four tests failed first because Appearance was missing. The Node 24.24.0 build, eight updated tests and scoped ESLint checks passed. Chrome 159.0.8154.113 exposed one named combobox with the current value. Keyboard selection, reload, Overview, version links with and without scripts, and reflow passed at 320 and 1280 CSS pixels on Live Server and static HTTP. The table scroll check passed after allowing focus to settle before repeated arrow keys. No page overflow at 200% zoom. Sampled focus contrast reached at least 6.30:1 and selector and status text met 4.5:1. Lighthouse 13.9.1 scored 100 in all four categories on Desktop and Mobile for both direct pages in all three appearances and the legacy combined URL.

1. Serve the repository root on port 5500 and open the exercise directory with the sample data.
2. Tab past both version links to Appearance. Choose Midnight, switch to Plain and reload. Expect Midnight to remain selected.
3. Choose Framework defaults, then Classic. Classic now sets `?palette=classic` and removes `style`. Midnight clears both appearance parameters. Close the tab and stop the server.

## Optional CSS framework comparisons

Start only after acceptance of SP-06 and SP-07. Take Bootstrap first, then select any remaining comparison individually. Keep Tailwind at `index.html`. Each ticket has its own prediction, developer review and acceptance.

For each implementation, reuse the sample data, native repair dialog and Appearance behavior. Start with a failing case in `dashboard.test.mjs`. Run the shared assertions across all delivered pages and verify static navigation, keyboard interaction, responsive layout and accessibility in all three appearances. Record deviations from shared behavior.

Use the README build and test commands from the repository root. Serve the root on port 5500 and open the ticket page under `/exercises/04-smartparking-dashboard/`. Compare 320px and 1280px with Tailwind. Flag page overflow, lost choices or inaccessible controls. Record the prediction and result, authored CSS lines, HTML class usage, CSS bytes served and Desktop and Mobile Lighthouse scores in the local walkthrough. Close the test tabs and stop the server before review.

### SP-10 — Bootstrap 5

Requires SP-07. Predict which existing assertions depend on Tailwind rather than dashboard behavior.

1. Parameterize the shared suite with page names, entry files and expected stylesheets. Derive navigation expectations from the supported pages.
2. Build `bootstrap.html` with Bootstrap's grid, cards, badges and responsive table. Reuse `repair.mjs` so the comparison isolates CSS.
3. Switch between Bootstrap, Plain and Tailwind with Classic selected. Reload and verify the selection, current link and five sessions on each page.

### SP-11 — Bulma

Requires SP-10. Predict when Bulma columns will stack compared with Bootstrap.

1. Register `bulma.html` in the shared suite and build the dashboard using Bulma columns, cards and tags.
2. Resize across the chosen column breakpoint. Record where the three figures stack and compare the required layout classes with Bootstrap.

### SP-12 — Pico CSS

Requires SP-10. Predict which elements can rely on semantic HTML alone.

1. Register `pico.html` and start with semantic landmarks, articles, a table and native controls. Add only the classes needed for the dashboard.
2. Select Framework defaults and inspect the table, dropdown and dialog. Document which elements Pico styles automatically and where custom CSS is still needed.

### SP-13 — daisyUI

Requires SP-10. Predict whether component classes reduce HTML repetition and how that affects CSS size.

1. Register `daisyui.html` and use daisyUI components with a separate Tailwind build. Verify the original Tailwind output stays independent.
2. Compare cards, badges and buttons with `index.html`. Measure class usage and CSS bytes, then switch appearances and check that theme styles stay isolated.
