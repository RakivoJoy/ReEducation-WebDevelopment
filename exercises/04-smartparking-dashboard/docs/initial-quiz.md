# SmartParking initial quiz

**Learning goal** — Predict how layout, styling and keyboard behavior change across the two [dashboard versions](../README.md).

## Questions

1. Garage staff mostly use desktops. What could starting at 320 CSS pixels teach you about the layout?
2. Where would you use Grid or Flexbox for the sidebar, main area and three cards? Why?
3. What layout do you predict for `flex flex-col md:flex-row` below, at and above the default `md` breakpoint?
4. How would you explain the trade-offs between `.stat-card` and repeated Tailwind utilities to a C# teammate?
5. If you disable custom styling but keep Tailwind’s defaults, what differences do you expect between the two pages?
6. If `div`, `nav`, `header` and `main` look identical, how could you demonstrate a difference to a user?
7. If active and completed badges differ only by color, who might struggle and what would you change?
8. The four-column parking table overflows at 320 CSS pixels. What two approaches would you try, and what does each cost the user?
9. Where should keyboard focus go when the repair dialog opens, while tabbing, after cancellation and after confirmation removes the trigger?
10. Both pages score 100 for Accessibility and SEO in Lighthouse. What could still fail, and how would you test it?

## Predictions and correct answers

Record the learner’s prediction first. Then explain the expected behavior or compare defensible design choices with evidence.

| Question | My prediction | Correct answer and reasoning |
| --- | --- | --- |
| 1 | D. All options seemed plausible. I expected mobile-first design to cover other criteria if accessibility guidelines were also followed. I was unsure about WCAG specifics. | B. A narrow layout makes us prioritize content and reading order before adding columns. D claimed a guarantee from width alone. A repair button could fit at 320 CSS pixels and still be unreachable by keyboard. |
| 2 | C. I would default to Flexbox because I expect less CSS and good adaptability. | C. Flexbox suits a single row or column. Grid can simplify shared column widths across rows. Compare how three cards wrap when only two fit before choosing a default. |
| 3 | I thought md was a minimum width and wondered whether flex-col was a smaller breakpoint. Retry A at 375, 768 and 1440px — vertical, vertical, horizontal. Bonus — horizontal, horizontal, vertical. | B. With a 16px initial font size, md applies at 768px and above. The original gives vertical, horizontal, horizontal. Reversing the utilities gives horizontal, vertical, vertical. |
| 4 | A. I expected reusable utilities to eliminate duplication automatically. | B. Utilities reuse CSS declarations, but 20 cards can still repeat the same class list. A shared component or a CSS class can centralize the decision about which styles belong together. |
| 5 | C. Browser defaults for plain CSS, Preflight and utilities for Tailwind. | Correct. Removing custom styles leaves the loaded framework rules in effect, including layout utilities. |
| 6 | A. Semantic elements expose landmarks for assistive navigation. | Correct. A screen reader user can jump to navigation or main content. Class names on generic divs do not create landmarks. |
| 7 | C and D. Color alone can exclude color-blind users. Make room for text or design distinct icons. | Partial credit. C keeps the status visible. D alone leaves a sighted user who cannot distinguish the colors without a visible cue. An accessible name does not change what appears on screen. |
| 8 | C. I would also try showing part of the content so users can scroll to see more. | A and C. The scrolling idea covers A if every cell remains reachable within the table wrapper. Scrolling preserves row comparisons but can hide columns offscreen. Labeled cards keep one record together but make comparisons across records slower. |
| 9 | A. Leave focus on the trigger until Tab. | B. Move focus inside immediately, for example to Cancel. Keep Tab and Shift+Tab inside. Escape cancels and restores focus to the trigger. If confirmation removes it, focus a logical destination such as the fault reports heading. |
| 10 | I would check the visuals and WCAG, consider architecture adherence and let AI verify as much as possible. | Three relevant review areas. Lighthouse alone cannot justify approval. Check reflow at 320 CSS pixels, complete the repair flow by keyboard and inspect whether each version uses its intended styling approach. Automate repeatable checks and reserve checkpoint acceptance and PR approval for the developer. |

## Quiz summary

**Final score — 5.5/10** (five correct, one partially correct and four incorrect)

| Knowledge area | Assessment |
| --- | --- |
| Flexbox and Grid | 🟢 Good foundation |
| Framework defaults | 🟢 Good foundation |
| Semantic HTML | 🟢 Good foundation |
| Responsive tables | 🟢 Good reasoning |
| Engineering judgment | 🟢 Good reasoning |
| Accessibility | 🟡 Developing |
| Mobile-first design | 🟡 Developing |
| Tailwind breakpoints | 🟡 Developing |
| CSS abstraction and DRY | 🟡 Developing |
| Keyboard focus management | 🔴 Needs practice |

Engineering reasoning was a strength, especially when comparing table layouts and identifying checks beyond Lighthouse. The highest priority is keyboard focus management. During the repair dialog exercise, predict where focus will go after cancellation and confirmation, then test both paths using only the keyboard.
