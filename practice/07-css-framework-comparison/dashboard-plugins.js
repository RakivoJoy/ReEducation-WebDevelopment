import tailwindcss from '@tailwindcss/vite'
import { dirname, resolve } from 'node:path'

// Static servers use the checked-in CSS. Vite compiles the editable sources instead.
export function dashboardPlugins() {
  return [
    tailwindcss(),
    {
      // Vite rewrites module tags in production. Apply the URL's style choice
      // before first paint so the matched layout never flashes in defaults mode.
      name: 'dashboard-initial-mode',
      apply: 'build',
      transformIndexHtml(html, { filename }) {
        if (dirname(resolve(filename)) !== import.meta.dirname) return
        return html.replace(
          /<script type="module"(?=[^>]+\/mode-)/,
          '<script type="module" blocking="render"',
        )
      },
    },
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
