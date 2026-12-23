import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Each HTML file is an entry point so a direct visit also works after build.
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'classic-catalogue',
      // Preserve relative file URLs and the classic script in the production copy.
      generateBundle() {
        for (const name of ['index.html', 'styles.css', 'filter.js']) {
          const fileName = '02-javascript-basic/' + name
          this.emitFile({ type: 'asset', fileName, source: readFileSync(fileName) })
        }
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: [
        'index.html',
        '01-html-css/index.html',
        '02-javascript/index.html',
        '03-react/index.html',
        '04-Idle-Garage-Simulator/index.html',
      ],
    },
  },
})
