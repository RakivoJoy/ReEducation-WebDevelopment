import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { selectedPages, titles } from './selection.js'

/** Build each page in isolation so disabled pages cannot leave shared bundles behind. */
async function buildPage(name, outDir) {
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
  if (!names.length) return
  if (!home.includes('</article>')) throw new Error('Missing DocFX homepage article')
  const links = []
  for (const name of names) {
    await buildPage(name, join(site, 'practice', name))
    links.push(`<li><a href="practice/${name}/">${titles[name]}</a></li>`)
  }
  const section = `<h2 id="live-examples">Live examples</h2><ul>${links.join('')}</ul>`
  writeFileSync(join(site, 'index.html'), home.replace('</article>', section + '</article>'))
}
