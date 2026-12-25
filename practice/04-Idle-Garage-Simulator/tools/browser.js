import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { create, floor } from '../src/game/model.js'
import { advance } from '../src/game/simulation.js'
import { store, key } from '../src/platform/save.js'

/** Serve only built assets and control a separate, disposable Chrome process. */
export async function browser(run) {
  const dir = resolve(import.meta.dirname, '../../dist/04-Idle-Garage-Simulator')
  const files = new Map([
    ['/', 'index.html'],
    ...readdirSync(join(dir, 'assets')).map((x) => ['/assets/' + x, 'assets/' + x]),
  ])
  const server = createServer((req, res) => {
    const path = files.get(req.url)
    if (!path) {
      res.writeHead(404)
      res.end()
      return
    }
    res.setHeader(
      'content-type',
      path.endsWith('.js') ? 'text/javascript' : path.endsWith('.css') ? 'text/css' : 'text/html',
    )
    res.end(readFileSync(join(dir, path)))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + server.address().port
  const profile = mkdtempSync(join(tmpdir(), 'garage-check-'))
  const child = spawn(
    process.env.CHROME_PATH ||
      (process.platform === 'win32'
        ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
        : 'google-chrome'),
    [
      '--headless',
      '--disable-background-networking',
      '--no-first-run',
      '--disable-extensions',
      '--user-data-dir=' + profile,
      '--remote-debugging-pipe',
      'about:blank',
    ],
    { windowsHide: true, stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] },
  )
  let id = 0,
    sessionId,
    buffer = ''
  const pending = new Map()
  child.stdio[4].setEncoding('utf8').on('data', (data) => {
    const parts = (buffer + data).split('\0')
    buffer = parts.pop()
    for (const part of parts) {
      const reply = JSON.parse(part)
      pending.get(reply.id)?.(reply)
    }
  })
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const ticket = ++id
      const timeout = setTimeout(() => reject(Error('Timeout ' + method)), 20000)
      pending.set(ticket, (r) => {
        pending.delete(ticket)
        clearTimeout(timeout)
        if (r.error) reject(Error(r.error.message))
        else resolve(r.result)
      })
      child.stdio[3].write(JSON.stringify({ id: ticket, sessionId, method, params }) + '\0')
    })
  try {
    await once(child, 'spawn')
    const version = (await send('Browser.getVersion')).product
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    sessionId = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId
    await send('Page.enable')
    await send('Page.bringToFront')
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true,
      })
      if (r.exceptionDetails)
        throw Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
      return r.result.value
    }
    async function open(count, capacity, width = 1280, height = 800) {
      const g = create(42, () => 0)
      while (g.floors.length < count) g.floors.push(floor(g))
      for (const f of g.floors) f.capacity = capacity
      advance(g, 60000)
      g.coins = g.total += 5000000
      let raw
      store({ setItem: (_, s) => (raw = s) }, g)
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        mobile: false,
        deviceScaleFactor: 1,
      })
      const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', {
        source:
          'if(location.origin===' +
          JSON.stringify(url) +
          '){const record=' +
          raw +
          ';record.g.saved=Date.now();localStorage.setItem(' +
          JSON.stringify(key) +
          ',JSON.stringify(record))}',
      })
      await send('Page.navigate', { url })
      for (let i = 0; i < 100; i++) {
        await new Promise((r) => setTimeout(r, 60))
        if (await evaluate("document.querySelectorAll('#floors details').length===" + count)) break
        if (i === 99) throw Error(await evaluate('document.body.innerText.slice(0,350)'))
      }
      await send('Page.removeScriptToEvaluateOnNewDocument', { identifier })
    }
    await run({ send, evaluate, open, version })
  } finally {
    server.close()
    if (child.pid) {
      const closed = once(child, 'close')
      child.kill()
      await closed
    }
    if (profile.startsWith(join(tmpdir(), 'garage-check-')))
      rmSync(profile, { recursive: true, force: true, maxRetries: 4 })
  }
}
