// Run with Node after changing Tailwind classes or CSS directives.
// Live Server serves the compiled stylesheet but does not rebuild it.
import { copyFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

// Resolve paths from this script so the working directory can vary.
const root = import.meta.dirname

// Look up packages as if this script lived in practice/. This lets the
// exercise reuse its locked Vite and Tailwind versions without a second install.
const require = createRequire(new URL('../../practice/package.json', import.meta.url))
const { build } = require('vite')
const { default: tailwindcss } = require('@tailwindcss/vite')
const outDir = join(root, 'generated')

await build({
  root,
  // Use only the settings here, independent of the practice site's Vite config.
  configFile: false,
  plugins: [tailwindcss()],
  build: {
    outDir,
    // Replace the stylesheet without clearing other files in generated/.
    emptyOutDir: false,
    rolldownOptions: {
      // The source CSS tells Tailwind to scan tailwind.html for utility classes.
      input: join(root, 'tailwind.css'),
      // Keep the filename stable so the HTML link works after every build.
      output: { assetFileNames: 'tailwind.css' },
    },
  },
})

// Distribute Tailwind's license alongside the compiled CSS.
copyFileSync(
  join(root, '../../practice/node_modules/tailwindcss/LICENSE'),
  join(outDir, 'tailwind.LICENSE'),
)
