---
_lang: en
description: Follow SmartParking from publish.json into the assembled site, inspect its browser files locally, and see which GitHub Actions checks allow deployment.
---

# From manifest to GitHub Pages

A dashboard can work locally and still be missing from the live site. To find out why, follow one file through three decisions. **Was it selected? Was it copied? Was that build deployed?**

## 1. Select the project

Previously a boolean in `publish.json` enabled an exercise whose title and file list lived in JavaScript. Adding an exercise meant editing both places. Now the exercise object supplies the complete registration. The folder key determines the URL, `enabled` selects it, and `title` and `description` supply the catalogue text.

Look at `04-smartparking-dashboard` in the root manifest. Predict what happens if `plain.html` is listed but `plain.css` is missing from `assets`. Would the build notice?

## 2. Assemble the site

```mermaid
flowchart TD
    Docs["DocFX builds docs/_site"] --> Check["Check generated links"]
    Check --> Start["Start the publisher"]
    Config["publish.json"] --> Validate["Validate entries and files"]
    Start --> Validate
    Validate -->|Invalid| Stop["Stop before replacing output"]
    Validate -->|Valid| Copy["Copy docs into dist/pages"]
    Copy --> Practice["Build selected practice pages"]
    Practice --> Exercises["Copy declared exercise files"]
    Exercises --> Site["Write catalogues and update homepage"]
```

The practice and exercise steps use different strategies. Practice projects can need Vite to transform imports and bundle code. SmartParking already has browser-ready files. Its `html` entry becomes `index.html`, and the publisher copies each declared asset at its relative path. The Tailwind stylesheet must already exist in `generated/`.

A **listed but missing** stylesheet fails validation. An **unlisted** stylesheet can slip through. The publisher does not crawl HTML to discover dependencies. The Plain page can open while its stylesheet request returns 404. That is why a successful build still needs a browser check.

## Inspect the result locally

After [setup](docfx.md#build-and-preview), run these commands from the repository root in PowerShell. Assembly replaces the generated `dist/pages/` folder.

```powershell
npm run test:links
node scripts/publishing/build.js
$demo = 'dist/pages/exercises/04-smartparking-dashboard'
Test-Path "$demo/index.html"
Test-Path "$demo/plain.html"
Test-Path "$demo/generated/tailwind.css"
Test-Path "$demo/docs/final-quiz.md"
```

Expect three true results followed by false. The quiz stays in the repository. A preview image can still appear under the dashboard folder because DocFX copies it independently for the homepage.

[Preview the combined site](docfx.md#preview-the-combined-site), open Exercises and switch from Tailwind to Plain CSS. In the browser network panel, check that `plain.css` loads from the dashboard folder. If the route is absent, check `enabled` and rebuild. Refreshing alone cannot change the manifest used for the last build.

## 3. Decide whether to deploy

| GitHub event | What a successful DocFX job produces |
| --- | --- |
| Pull request with `gen-docfx` or a manual run | A combined build for verification and a downloadable `webdevelopment-docfx` artifact containing only `docs/_site/` |
| Push to main | The same checks plus the full test suite. With `PUBLISH_DOCFX` set to `true`, the workflow also uploads `dist/pages/` and the deployment job publishes it. |

The downloadable documentation artifact lacks the live demos by design. The [change-aware test matrix](change-aware-testing.md) helps review a branch, while the main deployment has its own full test gate. Neither a local build nor a label publishes your work.

For a new exercise, follow the [registration example](docfx.md#register-a-static-exercise). For the three output directories, revisit [one root package](root-tooling.md).
