import { validReport, percentile } from './bench.js'
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
const dir = resolve(import.meta.dirname, '../../artifacts/idle-garage')
mkdirSync(dir, { recursive: true })
const reports = []
for (const name of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
  try {
    const r = JSON.parse(readFileSync(join(dir, name)))
    if (validReport(r)) reports.push(r)
  } catch {
    console.warn('Skipped', name)
  }
}
/** Render offline with text-only labels for user-imported data. */
function viewer(data) {
  const [environment, scenario, metric] = document.querySelectorAll('select')
  const status = document.querySelector('output')
  function options(select, values) {
    const current = select.value
    select.replaceChildren(...Array.from(new Set(values), (v) => new Option(v, v)))
    if (values.includes(current)) select.value = current
  }
  function draw() {
    options(
      environment,
      data.map((d) => d.environment),
    )
    const runs = data
      .filter((d) => d.environment === environment.value)
      .sort((a, b) => a.date.localeCompare(b.date))
    options(
      scenario,
      runs.flatMap((r) => r.rows.map((row) => row.scenario)),
    )
    const pairs = runs
      .map((r) => [r, r.rows.find((row) => row.scenario === scenario.value)])
      .filter((p) => p[1])
    options(
      metric,
      pairs.flatMap(([, row]) => Object.keys(row).filter((k) => k !== 'scenario')),
    )
    const body = document.querySelector('tbody')
    body.replaceChildren()
    const points = []
    for (const [run, row] of pairs) {
      const samples = (row[metric.value] ?? []).filter(Number.isFinite)
      const median = percentile(samples)
      const tr = body.insertRow()
      for (const value of [
        run.date.slice(0, 19),
        run.revision.slice(0, 10),
        samples.length,
        median?.toFixed(2) ?? 'Unavailable',
      ])
        tr.insertCell().textContent = value
      if (median !== null) points.push(median)
    }
    const canvas = document.querySelector('canvas'),
      ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, 900, 180)
    const low = Math.min(0, ...points),
      span = Math.max(1, Math.max(...points) - low)
    ctx.strokeStyle = ctx.fillStyle = '#086760'
    ctx.lineWidth = 3
    ctx.beginPath()
    points.forEach((v, i) => {
      const x = 16 + (i * 865) / Math.max(1, points.length - 1),
        y = 162 - (144 * (v - low)) / span
      ctx.lineTo(x, y)
      ctx.fillRect(x - 4, y - 4, 8, 8)
    })
    ctx.stroke()
    status.textContent =
      points.length +
      ' comparable runs · ' +
      (points.length > 1
        ? 'Latest change ' + (points.at(-1) - points.at(-2)).toFixed(2)
        : 'More history needed')
  }
  document.querySelectorAll('select').forEach((el) => (el.onchange = draw))
  document.querySelector('input').onchange = async (e) => {
    let skipped = 0
    for (const f of e.target.files) {
      try {
        const r = JSON.parse(await f.text())
        if (!validReport(r)) throw Error()
        if (!data.some((d) => d.date === r.date && d.environment === r.environment)) data.push(r)
      } catch {
        skipped++
      }
    }
    draw()
    status.textContent += ' · ' + skipped + ' invalid files skipped'
  }
  draw()
  metric.value = 'update'
  draw()
}
writeFileSync(
  join(dir, 'index.html'),
  `<!doctype html><meta charset="utf-8"><title>Garage performance</title>
<style>body{font:16px system-ui;color:#172944;background:#f6f3eb;max-width:950px;margin:5vh auto;padding:16px}select,canvas,table{background:white;border:1px solid #ccd;border-radius:10px;padding:12px;max-width:100%;box-sizing:border-box}select{margin:8px}table,canvas{width:100%;margin:16px auto}td,th{text-align:left;padding:8px;font-variant-numeric:tabular-nums}output{color:#086760;font-weight:bold}</style>
<h1>Garage performance</h1><label>Import JSON <input type=file multiple accept=".json"></label><p><label>Environment <select></select></label><br><label>Floors × bays <select></select></label><label>Metric <select></select></label></p>
<output></output><canvas width=900 height=180></canvas>
<p>Oldest to newest · Update and draw in milliseconds · Heap in bytes · Throughput in events/s</p>
<table><thead><tr><th>UTC</th><th>Revision</th><th>Samples</th><th>Median</th></tr></thead><tbody></tbody></table>
<script>${validReport.toString()}
${percentile.toString()}
(${viewer.toString()})(${JSON.stringify(reports).replaceAll('<', '\\u003c')})</script>`,
)
