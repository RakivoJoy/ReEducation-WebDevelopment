# From manifest to GitHub Pages

Open the SmartParking dashboard and switch from Tailwind to Plain CSS. The browser asks for a second HTML page, then requests its stylesheet. Both requests must work on GitHub Pages, where the browser can see only the files we shipped.

That switch explains the change to `publish.json`. Previously, `"04-smartparking-dashboard": true` enabled the demo, but the publisher's JavaScript held the catalogue text and file list. Adding a page meant knowing where to edit the publisher. Today the **manifest** is the list of what to publish. One exercise entry describes both the catalogue listing and the files visitors need.

## Read the SmartParking entry

The key `04-smartparking-dashboard` matches the source folder under `exercises/`. The publisher uses that same name for the destination and takes `04` from it for the catalogue number.

| Field in `publish.json` | What it controls |
| --- | --- |
| `enabled` | Whether the exercise gets a catalogue entry and a live demo on this build |
| `title` and `description` | The link text and explanation on the Exercises page |
| `html` | The page to serve at the folder URL. The publisher writes it as `index.html`. |
| `assets` | Other files to copy, including the second HTML page, styles, scripts, icon and license |

For SmartParking the entry is already named `index.html`. In Exercise 01 the source is `övning1.html`. Both open at their folder URL because the publisher gives each entry the same destination filename.

## Follow one browser request back to its source

The arrows show what happens when you use the combined preview. All paths in the diagram are relative to the dashboard directory.

```mermaid
flowchart TD
    A["Open the dashboard"] --> B["index.html"]
    B -->|Load Tailwind styles| C["generated/tailwind.css"]
    B -->|Switch to Plain CSS| D["plain.html"]
    D -->|Load plain styles| E["plain.css"]
```

The manifest names all four files. The browser never reads that manifest. It follows the links in the HTML, which is why the difference between two similar mistakes matters.

- **Declared but missing** — Keep `plain.css` in `assets` and remove the source file. The publisher checks the list against the disk and stops before replacing the previous output.
- **Present but undeclared** — Leave the source file on disk and omit it from `assets`. Assembly can succeed because it checks only listed files. The browser opens `plain.html` and gets a 404 for `plain.css`.

The same rule applies to generated files. The Tailwind compiler must have produced `generated/tailwind.css` before assembly. Copying its source instructions would leave the browser without the compiled styles.

## Build a local copy

After [setup](docfx.md#build-and-preview), run these commands from the root. The first regenerates and checks the documentation. The second replaces the generated `dist/pages/` directory.

```powershell
npm run test:links
node scripts/publishing/build.js
```

`build.js` loads the manifest and calls `assemble` in `scripts/publishing/pages.js`. Follow the steps in order to see why editing the manifest and refreshing a browser is insufficient.

```mermaid
flowchart TD
    A["Validate manifest and enabled files"] --> B["Replace dist/pages with a copy of docs/_site"]
    B --> C["Build enabled practice demos"]
    C --> D["Copy enabled exercise files"]
    D --> E["Write the Exercises catalogue"]
    E --> F["Update catalogue links on the copied homepage"]
```

Practice demos can require Vite to bundle imports. The publisher builds them individually so a disabled demo cannot enter through a shared practice build. Exercises already contain browser-ready files. SmartParking contributes one entry page and eight assets, with nested paths preserved.

### Which index files does a rebuild replace?

Each build replaces the entire `dist/pages/` directory. For each category with enabled demos, `writeCatalogue` writes a complete HTML page and copies `practice/styles.css` beside it. An empty category gets no generated catalogue. Any edits you make inside the output directory disappear on the next build.

| Generated page | Where to make a lasting change |
| --- | --- |
| `dist/pages/practice/index.html` | Edit titles and descriptions in `practiceEntries` in `scripts/publishing/selection.js`. Choose demos in `publish.json`. |
| `dist/pages/exercises/index.html` | Edit the exercise entries in `publish.json`. The folder prefix supplies the number. |
| `dist/pages/index.html` | Edit the root README included by DocFX. The publisher adjusts catalogue and demo links in the copied homepage. |

The local Vite launcher at `practice/index.html` stays untouched. There is no source `exercises/index.html` to maintain. Change the shared catalogue markup in `scripts/publishing/pages.js` and keep the README link titles in sync with both lists.

The homepage in `docs/_site/` still links to deployed demos. In the combined copy, enabled destinations become relative links and disabled destinations keep their content without a link. A disabled exercise can still have a homepage screenshot because DocFX copies that resource independently.

### Verify what shipped

```powershell
$demo = 'dist/pages/exercises/04-smartparking-dashboard'
Test-Path "$demo/index.html"
Test-Path "$demo/plain.html"
Test-Path "$demo/plain.css"
Test-Path "$demo/generated/tailwind.css"
Test-Path "$demo/docs/final-quiz.md"
```

Expect four `True` results and one `False`. The quiz exists in the checkout but has no entry in the asset list. Now run `dotnet docfx serve dist/pages`. Open [the local dashboard](http://localhost:8080/exercises/04-smartparking-dashboard/), switch pages and check the Network panel for a successful `plain.css` request. Stop the server with Ctrl+C.

## What reaches GitHub Pages

An **artifact** is a bundle a workflow saves for later use. The DocFX workflow can create two different bundles from the same run.

| Bundle | Contents | Who uses it |
| --- | --- | --- |
| `webdevelopment-docfx` | `docs/_site/` | A reviewer downloading the guides |
| Pages artifact | `dist/pages/` | The deployment job publishing the guides and demos together |

A pull request with `gen-docfx` or a manual DocFX run builds the combined site but uploads only the documentation download. That explains why the downloaded archive can lack SmartParking even after successful assembly.

On a push to `main`, the workflow checks links, assembles the site and runs the full Vitest suite. When those steps succeed and `PUBLISH_DOCFX` is `true`, it uploads the Pages artifact. A separate deployment job then publishes that upload. The [Verify matrix](change-aware-testing.md) on your branch runs independently of this sequence.

## Trace the change in Git

Run `git show 20a6fd7 -- publish.json` to compare the four old flags with their full registrations. Commit `e87395c` added validation, `30c40c6` handled nested files and links back to a named entry, and `6c1718a` tested adding an exercise through the manifest alone. Use the [complete registration example](docfx.md#publish-practice-examples) when adding your own.
