# DocFX refresh

> **Done · 2026-12-26** — The developer waived the remaining DFX-07 manual checkpoint for archival. Earlier instructions and unchecked items below are historical. No additional testing or PR approval is implied.

Help visitors explore a portfolio and learn how the projects work. Keep [README.md](../../../../README.md) as the single source for the [DocFX homepage](../../../index.md). Pages can add live listings from `publish.json`. GitHub must remain useful without site styling or scripts.

**Learning goal** — Explain how one Markdown file becomes three reading experiences on GitHub, in DocFX and on Pages.

**Prediction** — The developer expects a clean build to be insufficient evidence. Test whether a valid link can still land on the wrong section.

**Ownership** — The developer approved work through DFX-10 and permitted local screenshots for this session. Stop for the DFX-07 reader checkpoint. Checkpoint acceptance and human PR approval remain separate.

## Prioritization

Multiply impact, confidence and ease (each 1–10). Review higher scores first within dependencies. Follow the [ICE template](../../../templates/ICE-BACKLOG.md) for status and scoring.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| DFX-01 | Record the refresh plan | 9 | 10 | 10 | 900 | Done |
| DFX-02 | Map reader journeys and link targets | 9 | 10 | 9 | 810 | Done |
| DFX-03 | Rewrite the shared introduction and setup | 10 | 9 | 8 | 720 | Done |
| DFX-04 | Reorganise navigation and verification links | 10 | 9 | 7 | 630 | Done |
| DFX-05 | Style DocFX and the catalogues | 9 | 7 | 5 | 315 | Done |
| DFX-06 | Document the publishing workflow for maintainers | 8 | 9 | 8 | 576 | Done |
| DFX-07 | Verify the reader experience | 10 | 9 | 6 | 540 | Done |
| DFX-08 | Capture the original site | 9 | 9 | 8 | 648 | Done |
| DFX-09 | Compare each major visual change | 9 | 8 | 7 | 504 | Done |
| DFX-10 | Confirm final screenshot coverage | 9 | 9 | 9 | 729 | Done |

## Screenshot scope for DFX-08 through DFX-10

Before capture, describe the local Pages views and storage location and obtain explicit permission under [the working agreement](../../../../AGENTS.md). Propose a local folder outside the repository named `docfx-refresh-screenshots/`. Stay within the approved scope. Exclude browser chrome, other tabs, credentials and personal information.

Use the [combined preview](../../../guides/docfx.md) at 375 × 812 and 1280 × 800 CSS pixels. Match theme, zoom, scroll position and menu state across comparisons. Record the revision, route, viewport, state and filename for each image. Keep the originals separate from generated build output.

## Backlog items

### DFX-01 Record the refresh plan

- [x] Record audience, single-source constraint, learning goal and scope boundary.
- [x] Include visual direction, maintenance and reader verification. Check scores, dependencies and links.

**Completion** — Confirmed the homepage include and separate listing step in [pages.js](../../../../practice/publishing/pages.js). Added three screenshot tickets and checked all ten ICE products, dependencies and relative links. The backlog is excluded from DocFX.

### DFX-02 Map reader journeys and link targets

Requires implementation agreement after DFX-01.

- [x] Trace project discovery, first run, verification and EALC from each entry point. Record current and intended destinations, including sidebar and generated catalogue links.
- [x] Inventory incoming links to `README.md#verification` including AGENTS.md and archived notes. Classify links to keep, retarget or remove. Identify historical setup material and project style exceptions for review.

#### Reader audit at d6384d5

| Journey | GitHub README and included home | Standalone DocFX and combined Pages | Intended destination |
| --- | --- | --- | --- |
| Discover | Three absolute links open deployed Garage, practice and exercises even in local previews. | Guides lists project articles. Only Pages appends enabled lists and links their headings to `practice/` and `exercises/`. Each catalogue links home via `../`. | Projects leads to stable guides and case studies. Offer enabled demos near the introduction on Pages. Keep GitHub useful through guide links and a published site entry. |
| First run | Start here opens empty-repository setup. Launcher commands sit under Verification. | Guides opens setup first. Pages catalogues omit disabled projects while local Vite includes React. | Learning opens clone-based setup and the local launcher. Archive Connect the first branch, including its mixed reset. Replace stale setup-branch advice in README. |
| Verify | Verification mixes launch and full checks. | Top menu opens the README title. Guides leads to workflow scope, which links back to README. | Contributing opens workflow verification instructions directly. Preserve a brief README Verification section for existing bookmarks. |
| Learn with AI | Introduction links to the EALC guide above the eight-step diagram. | Guides groups the overview, checkpoint, log and review under Learning with AI. | Learning with AI - EALC opens the cycle and retains the three examples in the sidebar. |

