# Exercise 04 — SmartParking dashboard

Compare the same garage dashboard in plain CSS and Tailwind CSS. Tailwind is the planned course submission. Both pages work directly with Live Server.

- [Assignment in English](exercise04.md)
- [Original Swedish PDF](assignment.pdf)
- [Proposed backlog](backlog/dashboard-backlog.md)
- [Initial quiz and predictions](initial-quiz.md)
- [Practice 07 comparison controls](../../practice/07-css-framework-comparison/README.md)
- [Tailwind quiz and Grid prediction](tailwind-quiz.md)

## Preview and build

Serve the repository root with Live Server on port 5500. Open `http://127.0.0.1:5500/exercises/04-smartparking-dashboard/` for the Tailwind submission. The directory and `index.html` serve the same page. Use `plain.html` for personal comparison. Both pages use local styles and static sample data. With JavaScript enabled, choose **Mark as fixed** for space 14. **Close** or Escape keeps the report. **Confirm** clears it and sets the count to zero on this page. Reload to restore the sample.

Use **Plain CSS** and **Tailwind CSS** to switch pages, even with JavaScript disabled. The double underline marks the current page. With JavaScript enabled, choose **Classic**, **Midnight** or **Framework defaults** from **Appearance**. Midnight is the default, including without JavaScript. Classic uses `?palette=classic` for the light design. Framework defaults uses `?style=defaults` and shows browser styles with accessibility safeguards on Plain or the stock palette with utility layout on Tailwind. The URL keeps your choice across page switches and reloads. Select either palette directly to leave defaults.

Use Node 24.15 or later in the Node 24 series. From the repository root, install the locked practice tools on a fresh checkout, then build and test.

```powershell
npm ci --prefix practice
node exercises/04-smartparking-dashboard/build-styles.mjs
node --test exercises/04-smartparking-dashboard/dashboard.test.mjs
```

During development, rerun the build after changing classes in `index.html` or directives in `tailwind.css`. Live Server serves the result. Vite uses the same production build for delivery. Keep `generated/tailwind.css` and its license together. The Tailwind plugin scans only this dashboard, so utilities from Practice 07 cannot mask missing classes here. Edit the source files and regenerate the output.
