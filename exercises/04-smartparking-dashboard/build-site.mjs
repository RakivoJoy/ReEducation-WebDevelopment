// Build a standalone static site without changing the shared Pages catalogue.
import './build-styles.mjs'
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const output = resolve(import.meta.dirname, '../../dist/smartparking')
const files = [
  'index.html',
  'plain.html',
  'parking.svg',
  'plain.css',
  'mode.css',
  'mode.mjs',
  'repair.mjs',
  'generated/tailwind.css',
  'generated/tailwind.LICENSE',
]

mkdirSync(join(output, 'generated'), { recursive: true })
// Refuse stale files instead of deleting anything or shipping extra material.
for (const entry of readdirSync(output, { recursive: true })) {
  if (entry !== 'generated' && !files.includes(entry.replaceAll('\\', '/'))) {
    throw new Error(`Unexpected file in ${output}: ${entry}`)
  }
}
for (const file of files) {
  copyFileSync(join(import.meta.dirname, file), join(output, file))
}
