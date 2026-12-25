import { readFileSync, appendFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
/** Allow manual reruns and skip already measured inputs. */
export function shouldRun(event, pr, current, previous) {
  if (event === 'workflow_dispatch') return true
  if (current === previous) return false
  return (
    event === 'schedule' ||
    (event === 'pull_request' &&
      pr?.merged === true &&
      pr.labels.some((l) => l.name === 'benchmark'))
  )
}
if (import.meta.main) {
  const env = process.env
  const api = (path) =>
    execFileSync('gh', ['api', 'repos/' + env.GITHUB_REPOSITORY + '/actions/' + path], {
      maxBuffer: 5000000,
    })
  const runs = JSON.parse(
    api('workflows/garage-benchmark.yml/runs?status=success&per_page=100'),
  ).workflow_runs
  let previous,
    count = 0
  mkdirSync('practice/04-Idle-Garage-Simulator/artifacts/history', { recursive: true })
  for (const run of runs) {
    if (
      run.head_repository?.full_name !== env.GITHUB_REPOSITORY ||
      (run.head_branch !== 'main' && run.event !== 'pull_request')
    )
      continue
    const artifact = JSON.parse(api('runs/' + run.id + '/artifacts')).artifacts.find(
      (a) => !a.expired && a.name.startsWith('garage-'),
    )
    if (!artifact) continue
    previous ??= artifact.name.split('-')[1]
    if (previous === env.INPUTS_HASH && env.GITHUB_EVENT_NAME !== 'workflow_dispatch') break
    const json = execFileSync(
      'python3',
      [
        '-c',
        "import io,sys,zipfile; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); sys.stdout.buffer.write(z.open(next(n for n in z.namelist() if n.endswith('.json'))).read(100000))",
      ],
      { input: api('artifacts/' + artifact.id + '/zip') },
    )
    writeFileSync('practice/04-Idle-Garage-Simulator/artifacts/history/' + run.id + '.json', json)
    if (++count === 12) break
  }
  const pr = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH)).pull_request
  appendFileSync(
    env.GITHUB_OUTPUT,
    'run=' + shouldRun(env.GITHUB_EVENT_NAME, pr, env.INPUTS_HASH, previous) + '\n',
  )
}
