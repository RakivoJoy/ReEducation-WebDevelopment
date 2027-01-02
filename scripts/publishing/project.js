import { join } from 'node:path'
import { projects } from '../../practice/projects.js'
import { buildPage } from './pages.js'
import { practiceEntries } from './selection.js'

const name = projects[process.argv[2]]
if (!Object.hasOwn(practiceEntries, name)) {
  throw new Error('Choose a practice project: ' + Object.keys(projects).join(', '))
}
await buildPage(name, join(import.meta.dirname, '../..', 'practice', 'dist', name))
