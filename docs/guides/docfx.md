# Generate and maintain DocFX documentation

This site publishes Markdown, navigation and [Mermaid diagrams](mermaid.md). The React application runs independently. The [frontend comments guide](frontend-comments.md) covers source documentation for the editor. This configuration has no API metadata step.

## Build and preview

Use the .NET 10 SDK for this workflow. Run these commands from the repository root. The local tool manifest in `.config/dotnet-tools.json` pins DocFX.

```powershell
dotnet tool restore
dotnet docfx docfx.json
dotnet docfx serve docs/_site
```

Check the build output for warnings and errors. Open [the local site](http://localhost:8080), follow **Guides** to the EALC cycle and check the diagrams, links and sidebar. Stop the server with Ctrl+C. A successful build verifies page generation. The browser renders Mermaid separately.

## Publish practice examples

Edit `publish.json` in the repository root. Each key under `practice` is a folder name. For example, this configuration publishes only React.

```json
{
  "practice": {
    "01-html-css": false,
    "02-javascript-basic": false,
    "02-javascript": false,
    "03-react": true
  },
  "exercises": {},
  "apps": {}
}
```

- Set a flag to `true` to include the example. Use JSON booleans without quotes.
- Set it to `false` or remove the entry to remove the route, its files and its links on the next successful deployment. The repository and any previously downloaded copies remain public or available to their owners.
- Set `practice` to `{}` to publish documentation alone. Keep `PUBLISH_DOCFX` enabled so the update actually replaces the old site. Disabling deployment leaves the last site online.
- Only the four practice folders above are supported. Enabling an unknown page or an entry in the reserved `exercises` or `apps` sections stops the build. To support another Vite page, register its folder and title in `practice/publishing/selection.js`, add a build test in `practice/tests/pages.test.js` and check its relative assets before opting in.

### Preview the combined site

Use Node 24 and the .NET 10 SDK. Stop any running Vite server before a clean install on Windows. From the repository root run the following commands.

```powershell
dotnet tool restore
npm ci --prefix practice
dotnet docfx docfx.json
node practice/publishing/build.js
dotnet docfx serve dist/pages
```

Open [the preview](http://localhost:8080/) and follow **Live examples**. With the example configuration, only React appears. Open its filter and type `css` to see the CSS course. Stop with Ctrl+C. After a flag change, rerun the last two commands. With every flag off the homepage has no live examples section and the old example URLs return 404.

The build replaces the generated `dist/pages` directory. Keep source files elsewhere. The local Vite launcher still shows every example. Never put secrets in frontend files.

## Maintain the site

1. Put new guides under `docs/guides/` and register each page in `docs/guides/toc.yml`. Use `docs/toc.yml` for top navigation.
2. Link to source Markdown with relative paths. The content list in `docfx.json` includes the README, working agreement and ICE template so their links resolve. Review that list before publishing. Backlogs are excluded by default.
3. Edit the root `README.md` to update the homepage and its diagram. DocFX expands the include in `docs/index.md` on each build and resolves links relative to the README. The Pages build adds **Live examples** to the generated homepage when examples are enabled.
4. Rebuild and record the result in the documentation ticket. Edit the sources only. The generated `docs/_site/` directory is ignored by Git.

## Add an image to a guide

Ask for explicit permission before taking screenshots. Describe the capture and storage location first. Keep unrelated windows, personal information and secrets out of the image.

Save approved images under `docs/guides/images/`. Use a descriptive filename and meaningful alternative text. For example, `![Keyboard focus on the course filter](images/course-filter-focus.png)`. Commit the image with the article and check the preview.
