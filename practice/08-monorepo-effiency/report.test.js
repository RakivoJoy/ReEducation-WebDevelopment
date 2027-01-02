import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { expect, test } from 'vitest'

test('shows the recorded before-and-after values and explains the result', () => {
  const { tasks } = JSON.parse(
    readFileSync(
      new URL('../../docs/benchmarks/monorepo-efficiency.json', import.meta.url),
      'utf8',
    ),
  )
  const page = readFileSync(new URL('./local.html', import.meta.url), 'utf8')
  const { document } = new JSDOM(page).window
  expect(document.querySelector('nav a[href="./index.html"]')?.textContent).toBe(
    'Local benchmark comparison',
  )

  for (const metric of ['inputTokens', 'seconds']) {
    const chart = document.getElementById(metric).closest('section')
    expect([...chart.querySelectorAll('meter')].map((meter) => meter.value)).toEqual(
      tasks.flatMap((task) => [task.baseline[metric], task.followUp[metric]]),
    )
  }
  expect(document.querySelector('main h1')?.textContent).toBe('Monorepo efficiency benchmark')
  expect(document.getElementById('interpretation')?.textContent).toBe('Why the runs got slower')
})

test('shows local chart medians, sample counts, ranges and outcomes from the JSON', () => {
  const readData = (name) =>
    JSON.parse(readFileSync(new URL(`../../docs/benchmarks/${name}.json`, import.meta.url), 'utf8'))
  const workflows = readData('monorepo-efficiency-local-workflows')
  const model = readData('monorepo-efficiency-local-model')
  const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
  const { document } = new JSDOM(page).window
  expect(document.querySelector('nav a[href="./local.html"]')?.textContent).toBe(
    'Hosted Codex benchmark',
  )
  const revisions = ['e283319', 'd9fe702']
  const seconds = (value) => `${value.toFixed(3)} s`
  const range = ([min, max]) => `${min.toFixed(3)}–${max.toFixed(3)} s`

  for (const [sectionId, tasks] of [
    ['workflows', workflows.workloads],
    ['model', model.tasks],
  ]) {
    const section = document.getElementById(sectionId)
    const expectedMedians = []
    const expectedRows = []
    for (const task of tasks) {
      for (const revision of revisions) {
        if (sectionId === 'workflows') {
          const result = task.results[revision]
          if (result.unavailable) {
            expectedRows.push([
              revision,
              '0',
              'Unavailable',
              'Unavailable',
              'Scaffold script absent',
            ])
            continue
          }
          const summary = result.summary
          const sample = result.samples[0]
          expectedMedians.push(summary.medianSeconds)
          expectedRows.push([
            revision,
            String(result.samples.length),
            seconds(summary.medianSeconds),
            range(summary.rangeSeconds),
            sample.testsPassed
              ? `${sample.testsPassed} tests`
              : (sample.selection?.[0] ?? 'No files written'),
          ])
        } else {
          const summary = task.summary[revision]
          expectedMedians.push(summary.seconds.median)
          expectedRows.push([
            revision,
            String(summary.attempted),
            seconds(summary.seconds.median),
            range(summary.seconds.range),
            `${summary.correct}/${summary.attempted}`,
            String(summary.failures),
          ])
        }
      }
    }
    const rows = [...section.querySelectorAll('tbody tr')].map((row) =>
      [...row.querySelectorAll('td')].map((cell) => cell.textContent.trim()),
    )
    expect([...section.querySelectorAll('meter')].map((meter) => meter.value)).toEqual(
      expectedMedians,
    )
    expect(rows).toEqual(expectedRows)
  }
})
