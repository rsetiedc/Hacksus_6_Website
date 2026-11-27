import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* base must match the GitHub Pages project path: user-name/repo-name */
export default defineConfig({
  base: '/Hacksus_6_Website/',
  plugins: [react()],
})
