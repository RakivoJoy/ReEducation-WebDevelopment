# One dashboard in plain CSS, Bootstrap and Tailwind

Open [Practice 07 locally](http://127.0.0.1:5173/07-css-framework-comparison/) after starting Vite from the repository root with `npm run dev --prefix practice -- --host 127.0.0.1 --port 5173 --strictPort`. Choose a dashboard from the comparison page. Switch versions at the top. Each page loads one stylesheet, so a framework reset cannot change the other two examples. Stop Vite with Ctrl+C.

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
| Plain CSS | 2,476 bytes | Named selectors define the entire layout and controls. |
| Bootstrap 5.3.9 | 232,100 bytes | The full distribution supplies cards, badges, buttons and forms. Local rules adjust colors and dimensions. |
| Tailwind 4.3.5 | 9,038 bytes | The Vite plugin scans tailwind.html for utilities. The stylesheet maps the shared palette and styles native controls. |

These measurements come from one isolated Pages build. They reflect the chosen imports and include framework defaults. A selective Bootstrap build could change the comparison. File size alone cannot tell you how easy a layout is to maintain.

To repeat the measurement, run `npm run build:project --prefix practice -- frameworks`. Follow the stylesheet link in each dashboard HTML file under `practice/dist/07-css-framework-comparison/` and compare the referenced files in bytes. Older hashed assets may still be present.
