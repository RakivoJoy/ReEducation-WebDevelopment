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

To repeat the audit in Chrome, follow the [DevTools checkpoint](../../../docs/guides/web-quality-checkpoint.md).

To save another JSON report with the per-user Lighthouse CLI installation, keep the local server running. In PowerShell at the repository root, run the following and paste the garage’s full HTTP address from Chrome when prompted. A timestamp keeps previous reports intact.

```powershell
$url = Read-Host 'Local HTTP address of the garage'
$cli = "$env:LOCALAPPDATA\Programs\web-quality-tools\node_modules\.bin\lighthouse.cmd"
$file = "exercises/03-web-quality/reports/$(Get-Date -Format yyyyMMdd-HHmmss).json"
& $cli $url --preset=desktop --only-categories=accessibility,seo --chrome-flags="--headless" --output=json --output-path=$file
```

Stop the local server when finished.
