# Generate and maintain DocFX documentation

This site publishes Markdown, navigation and [Mermaid diagrams](mermaid.md). The React application runs independently. The [frontend comments guide](frontend-comments.md) covers source documentation for the editor. This configuration has no API metadata step.

## Build and preview

Use the .NET 10 SDK for this workflow. Run these commands from the repository root. The local tool manifest in `.config/dotnet-tools.json` pins DocFX.

```powershell
dotnet tool restore
dotnet docfx docfx.json
dotnet docfx serve docs/_site
```

Check the build output for warnings and errors. Open [the local site](http://localhost:8080), open **Learning with AI - EALC** and check the diagrams, links and sidebar. Stop the server with Ctrl+C. A successful build verifies page generation. The browser renders Mermaid separately.

## One introduction, three reading experiences

### GitHub

GitHub renders the root README as Markdown. Open **Practice projects** or **Exercises** to browse the deployed catalogues.

### Standalone DocFX

DocFX expands the README include in `docs/index.md` and applies the modern template and local CSS. Even in a local preview, both catalogue links open the deployed versions.

### Combined Pages

`practice/publishing/pages.js` copies the DocFX output and edits the copy of `index.html`. Enabled practice and exercise entries replace the deployed links with local catalogue headings and demo links. Empty categories disappear.

The browser applies CSS, responds to theme changes and renders Mermaid. Changing a publication flag requires a rebuild. Refreshing a running browser alone cannot add a project.

## Publish practice examples

Edit `publish.json` in the repository root. Each key under `practice` or `exercises` is a registered folder name. This example selects React, the simulator and two garage exercises.

```json
{
  "practice": {
    "01-html-css": false,
    "02-javascript-basic": false,
    "02-javascript": false,
    "03-react": true,
    "04-Idle-Garage-Simulator": true
  },
  "exercises": {
    "01-garage-flexbox": true,
    "02-garage-grid": true
  },
  "apps": {}
}
```

- Set a flag to `true` to include the example. Use JSON booleans without quotes.
- Set it to `false` or remove the entry to remove the route, its files and its links on the next successful deployment. The repository and any previously downloaded copies remain public or available to their owners.
- Empty both `practice` and `exercises` with `{}` for documentation alone. Keep `PUBLISH_DOCFX` enabled so the deployment replaces the previous site.
- Unknown enabled names and enabled apps stop the build. Register new Vite pages in `titles` in `practice/publishing/selection.js` and test their relative assets before enabling them.

The local launcher is `practice/index.html`. Pages generates its own launcher and homepage links from enabled titles. Preserve the exact case of `practice/04-Idle-Garage-Simulator/`. Run `npm run test:publishing` from `practice/` to verify the manifest and generated routes.

### Register a static exercise

Add the folder name to `exercises` in `practice/publishing/selection.js`. Use a numbered folder such as `03-photo-gallery`. The prefix before the first hyphen supplies the exercise number. Entries follow registry order. Supply a trusted plain-text `title`, a short `description` of the layout or interaction, an `html` filename and a `stylesheet` filename. Match case and accents exactly. Keep the stylesheet beside the HTML and link it by filename.

| Source under exercises | Output under dist/pages/exercises | Adjacent stylesheet |
| --- | --- | --- |
| `01-garage-flexbox/övning1.html` | `01-garage-flexbox/index.html` | `garage-flex.css` |
| `02-garage-grid/övning2.html` | `02-garage-grid/index.html` | `garage-grid.css` |
| `03-web-quality/övning3.html` | `03-web-quality/index.html` | `övning3.css` |

The builder copies only those two files per exercise. PDFs, previews and READMEs stay in the repository. Add selection and output tests in `practice/tests/publishing.test.js` and `practice/tests/pages.test.js` before enabling a new folder. Extend the builder and tests first if a page needs more assets.

The builder creates `exercises/index.html` and copies the shared practice stylesheet to `exercises/styles.css` when any exercise is enabled. The homepage heading opens this catalogue. Direct links still open individual exercises. Every link is relative so the same output works under the repository path.

Exercise README links to live demos and catalogues are maintained by hand. Remove them when their routes are disabled and restore them when re-enabled. Keep the root README catalogue links together in their own paragraph. Remove a link when its last demo is disabled and restore it when re-enabled. If the deployment URL changes, update the matcher in `pages.js` and its test together. Without a matching paragraph the builder appends listings at the end of the article.

Keep a **Concepts learned** section in each exercise README. Connect each [Mermaid diagram](mermaid.md) to actual selectors and HTML order, describe what changes during a reversible DevTools experiment and identify any differences from the assignment. Keep the PDF link and rendered example alongside these notes.

### Preview the combined site

Use Node 24 and the .NET 10 SDK. Stop any running Vite server before a clean install on Windows. From the repository root run the following commands.

```powershell
dotnet tool restore
npm ci --prefix practice
dotnet docfx docfx.json
node practice/publishing/build.js
dotnet docfx serve dist/pages
```

Open [the preview](http://localhost:8080/). Compare **Practice projects** and **Exercises** with your actual flags. The example above enables React, but the repository currently leaves React disabled. Open the Exercises heading, check the numbered descriptions and follow the link back home. Follow each garage link and verify its stylesheet loads. Stop with Ctrl+C. After a flag change, rerun the last two commands. A disabled garage should return 404. Each section disappears when its last entry is disabled.

## GitHub Actions

| Workflow | Trigger | Evidence |
| --- | --- | --- |
| Verify | PR opened, reopened, updated or labelled | Available lint, typecheck and build scripts |
| Verify | PR with `run-tests`, manual run or nightly on the default branch | Vitest output for each project with a test script |
| DocFX | PR with `gen-docfx`, manual run or push to main | Combined build and downloadable `webdevelopment-docfx` documentation artifact |

Adding a label reruns the checks selected by the current labels. Removing one does not start a run. The downloadable artifact contains only DocFX output. A human reviews and merges the latest revision. Each push to `main` rebuilds the combined site and runs Vitest. Deployment requires both steps to pass, GitHub Actions as the Pages source and `PUBLISH_DOCFX` set to `true`. Manual runs and PRs never deploy.

The build replaces the generated `dist/pages` directory. Keep source files elsewhere. The local Vite launcher still shows every example. Never put secrets in frontend files.

## Maintain the site

1. Put new guides under `docs/guides/` and register each page in `docs/guides/toc.yml`. Use `docs/toc.yml` for top navigation.
2. Link to source Markdown with relative paths. The content list in `docfx.json` includes the README, working agreement and ICE template so their links resolve. Review that list before publishing. Backlogs are excluded by default.
3. Edit the root `README.md` to update the homepage and its diagram. DocFX expands the include in `docs/index.md` on each build and resolves links relative to the README. The Pages build adds **Live examples** and **Exercises** independently.
4. Edit `docs/theme/public/main.css` for DocFX. Keep the overlay last in `docfx.json`. Check the heading selectors when renaming Projects or the main title. The local launcher and generated catalogues use `practice/styles.css` and follow the system theme independently of the DocFX switcher.
5. From `practice/`, run `npm run test:publishing`. Rebuild both outputs and check the actual homepage under the repository path. Expect each enabled listing once before Quick start. Check **Contributing** lands at [Verification scope](development-workflow.md#verification-scope). Check Tab focus, narrow tables and the eight-step diagram in both themes.
6. Rebuild and record the result in the documentation ticket. Edit the sources only. The generated `docs/_site/` directory is ignored by Git.

## Add an image to a guide

Ask for explicit permission before taking screenshots. Describe the capture and storage location first. Keep unrelated windows, personal information and secrets out of the image.

Save approved images under `docs/guides/images/`. Use a descriptive filename and meaningful alternative text. For example, `![Keyboard focus on the course filter](images/course-filter-focus.png)`. Commit the image with the article and check the preview.
