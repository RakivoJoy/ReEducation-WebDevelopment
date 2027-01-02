import { lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

const folders = { exercise: 'exercises', practice: 'practice' }
const entryPoints = { static: null, javascript: 'main.js', react: 'main.jsx' }

function scaffold() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { 'dry-run': { type: 'boolean' }, test: { type: 'boolean' } },
  })
  const [type, slug, technology] = positionals
  if (positionals.length !== 3 || !Object.hasOwn(folders, type)) {
    throw new Error(
      'Usage: node scripts/new-project.mjs [--dry-run] [--test] <exercise|practice> <slug> <static|javascript|react>',
    )
  }
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    /^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/.test(slug)
  ) {
    throw new Error('Use a slug with lowercase ASCII letters, digits and internal hyphens.')
  }
  if (!Object.hasOwn(entryPoints, technology))
    throw new Error('Unknown technology. Choose static, javascript or react.')

  const parent = folders[type]
  if (!lstatSync(parent).isDirectory()) throw new Error(`Expected a regular directory: ${parent}`)
  const target = join(parent, slug)
  if (readdirSync(parent).some((name) => name.toLowerCase() === slug)) {
    throw new Error(`${target} already exists.`)
  }

  const title = slug.replaceAll('-', ' ').replace(/^./, (letter) => letter.toUpperCase())
  const entry = entryPoints[technology]
  const heading = `<h1>${title}</h1>`
  const content = technology === 'react' ? '<div id="root"></div>' : heading
  const script = entry ? `\n  <script type="module" src="./${entry}"></script>` : ''
  const testCommand = values.test
    ? `\nRun the smoke test from the repository root with \`npm test -- ${parent}/${slug}/page.test.mjs\`.\n`
    : ''
  const files = {
    'README.md': `# ${title}\n\nOpen \`index.html\` from a local HTTP server or preview it with \`npm exec -- vite ${parent}/${slug}\` from the repository root.${testCommand}\n`,
    'index.html': `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${title}</title>\n  <link rel="stylesheet" href="./styles.css">\n</head>\n<body>\n  <main>${content}</main>${script}\n</body>\n</html>\n`,
    'styles.css':
      'body {\n  margin: 2rem auto;\n  padding-inline: 1rem;\n  max-width: 60rem;\n  font-family: system-ui, sans-serif;\n}\n',
  }
  if (technology === 'javascript') files[entry] = '// Add project behavior here.\n'
  if (technology === 'react') {
    files[entry] =
      `import React from 'react'\nimport { createRoot } from 'react-dom/client'\n\ncreateRoot(document.getElementById('root')).render(${heading})\n`
  }
  if (values.test) {
    files['page.test.mjs'] =
      `import { readFileSync } from 'node:fs'\nimport { JSDOM } from 'jsdom'\nimport { expect, test } from 'vitest'\n\ntest('provides a main landmark', () => {\n  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')\n  const { document } = new JSDOM(html).window\n  expect(document.querySelector('main')).not.toBeNull()\n})\n`
  }

  if (!values['dry-run']) {
    mkdirSync(target)
    try {
      for (const [file, text] of Object.entries(files))
        writeFileSync(join(target, file), text, { flag: 'wx' })
    } catch (error) {
      rmSync(target, { recursive: true })
      throw error
    }
  }
  for (const file of Object.keys(files)) console.log(`${parent}/${slug}/${file}`)
}

try {
  scaffold()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
