# Exercise 03 — Web quality

> **Done · 2026-12-26** — The developer waived the remaining WQ-05 manual checkpoint for archival. Earlier instructions and unchecked items below are historical. No additional testing or PR approval is implied.

Make the four spaces in the [SmartParking assignment](../../../../exercises/03-web-quality/exercise03.md) understandable by keyboard and assistive technology. Explain what a Lighthouse score can and cannot tell us about that experience.

Codex handles implementation and checks. The learner reviews once at WQ-05 before any PR. Predictions are deferred to that review. Keep raw Lighthouse reports local.

Keep the Swedish interface and existing Flexbox layout. The final HTML-only note conflicts with the explicit CSS focus and audit requirements. Limit CSS changes to those needs. Use native inline status disclosures. No JavaScript, booking, live data, new runtime dependencies or publishing.

## Prioritization

ICE = Impact × Confidence × Ease, each scored from 1 to 10. Follow dependencies first.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Minutes | Status |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| WQ-01 | Record the starting behavior | 8 | 10 | 10 | 800 | 10–15 | Done |
| WQ-02 | Repair structure and metadata | 9 | 10 | 8 | 720 | 20–30 | Done |
| WQ-03 | Make each space accessible | 10 | 9 | 7 | 630 | 25–40 | Done |
| WQ-04 | Document local use for learners | 6 | 10 | 9 | 540 | 10–15 | Done |
| WQ-05 | Verify keyboard use and both audits | 10 | 8 | 6 | 480 | 25–50 | Done |

## Backlog items

### WQ-01 Record the starting behavior

**Prediction** — From the Info link, where will Tab take you next? What information will a screen reader have about the empty space?

- [x] Save the learner prediction for final review. Use WQ-05 steps 2–5 on the untouched starter. Record the first observed failure, both baseline scores and audit findings in text.
- [x] Record Desktop settings for subsequent checks (Lighthouse 13.9.1, Accessibility and SEO).

**Completion** — Desktop baseline 53 Accessibility and 80 SEO. Missing title, description, language and main landmark, plus failed contrast. Chrome skipped all four spaces after Info. Neither fragment resolved. Local report 01-baseline.json.

### WQ-02 Repair structure and metadata

After WQ-01, check how the page outline and navigation describe the garage.

- [x] Remove Office metadata, declare Swedish and preserve UTF-8 and stylesheet loading. Check the browser title starts with or places “Parkeringsgarage” early and the Swedish description is about 150 characters.
- [x] Inspect header, navigation, main, separate map and information sections, footer and a single h1 followed by h2 headings. Preserve the price and zone information.
- [x] Activate Karta and Info with Enter. Confirm each fragment targets its own section.

**Completion** — Chrome Enter reached both sections. Desktop 90 Accessibility and 100 SEO. Contrast still fails and Tab still skips the spaces.

### WQ-03 Make each space accessible

After WQ-02, compare keyboard focus with the accessible name of each space.

- [x] Use naturally tabbable HTML without JavaScript. Ensure the instructions describe only available behavior.
- [x] Give every space a Swedish aria-label with its number and actual status. Hide only the emoji from assistive technology. Check against the starter, where space 3 is free.
- [x] Make keyboard focus unmistakable. Check sidebar contrast and adjacent menu targets, correct failures and repeat WQ-05 steps 3–4.

**Completion** — Desktop 100 in both categories. Chrome verified four names, forward and reverse order, 4px outlines and Enter and Space toggles.

### WQ-04 Document local use for learners

After WQ-03, prepare the exercise for handoff.

- [x] Create `exercises/03-web-quality/README.md` in English with links to the brief and source files, local launch and cleanup instructions, keyboard behavior and the two Desktop audit targets.
- [x] Verify relative links, run the instructions from the repository root and record results. Update the README if WQ-05 changes behavior.

**Completion** — README links verified. Opening the HTML directly in Chrome loaded the stylesheet and supported keyboard navigation and status toggles.

### WQ-05 Verify keyboard use and both audits

After WQ-04, the learner verifies the result. Keep this ticket **In progress** until the learner accepts the checkpoint.

- [ ] Confirm all four spaces are reachable, visibly focused and correctly named.
- [ ] Obtain 100 Accessibility and 100 SEO in the same Desktop run. Record results and developer feedback before handoff.

#### Manual checkpoint verification

1. Predict whether two perfect scores guarantee the correct space is labelled free. Explain how you will check independently.
2. In Chrome press Ctrl+O and select `exercises/03-web-quality/övning3.html`. Keep the CSS in the same folder. No server is needed for steps 2–4.
3. Reload and press Tab through Karta, Info and spaces 1–4. Reverse with Shift+Tab. A skipped space, invisible outline or trapped focus fails the check.
4. In DevTools → Elements, inspect each space in the Accessibility pane. Expect “Parkeringsruta 1: Upptagen”, the same status for 2 and 4, and “Parkeringsruta 3: Ledig”. Fail any mismatch or separately exposed car emoji.
5. Serve the garage over HTTP using the [checkpoint instructions](../../../../exercises/03-web-quality/web-quality-checkpoint.md). In Chrome DevTools → Lighthouse select Desktop, Accessibility and SEO, then Analyze page load. For either score below 100, record the failing audit, correct the cause and rerun both categories. Repeat keyboard checks after fixes.
6. Close the tabs and stop the local server. Record Chrome version, scores, focus order, names, surprises and the learner’s decision here. Pause handoff until the learner approves continuing.

**Completion** — [Four Desktop runs](../../../../exercises/03-web-quality/reports/README.md) recorded. Final CLI scores 100/100. Repeat audits use the local HTTP address supplied by the reviewer. Keyboard order, names, focus styles and toggles verified in Chrome. All 55 practice tests, lint, formatting, type checks and build passed individually after a file lock blocked npm ci. Awaiting [learner review](../../../../exercises/03-web-quality/web-quality-checkpoint.md) and acceptance.
