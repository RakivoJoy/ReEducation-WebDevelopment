import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { exercises, selectedExercises, selectedPages, titles } from './selection.js'

/** Build each page in isolation so disabled pages cannot leave shared bundles behind. */
export async function buildPage(name, outDir) {
  const root = join(import.meta.dirname, '..', name)
  if (name === '02-javascript-basic') {
    // Preserve the classic script and its file:// behaviour.
    mkdirSync(outDir, { recursive: true })
    for (const file of ['index.html', 'styles.css', 'filter.js']) {
      copyFileSync(join(root, file), join(outDir, file))
    }
    return
  }
  await build({
    root,
    configFile: false,
    publicDir: false,
    base: './',
    plugins: [react()],
    logLevel: 'warn',
    build: { outDir, emptyOutDir: false },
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
  if ((names.length || exerciseNames.length) && !home.includes('</article>')) {
    throw new Error('Missing DocFX homepage article')
  }
  let section = names.length ? await buildPractice(site, names) : ''
  const links = []
  const entries = []
  for (const name of exerciseNames) {
    const { html, stylesheet, title, description } = exercises[name]
    const source = join(workspace, 'exercises', name)
    const output = join(site, 'exercises', name)
    mkdirSync(output, { recursive: true })
    copyFileSync(join(source, html), join(output, 'index.html'))
    copyFileSync(join(source, stylesheet), join(output, stylesheet))
    links.push(`<li><a href="exercises/${name}/">${title}</a></li>`)
    const number = name.split('-')[0]
    entries.push(`<li><a href="./${name}/">${number} — ${title}</a><p>${description}</p></li>`)
  }
  if (links.length) {
    writeCatalogue(join(site, 'exercises'), 'Exercises', entries.join(''))
    section += `<h2 id="exercises"><a href="exercises/">Exercises</a></h2><ul>${links.join('')}</ul>`
  }
  // Replace the deployed catalogue paragraph with links relative to this build.
  const deployedLink =
    /<a href="https:\/\/rakivojoy\.github\.io\/ReEducation-WebDevelopment\/(?:(?:practice|exercises)\/)?">[^<]*<\/a>/
  const invitation = new RegExp(`<p>${deployedLink.source}(?:[^<]*${deployedLink.source})?</p>`)
  const result = invitation.test(home)
    ? home.replace(invitation, section)
    : home.replace('</article>', section + '</article>')
  writeFileSync(join(site, 'index.html'), result)
}

/** Build the practice launcher and return its homepage section. */
async function buildPractice(site, names) {
  const practice = join(site, 'practice')
  for (const name of names) {
    await buildPage(name, join(practice, name))
  }
  const list = (base) =>
    names.map((name) => `<li><a href="${base}/${name}/">${titles[name]}</a></li>`).join('')
  writeCatalogue(practice, 'Live examples', list('.'))
  return `<h2 id="live-examples"><a href="practice/">Practice projects</a></h2><ul>${list('practice')}</ul>`
}

/** Keep each catalogue self-contained under its own relative URL. */
function writeCatalogue(folder, heading, entries) {
  copyFileSync(join(import.meta.dirname, '..', 'styles.css'), join(folder, 'styles.css'))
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
