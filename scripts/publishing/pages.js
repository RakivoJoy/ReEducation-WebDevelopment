import {
  lstatSync,
  copyFileSync,
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { JSDOM } from 'jsdom'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { dashboardPlugins } from '../../practice/07-css-framework-comparison/dashboard-plugins.js'
import { projects, dashboardPages, benchmarkPages } from '../../practice/projects.js'
import { selectedExercises, selectedPages, practiceEntries } from './selection.js'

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
  const pages = {
    [projects.frameworks]: dashboardPages,
    [projects['monorepo-efficiency']]: benchmarkPages,
  }[name]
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
      rolldownOptions: pages ? { input: pages.map((file) => join(root, file)) } : {},
    },
  })
}

function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

// Check every ancestor, including the exercises directory, before clearing output.
function checkFiles(workspace, name, { html, assets }) {
  for (const file of [html, ...assets]) {
    let path = workspace
    for (const part of ['exercises', name, ...file.split('/')]) {
      path = join(path, part)
      const info = lstatSync(path)
      if (info.isSymbolicLink()) throw new Error('Unexpected link in publish.json: ' + path)
    }
    if (!lstatSync(path).isFile()) throw new Error('Expected file in publish.json: ' + path)
  }
}

/** Create a fresh Pages artifact under dist/pages and leave the DocFX output intact. */
export async function assemble(docs, workspace, config) {
  const names = selectedPages(config)
  const exerciseNames = selectedExercises(config)
  for (const name of exerciseNames) checkFiles(workspace, name, config.exercises[name])
  const site = join(workspace, 'dist', 'pages')
  const home = readFileSync(join(docs, 'index.html'), 'utf8')
  rmSync(site, { recursive: true, force: true })
  cpSync(docs, site, { recursive: true })

  if (names.length) await buildPractice(site, names)
  const entries = []
  for (const name of exerciseNames) {
    const { html, assets, title, description } = config.exercises[name]
    const source = join(workspace, 'exercises', name)
    const output = join(site, 'exercises', name)
    mkdirSync(output, { recursive: true })
    copyFileSync(join(source, html), join(output, 'index.html'))
    if (html !== 'index.html' && linksToEntry(source, html, assets))
      copyFileSync(join(source, html), join(output, html))
    for (const asset of assets) {
      const destination = join(output, asset)
      mkdirSync(dirname(destination), { recursive: true })
      copyFileSync(join(source, asset), destination)
    }
    const number = name.split('-')[0]
    entries.push(catalogueItem(name, `${number} — ${title}`, description))
  }
  if (entries.length) {
    writeCatalogue(
      join(site, 'exercises'),
      'Exercises',
      'Explore frontend course assignments through interactive garage layouts, keyboard navigation and a parking dashboard built with different CSS approaches.',
      entries.join(''),
    )
  }
  const dom = new JSDOM(home)
  const deployed = 'https://rakivojoy.github.io/ReEducation-WebDevelopment/'
  let changed = false
  const demos = new Map([
    ['practice', names],
    ['exercises', exerciseNames],
  ])
  for (const anchor of dom.window.document.querySelectorAll(`article a[href^="${deployed}"]`)) {
    const path = anchor.getAttribute('href').slice(deployed.length)
    const match = /^(practice|exercises)\/(?:([\w-]+)\/)?$/.exec(path)
    if (!match) continue
    const [, section, name] = match
    const enabled = demos.get(section)
    if (name ? enabled.includes(name) : enabled.length) anchor.setAttribute('href', path)
    else anchor.replaceWith(...anchor.childNodes)
    changed = true
  }
  if (changed) writeFileSync(join(site, 'index.html'), dom.serialize())
  dom.window.close()
}

function linksToEntry(source, html, assets) {
  const base = new URL('https://example.org/course/')
  const target = new URL(html, base).pathname
  return assets
    .filter((file) => file.endsWith('.html'))
    .some((file) => {
      const dom = new JSDOM(readFileSync(join(source, file), 'utf8'), {
        url: new URL(file, base).href,
      })
      const linked = [...dom.window.document.links].some(
        (link) => link.origin === base.origin && link.pathname === target,
      )
      dom.window.close()
      return linked
    })
}

/** Build only the selected projects and their catalogue. */
async function buildPractice(site, names) {
  const practice = join(site, 'practice')
  for (const name of names) {
    await buildPage(name, join(practice, name))
  }
  const entries = names.map((name) => {
    const { title, description } = practiceEntries[name]
    return catalogueItem(name, title, description)
  })
  writeCatalogue(
    practice,
    'Practice Experiments',
    'Explore frontend experiments with course filters, responsive dashboards and interactive games. Compare how HTML, CSS and JavaScript shape each demo.',
    entries.join(''),
  )
}

function catalogueItem(name, title, description) {
  return `<li><a href="./${name}/">${escapeText(title)}</a><p>${escapeText(description)}</p></li>`
}

/** Keep each catalogue self-contained under its own relative URL. */
function writeCatalogue(folder, heading, description, entries) {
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
  <meta name="description" content="${description}">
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
