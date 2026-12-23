# Desktop Lighthouse runs

Chrome 159 (headless), Lighthouse CLI 13.9.1, 23 December 2026. All four runs used the same local URL and Desktop navigation settings. Raw JSON stays local and may contain images.

| UTC | Local report | Accessibility | SEO | Observation |
| --- | --- | ---: | ---: | --- |
| 11:56:09 | 01-baseline.json | 53 | 80 | Missing title, language, main landmark and description. Sidebar contrast failed. |
| 11:57:23 | 02-semantic-html.json | 90 | 100 | Only contrast failed the audit. Tab still skipped every space. |
| 11:58:15 | 03-accessibility.json | 100 | 100 | Sidebar contrast passed after the text color changed. |
| 11:59:51 | 04-final.json | 100 | 100 | Repeat run confirmed both scores. |

Chrome keyboard checks reached Karta, Info and spaces 1–4 in both directions. Each had a 4px outline. Enter opened each status and Space closed it. The accessibility tree identified 3 as free and 1, 2 and 4 as occupied.

## Repeat after a change

Start the server from the [exercise README](../README.md). In a second PowerShell terminal at the repository root, use the per-user Lighthouse installation. A timestamp keeps previous reports intact.

```powershell
$cli = "$env:LOCALAPPDATA\Programs\web-quality-tools\node_modules\.bin\lighthouse.cmd"
$file = "exercises/03-web-quality/reports/$(Get-Date -Format yyyyMMdd-HHmmss).json"
& $cli 'http://localhost:8080/%C3%B6vning3.html' --preset=desktop --only-categories=accessibility,seo --chrome-flags="--headless" --output=json --output-path=$file
```

For the learner review, use the [DevTools checkpoint](../../../docs/guides/web-quality-checkpoint.md).
