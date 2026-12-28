# Practice 07 · Workshop dashboard

Turn on **Framework defaults** on the comparison page or any dashboard. The URL keeps the selection as you switch versions. The previews change from screenshots to live examples.

| Version   | What remains in defaults mode                                                          |
| --------- | -------------------------------------------------------------------------------------- |
| Plain CSS | The browser's native HTML styles                                                       |
| Bootstrap | Stock cards, badges, buttons and layout utilities                                      |
| Tailwind  | Preflight plus layout and component utilities using the stock slate and indigo palette |

Tailwind supplies utilities, so the example keeps its Flexbox layout and uses stock colors in defaults mode. Bootstrap uses its bundled components. Both modes are compiled together for Live Server.

The comparison controls, keyboard focus rings, form boundaries and minimum target sizes stay in both modes. Turn the switch off to restore the matched design.

## Preview with Live Server

Serve the repository root and open [the comparison on port 5500](http://127.0.0.1:5500/practice/07-css-framework-comparison/). The three previews stack vertically. Select one to open its dashboard.

Live Server serves files directly. The Bootstrap and Tailwind pages load precompiled CSS from `generated/` so they work without a package install. After changing framework styles, the palette or Tailwind classes, regenerate those files with `npm run styles:frameworks --prefix practice` and include the updated files with your changes.

## Edit with Vite

Use Node 24 from the repository root. On a fresh checkout, run `npm ci --prefix practice` first.

```sh
npm run dev --prefix practice -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the comparison](http://127.0.0.1:5173/07-css-framework-comparison/) and choose a dashboard. Switch versions in its header. Each link loads a separate page with the same sample data. Switching resets the form and open details. Stop Vite with Ctrl+C.

| Version   | Markup                           | Styles                         |
| --------- | -------------------------------- | ------------------------------ |
| Plain CSS | [plain.html](plain.html)         | [index.css](index.css)         |
| Bootstrap | [bootstrap.html](bootstrap.html) | [bootstrap.css](bootstrap.css) |
| Tailwind  | [tailwind.html](tailwind.html)   | [tailwind.css](tailwind.css)   |

All three use [the same palette](palette.css) and [local email validation](validation.js). Vite and the Pages build compile the source styles in the table directly.

See the [comparison guide](../../docs/guides/css-framework-comparison.md) for matching Flexbox rules and measured results.

## Dashboard previews

Open the [comparison page](index.html) through Vite. Each screenshot shows the same 1440 × 1000 viewport. Select a preview to view it at full size.

### Plain CSS

[![Plain CSS workshop dashboard with booking totals, three session cards and an email check](./screenshots/plain.png)](./screenshots/plain.png)

### Bootstrap

[![Bootstrap workshop dashboard with booking totals, three session cards and an email check](./screenshots/bootstrap.png)](./screenshots/bootstrap.png)

### Tailwind

[![Tailwind workshop dashboard with booking totals, three session cards and an email check](./screenshots/tailwind.png)](./screenshots/tailwind.png)

## Verification

```sh
npm run test:frameworks --prefix practice
npm run build:project --prefix practice -- frameworks
npm run test:publishing --prefix practice
```

The isolated build writes the landing page, three dashboards and their assets to `practice/dist/07-css-framework-comparison/`.
