import { test, expect } from 'vitest'
import { projects } from '../projects.js'
import { selectedPages } from '../../scripts/publishing/selection.js'
import config from '../../publish.json'
test('the flight lab is registered and selectable for Pages', () => {
  expect(projects.nebula).toBe('06-nebula-look-test')
  expect(selectedPages({ ...config, practice: { [projects.nebula]: true } })).toContain(
    projects.nebula,
  )
})
