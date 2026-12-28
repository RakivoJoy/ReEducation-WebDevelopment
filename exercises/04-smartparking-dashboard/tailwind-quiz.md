# SmartParking — Tailwind introductory quiz

## Questions

1. Live Server loads previously compiled CSS without the rules for `bg-blue-600 p-4 text-white`. After adding those classes, does the browser generate CSS (A), does Live Server compile it (B), is compilation required (C), or are utilities downloaded at runtime (D)?
2. How many columns does `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` produce at 320, 640, 768, 1024 and 1280 CSS pixels with a 16px initial font size? A = 1/1/2/2/3, B = 1/2/2/3/3, C = 1/2/1/3/1, D = 2/2/2/3/3.
3. How does an unstyled heading with Preflight compare with browser defaults? A = identical, B = large and bold, C = may look like ordinary text with reset margins, D = loses its heading semantics.
4. How would you change padding and corner radius across twenty cards with repeated utility lists? Would your approach change for three cards?

### Additional Grid checkpoint (unscored)

With header, navigation and main in that order, predict placement at 1280px when a 64rem media query sets two columns of 16rem and 1fr without explicit placement. Does this change keyboard order?

## Predictions and assessment

| Question | My prediction | Answer and reasoning | Points |
| --- | --- | --- | ---: |
| 1 | C | Correct. Live Server serves the existing CSS. The build must generate missing rules. No explanation was supplied. | 1 |
| 2 | A | B. Both minimum widths are inclusive. At 640px two columns apply and at 1024px three apply. | 0 |
| 3 | B or C, whatever Tailwind defaults to. | C. Preflight resets heading size, weight and margins. The heading still has semantic meaning. C was identified but the choice remained unresolved. | 0.5 |
| 4 | Script the change with AI. Find and replace should usually work, and AI could handle differently ordered terms. | A practical migration strategy that recognizes ordering differences. It leaves future duplication unresolved. Repetition may be reasonable for three static cards. For twenty, a shared component or class can centralize the design decision. | 0.5 |

**Grid prediction** — B, with uncertainty about rem and an estimate of 20px from 1280 ÷ 64. Placement is correct. The header and navigation fill row one and main starts row two. The viewport width does not determine the root font size. In a media query 64rem uses the initial font size, typically 16px, giving a 1024px threshold.

**Keyboard bonus** — Pending. No prediction submitted.

## Quiz summary

**2/4** — 1 correct, 2 partially correct, 1 incorrect. The Grid checkpoint and pending bonus are separate from the four scored questions.

| Knowledge area | Assessment |
| --- | --- |
| Build tooling | 🟢 Good foundation |
| Responsive breakpoint boundaries | 🔴 Needs practice |
| Preflight | 🟡 Developing |
| CSS maintainability | 🟡 Developing |
| Grid auto-placement | 🟢 Good reasoning |

A strength was recognizing when a stylesheet needs rebuilding. The highest priority is predicting inclusive breakpoints. Compare the main area's left offset at 1023px and 1024px with a 16px initial font size and explain which rule changed.
