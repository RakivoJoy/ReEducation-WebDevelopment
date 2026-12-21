import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Each HTML file is an entry point so a direct visit also works after build.
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: ['index.html', '01-html-css/index.html', '02-javascript/index.html', '03-react/index.html']
    }
  }
})
