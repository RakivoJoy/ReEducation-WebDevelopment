import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const root = import.meta.dirname
const outDir = join(root, 'generated')
mkdirSync(outDir, { recursive: true })

for (const name of ['bootstrap', 'tailwind']) {
  await build({
    root,
    configFile: false,
    plugins: [tailwindcss()],
    build: {
      outDir,
      emptyOutDir: false,
      rolldownOptions: {
        input: join(root, name + '.css'),
        output: { assetFileNames: name + '.css' },
      },
    },
  })
  const packageName = name === 'bootstrap' ? 'bootstrap' : 'tailwindcss'
  copyFileSync(
    join(root, '../../node_modules', packageName, 'LICENSE'),
    join(outDir, name + '.LICENSE'),
  )
}
