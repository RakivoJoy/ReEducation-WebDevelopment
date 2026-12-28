import { copyFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const root = import.meta.dirname
const require = createRequire(new URL('../../practice/package.json', import.meta.url))
const { build } = require('vite')
const { default: tailwindcss } = require('@tailwindcss/vite')
const outDir = join(root, 'generated')

await build({
  root,
  configFile: false,
  plugins: [tailwindcss()],
  build: {
    outDir,
    emptyOutDir: false,
    rolldownOptions: {
      input: join(root, 'tailwind.css'),
      output: { assetFileNames: 'tailwind.css' },
    },
  },
})
copyFileSync(
  join(root, '../../practice/node_modules/tailwindcss/LICENSE'),
  join(outDir, 'tailwind.LICENSE'),
)