**Incoming links** — Case-insensitive tracked Markdown and YAML search found ten callers. No archived caller or redundant link needs removal. This ticket mentions the anchor as text.

- Retarget AGENTS.md, TODO-frontend.md, agentic-ai-pull-request.md and ealc.md to full checks in the workflow guide. Replace the workflow guide's return link with a local section link.
- Point catalogue-comparison.md and the practice READMEs for 01-html-css, 02-javascript and 03-react to clone-based setup. Replace the getting-started.md setup backlink with the instructions themselves.

**Scope for review** — Share styling across DocFX, the local launcher and both generated catalogues. Preserve Idle Garage Simulator and the assigned Flexbox, Grid and Web Quality layouts. Surface both garage ADRs under Engineering. Test the real included homepage with Garage disabled and with empty categories. The minimal article fixture cannot detect absolute links carried over from Markdown.

**Evidence** — DocFX 2.78.5 built with zero warnings and errors. Generated toc.html links Verification to `README.html` without the existing `#verification` fragment. Traced Pages through selection.js, pages.js and publishing tests. Node was unavailable on PATH, so combined output and browser behavior remain unverified.

### DFX-03 Rewrite the shared introduction and setup

Requires DFX-02 and the pre-change baseline in DFX-08.

- [x] Put project discovery and quick start before detailed guidance. Keep the eight-step cycle and link to [EALC](../../../guides/ealc.md). Confirm the README and DocFX include show the same core content.
- [x] Start [setup](../../../guides/getting-started.md) from an existing clone. Verify Node 24 commands and the local launcher. Archive the original empty-repository walkthrough with a historical label and repair incoming links.

Archived the original first-branch instructions outside the published guides. Checked both archive links against the guide sources.

Replaced initial Git setup with clone instructions. Port 5173 was occupied, so tested the Vite launcher on 5174 using installed dependencies. Left the existing listener alone. Publishing tests passed 26/26.

Shared home now leads with projects and setup, then the eight-step cycle. DocFX built without warnings. Compared the included article and README headings. Vite returned 200 for five projects and CSS. Clean install deferred while the existing port is occupied.

### DFX-04 Reorganise navigation and verification links

Requires DFX-03.

- [x] Group projects, learning, engineering and contributing by reader task. Use **Learning with AI - EALC** in shared and navigation headings. Surface both garage decisions and move the working agreement and ICE template under contributing.
- [x] Give verification one authoritative destination. Reuse the workflow guide where practical. Update all affected callers together or retain a useful summary at the old anchor. Confirm the menu lands on instructions instead of the README title.

Added full verification to the workflow guide. Checked the local section link in the DocFX build with zero warnings.

Updated links to link review and coursework checks to full verification. DocFX built without warnings.

Updated links to send first-run readers to launcher instructions. DocFX built without warnings.

Six menu destinations and five sidebar groups expose both ADRs and contributor resources. Generated Contributing and Verification links target the existing verification-scope heading. DocFX reported zero warnings or errors.

### DFX-05 Style DocFX and the catalogues

Requires DFX-04. Use the existing [launcher styles](../../../../practice/styles.css) as a starting point.

- [x] Apply warm backgrounds, green accents, serif headings and readable body text. Use a common style for most projects. Agree exceptions for distinctive experiences before changing project styles. Preserve exercise requirements.
- [x] Check narrow and wide layouts, contrast, keyboard focus, tables, code and diagrams. Keep GitHub Markdown usable independently.
- [x] Keep live listings driven by `publish.json`. Check enabled and disabled entries and avoid duplicate lists. Start publishing behavior changes with a failing regression test.

Red — one failure at pages.test.js:38 because the invitation remained. Green — 27 publishing tests passed after replacing the invitation at assembly time. Combined HTML places enabled lists before Quick start.

Extended the modern theme through public/main.css. DocFX built without warnings and emitted the overlay. Retained the native theme switcher and scoped wide content scrolling to the article.

Styled the Projects summaries as a responsive grid and selected demos as individual links. No Markdown duplication. DocFX built without warnings.

Chrome confirmed a 3px keyboard outline, no page overflow and verification 99–126px below the viewport top. Mobile diagrams and wide tables scroll inside their containers. Home has no misleading breadcrumb. Build had zero warnings.

Shared launcher and catalogues now follow system theme. Kept project styles intact. Practice passed 147 tests, lint, typecheck and build. Prettier initially flagged styles.css and passed after formatting. Chrome Tab showed 3px focus rings. Link contrast on cards exceeds 6:1 in both themes. Real homepage builds with Garage disabled and with empty settings passed route and href checks after excluding a local path in code text.

Follow-up from maintenance/ — reproduced single-letter wrapping on a 375px screen. Restored normal word boundaries and a minimum column width. Chrome measured 522px inside a 336px scroll area on mobile and no overflow on desktop. DocFX built without warnings.

