import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // repository name is MSMD (case-sensitive)
  base: command === 'build' ? '/MSMD/' : '/',
}))
