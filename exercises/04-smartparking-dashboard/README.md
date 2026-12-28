# Exercise 04 — SmartParking dashboard

Compare the same garage dashboard in plain CSS and Tailwind CSS. Tailwind is the planned course submission. Both pages work directly with Live Server.

- [Assignment in English](exercise04.md)
- [Original Swedish PDF](assignment.pdf)
- [Proposed backlog](backlog/dashboard-backlog.md)
- [Initial quiz and predictions](initial-quiz.md)
- [Practice 07 comparison controls](../../practice/07-css-framework-comparison/README.md)
- [Tailwind quiz and Grid prediction](tailwind-quiz.md)

## Preview and build

Serve the repository root with Live Server on port 5500. Open `http://127.0.0.1:5500/exercises/04-smartparking-dashboard/` for the Tailwind submission. The directory and `index.html` serve the same page. Use `plain.html` for personal comparison. Both pages use local styles and static sample data. The repair action belongs to SP-05.

Use **Plain CSS** and **Tailwind CSS** to switch pages, even with JavaScript disabled. The double underline marks the current page. With JavaScript enabled, **Framework defaults** keeps the selected mode across links and reloads using `?style=defaults`. Plain shows browser styles with accessibility safeguards. Tailwind keeps its utility layout and uses its stock palette. Choose **Classic** (light) or **Midnight** (dark) under **Palette**. Midnight adds `palette=midnight` to the URL. Defaults disable the selector and remember its value across page changes and reloads. Clear the checkbox to restore the selected palette.

Use Node 24.15 or later in the Node 24 series. From the repository root, install the locked practice tools on a fresh checkout, then build and test.

```powershell
npm ci --prefix practice
node exercises/04-smartparking-dashboard/build-styles.mjs
node --test exercises/04-smartparking-dashboard/dashboard.test.mjs
```

During development, rerun the build after changing classes in `index.html` or directives in `tailwind.css`. Live Server serves the result. Vite uses the same production build for delivery. Keep `generated/tailwind.css` and its license together. The Tailwind plugin scans only this dashboard, so utilities from Practice 07 cannot mask missing classes here. Edit the source files and regenerate the output.
