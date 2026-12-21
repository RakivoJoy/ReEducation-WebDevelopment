import { join } from 'node:path'
import config from '../../publish.json' with { type: 'json' }
import { assemble } from './pages.js'

const repo = join(import.meta.dirname, '..', '..')
await assemble(join(repo, 'docs', '_site'), repo, config)
console.log('Combined site ready in dist/pages')
