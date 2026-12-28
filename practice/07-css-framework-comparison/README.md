# Practice 07 · Workshop dashboard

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

All three use [the same palette](palette.css) and [local email validation](validation.js). Use Vite to compile the framework imports.

See the [comparison guide](../../docs/guides/css-framework-comparison.md) for matching Flexbox rules and measured results.

## Verification

```sh
npm run test:frameworks --prefix practice
npm run build:project --prefix practice -- frameworks
npm run test:publishing --prefix practice
```

The isolated build writes the landing page, three dashboards and their assets to `practice/dist/07-css-framework-comparison/`.
