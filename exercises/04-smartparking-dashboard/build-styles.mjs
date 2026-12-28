// Run with Node after changing Tailwind classes or CSS directives.
// Live Server serves the compiled stylesheet but does not rebuild it.
import { copyFileSync } from 'node:fs'
import { build } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { join } from 'node:path'

// Resolve paths from this script so the working directory can vary.
const root = import.meta.dirname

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
      // The source CSS tells Tailwind to scan index.html for utility classes.
      input: join(root, 'tailwind.css'),
      // Keep the filename stable so the HTML link works after every build.
      output: { assetFileNames: 'tailwind.css' },
    },
  },
})

// Distribute Tailwind's license alongside the compiled CSS.
copyFileSync(
  join(root, '../../node_modules/tailwindcss/LICENSE'),
  join(outDir, 'tailwind.LICENSE'),
)
