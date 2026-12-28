# Practice 07 · Screenshot comparison

Follow-up to [the dashboard backlog](archive/ICE-BACKLOG.md). The learner delegated the landing page and documentation. Keep screenshot consent, authenticated publication and human review separate.

## Prioritization

ICE multiplies impact, confidence and ease on a 1–10 scale.

| ID | Backlog item | Impact | Confidence | Ease | ICE | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| CSS-07 | Make the comparison the project entry point | 10 | 9 | 8 | 720 | Done |
| CSS-08 | Capture all three dashboards and document them in the README | 10 | 9 | 9 | 810 | In progress |

## Backlog items

### CSS-07 Make the comparison the project entry point

Requires CSS-01 through CSS-06. Keep each framework isolated while letting learners open the same dashboard from one URL.

**Acceptance criteria**

- [x] Start with failing route tests. Move the plain dashboard to plain.html and preserve the switcher. Link each version back to the index.
- [x] Build a responsive comparison with three live links. Verify all four routes in the isolated Pages build. CSS-08 adds the approved images before publication.

**Completion** Four dashboard tests and one publishing test failed before routing changed. All 4 dashboard and 31 publishing checks then passed. Keyboard links and return paths work at 375px and 1440px. The Bootstrap summary needed flex-row to override the card direction. DocFX passed without warnings.

### CSS-08 Capture all three dashboards and document them in the README

Requires CSS-07 and explicit screenshot permission. Help learners compare the same viewport and find the corresponding source.

**Acceptance criteria**

- [ ] Capture only the three local sample dashboards. Use the same dimensions, empty forms and closed disclosures. Save PNGs in the project screenshots folder.
- [ ] Embed all three images with alt text in the project README and landing page. Update docs/guides/css-framework-comparison.md and verify links and DocFX.
- [ ] Verify image loading, keyboard access and narrow layouts under the Pages base path. Run shared checks before handoff.

**Completion** Approved 1440 × 1000 PNGs captured from clean Chrome pages. The missing plain.png preview failed first. All five dashboard tests pass with the README and index images.
