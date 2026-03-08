import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Only use base path in production (GitHub Pages)
  base: command === 'build' ? '/msmd-college/' : '/',
}))
