import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Suvwe is a project site, so every built asset must resolve below /Suvwe/.
  base: '/Suvwe/',
  plugins: [react()],
  server: { port: 3000, open: true },
  build: { outDir: 'dist', sourcemap: true }
})