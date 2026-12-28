import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { dashboardPlugins } from '../../practice/07-css-framework-comparison/dashboard-plugins.js'
import { projects, dashboardPages } from '../../practice/projects.js'
import { exercises, selectedExercises, selectedPages, titles } from './selection.js'

/** Build each page in isolation so disabled pages cannot leave shared bundles behind. */
export async function buildPage(name, outDir) {
  const root = join(import.meta.dirname, '../..', 'practice', name)
  if (name === '02-javascript-basic') {
    // Preserve the classic script and its file:// behaviour.
    mkdirSync(outDir, { recursive: true })
    for (const file of ['index.html', 'styles.css', 'filter.js']) {
      copyFileSync(join(root, file), join(outDir, file))
    }
    return
  }
  const dashboard = name === projects.frameworks
  await build({
    root,
    configFile: false,
    publicDir: false,
    base: './',
    plugins: dashboard ? dashboardPlugins() : [react()],
    logLevel: 'warn',
    build: {
      outDir,
      emptyOutDir: false,
      rolldownOptions: dashboard ? { input: dashboardPages.map((file) => join(root, file)) } : {},
    },
  })
}

/** Create a fresh Pages artifact under dist/pages and leave the DocFX output intact. */
export async function assemble(docs, workspace, config) {
  const names = selectedPages(config)
  const site = join(workspace, 'dist', 'pages')
  const home = readFileSync(join(docs, 'index.html'), 'utf8')
  rmSync(site, { recursive: true, force: true })
  cpSync(docs, site, { recursive: true })
  const exerciseNames = selectedExercises(config)
  if (names.length) await buildPractice(site, names)
  const entries = []
  for (const name of exerciseNames) {
    const { html, assets, title, description } = exercises[name]
    const source = join(workspace, 'exercises', name)
    const output = join(site, 'exercises', name)
    mkdirSync(output, { recursive: true })
    copyFileSync(join(source, html), join(output, 'index.html'))
    for (const asset of assets) cpSync(join(source, asset), join(output, asset))
    const number = name.split('-')[0]
    entries.push(`<li><a href="./${name}/">${number} — ${title}</a><p>${description}</p></li>`)
  }
  if (entries.length) {
    writeCatalogue(join(site, 'exercises'), 'Exercises', entries.join(''))
  }
  const dom = new JSDOM(home)
  const deployed = 'https://rakivojoy.github.io/ReEducation-WebDevelopment/'
  let changed = false
  for (const [path, enabled] of [
    ['practice/', names.length],
    ['exercises/', exerciseNames.length],
  ]) {
    const anchors = dom.window.document.querySelectorAll(`article a[href="${deployed}${path}"]`)
    for (const anchor of anchors) {
      if (enabled) anchor.setAttribute('href', path)
      else anchor.replaceWith(...anchor.childNodes)
      changed = true
    }
  }
  if (changed) writeFileSync(join(site, 'index.html'), dom.serialize())
  dom.window.close()
}

/** Build only the selected projects and their catalogue. */
async function buildPractice(site, names) {
  const practice = join(site, 'practice')
  for (const name of names) {
    await buildPage(name, join(practice, name))
  }
  const entries = names.map((name) => `<li><a href="./${name}/">${titles[name]}</a></li>`)
  writeCatalogue(practice, 'Live examples', entries.join(''))
}

/** Keep each catalogue self-contained under its own relative URL. */
function writeCatalogue(folder, heading, entries) {
  copyFileSync(
    join(import.meta.dirname, '../..', 'practice', 'styles.css'),
    join(folder, 'styles.css'),
  )
  writeFileSync(
    join(folder, 'index.html'),
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${heading} | Frontend coursework</title>
  <link rel="stylesheet" href="./styles.css">
</head>
<body><main>
  <a href="../">Frontend coursework</a>
  <h1>${heading}</h1>
  <nav aria-label="${heading}"><ul>${entries}</ul></nav>
</main></body>
</html>`,
  )
}
