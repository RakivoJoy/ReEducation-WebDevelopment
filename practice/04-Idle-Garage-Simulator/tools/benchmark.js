import { browser } from './browser.js'
import { stress } from './stress.js'
import { compare, percentile, validReport } from './bench.js'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readdirSync, readFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { cpus, platform, arch } from 'node:os'
import { create } from '../src/game/model.js'
import { load, store } from '../src/platform/save.js'

/** Measure normal frame cadence during the same interactions in every run. */
async function exercise() {
  const updates = [],
    draws = [],
    frames = []
  window.garageTiming = (u, d) => {
    updates.push(u)
    draws.push(d)
  }
  let last, raf
  function frame(t) {
    if (last && t > last) frames.push(t - last)
    last = t
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
  const wait = () => new Promise((r) => setTimeout(r, 500))
  document.querySelector('.lot button').click()
  await wait()
  scrollTo(0, document.body.scrollHeight)
  await wait()
  document.querySelector('#allFloors').click()
  await wait()
  document.querySelector('#allFloors').click()
  scrollTo(0, 0)
  await wait()
  cancelAnimationFrame(raf)
  delete window.garageTiming
  if (document.hidden || frames.length < 2 || !updates.length)
    throw Error('Missing visible samples')
  return { updates, draws, frames, nodes: document.querySelectorAll('*').length }
}
const dir = resolve(import.meta.dirname, '../artifacts')
mkdirSync(dir, { recursive: true })
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const history = []
const historyDir = process.env.GITHUB_ACTIONS ? resolve(dir, 'history') : dir
for (const name of readdirSync(historyDir).filter((n) => n.endsWith('.json'))) {
  try {
    const run = JSON.parse(readFileSync(join(historyDir, name)))
    if (validReport(run)) history.push(run)
  } catch {
    console.warn('Skipped invalid report')
  }
}
await browser(async ({ open, evaluate, send, version }) => {
  const environment = [
    process.env.GITHUB_ACTIONS ? 'ci' : 'local',
    platform(),
    arch(),
    process.env.ImageOS,
    process.env.ImageVersion,
    cpus()[0].model,
    cpus().length,
    process.version,
    version,
    'headless',
  ].join('/')
  const report = {
    version: 1,
    date: new Date().toISOString(),
    revision,
    environment,
    seed: 42,
    viewport: [1280, 800],
    effects: true,
    rows: [],
  }
  for (const [count, bays] of [
    [1, 4],
    [5, 12],
    [20, 24],
    [100, 24],
  ]) {
    const row = { scenario: count + 'x' + bays }
    const add = (key, value) => (row[key] ??= []).push(value)
    await open(count, bays)
    const run = () => evaluate('(' + exercise.toString() + ')()')
    await run()
    for (let i = 0; i < 3; i++) {
      const stat = stress(10000, count, bays)
      add('throughput', (stat.events * 1000) / stat.runtime)
      add('nodeHeapDelta', stat.heapDelta)
      const g = create(),
        db = { setItem: (_, s) => (db.raw = s), getItem: () => db.raw }
      db.raw = await evaluate("localStorage.getItem('idle-garage-v1')")
      Object.assign(g, load(db))
      let start = performance.now()
      store(db, g)
      add('saveMs', performance.now() - start)
      start = performance.now()
      load(db)
      add('loadMs', performance.now() - start)
      const heap = async () => (await send('Runtime.getHeapUsage')).usedSize
      const before = await heap()
      const { updates, draws, frames, nodes } = await run()
      const after = await heap()
      add('browserHeap', after)
      add('browserHeapDelta', after - before)
      add('nodes', nodes)
      add('update', percentile(updates, 0.95))
      add('draw', percentile(draws, 0.95))
      add('frameMs', percentile(frames))
      add('p95FrameMs', percentile(frames, 0.95))
      add('longGaps', frames.filter((n) => n > 18).length)
      add('fps', (1000 * frames.length) / frames.reduce((a, b) => a + b))
      add('observedHz', Math.round(1000 / percentile(frames)))
    }
    report.rows.push(row)
    console.log(row.scenario, percentile(row.p95FrameMs))
  }
  report.notes = compare(report, history)
  for (const row of report.rows) {
    if (percentile(row.fps) < 59) report.notes.push('Below 60 FPS target on ' + row.scenario)
    if (percentile(row.observedHz) < 59) report.notes.push('Low refresh on ' + row.scenario)
  }
  const base = join(dir, revision.slice(0, 10) + '-' + Date.now())
  writeFileSync(base + '.json', JSON.stringify(report))
  writeFileSync(
    base + '.md',
    [
      '# Garage benchmark',
      revision,
      environment,
      '',
      '| Scenario | Update ms | Draw ms | Frame p95 ms | Estimated FPS | Browser heap MB |',
      '|---|---:|---:|---:|---:|---:|',
      ...report.rows.map(
        (r) =>
          '| ' +
          r.scenario +
          ' | ' +
          [r.update, r.draw, r.p95FrameMs, r.fps, r.browserHeap]
            .map((x, i) => (percentile(x) / (i === 4 ? 1e6 : 1)).toFixed(2))
            .join(' | ') +
          ' |',
      ),
      '',
      'Headless timing. Local target 60 FPS. Low refresh and scheduling noise affect frame samples.',
      ...report.notes,
    ].join('\n'),
  )
})
