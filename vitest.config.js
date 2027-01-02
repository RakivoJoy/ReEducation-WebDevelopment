import { configDefaults, defineConfig } from 'vitest/config'
import { testProjects } from './practice/projects.js'
import react from '@vitejs/plugin-react'

const folders = Object.entries(testProjects)
folders.push(['publishing', 'tests'])

export default defineConfig({
  plugins: [react()],
  test: {
    projects: [
      ...folders.map(([name, dir]) => ({
        extends: true,
        test: { name, include: configDefaults.include.map((pattern) => dir + '/' + pattern) },
      })),
      {
        extends: true,
        test: {
          name: 'other',
          exclude: [...configDefaults.exclude, ...folders.map(([, dir]) => dir + '/**')],
        },
      },
    ],
  },
})
