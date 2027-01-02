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
  const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
  const { document } = new JSDOM(page).window

  for (const metric of ['inputTokens', 'seconds']) {
    const chart = document.getElementById(metric).closest('section')
    expect([...chart.querySelectorAll('meter')].map((meter) => meter.value)).toEqual(
      tasks.flatMap((task) => [task.baseline[metric], task.followUp[metric]]),
    )
  }
  expect(document.querySelector('main h1')?.textContent).toBe('Monorepo efficiency benchmark')
  expect(document.getElementById('interpretation')?.textContent).toBe('Why the runs got slower')
})
