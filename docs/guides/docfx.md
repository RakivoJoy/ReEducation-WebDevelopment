# Generate and maintain DocFX documentation

This site publishes Markdown, navigation and [Mermaid diagrams](mermaid.md). The React application runs independently. The [frontend comments guide](frontend-comments.md) covers source documentation for the editor. This configuration has no API metadata step.

## Build and preview

Use the .NET 10 SDK and Node 24.15 or later in the Node 24 series. Run these commands from the repository root. The local tool manifest in `.config/dotnet-tools.json` pins DocFX.

```powershell
dotnet tool restore
npm ci
npm run test:links
dotnet docfx serve docs/_site
```

Check the build output for warnings and errors. Open [the local site](http://localhost:8080), open **Learning with AI - EALC** and check the diagrams, links and sidebar. Stop the server with Ctrl+C. A successful build verifies page generation. The browser renders Mermaid separately.

### Verify all links after every build

Run `npm run test:links` from the repository root to generate the site and check it. The DocFX workflow runs the same Vitest command before packaging and requires a generated manifest. The regular GitHub Vitest job and `npm run test:publishing` run Markdown and fixture checks without requiring .NET. They also check the site when a manifest is present. One integration test checks HTML and navigation from the current manifest so stale HTML cannot satisfy a link. Another checks all tracked and non-ignored untracked Markdown, including backlogs and archived notes. Both check local paths, filename case, images and heading fragments. Failures identify the source and destination.

The default checks work offline after package restore. On a trusted branch, run the following command to also check public HTTP responses, following redirects. Set `CHECK_PREVIEWS` instead to test loopback URLs while preview servers are running. Historical preview ports in archived notes may be unavailable.

```powershell
$env:CHECK_EXTERNAL = '1'
try { npm run test:links } finally { Remove-Item Env:CHECK_EXTERNAL }
```

Record build warnings, test results and any unavailable URLs. Distinguish network failures from confirmed missing pages.

## One introduction, three reading experiences

### GitHub

GitHub renders the root README as Markdown. Open **Practice Experiments** or **Exercises** to browse the deployed catalogues, or follow a project link directly.

### Standalone DocFX

DocFX expands the README include in `docs/index.md` and applies the modern template and local CSS. Even in a local preview, both catalogue links open the deployed versions.

### Combined Pages

`scripts/publishing/pages.js` copies the DocFX output and edits the copy of `index.html`. Links to enabled catalogues and demos become relative to the preview. Disabled destinations keep their text or image without a link. See [which index files a rebuild replaces](publishing-pipeline.md#which-index-files-does-a-rebuild-replace).

The browser applies CSS, responds to theme changes and renders Mermaid. Changing a publication flag requires a rebuild. Refreshing a running browser alone cannot add a project.

## Publish practice examples

Edit `publish.json` in the repository root. This complete example selects React and both SmartParking pages. To keep other projects, merge just the desired entries into the existing sections.

```json
{
  "practice": {
    "03-react": true
  },
  "exercises": {
    "04-smartparking-dashboard": {
      "enabled": true,
      "title": "SmartParking dashboard",
      "description": "Compare Tailwind and plain CSS while repairing a faulty charging station.",
      "html": "index.html",
      "assets": [
        "plain.html",
        "parking.svg",
        "plain.css",
        "mode.css",
        "mode.mjs",
        "repair.mjs",
        "generated/tailwind.css",
        "generated/tailwind.LICENSE"
      ]
    }
  },
  "apps": {}
}
```

- For practice, set a flag to `true` to include the example. Use JSON booleans without quotes.
- Set it to `false` or remove the entry to remove the route, its files and its links on the next successful deployment. The repository and any previously downloaded copies remain public or available to their owners.
- Empty both `practice` and `exercises` with `{}` for documentation alone. Keep `PUBLISH_DOCFX` enabled so the deployment replaces the previous site.
- Unknown enabled names and enabled apps stop the build. Register a title and description in `practiceEntries` in `scripts/publishing/selection.js` and test relative assets before enabling a new practice page. Add each published demo to the root README using its catalogue title.

The local launcher is `practice/index.html`. Pages generates its own catalogues from enabled titles. Preserve the exact case of `practice/04-Idle-Garage-Simulator/`. Run `npm run test:publishing` from the root to verify the manifest and generated routes.

### Register a static exercise

Use a numbered folder such as `05-gallery` under `exercises/`. Add one object under the matching key in `publish.json`. The number before the first hyphen appears beside the title. Object order determines catalogue order. Use plain text for both title and description.

Choose a top-level HTML file as `html`. The publisher writes it as `index.html`. List each other browser file once in `assets`, including stylesheets, scripts, fonts, icons and required licenses. Use forward slashes and exact case and accents. For a second page add its filename to the list and use relative links in both directions. A sibling link to a named entry preserves that filename too.

Build generated CSS first. For SmartParking, ship the compiled stylesheet and license shown above. Leave compiler inputs, tests, quizzes and assignments out. The homepage preview image is an independent DocFX resource.

Set `enabled` to false or omit the object to remove the demo on rebuild. Disabled entries still need valid metadata. For an invalid manifest check boolean types, duplicate destinations and reserved index.html. For missing files check paths relative to the exercise folder and rebuild generated dependencies. Symlinks and parent paths are rejected. After a successful build check the browser network panel for undeclared files.

The builder creates `exercises/index.html` and copies the shared practice stylesheet to `exercises/styles.css` when any exercise is enabled. The Exercises link opens this catalogue. Every link is relative so the same output works under the repository path.

Exercise README links to live demos and catalogues are maintained by hand. Remove them when their routes are disabled and restore them when re-enabled. In the root README, the links can appear in lists, tables or paragraphs. Keep the full deployed URLs with trailing slashes. If the deployment URL changes, update `pages.js` and its tests. Check GitHub links separately when disabling a whole category.

Keep a **Concepts learned** section in each exercise README. Connect each [Mermaid diagram](mermaid.md) to actual selectors and HTML order, describe what changes during a reversible DevTools experiment and identify any differences from the assignment. Keep the PDF link and rendered example alongside these notes.

### Preview the combined site

Use Node 24 and the .NET 10 SDK. Stop any running Vite server before a clean install on Windows. From the repository root run the following commands.

```powershell
dotnet tool restore
npm ci
npm run test:links
node scripts/publishing/build.js
dotnet docfx serve dist/pages
```

Open [the preview](http://localhost:8080/). Compare **Practice Experiments** and **Exercises** with your actual flags. The example above enables React, but the repository currently leaves React disabled. Follow the Exercises link, check the numbered descriptions and follow the link back home. Open `/exercises/04-smartparking-dashboard/`, switch to `plain.html` and back, and check `generated/tailwind.css` under that folder. Stop with Ctrl+C. After a flag change, rerun the last two commands. A disabled demo should return 404. Restore the original manifest entries and rebuild after experimenting. Disabling the last entry removes the catalogue route and leaves its description unlinked.

## GitHub Actions

| Workflow | Trigger | Evidence |
| --- | --- | --- |
| Verify | PR opened, reopened, updated or labelled | Available lint, typecheck and build scripts |
| Verify | Feature pushes and PRs | Affected projects and aggregate Vitest status |
| Verify | PR with `run-tests`, manual run or nightly on the default branch | Full suite |
| DocFX | PR with `gen-docfx`, manual run or push to main | Combined build and downloadable `webdevelopment-docfx` documentation artifact |

Adding a label reruns the checks selected by the current labels. Removing one does not start a run. The downloadable artifact contains only DocFX output. A human reviews and merges the latest revision. Each push to `main` rebuilds the combined site and runs Vitest. Deployment requires both steps to pass, GitHub Actions as the Pages source and `PUBLISH_DOCFX` set to `true`. Manual runs and PRs never deploy.

The build replaces the generated `dist/pages` directory. Keep source files elsewhere. The local Vite launcher still shows every example. Never put secrets in frontend files.

## Maintain the site

1. Keep reusable guides in `docs/guides/`. Put project guides in the owning practice or exercise folder, using its local `docs/` folder when present. Keep comparisons across practice projects in `practice/`. Register published pages in `docs/guides/toc.yml` and use `docs/toc.yml` for top navigation.
2. Link to source Markdown with relative paths. For project pages, list the specific filenames in `docfx.json` with their source directory in `src`. Use `dest` to preserve published URLs such as `docs/guides/css-framework-comparison.html`. This keeps documentation separate from selectable live demos. Leave private notes, quizzes and backlogs out of the site unless explicitly selected.
3. Edit the root `README.md` to update the homepage and its diagram. DocFX expands the include in `docs/index.md` on each build and resolves links relative to the README. The EALC mark is a static image at `docs/guides/images/ealc.svg`, registered in `docfx.json`.
4. Edit `docs/theme/public/main.css` for DocFX. Keep the overlay last in `docfx.json`. Check CSS selectors and menu fragments when renaming Highlights, Catalogue or the main title. The local launcher and generated catalogues use `practice/styles.css` and follow the system theme independently of the DocFX switcher.
5. Keep **View on GitHub** in the README introduction. Its visible text names the link and the DocFX Bootstrap icon is decorative. The homepage metadata in `docs/index.md` sets the author footer. After a template update check that `docs/theme/public/main.js` still finds the theme control and outline. Test Enter, Space and Escape on the theme menu.
6. Run `npm run test:links` to regenerate the homepage and check the repository and author destinations. Run `node scripts/publishing/build.js` and compare the two homepages. Tab from the introduction through the project links to **RakivoJoy on GitHub**, then reverse direction with Shift+Tab. Check visible focus at 320 px and desktop width in light and dark themes.
7. From the root, run `npm run test:publishing`. Rebuild both outputs and check the actual homepage under the repository path. Expect one link per enabled catalogue and no appended demo lists. Check **Contributing** lands at [Verification scope](development-workflow.md#verification-scope). Check Tab focus, narrow tables and the eight-step diagram in both themes.
6. Rebuild and record the result in the documentation ticket. Edit the sources only. The generated `docs/_site/` directory is ignored by Git.

## Add an image to a guide

Ask for explicit permission before taking screenshots. Describe the capture and storage location first. Keep unrelated windows, personal information and secrets out of the image.

Save approved images under `docs/guides/images/`. Use a descriptive filename and meaningful alternative text. For example, `![Keyboard focus on the course filter](images/course-filter-focus.png)`. Commit the image with the article and check the preview.