Reader feedback — support a pair of direct catalogue links. Red: disabled practice remained linked in the exercise-only output. Green: all 27 publishing tests passed with local selection and empty settings. Targeted ESLint and Prettier passed.

Restored both catalogue destinations in README and the included home. Verified two deployed links in standalone HTML and exactly one local heading link per category in combined HTML. DocFX reported zero warnings and both link scans passed.

Reader preference supersedes the original serif direction. DocFX now uses system sans serif for all heading levels, branding and project titles. Confirmed computed fonts in Chrome on home and guide pages at both sizes in both themes. No page overflow. Standalone catalogue CSS unchanged.

Catalogue-only navigation — reproduced appended project links and changed the tests to check the catalogues themselves. Fixed the parameterized test cleanup and used the existing jsdom parser to localize enabled links or unwrap disabled ones. All 149 practice tests, lint, formatting, typecheck and build passed.

Registered one static eight-segment EALC SVG and corrected the Projects menu fragment to #highlights. DocFX copied the asset and emitted the corrected target with zero warnings.

Added a first-person introduction with the static EALC mark above three Highlights. Kept the full eight-step Mermaid diagram and text. Verified the fragment, both deployed destinations and corresponding relative links. DocFX reported zero warnings. Both scans passed (241 and 254 references).

### DFX-06 Document the publishing workflow for maintainers

Requires DFX-05. Include relevant documentation in each independently delivered PR.

- [x] Update the [DocFX guide](../../../guides/docfx.md) with where to edit shared copy, navigation, styles and project visibility. Explain what differs between GitHub, plain DocFX and combined Pages.
- [x] Verify commands, links and cleanup. Record build warnings and affected [Mermaid](../../../guides/mermaid.md) rendering checks.

Updated the maintainer guide for the three outputs, source files, fallback placement, theme controls and verification destination. DocFX built with zero warnings.

Updated the EALC verification diagram. All three SVGs rendered without Mermaid error icons at both sizes and themes. Confirmed the second diagram names development-workflow.md. DocFX reported zero warnings or errors.

Moved active CI guidance from historical setup to the DocFX guide. Compared triggers with both workflows. Standalone and combined builds passed, including 237 and 257 local href and src checks respectively under the repository prefix. Preview checks used temporary loopback servers. No authenticated operations, clean install or deployment.

Follow-up — the three publishing explanations now stack on phones. Rebuilt both outputs with zero warnings and repeated 494 local target checks without failures.

Documented destination matching, disabled link text, the EALC asset and heading dependencies. Both previews returned HTTP 200 for the mark. Build and 495 reference checks passed.

### DFX-07 Verify the reader experience

Requires DFX-06 and DFX-10. Review the baseline and final images together. Record builds, link destinations, skipped checks and unresolved issues. Run publishing checks for shared listing changes and full verification before merge.

#### Manual checkpoint verification

1. Predict which links will appear only on Pages. Explain how a successful build could miss a misleading destination.
2. With Node 24, .NET 10 and Vite stopped, use a clean checkout. From the root run `dotnet tool restore`, `npm ci --prefix practice` (replaces installed packages), `dotnet docfx docfx.json`, `node practice/publishing/build.js` (replaces generated Pages output), then `dotnet docfx serve dist/pages`.
3. Open `http://localhost:8080/`. Use Tab and Enter to reach a live project, return home and find **Learning with AI - EALC**. Check all eight steps. Follow verification and confirm the instructions are immediately visible.
4. Compare with Markdown preview and the enabled entries in `publish.json`. With React disabled, expect no live React listing and a 404 at `/practice/03-react/`. Check at 375 and 1280 CSS pixels. Take no screenshots without separate permission.
5. Stop with Ctrl+C and run `git status --short`. Record expected versus actual destinations, readability and feedback. Keep DFX-07 **In progress** until the developer accepts the checkpoint and approves continuing. Human PR review is separate.

### DFX-08 Capture the original site

Requires implementation agreement and capture permission. Run at the start, before any changes to published content, navigation or styles.

- [x] Capture the homepage, an EALC guide view with navigation visible and the practice and exercise catalogues at both sizes. Record the original routes so moved pages can be matched later.
- [x] Verify each image opens and shows the intended view. Note any existing clipping, wrapping or navigation problems.

**Baseline** — Session permission covers local rendered views through final comparison. At 3c234fa DocFX built with zero warnings or errors and Node 24.24 assembled Pages. Opened all 12 PNGs in `baseline/` under the approved external folder. Each stage has a `manifest.jsonl` with routes, sizes, themes and menu state. Both catalogues were light only. The mobile title wraps and diagram labels are tiny. No page-wide overflow. The mobile EALC sidebar opens over the article.

