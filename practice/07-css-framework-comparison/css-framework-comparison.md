# One dashboard in plain CSS, Bootstrap and Tailwind

Open [Practice 07 locally](http://127.0.0.1:5173/07-css-framework-comparison/) after starting Vite from the repository root with `npm run dev --prefix practice -- --host 127.0.0.1 --port 5173 --strictPort`. Choose a dashboard from the comparison page. Switch versions at the top. Each dashboard loads its own styles and the shared comparison controls. Stop Vite with Ctrl+C.

## What the defaults switch changes

Plain CSS shows native browser styling. Bootstrap keeps its stock components and uses `flex-fill` to share available space. Tailwind keeps its layout utilities and uses colors from its default theme. The example uses slate and indigo. Tailwind leaves the choice of utilities to the author.

Look at the Tailwind button. The base class `bg-indigo-700` works in both modes. The custom variant `matched:bg-teal` overrides it only while the shared design is active. Removing all utilities would leave just the Preflight reset and lose the card layout. Run `npm run styles:frameworks --prefix practice` after editing utilities to regenerate the CSS for Live Server.

## Find the rule that wraps the cards

In `practice/07-css-framework-comparison/`, open each HTML file at “Today’s sessions”. The next element holds the three cards. Compare these layout excerpts.

| Source | Row | Card sizing |
| --- | --- | --- |
| plain.html and index.css | `.sessions { display: flex; flex-wrap: wrap; gap: 1.5rem; }` | `.session { flex: 1 1 18rem; }` |
| bootstrap.html and bootstrap.css | `d-flex flex-wrap gap-4` | `.session { flex: 1 1 18rem; }` |
| tailwind.html and tailwind.css | `flex flex-wrap gap-6` | `flex-[1_1_18rem]` |

The parent permits wrapping. Each child starts with a preferred width of 18rem and can grow or shrink. Three cards need about 57rem of inner width including two gaps. At intermediate widths the last card can fill a row by itself. The numbers in the gap classes use different scales. Both produce 1.5rem here.

Inside each card, a second flex container runs vertically. The booking count and disclosure sit in a wrapper with an automatic top margin. On a shorter card that margin absorbs spare space, keeping the controls aligned with its taller neighbor.

## Prediction and observation

**Prediction.** Tailwind would make longer titles easier to handle because its utilities are flexible.

**Observed in Chrome.** Replacing “Flexbox essentials” with “Building accessible navigation for small screens” took no style edits in any version. At 375px each version stacked three cards without horizontal scrolling. At 1200px all three cards shared a row and the disclosure controls aligned. Keyboard navigation and local email validation worked in all three.

A more revealing edit is changing the preferred width to 20rem. Plain CSS and Bootstrap each have one shared rule to change. In this static Tailwind example the sizing utility appears on three articles. Tailwind makes a one-off change easy to locate. Repeated markup makes a change to every card easier to miss.

## What ships with the page

| Implementation | Minified CSS before compression | Where the styling lives |
| --- | ---: | --- |
| Plain CSS | 5,014 bytes | Named selectors define the layout and controls. |
| Bootstrap 5.3.9 | 234,638 bytes | The full distribution supplies cards, badges, buttons and forms. Local rules adjust colors and dimensions. |
| Tailwind 4.3.5 | 12,959 bytes | The Vite plugin scans tailwind.html for utilities. The stylesheet maps the shared palette and styles native controls. |

These measurements come from one isolated Pages build. They reflect the chosen imports and include framework defaults. A selective Bootstrap build could change the comparison. File size alone cannot tell you how easy a layout is to maintain.

To repeat the measurement, run `npm run build:project --prefix practice -- frameworks`. Add the sizes of both linked stylesheets in each dashboard HTML file under `practice/dist/07-css-framework-comparison/`. Each total includes 2,503 bytes for the shared controls. Older hashed assets may still be present.

## Web quality results

On 28 December 2026, Chrome 159.0.8154.113 and Lighthouse 13.9.1 audited the local production Pages build. Each row represents two navigation runs under `/ReEducation-WebDevelopment/practice/07-css-framework-comparison/`. Defaults mode adds `?style=defaults`. Scores are ordered **Performance / Accessibility / Best Practices / SEO**.

| Page and mode | Desktop before | Mobile before | Desktop after | Mobile after |
| --- | --- | --- | --- | --- |
| index.html matched | 100/100/96/91 | 100/100/96/91 | 100/100/100/100 | 100/100/100/100 |
| index.html defaults | 76/100/96/90 | 80/100/96/90 | 100/100/100/100 | 100/100/100/100 |
| plain.html matched | 100/100/96/90 | 100/100/96/90 | 100/100/100/100 | 100/100/100/100 |
| plain.html defaults | 77/100/96/90 | 77/100/96/90 | 100/100/100/100 | 100/100/100/100 |
| bootstrap.html matched | 100/100/96/90 | 100/100/96/90 | 100/100/100/100 | 100/100/100/100 |
| bootstrap.html defaults | 77/100/96/90 | 100/100/96/90 | 100/100/100/100 | 100/100/100/100 |
| tailwind.html matched | 100/100/96/90 | 100/100/96/90 | 100/100/100/100 | 100/100/100/100 |
| tailwind.html defaults | 77/100/96/90 | 76/100/96/90 | 100/100/100/100 | 100/100/100/100 |

Page descriptions fixed the SEO finding. The missing favicon had caused a console error. Applying the selected mode before first paint and reserving preview space brought measured layout shift to zero on every repeat run.

**What the scores missed.** Accessibility started at 100. Yet the switch was outside a landmark, three disclosures shared the name “Session details” and some controls had only a thin browser focus ring. The switch now sits inside a named landmark on dashboards. Each disclosure includes its workshop title in its accessible name. Both modes retain a contrasting focus ring and visible form boundaries.

**Additional checks.** Chrome automation followed Tab and Shift+Tab through eight comparison controls and ten dashboard controls. Enter and Space operated disclosures. The accessibility tree reported workshop names, expanded states and switch state. The email label focused its field, which rejected `alex` and accepted `alex@example.test`. Content and navigation survived disabling JavaScript. No horizontal overflow appeared at 320 CSS pixels or at 640 pixels with the root font size doubled.

The axe-core 4.14.1 WCAG A/AA and best-practice scans reported no remaining violations in these eight states. This evidence covers selected [web quality requirements](../../docs/guides/frontend-best-practices.md#engineering-and-above). A human screen-reader walkthrough and full WCAG 2.2 AA conformance review remain outside this automated audit.

## Mobile-first review

The comparison starts with one column. The matched dashboards use wrapping Flexbox rows so the session cards stack when space is limited. The [mobile design guide](../../docs/guides/MOBILE_DESIGN.md) also calls for 48 × 48 CSS pixel touch targets. The original 24px switch label and disclosure controls fell short even with perfect Lighthouse scores.

In Chrome 159 touch emulation, the production build passed the target-size and horizontal reflow checks at 320 × 640, 390 × 844, 844 × 390 and 768 × 1024 CSS pixels. This covered all four pages in both modes. The switch uses the entire label as its hit area. The coarse-pointer rules also apply to hybrid devices with touch input.

Changing from portrait to landscape preserved the open session, email value and mode on all three dashboards. Tapping the validation button and return link worked after resizing. Real-device touch accuracy, safe areas and on-screen keyboard behavior remain unverified.
