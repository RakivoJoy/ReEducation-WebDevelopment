import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { dashboardPlugins } from './07-css-framework-comparison/dashboard-plugins.js'
import { configDefaults } from 'vitest/config'
import { projects, dashboardPages } from './projects.js'

// The garage uses native DOM updates and needs only Vite's normal hot reload.
const reactPlugins = react()
for (const plugin of reactPlugins) {
  if (plugin.name !== 'vite:react-refresh') continue
  const inject = plugin.transformIndexHtml
  plugin.transformIndexHtml = function (html, context) {
    if (context.path.startsWith('/' + projects.garage + '/')) return
    return inject.call(this, html, context)
  }
}

// Each HTML file is an entry point so a direct visit also works after build.
export default defineConfig({
  test: {
    projects: [
      ...Object.entries(projects).map(([name, dir]) => ({
        extends: true,
        test: { name, include: configDefaults.include.map((pattern) => dir + '/' + pattern) },
      })),
      // Keep new or unregistered folders visible to the full suite.
      {
        extends: true,
        test: {
          name: 'other',
          exclude: [
            ...configDefaults.exclude,
            ...Object.values(projects).map((dir) => dir + '/**'),
          ],
        },
      },
    ],
  },
  plugins: [
    dashboardPlugins(),
    reactPlugins,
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
        ...dashboardPages.map((file) => projects.frameworks + '/' + file),
        '06-nebula-look-test/index.html',
        '01-html-css/index.html',
        '02-javascript/index.html',
        '03-react/index.html',
        '04-Idle-Garage-Simulator/index.html',
      ],
    },
  },
})
