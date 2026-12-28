import { expect, test } from 'vitest'
import { createServer } from 'vite'
import { projects } from '../../practice/projects.js'

test('serve React refresh on the React page and skip it for the garage', async () => {
  const server = await createServer({
    root: 'practice',
    server: { middlewareMode: true, hmr: { port: 0 }, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  try {
    const page = (dir) => server.transformIndexHtml('/' + dir + '/index.html', '<head></head>')
    expect(await page(projects.react)).toContain('/@react-refresh')
    expect(await page(projects.garage)).not.toContain('/@react-refresh')
  } finally {
    await server.close()
  }
})