### DFX-09 Compare each major visual change

Requires DFX-08. Revisit this ticket after each major change, before starting the next one. Keep it open through the last visual change.

- [x] Rebuild and capture affected views after changes such as a new homepage layout, navigation structure, theme or catalogue design. Skip edits that leave the rendered view unchanged.
- [x] Compare against the baseline and previous milestone. Record improvements, regressions and follow-up work for each revision. Preserve earlier captures.

**intro/ at 7c09462** — Reviewed eight home and setup views. Projects and quick start now precede the diagram. Both themes fit at both widths. The published-site link would return to the same page on Pages. Replace that link with enabled listings during assembly.

**navigation/ and anchor/ at 5f121da** — Reviewed home, EALC and verification. The sidebar groups fit on mobile and desktop. Repeat fragment navigation retained the previous theme, so use the four fresh anchor/ captures for verification. The mobile heading needs extra clearance.

**listings/ at 36fee53** — Reviewed four views against navigation/. Both catalogues now precede setup. Repeated bullets make guides and demos difficult to distinguish. Separate them visually in the theme.

**theme/ at 5f16635** — Reviewed twelve views. Anchored verification has more space above it. The mobile sidebar remains readable and both palettes preserve the diagram role colors. Separate guide summaries from links next.

**projects/ at 9495511** — Reviewed four views against listings/ and theme/. Three project columns collapse to one. Demo links wrap independently. DocFX labels Home with an extra Projects breadcrumb because both menu links use index.html. Hide that redundant trail only on the shared home.

**home/ after the breadcrumb fix** — Four views show the title first. Kept the article index and all six navigation destinations. Use home/ for the final homepage pairings.

**catalogues/ at 747ad42** — Compared eight views with baseline/. All titles and exercise descriptions fit. Both catalogues now follow system dark mode. Chrome logged a widget diagnostic during capture. All eight PNGs decoded and showed the expected views.

**maintenance/ at 5287a13** — Eight guide and diagram captures. Desktop comparison works, but mobile table cells break words into single letters despite no page overflow. Revisit table layout and the comparison before final pairing. Diagrams pan within their own bounds.

**tables/ at adae403** — Normal word boundaries restored in both themes. A comparison table still requires horizontal scrolling on a phone. Use stacked sections for the short publishing explanation.

**reading/ at 0585680** — Four final guide views replace the narrow comparison with stacked explanations. All three are legible in both themes. No further visual changes planned.

**direct/ at c2c2ae4** — Checked four views. Practice projects and Exercises now label the linked catalogue headings. No duplicate listings. Typography review follows.

**sans/ at 91dda3b** — Compared 16 updated views of Home, EALC, verification and the publishing guide. Sans serif titles wrap within the available width. Both catalogue headings are visible at desktop size and follow the stacked summaries on mobile.

**catalogue-only/ at 2a7efd2** — Four homepage views retain the two descriptions. The old Projects selector misses Highlights. Restore the three-column layout alongside the EALC introduction.

**ealc-intro/ at c3df837** — Four views show the eight-segment wordmark above the copy on mobile and beside it on desktop. Three Highlights stack on mobile. One Mermaid SVG rendered in each homepage capture.

**catalogue-guide/ at 28a88cb** — Reviewed four views. Updated navigation guidance fits the stacked mobile sections and both desktop themes.

### DFX-10 Confirm final screenshot coverage

Requires DFX-06 and DFX-09. Complete before DFX-07.

- [x] Match each baseline view to the latest screenshot that still represents the final build. Reference that file directly, even if the revision changed only in unrelated files.
- [x] Capture only missing or changed views. If the last milestone covers the final site, take no additional screenshots. Record the before-and-after pairs and any remaining visual issues for review.

**Final comparison** — Open `docfx-refresh-screenshots/index.html` outside the repository. Matched all 12 `baseline/` PNGs by identical filename, route, viewport, theme, zoom, scroll and menu state. Use `home/home-{width}-{theme}.png`, `theme/ealc-{width}-{theme}.png` and `catalogues/{practice,exercises}-{width}-light.png` for widths 375 and 1280. Four dark catalogue views are new. Later changes to tables and the lower EALC diagram leave these frames unchanged. The gallery also includes verification and the publishing guide. Verified 36 image references and dimensions. No duplicate final captures needed. Reader acceptance remains open.

**Revised comparison** — The gallery now uses `sans/` for all DocFX frames and retains `catalogues/` for the separate landing pages. Verified 12 pairs and 36 images. Previous gallery preserved as `before-sans.html`.

**EALC revision** — Updated the gallery with `ealc-intro/` for Home and `catalogue-guide/` for publishing guidance. Preserved `before-ealc.html`. Verified all 12 baseline pairs and 36 image references. DFX-07 remains ready for human review.
