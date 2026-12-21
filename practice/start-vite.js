import { createServer } from 'vite'

const port = 5173
const url = `http://localhost:${port}/`
console.log('Checking catalogue at', url)

// A manual npm run dev session belongs to its original terminal.
const response = await fetch(url, { signal: AbortSignal.timeout(3000) }).catch((error) => {
  if (error.cause?.code !== 'ECONNREFUSED') throw error
})

if (response) {
  const html = await response.text()
  if (!response.ok || !html.includes('/@vite/client') || !html.includes('./02-javascript/')) {
    throw new Error(`Another application is using ${url}. Check its terminal before restarting.`)
  }
  console.log('Catalogue ready (existing server)', url)
} else {
  // Keep the task alive and signal Chrome only after Vite starts listening.
  const server = await createServer({ server: { host: 'localhost', port, strictPort: true } })
  await server.listen()
  console.log('Catalogue ready (Ctrl+C to stop)', url)
}
