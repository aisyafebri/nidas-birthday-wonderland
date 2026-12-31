import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base path ('./') ensures assets load cleanly on any GitHub Pages
// repository URL (https://<username>.github.io/<repo-name>/) as well as locally.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
