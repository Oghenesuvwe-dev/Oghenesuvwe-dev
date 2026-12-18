import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages project site: https://oghenesuvwe-dev.github.io/Dev/
  base: '/Dev/',
  plugins: [react()],
  server: { port: 3000, open: true },
  build: { outDir: 'dist', sourcemap: true }
})