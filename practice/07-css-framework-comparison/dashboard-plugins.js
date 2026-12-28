import tailwindcss from '@tailwindcss/vite'
import { dirname, resolve } from 'node:path'

// Static servers use the checked-in CSS. Vite compiles the editable sources instead.
export function dashboardPlugins() {
  return [
    tailwindcss(),
    {
      name: 'dashboard-source-styles',
      transformIndexHtml: {
        order: 'pre',
        handler(html, { filename }) {
          if (dirname(resolve(filename)) !== import.meta.dirname) return
          return html.replace('href="./generated/', 'href="./')
        },
      },
    },
  ]
}
